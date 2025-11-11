export type ChinaProvince = {
    code: string;
    name: string;
    nativeName: string;
    region: string;
    capital: string;
    coordinates: [number, number];
    capitalCoordinates: [number, number];
};
export type ChinaProvinceCapital = {
    code: string;
    city: string;
    province: string;
    region: string;
    coordinates: [number, number];
};
export declare const chinaProvinces: ChinaProvince[];
export declare const chinaProvinceCapitals: ChinaProvinceCapital[];
