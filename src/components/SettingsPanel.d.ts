import type { GameSettings } from '../types';
export type SettingsPanelProps = {
    open: boolean;
    settings: GameSettings;
    onClose: () => void;
    onChange: (patch: Partial<GameSettings>) => void;
    onReset: () => void;
};
export declare function SettingsPanel({ open, settings, onClose, onChange, onReset }: SettingsPanelProps): import("react/jsx-runtime").JSX.Element | null;
