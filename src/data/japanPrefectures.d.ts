export type JapanPrefecture = {
    code: string;
    name: string;
    nativeName: string;
    region: string;
    capital: string;
    coordinates: [number, number];
    capitalCoordinates: [number, number];
};
export type JapanPrefectureCapital = {
    code: string;
    city: string;
    prefecture: string;
    region: string;
    coordinates: [number, number];
};
export declare const japanPrefectures: JapanPrefecture[];
export declare const japanPrefectureCapitals: JapanPrefectureCapital[];
