import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import clsx from 'clsx';
import { StateMap } from './components/StateMap';
import { SettingsPanel } from './components/SettingsPanel';
import { regionsOrder } from './data/states';
import { stateDots } from './data/stateDots';
import { territoryDots } from './data/territoryDots';
import { questionSetConfigs } from './data/questionSets';
import { worldCountries } from './data/worldCountries';
import { worldCapitals } from './data/worldCapitals';
import { chinaProvinces, chinaProvinceCapitals } from './data/chinaRegions';
import { japanPrefectures, japanPrefectureCapitals } from './data/japanPrefectures';
import { russiaSubjects, russiaSubjectCapitals } from './data/russiaSubjects';
import { mexicoStates, mexicoStateCapitals } from './data/mexicoStates';
import { brazilStates, brazilStateCapitals } from './data/brazilStates';
import { koreaProvinces, koreaProvinceCapitals } from './data/koreaRegions';
import { defaultSettings, themeClasses } from './types';
const SETTINGS_STORAGE_KEY = 'usquiz::settings';
const SESSION_STORAGE_KEY = 'usquiz::session';
const encouragements = ['Nice pick!', 'On a roll!', 'So clean!', 'State superstar!', 'Geography genius!'];
const oopsMessages = ["Close! Study that outline.", "Almost. Keep scanning the map.", "No worries—use the hints!", 'Take a breath and refocus.'];
const formatTime = (value) => {
    const minutes = Math.floor(value / 60)
        .toString()
        .padStart(2, '0');
    const seconds = (value % 60).toString().padStart(2, '0');
    return `${minutes}:${seconds}`;
};
const safeGetSettings = () => {
    if (typeof window === 'undefined')
        return defaultSettings;
    try {
        const cached = window.localStorage.getItem(SETTINGS_STORAGE_KEY);
        if (!cached)
            return defaultSettings;
        const parsed = JSON.parse(cached);
        return { ...defaultSettings, ...parsed };
    }
    catch {
        return defaultSettings;
    }
};
const safeGetSession = () => {
    if (typeof window === 'undefined')
        return null;
    try {
        const cached = window.localStorage.getItem(SESSION_STORAGE_KEY);
        if (!cached)
            return null;
        const parsed = JSON.parse(cached);
        if (parsed.version !== 1)
            return null;
        return {
            ...parsed,
            settings: { ...defaultSettings, ...parsed.settings },
        };
    }
    catch {
        return null;
    }
};
const clearPersistedSession = () => {
    if (typeof window === 'undefined')
        return;
    window.localStorage.removeItem(SESSION_STORAGE_KEY);
};
export default function App() {
    const [settings, setSettings] = useState(safeGetSettings);
    const [isSettingsOpen, setIsSettingsOpen] = useState(false);
    const [gamePhase, setGamePhase] = useState('idle');
    const [sequenceSeed, setSequenceSeed] = useState(() => Date.now());
    const [currentIndex, setCurrentIndex] = useState(0);
    const [score, setScore] = useState(0);
    const [streak, setStreak] = useState(0);
    const [bestStreak, setBestStreak] = useState(0);
    const [mistakes, setMistakes] = useState(0);
    const [timeLeft, setTimeLeft] = useState(defaultSettings.countdownDuration);
    const [elapsed, setElapsed] = useState(0);
    const [status, setStatus] = useState({});
    const [feedback, setFeedback] = useState(null);
    const [pendingSession, setPendingSession] = useState(() => safeGetSession());
    const [showModePrompt, setShowModePrompt] = useState(true);
    const [promptQuestionSet, setPromptQuestionSet] = useState(pendingSession?.settings.questionSet ?? settings.questionSet);
    const [promptGameMode, setPromptGameMode] = useState(pendingSession?.settings.gameMode ?? settings.gameMode);
    const questionSetResetGuard = useRef(false);
    useEffect(() => {
        if (typeof window === 'undefined')
            return;
        window.localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settings));
    }, [settings]);
    useEffect(() => {
        if (!showModePrompt)
            return;
        setPromptQuestionSet(pendingSession?.settings.questionSet ?? settings.questionSet);
        setPromptGameMode(pendingSession?.settings.gameMode ?? settings.gameMode);
    }, [showModePrompt, pendingSession, settings.questionSet, settings.gameMode]);
    const activeQuestionSet = questionSetConfigs[settings.questionSet];
    const totalTargets = activeQuestionSet.items.length;
    const unitLabel = activeQuestionSet.unitLabel;
    const questionSetList = useMemo(() => Object.values(questionSetConfigs), []);
    const orderedTargets = useMemo(() => {
        const base = [...activeQuestionSet.items];
        if (settings.orderStrategy === 'alphabetical') {
            return base.sort((a, b) => a.prompt.localeCompare(b.prompt));
        }
        if (settings.orderStrategy === 'region') {
            if (activeQuestionSet.domain === 'states') {
                const order = regionsOrder.reduce((map, region, index) => {
                    map[region] = index;
                    return map;
                }, {});
                return base.sort((a, b) => {
                    if (order[a.region] === order[b.region]) {
                        return a.prompt.localeCompare(b.prompt);
                    }
                    return (order[a.region] ?? Number.MAX_SAFE_INTEGER) - (order[b.region] ?? Number.MAX_SAFE_INTEGER);
                });
            }
            return base.sort((a, b) => {
                if (a.region === b.region) {
                    return a.prompt.localeCompare(b.prompt);
                }
                return a.region.localeCompare(b.region);
            });
        }
        return shuffle(base, sequenceSeed);
    }, [activeQuestionSet, settings.orderStrategy, sequenceSeed]);
    const mapPoints = useMemo(() => {
        const allowedCodes = new Set(activeQuestionSet.items.map((item) => item.code));
        if (activeQuestionSet.domain === 'states') {
            return stateDots.filter((point) => allowedCodes.has(point.code));
        }
        if (activeQuestionSet.domain === 'territories') {
            return territoryDots.filter((point) => allowedCodes.has(point.code));
        }
        if (activeQuestionSet.domain === 'world-countries') {
            return worldCountries.filter((country) => allowedCodes.has(country.code)).map((country) => ({
                code: country.code,
                coordinates: country.coordinates,
            }));
        }
        if (activeQuestionSet.domain === 'world-capitals') {
            return worldCapitals.filter((capital) => allowedCodes.has(capital.code)).map((capital) => ({
                code: capital.code,
                coordinates: capital.coordinates,
            }));
        }
        if (activeQuestionSet.domain === 'china-provinces') {
            return chinaProvinces.filter((province) => allowedCodes.has(province.code)).map((province) => ({
                code: province.code,
                coordinates: province.coordinates,
            }));
        }
        if (activeQuestionSet.domain === 'china-capitals') {
            return chinaProvinceCapitals.filter((capital) => allowedCodes.has(capital.code)).map((capital) => ({
                code: capital.code,
                coordinates: capital.coordinates,
            }));
        }
        if (activeQuestionSet.domain === 'japan-prefectures') {
            return japanPrefectures.filter((prefecture) => allowedCodes.has(prefecture.code)).map((prefecture) => ({
                code: prefecture.code,
                coordinates: prefecture.coordinates,
            }));
        }
        if (activeQuestionSet.domain === 'japan-capitals') {
            return japanPrefectureCapitals.filter((capital) => allowedCodes.has(capital.code)).map((capital) => ({
                code: capital.code,
                coordinates: capital.coordinates,
            }));
        }
        if (activeQuestionSet.domain === 'russia-subjects') {
            return russiaSubjects.filter((subject) => allowedCodes.has(subject.code)).map((subject) => ({
                code: subject.code,
                coordinates: subject.coordinates,
            }));
        }
        if (activeQuestionSet.domain === 'russia-capitals') {
            return russiaSubjectCapitals.filter((capital) => allowedCodes.has(capital.code)).map((capital) => ({
                code: capital.code,
                coordinates: capital.coordinates,
            }));
        }
        if (activeQuestionSet.domain === 'mexico-states') {
            return mexicoStates.filter((state) => allowedCodes.has(state.code)).map((state) => ({
                code: state.code,
                coordinates: state.coordinates,
            }));
        }
        if (activeQuestionSet.domain === 'mexico-capitals') {
            return mexicoStateCapitals.filter((capital) => allowedCodes.has(capital.code)).map((capital) => ({
                code: capital.code,
                coordinates: capital.coordinates,
            }));
        }
        if (activeQuestionSet.domain === 'brazil-states') {
            return brazilStates.filter((state) => allowedCodes.has(state.code)).map((state) => ({
                code: state.code,
                coordinates: state.coordinates,
            }));
        }
        if (activeQuestionSet.domain === 'brazil-capitals') {
            return brazilStateCapitals.filter((capital) => allowedCodes.has(capital.code)).map((capital) => ({
                code: capital.code,
                coordinates: capital.coordinates,
            }));
        }
        if (activeQuestionSet.domain === 'korea-provinces') {
            return koreaProvinces.filter((province) => allowedCodes.has(province.code)).map((province) => ({
                code: province.code,
                coordinates: province.coordinates,
            }));
        }
        if (activeQuestionSet.domain === 'korea-capitals') {
            return koreaProvinceCapitals.filter((capital) => allowedCodes.has(capital.code)).map((capital) => ({
                code: capital.code,
                coordinates: capital.coordinates,
            }));
        }
        return [];
    }, [activeQuestionSet]);
    const resumeSummary = useMemo(() => {
        if (!pendingSession)
            return null;
        const sessionSettings = { ...defaultSettings, ...pendingSession.settings };
        const resumeSet = questionSetConfigs[sessionSettings.questionSet];
        if (!resumeSet)
            return null;
        const totalItems = resumeSet.items.length;
        const progress = totalItems ? Math.round((pendingSession.score / totalItems) * 100) : 0;
        const timeLabel = sessionSettings.gameMode === 'countdown'
            ? 'Time left'
            : sessionSettings.gameMode === 'stopwatch'
                ? 'Elapsed'
                : 'Practice';
        const timeValue = sessionSettings.gameMode === 'practice'
            ? 'Untimed'
            : sessionSettings.gameMode === 'countdown'
                ? formatTime(pendingSession.timeLeft)
                : formatTime(pendingSession.elapsed);
        return {
            label: resumeSet.label,
            detail: `${pendingSession.score}/${totalItems} ${resumeSet.unitLabel}`,
            progress,
            timeLabel,
            timeValue,
        };
    }, [pendingSession]);
    const currentTarget = orderedTargets[currentIndex];
    const mistakesRemaining = settings.mistakesAllowed - mistakes;
    const progressPercent = totalTargets ? (score / totalTargets) * 100 : 0;
    const accuracyPercent = totalTargets ? Math.round((score / totalTargets) * 100) : 0;
    const updateSettings = (patch, options) => {
        if (options?.suppressQuestionSetReset && patch.questionSet) {
            questionSetResetGuard.current = true;
        }
        setSettings((prev) => ({ ...prev, ...patch }));
    };
    const resetSettings = () => setSettings(defaultSettings);
    const startGame = (initialSettings) => {
        const effectiveSettings = initialSettings ?? settings;
        setSequenceSeed(Date.now());
        setGamePhase('playing');
        setCurrentIndex(0);
        setScore(0);
        setStreak(0);
        setBestStreak(0);
        setMistakes(0);
        setStatus({});
        setFeedback(null);
        setTimeLeft(effectiveSettings.countdownDuration);
        setElapsed(0);
    };
    const restoreSession = useCallback((session) => {
        const mergedSettings = { ...defaultSettings, ...session.settings };
        if (session.settings.questionSet !== settings.questionSet) {
            questionSetResetGuard.current = true;
        }
        setSettings(mergedSettings);
        const sessionSet = questionSetConfigs[session.settings.questionSet];
        const totalItems = sessionSet?.items.length ?? 0;
        const cappedIndex = totalItems > 0 ? Math.min(session.currentIndex, totalItems - 1) : 0;
        setSequenceSeed(session.sequenceSeed);
        setCurrentIndex(cappedIndex);
        setScore(Math.min(session.score, totalItems));
        setStreak(session.streak);
        setBestStreak(session.bestStreak);
        setMistakes(session.mistakes);
        setStatus(session.status ?? {});
        setFeedback(session.feedback);
        setTimeLeft(session.timeLeft);
        setElapsed(session.elapsed);
        setGamePhase(session.gamePhase);
        setPendingSession(null);
        setShowModePrompt(false);
    }, [settings.questionSet]);
    const handleStartFromPrompt = () => {
        const nextSettings = { ...settings, questionSet: promptQuestionSet, gameMode: promptGameMode };
        if (nextSettings.questionSet !== settings.questionSet) {
            questionSetResetGuard.current = true;
        }
        setSettings(nextSettings);
        setPendingSession(null);
        clearPersistedSession();
        setShowModePrompt(false);
        startGame(nextSettings);
    };
    const handleResumeSession = () => {
        if (!pendingSession)
            return;
        restoreSession(pendingSession);
    };
    const handleDismissPrompt = () => {
        setShowModePrompt(false);
    };
    const finalizeGame = useCallback((type, message) => {
        setGamePhase('finished');
        setFeedback({ type, message });
    }, []);
    useEffect(() => {
        if (gamePhase !== 'playing')
            return;
        if (settings.gameMode === 'practice')
            return;
        const timer = window.setInterval(() => {
            if (settings.gameMode === 'countdown') {
                setTimeLeft((prev) => {
                    if (prev <= 1) {
                        window.clearInterval(timer);
                        finalizeGame('timeout', "Time's up! Try again.");
                        return 0;
                    }
                    return prev - 1;
                });
            }
            if (settings.gameMode === 'stopwatch') {
                setElapsed((prev) => prev + 1);
            }
        }, 1000);
        return () => window.clearInterval(timer);
    }, [gamePhase, settings.gameMode, finalizeGame]);
    const handleTargetSelect = (code) => {
        if (gamePhase !== 'playing' || !currentTarget)
            return;
        if (code === currentTarget.code) {
            setStatus((prev) => ({ ...prev, [code]: 'correct' }));
            setScore((prev) => prev + 1);
            setStreak((prev) => {
                const next = prev + 1;
                setBestStreak((best) => Math.max(best, next));
                return next;
            });
            setFeedback({ type: 'correct', message: encouragements[Math.floor(Math.random() * encouragements.length)] });
            if (currentIndex === orderedTargets.length - 1) {
                finalizeGame('complete', `Flawless victory! You cleared ${activeQuestionSet.label}.`);
                return;
            }
            setCurrentIndex((prev) => prev + 1);
            return;
        }
        setFeedback({ type: 'incorrect', message: oopsMessages[Math.floor(Math.random() * oopsMessages.length)] });
        setMistakes((prev) => {
            const next = prev + 1;
            if (next >= settings.mistakesAllowed) {
                finalizeGame('incorrect', 'Out of attempts—reset and conquer again!');
            }
            return next;
        });
        if (settings.markMissed) {
            setStatus((prev) => ({ ...prev, [code]: 'incorrect' }));
        }
        setStreak(0);
    };
    const handleReset = () => {
        setGamePhase('idle');
        setCurrentIndex(0);
        setScore(0);
        setStreak(0);
        setBestStreak(0);
        setMistakes(0);
        setStatus({});
        setFeedback(null);
        setTimeLeft(settings.countdownDuration);
        setElapsed(0);
    };
    useEffect(() => {
        if (questionSetResetGuard.current) {
            questionSetResetGuard.current = false;
            return;
        }
        handleReset();
    }, [settings.questionSet]);
    useEffect(() => {
        if (typeof window === 'undefined')
            return;
        if (gamePhase === 'idle') {
            clearPersistedSession();
            return;
        }
        const snapshot = {
            version: 1,
            settings,
            gamePhase,
            sequenceSeed,
            currentIndex,
            score,
            streak,
            bestStreak,
            mistakes,
            status,
            feedback,
            timeLeft,
            elapsed,
            savedAt: Date.now(),
        };
        window.localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(snapshot));
    }, [settings, gamePhase, sequenceSeed, currentIndex, score, streak, bestStreak, mistakes, status, feedback, timeLeft, elapsed]);
    const timeDisplay = settings.gameMode === 'practice'
        ? 'Untimed'
        : settings.gameMode === 'countdown'
            ? formatTime(timeLeft)
            : formatTime(elapsed);
    const timeLabel = settings.gameMode === 'countdown'
        ? 'Time left'
        : settings.gameMode === 'stopwatch'
            ? 'Elapsed'
            : 'Practice';
    const timeFooter = settings.gameMode === 'countdown' ? 'Stay ahead!' : settings.gameMode === 'stopwatch' ? 'Keep climbing' : 'No pressure';
    return (_jsxs("div", { className: clsx('relative min-h-screen w-full bg-gradient-to-br', themeClasses[settings.backgroundTheme]), children: [_jsx("div", { className: "pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.25),_transparent_55%)]" }), _jsxs("button", { onClick: () => setIsSettingsOpen(true), className: "group fixed right-4 top-4 z-30 flex items-center gap-2 rounded-full border border-white/10 bg-slate-900/80 px-3 py-2 text-xl leading-none text-white shadow-lg shadow-blue-500/10 transition hover:border-white/40", children: [_jsx("span", { role: "img", "aria-label": "settings", children: "\u2699\uFE0F" }), _jsx("span", { className: "max-w-0 overflow-hidden text-sm font-semibold opacity-0 transition-all duration-200 ease-out group-hover:max-w-xs group-hover:translate-x-1 group-hover:opacity-100", children: "Settings" })] }), _jsx(SettingsPanel, { open: isSettingsOpen, settings: settings, onClose: () => setIsSettingsOpen(false), onChange: updateSettings, onReset: resetSettings }), _jsx(ModePrompt, { open: showModePrompt, questionSets: questionSetList, selectedQuestionSet: promptQuestionSet, onSelectQuestionSet: setPromptQuestionSet, selectedGameMode: promptGameMode, onSelectGameMode: setPromptGameMode, onStart: handleStartFromPrompt, onClose: handleDismissPrompt, resumeSummary: resumeSummary, onResume: pendingSession ? handleResumeSession : undefined }), _jsxs("main", { className: "relative z-10 mx-auto flex max-w-6xl flex-col gap-8 px-4 pb-12 pt-20", children: [_jsxs("header", { className: "text-center", children: [_jsx("p", { className: "text-sm uppercase tracking-[0.3em] text-blue-200/80", children: "Global Geo Mastery Sprint" }), _jsx("h1", { className: "mt-3 text-4xl font-semibold text-white md:text-5xl", children: "How fast can you find every target?" }), _jsx("p", { className: "mx-auto mt-3 max-w-2xl text-base text-slate-300", children: "Learn the world visually with a live Mapbox canvas dotted with unlabeled locations\u201450 states, territories, every country, and hundreds of capital city challenges. Dial in the difficulty with deep settings, then perfect your streak." }), _jsx("div", { className: "mt-6 flex justify-center", children: _jsx("button", { onClick: () => setShowModePrompt(true), className: "rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-white transition hover:border-white/50 hover:bg-white/20", children: "Choose game mode" }) })] }), gamePhase === 'idle' && (_jsxs("section", { className: "rounded-3xl border border-white/10 bg-slate-900/60 p-8 text-center shadow-glow", children: [_jsx("h2", { className: "text-3xl font-semibold text-white", children: "Ready to play?" }), _jsx("p", { className: "mt-3 text-slate-300", children: "Pick your favorite settings via the gear icon then jump in." }), _jsx("button", { onClick: () => startGame(), className: "mt-6 rounded-full bg-blue-500 px-8 py-3 text-lg font-semibold text-white shadow-lg shadow-blue-500/30 transition hover:bg-blue-400", children: "Start challenge" })] })), gamePhase !== 'idle' && (_jsxs("section", { className: "grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]", children: [_jsxs("div", { className: "flex flex-col gap-4 rounded-3xl border border-white/10 bg-slate-900/60 p-6 shadow-glow", children: [_jsxs("div", { className: "grid gap-3 sm:grid-cols-3", children: [_jsx(Metric, { label: "Progress", value: `${Math.round(progressPercent)}%`, footer: `${score}/${totalTargets} ${unitLabel}`, accent: "bg-blue-500" }), _jsx(Metric, { label: timeLabel, value: timeDisplay, footer: timeFooter, accent: "bg-emerald-500" }), _jsx(Metric, { label: "Streak", value: `${streak}`, footer: `Best ${bestStreak}`, accent: "bg-purple-500" })] }), _jsxs("div", { className: "rounded-2xl border border-white/5 bg-white/5 px-4 py-3 text-sm text-slate-200", children: [_jsxs("div", { className: "flex items-center justify-between text-xs uppercase tracking-[0.3em] text-slate-400", children: [_jsx("span", { children: "Current target" }), _jsxs("span", { children: ["Mistakes left: ", Math.max(mistakesRemaining, 0)] })] }), _jsx("p", { className: "mt-2 text-3xl font-semibold text-white", children: currentTarget?.prompt ?? '—' }), settings.showHints && currentTarget && (_jsxs("p", { className: "text-sm text-blue-200/80", children: [currentTarget.primaryHint ?? '—', currentTarget.secondaryHint ? ` · ${currentTarget.secondaryHint}` : ''] }))] }), feedback && (_jsx("div", { className: clsx('rounded-2xl border px-4 py-3 text-sm font-semibold', feedback.type === 'correct' && 'border-emerald-400/60 bg-emerald-500/10 text-emerald-100', feedback.type === 'incorrect' && 'border-rose-400/60 bg-rose-500/10 text-rose-100', feedback.type === 'timeout' && 'border-amber-400/60 bg-amber-500/10 text-amber-100', feedback.type === 'complete' && 'border-sky-400/60 bg-sky-500/10 text-sky-100'), children: feedback.message })), _jsxs("div", { className: "rounded-2xl border border-white/5 bg-white/5 p-4", children: [_jsx("p", { className: "text-xs uppercase tracking-[0.3em] text-slate-400", children: "Progress" }), _jsx("div", { className: "mt-3 h-3 w-full overflow-hidden rounded-full bg-slate-800", children: _jsx("div", { className: "h-full rounded-full bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400", style: { width: `${progressPercent}%` } }) })] }), _jsxs("div", { className: "mt-auto flex flex-wrap gap-3", children: [_jsx("button", { onClick: handleReset, className: "flex-1 rounded-xl border border-white/10 px-4 py-2 text-sm font-semibold text-slate-200 transition hover:border-white/40", children: "Reset" }), gamePhase === 'finished' ? (_jsx("button", { onClick: () => startGame(), className: "flex-1 rounded-xl bg-emerald-500 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-emerald-500/30 transition hover:bg-emerald-400", children: "Play again" })) : (_jsx("button", { onClick: () => startGame(), className: "flex-1 rounded-xl bg-blue-500 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-blue-500/30 transition hover:bg-blue-400", children: "Restart" }))] })] }), _jsx("div", { className: "rounded-3xl border border-white/10 bg-slate-900/50 p-4 shadow-glow", children: _jsx(StateMap, { status: status, points: mapPoints, onSelect: handleTargetSelect, settings: settings, onStyleChange: (style) => updateSettings({ mapStyle: style }), disabled: gamePhase !== 'playing' }) })] })), gamePhase === 'finished' && (_jsxs("section", { className: "rounded-3xl border border-white/10 bg-slate-900/60 p-8 text-center shadow-glow", children: [_jsx("h2", { className: "text-3xl font-semibold text-white", children: feedback?.message }), _jsxs("p", { className: "mt-2 text-slate-300", children: ["Scored ", score, " / ", totalTargets, " ", unitLabel, " \u00B7 Best streak ", bestStreak] }), _jsxs("div", { className: "mt-4 grid gap-4 sm:grid-cols-2", children: [_jsx(SummaryTile, { title: "Accuracy", value: `${accuracyPercent}%` }), _jsx(SummaryTile, { title: timeLabel, value: timeDisplay })] })] }))] })] }));
}
function Metric({ label, value, footer, accent }) {
    return (_jsxs("div", { className: "rounded-2xl border border-white/5 bg-white/5 p-4", children: [_jsx("p", { className: "text-xs uppercase tracking-[0.3em] text-slate-400", children: label }), _jsx("p", { className: "mt-2 text-3xl font-semibold text-white", children: value }), _jsxs("div", { className: "mt-3 flex items-center gap-2 text-xs text-slate-400", children: [_jsx("span", { className: clsx('inline-flex h-2 w-2 rounded-full', accent) }), footer] })] }));
}
function SummaryTile({ title, value }) {
    return (_jsxs("div", { className: "rounded-2xl border border-white/10 bg-white/5 p-4 text-left", children: [_jsx("p", { className: "text-xs uppercase tracking-[0.3em] text-slate-400", children: title }), _jsx("p", { className: "mt-2 text-3xl font-semibold text-white", children: value })] }));
}
const gameModeOptionLabels = {
    countdown: { label: 'Countdown', detail: 'Beat the timer before it hits zero.' },
    stopwatch: { label: 'Stopwatch', detail: 'Race your PB with no cap.' },
    practice: { label: 'Practice', detail: 'Untimed study session.' },
};
function ModePrompt({ open, questionSets, selectedQuestionSet, onSelectQuestionSet, selectedGameMode, onSelectGameMode, onStart, onClose, resumeSummary, onResume, }) {
    if (!open)
        return null;
    return (_jsxs("div", { className: "fixed inset-0 z-50 flex items-center justify-center px-3 sm:px-6", children: [_jsx("div", { className: "absolute inset-0 bg-slate-950/80 backdrop-blur-modal" }), _jsxs("div", { className: "relative z-10 flex w-full max-w-4xl flex-col gap-6 rounded-3xl border border-white/10 bg-slate-900/95 p-6 text-slate-100 shadow-2xl shadow-blue-500/20", children: [_jsxs("div", { className: "flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between", children: [_jsxs("div", { children: [_jsx("p", { className: "text-xs uppercase tracking-widest text-blue-300", children: "Quick launch" }), _jsx("h2", { className: "text-3xl font-semibold text-white", children: "Choose your mode" })] }), _jsx("button", { onClick: onClose, className: "rounded-full border border-white/15 px-4 py-2 text-sm font-semibold text-slate-200 transition hover:border-white/40 hover:text-white", children: "Maybe later" })] }), resumeSummary && onResume && (_jsx("div", { className: "rounded-2xl border border-emerald-400/40 bg-emerald-500/10 p-4", children: _jsxs("div", { className: "flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between", children: [_jsxs("div", { children: [_jsx("p", { className: "text-sm uppercase tracking-[0.3em] text-emerald-200", children: "Resume saved run" }), _jsx("p", { className: "mt-1 text-lg font-semibold text-white", children: resumeSummary.label }), _jsx("p", { className: "text-sm text-emerald-100/80", children: resumeSummary.detail })] }), _jsxs("div", { className: "flex flex-1 flex-col gap-1 text-xs uppercase tracking-[0.25em] text-emerald-100/80 sm:flex-row sm:items-center sm:justify-end sm:gap-4", children: [_jsxs("span", { children: [resumeSummary.progress, "% complete"] }), _jsxs("span", { children: [resumeSummary.timeLabel, ": ", resumeSummary.timeValue] })] }), _jsx("button", { onClick: onResume, className: "rounded-full bg-emerald-500 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-emerald-500/30 transition hover:bg-emerald-400", children: "Resume" })] }) })), _jsxs("div", { className: "grid gap-6 lg:grid-cols-2", children: [_jsxs("section", { className: "rounded-2xl border border-white/5 bg-white/5 p-4", children: [_jsx("p", { className: "text-xs uppercase tracking-widest text-slate-400", children: "Game mode" }), _jsx("div", { className: "mt-3 grid gap-2 sm:grid-cols-3", children: Object.entries(gameModeOptionLabels).map(([mode, meta]) => (_jsxs("button", { onClick: () => onSelectGameMode(mode), className: clsx('rounded-xl border px-3 py-3 text-left text-sm transition', selectedGameMode === mode
                                                ? 'border-blue-400 bg-blue-500/10 text-white'
                                                : 'border-white/10 text-slate-200 hover:border-white/30'), children: [_jsx("p", { className: "font-semibold", children: meta.label }), _jsx("p", { className: "text-xs text-slate-400", children: meta.detail })] }, mode))) })] }), _jsxs("section", { className: "rounded-2xl border border-white/5 bg-white/5 p-4", children: [_jsx("p", { className: "text-xs uppercase tracking-widest text-slate-400", children: "Challenge" }), _jsx("div", { className: "mt-3 grid max-h-64 gap-2 overflow-y-auto pr-1", children: questionSets.map((set) => (_jsxs("button", { onClick: () => onSelectQuestionSet(set.id), className: clsx('rounded-xl border px-3 py-3 text-left text-sm transition', selectedQuestionSet === set.id
                                                ? 'border-indigo-400 bg-indigo-500/10 text-white'
                                                : 'border-white/10 text-slate-200 hover:border-white/30'), children: [_jsx("p", { className: "font-semibold", children: set.label }), _jsx("p", { className: "text-xs text-slate-400", children: set.description })] }, set.id))) })] })] }), _jsx("div", { className: "flex flex-col gap-3 sm:flex-row sm:justify-end", children: _jsx("button", { onClick: onStart, className: "rounded-full bg-blue-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/30 transition hover:bg-blue-400", children: "Start selected mode" }) })] })] }));
}
function shuffle(list, seed) {
    const arr = [...list];
    const random = mulberry32(seed);
    for (let i = arr.length - 1; i > 0; i -= 1) {
        const j = Math.floor(random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}
function mulberry32(seed) {
    return () => {
        let t = seed += 0x6d2b79f5;
        t = Math.imul(t ^ (t >>> 15), t | 1);
        t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}
