export type MexicoState = {
    code: string;
    name: string;
    nativeName: string;
    region: string;
    capital: string;
    coordinates: [number, number];
    capitalCoordinates: [number, number];
};
export type MexicoStateCapital = {
    code: string;
    city: string;
    state: string;
    region: string;
    coordinates: [number, number];
};
export declare const mexicoStates: MexicoState[];
export declare const mexicoStateCapitals: MexicoStateCapital[];
