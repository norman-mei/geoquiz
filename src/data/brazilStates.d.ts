export type BrazilState = {
    code: string;
    name: string;
    nativeName: string;
    region: string;
    capital: string;
    coordinates: [number, number];
    capitalCoordinates: [number, number];
};
export type BrazilStateCapital = {
    code: string;
    city: string;
    state: string;
    region: string;
    coordinates: [number, number];
};
export declare const brazilStates: BrazilState[];
export declare const brazilStateCapitals: BrazilStateCapital[];
