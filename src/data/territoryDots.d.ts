export type TerritoryCode = 'DC' | 'PR' | 'VI' | 'GU' | 'MP' | 'AS' | 'BK' | 'HL' | 'JV' | 'JT' | 'KG' | 'MW' | 'NZ' | 'PL' | 'WK' | 'BN' | 'SR';
export type TerritoryDot = {
    code: TerritoryCode;
    coordinates: [number, number];
};
export declare const territoryDots: TerritoryDot[];
