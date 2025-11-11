import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useRef, useState } from 'react';
import mapboxgl from 'mapbox-gl';
const SOURCE_ID = 'state-dots';
const LAYER_ID = 'state-dots-layer';
const DEFAULT_CENTER = [-30, 25];
const MAP_STYLE_LABELS = {
    standard: 'Regular',
    satellite: 'Satellite',
};
export function StateMap({ status, points, onSelect, settings, onStyleChange, disabled }) {
    const containerRef = useRef(null);
    const mapRef = useRef(null);
    const onSelectRef = useRef(onSelect);
    const disabledRef = useRef(disabled);
    const statusRef = useRef(status);
    const pointsRef = useRef(points);
    const settingsRef = useRef(settings);
    const [mapReady, setMapReady] = useState(false);
    const [prefersDarkMode, setPrefersDarkMode] = useState(() => {
        if (typeof window === 'undefined' || !window.matchMedia)
            return true;
        return window.matchMedia('(prefers-color-scheme: dark)').matches;
    });
    const mapStyle = settings.mapStyle;
    const styleUrl = getStyleUrl(mapStyle, prefersDarkMode);
    onSelectRef.current = onSelect;
    disabledRef.current = disabled;
    statusRef.current = status;
    pointsRef.current = points;
    settingsRef.current = settings;
    useEffect(() => {
        if (typeof window === 'undefined' || !window.matchMedia)
            return;
        const media = window.matchMedia('(prefers-color-scheme: dark)');
        const handler = (event) => setPrefersDarkMode(event.matches);
        media.addEventListener('change', handler);
        return () => media.removeEventListener('change', handler);
    }, []);
    useEffect(() => {
        if (!containerRef.current)
            return;
        const token = import.meta.env.VITE_MAPBOX_TOKEN ?? import.meta.env.NEXT_PUBLIC_MAPBOX_TOKEN;
        if (!token) {
            console.warn('Missing Mapbox token. Set VITE_MAPBOX_TOKEN in your env.');
            return;
        }
        mapboxgl.accessToken = token;
        const map = new mapboxgl.Map({
            container: containerRef.current,
            style: styleUrl,
            center: DEFAULT_CENTER,
            zoom: 3,
            minZoom: 1.2,
            maxZoom: 11,
            attributionControl: true,
            dragRotate: false,
            pitchWithRotate: false,
        });
        map.dragRotate.disable();
        map.touchZoomRotate.disableRotation();
        map.doubleClickZoom.disable();
        const handleStyleData = () => hideSymbolLayers(map);
        const onLoad = () => {
            hideSymbolLayers(map);
            addDotsSource(map, statusRef.current, pointsRef.current);
            addDotsLayer(map, settingsRef.current);
            fitMapToPoints(map, pointsRef.current, settingsRef.current.reduceMotion);
            setMapReady(true);
        };
        map.on('load', onLoad);
        map.on('styledata', handleStyleData);
        const clickHandler = (event) => {
            if (disabledRef.current)
                return;
            const feature = event.features?.[0];
            const code = feature?.properties?.code;
            if (code) {
                onSelectRef.current(code);
            }
        };
        map.on('click', LAYER_ID, clickHandler);
        map.on('mouseenter', LAYER_ID, () => {
            if (!disabledRef.current) {
                map.getCanvas().style.cursor = 'pointer';
            }
        });
        map.on('mouseleave', LAYER_ID, () => {
            map.getCanvas().style.cursor = '';
        });
        mapRef.current = map;
        return () => {
            setMapReady(false);
            map.off('click', LAYER_ID, clickHandler);
            map.off('load', onLoad);
            map.off('styledata', handleStyleData);
            map.remove();
            mapRef.current = null;
        };
    }, [styleUrl]);
    useEffect(() => {
        if (!mapReady)
            return;
        const map = mapRef.current;
        if (!map)
            return;
        updateDotsData(map, status, pointsRef.current);
    }, [mapReady, status]);
    useEffect(() => {
        if (!mapReady)
            return;
        const map = mapRef.current;
        if (!map)
            return;
        updateDotsData(map, statusRef.current, points);
        fitMapToPoints(map, points, settings.reduceMotion);
    }, [mapReady, points, settings.reduceMotion]);
    useEffect(() => {
        if (!mapReady)
            return;
        const map = mapRef.current;
        if (!map?.getLayer(LAYER_ID))
            return;
        map.setPaintProperty(LAYER_ID, 'circle-color', createColorExpression());
        map.setPaintProperty(LAYER_ID, 'circle-stroke-color', settings.highContrast ? '#7dd3fc' : '#0f172a');
        map.setPaintProperty(LAYER_ID, 'circle-stroke-width', settings.highContrast ? 2 : 1);
    }, [mapReady, settings.highContrast]);
    return (_jsxs("div", { className: "relative h-[520px] w-full overflow-hidden rounded-3xl border border-white/10 bg-slate-900/30 shadow-glow", children: [_jsx("div", { ref: containerRef, className: `h-full w-full transition-opacity duration-300 ${mapReady ? 'opacity-100' : 'opacity-0'}` }), onStyleChange && (_jsx("div", { className: "pointer-events-none absolute right-4 top-4 z-10 flex gap-2", children: Object.entries(MAP_STYLE_LABELS).map(([value, label]) => (_jsx("button", { type: "button", onClick: () => onStyleChange(value), className: `pointer-events-auto rounded-full border px-3 py-1 text-xs font-semibold transition ${settings.mapStyle === value ? 'border-white/60 bg-slate-900/70 text-white' : 'border-white/20 bg-slate-900/40 text-slate-200 hover:border-white/40'}`, "aria-pressed": settings.mapStyle === value, children: label }, value))) }))] }));
}
function hideSymbolLayers(map) {
    const style = map.getStyle();
    style.layers
        ?.filter((layer) => layer.type === 'symbol')
        .forEach((layer) => {
        map.setLayoutProperty(layer.id, 'visibility', 'none');
    });
}
function addDotsSource(map, status, points) {
    map.addSource(SOURCE_ID, {
        type: 'geojson',
        data: buildFeatureCollection(status, points),
    });
}
function addDotsLayer(map, settings) {
    map.addLayer({
        id: LAYER_ID,
        type: 'circle',
        source: SOURCE_ID,
        paint: {
            'circle-radius': 6,
            'circle-color': createColorExpression(),
            'circle-opacity': 0.95,
            'circle-stroke-color': settings.highContrast ? '#7dd3fc' : '#0f172a',
            'circle-stroke-width': settings.highContrast ? 2 : 1,
        },
    });
}
function updateDotsData(map, status, points) {
    const source = map.getSource(SOURCE_ID);
    if (!source)
        return;
    source.setData(buildFeatureCollection(status, points));
}
function buildFeatureCollection(status, points) {
    return {
        type: 'FeatureCollection',
        features: points.map((dot) => ({
            type: 'Feature',
            geometry: {
                type: 'Point',
                coordinates: dot.coordinates,
            },
            properties: {
                code: dot.code,
                stateStatus: (status[dot.code] ?? 'pending'),
            },
        })),
    };
}
function createColorExpression() {
    return [
        'case',
        ['==', ['get', 'stateStatus'], 'correct'],
        '#22c55e',
        ['==', ['get', 'stateStatus'], 'incorrect'],
        '#f87171',
        '#ffffff',
    ];
}
function getStyleUrl(style, prefersDark) {
    if (style === 'satellite') {
        return 'mapbox://styles/mapbox/satellite-streets-v12';
    }
    return prefersDark ? 'mapbox://styles/mapbox/dark-v11' : 'mapbox://styles/mapbox/light-v11';
}
function fitMapToPoints(map, points, reduceMotion) {
    if (!points.length)
        return;
    const bounds = points.reduce((acc, point) => {
        if (!acc) {
            return new mapboxgl.LngLatBounds(point.coordinates, point.coordinates);
        }
        return acc.extend(point.coordinates);
    }, null);
    if (!bounds)
        return;
    map.fitBounds(bounds, {
        padding: 40,
        duration: reduceMotion ? 0 : 800,
        easing: (t) => t,
    });
}
