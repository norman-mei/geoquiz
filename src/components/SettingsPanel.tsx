import clsx from 'clsx';
import { questionSetConfigs, type QuestionSet } from '../data/questionSets';
import type { GameSettings, MapStyle, BackgroundTheme, OrderStrategy, GameMode } from '../types';

const orderLabels: Record<OrderStrategy, string> = {
  random: 'Surprise Me',
  alphabetical: 'A → Z',
  region: 'By Region',
};

const mapStyleLabels: Record<MapStyle, string> = {
  standard: 'Regular',
  satellite: 'Satellite',
};

const modeLabels: Record<GameMode, string> = {
  countdown: 'Countdown',
  stopwatch: 'Stopwatch',
  practice: 'Practice',
};

const themeLabels: Record<BackgroundTheme, string> = {
  aurora: 'Aurora',
  midnight: 'Midnight',
  sunset: 'Sunset',
};

const questionSets = Object.values(questionSetConfigs);

export type SettingsPanelProps = {
  open: boolean;
  settings: GameSettings;
  onClose: () => void;
  onChange: (patch: Partial<GameSettings>) => void;
  onReset: () => void;
};

export function SettingsPanel({ open, settings, onClose, onChange, onReset }: SettingsPanelProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-2 sm:px-6">
      <div className="absolute inset-0 bg-slate-950/70 backdrop-blur-modal" onClick={onClose} />

      <div className="relative z-10 w-full max-w-4xl rounded-3xl border border-white/10 bg-slate-900/95 p-6 text-slate-100 shadow-2xl shadow-blue-500/20 animate-pop">
        <div className="flex flex-col gap-3 pb-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs uppercase tracking-widest text-blue-400">Control Center</p>
            <h2 className="text-3xl font-semibold">Settings</h2>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={onReset}
              className="rounded-full border border-white/10 px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-white/30 hover:text-white"
            >
              Reset
            </button>
            <button
              onClick={onClose}
              className="rounded-full bg-blue-500/90 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-blue-500/40 transition hover:bg-blue-500"
            >
              Close
            </button>
          </div>
        </div>

        <div className="grid max-h-[70vh] gap-6 overflow-y-auto pr-2 sm:grid-cols-2">
          <section className="rounded-2xl border border-white/5 bg-white/5 p-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">Gameplay</p>

            <div className="mt-4 space-y-5 text-sm">
              <div>
                <label className="text-xs font-semibold uppercase tracking-wide text-slate-400">Game Mode</label>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  {Object.entries(modeLabels).map(([mode, label]) => (
                    <button
                      key={mode}
                      onClick={() => onChange({ gameMode: mode as GameMode })}
                      className={clsx(
                        'rounded-xl border px-3 py-2 text-center text-sm font-semibold transition',
                        settings.gameMode === mode
                          ? 'border-blue-400 bg-blue-500/10 text-blue-200'
                          : 'border-white/10 hover:border-white/30'
                      )}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              {settings.gameMode === 'countdown' && (
                <div>
                  <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-widest text-slate-400">
                    <span>Countdown</span>
                    <span className="text-base text-white">{settings.countdownDuration}s</span>
                  </div>
                  <input
                    type="range"
                    min={15}
                    max={180}
                    step={5}
                    value={settings.countdownDuration}
                    onChange={(event) => onChange({ countdownDuration: Number(event.target.value) })}
                    className="mt-2 w-full accent-blue-500"
                  />
                  <div className="flex justify-between text-[10px] uppercase tracking-widest text-slate-500">
                    <span>15s</span>
                    <span>180s</span>
                  </div>
                </div>
              )}

              <div>
                <label className="text-xs font-semibold uppercase tracking-wide text-slate-400">Question set</label>
                <div className="mt-2 grid gap-2 sm:grid-cols-2">
                  {questionSets.map((set) => (
                    <button
                      key={set.id}
                      onClick={() => onChange({ questionSet: set.id as QuestionSet })}
                      className={clsx(
                        'rounded-xl border px-3 py-3 text-left text-sm transition',
                        settings.questionSet === set.id ? 'border-indigo-400 bg-indigo-500/10 text-indigo-50' : 'border-white/10 hover:border-white/30'
                      )}
                    >
                      <p className="font-semibold">{set.label}</p>
                      <p className="text-xs text-slate-400">{set.description}</p>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold uppercase tracking-widest text-slate-400">Order</label>
                <div className="mt-2 grid grid-cols-3 gap-2">
                  {Object.entries(orderLabels).map(([value, label]) => (
                    <button
                      key={value}
                      onClick={() => onChange({ orderStrategy: value as OrderStrategy })}
                      className={clsx(
                        'rounded-xl border px-2 py-2 text-center text-xs font-semibold transition',
                        settings.orderStrategy === value
                          ? 'border-emerald-400 bg-emerald-500/10 text-emerald-200'
                          : 'border-white/10 hover:border-white/30'
                      )}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="flex items-center justify-between text-xs font-semibold uppercase tracking-widest text-slate-400">
                  Mistakes Allowed
                  <span className="text-white">{settings.mistakesAllowed}</span>
                </label>
                <input
                  type="range"
                  min={1}
                  max={6}
                  step={1}
                  value={settings.mistakesAllowed}
                  onChange={(event) => onChange({ mistakesAllowed: Number(event.target.value) })}
                  className="mt-2 w-full accent-rose-500"
                />
              </div>

              <Toggle
                label="Show hints"
                description="Display abbreviations and regions for the current target"
                value={settings.showHints}
                onChange={(value) => onChange({ showHints: value })}
              />

              <Toggle
                label="Mark misses"
                description="Keep incorrect guesses tinted so you can study them"
                value={settings.markMissed}
                onChange={(value) => onChange({ markMissed: value })}
              />
            </div>
          </section>

          <section className="rounded-2xl border border-white/5 bg-white/5 p-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">Visual & Feel</p>

            <div className="mt-4 space-y-5 text-sm">
              <div>
                <label className="text-xs font-semibold uppercase tracking-widest text-slate-400">Map style</label>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  {Object.entries(mapStyleLabels).map(([value, label]) => (
                    <button
                      key={value}
                      onClick={() => onChange({ mapStyle: value as MapStyle })}
                      className={clsx(
                        'rounded-xl border px-3 py-2 text-center text-sm font-semibold transition',
                        settings.mapStyle === value
                          ? 'border-purple-400 bg-purple-500/10 text-purple-100'
                          : 'border-white/10 hover:border-white/30'
                      )}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold uppercase tracking-widest text-slate-400">Background</label>
                <div className="mt-2 grid grid-cols-3 gap-2">
                  {Object.entries(themeLabels).map(([value, label]) => (
                    <button
                      key={value}
                      onClick={() => onChange({ backgroundTheme: value as BackgroundTheme })}
                      className={clsx(
                        'rounded-xl border px-3 py-2 text-center text-xs font-semibold transition',
                        settings.backgroundTheme === value
                          ? 'border-orange-300 bg-orange-500/10 text-orange-100'
                          : 'border-white/10 hover:border-white/30'
                      )}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <Toggle
                label="High contrast"
                description="Boost edge contrast for better legibility"
                value={settings.highContrast}
                onChange={(value) => onChange({ highContrast: value })}
              />

              <Toggle
                label="Reduce motion"
                description="Turn off most animated flourishes"
                value={settings.reduceMotion}
                onChange={(value) => onChange({ reduceMotion: value })}
              />
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

type ToggleProps = {
  label: string;
  description?: string;
  value: boolean;
  onChange: (value: boolean) => void;
};

function Toggle({ label, description, value, onChange }: ToggleProps) {
  return (
    <label className="flex items-start gap-3 rounded-2xl border border-white/5 bg-white/5 p-3">
      <input
        type="checkbox"
        checked={value}
        onChange={(event) => onChange(event.target.checked)}
        className="mt-1 h-4 w-4 cursor-pointer accent-blue-400"
      />
      <span className="text-sm leading-tight">
        <span className="font-semibold text-white">{label}</span>
        {description && <p className="text-xs text-slate-400">{description}</p>}
      </span>
    </label>
  );
}
