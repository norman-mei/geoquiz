import type { GameSettings } from '../types';
type MapPoint = {
    code: string;
    coordinates: [number, number];
};
type StateMapProps = {
    status: StateStatusMap;
    points: MapPoint[];
    onSelect: (code: string) => void;
    settings: GameSettings;
    onStyleChange?: (style: GameSettings['mapStyle']) => void;
    disabled?: boolean;
};
type StateStatusMap = Partial<Record<string, 'correct' | 'incorrect'>>;
export declare function StateMap({ status, points, onSelect, settings, onStyleChange, disabled }: StateMapProps): import("react/jsx-runtime").JSX.Element;
export {};
