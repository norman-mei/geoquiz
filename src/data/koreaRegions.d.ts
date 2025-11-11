export type KoreaProvince = {
    code: string;
    name: string;
    nativeName: string;
    region: string;
    capital: string;
    coordinates: [number, number];
    capitalCoordinates: [number, number];
};
export type KoreaProvinceCapital = {
    code: string;
    city: string;
    province: string;
    region: string;
    coordinates: [number, number];
};
export declare const koreaProvinces: KoreaProvince[];
export declare const koreaProvinceCapitals: KoreaProvinceCapital[];
