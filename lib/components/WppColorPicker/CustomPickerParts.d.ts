/** The hue, 0 to 360, over a rainbow bar. */
export declare function HueSlider({ hue, label, onChange }: {
    hue: number;
    label: string;
    onChange: (hue: number) => void;
}): import("react").JSX.Element;
/** The opacity, 0 to 100 %, over the colour fading in on a checkerboard. */
export declare function OpacitySlider({ hexColor, opacity, label, onChange }: {
    hexColor: string;
    opacity: number;
    label: string;
    onChange: (opacity: number) => void;
}): import("react").JSX.Element;
/**
 * Saturation across and brightness up, for the hue: the arrow keys
 * move the marker, left and right saturation, up and down brightness.
 */
export declare function SaturationArea({ hue, saturation, value, texts, onChange, }: {
    hue: number;
    saturation: number;
    value: number;
    texts: {
        label: string;
        valueText: (saturation: number, brightness: number) => string;
    };
    onChange: (saturation: number, value: number) => void;
}): import("react").JSX.Element;
