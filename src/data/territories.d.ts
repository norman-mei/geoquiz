import { type TerritoryCode } from './territoryDots';
export type Territory = {
    code: TerritoryCode;
    name: string;
    region: string;
    abbreviation: string;
    capital?: string;
    coordinates: [number, number];
    category: 'Federal District' | 'Caribbean' | 'Pacific';
};
export declare const bonusTerritories: Territory[];
export declare const inhabitedTerritories: Territory[];
