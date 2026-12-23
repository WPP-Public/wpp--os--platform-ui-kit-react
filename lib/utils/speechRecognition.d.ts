/**
 * The browser's speech recognition, driven as the components need it: continuous, interim results, its transcript added after the text already there.
 */
interface StartOptions {
    /** The text already in the field: the transcript goes after it. */
    baseText?: string;
    /** Each new transcript, the base text included. */
    onTranscript: (text: string) => void;
    /** Listening stopped by the browser (silence, an error), not by `stopRecognition`. */
    onStop?: (event?: unknown) => void;
}
export declare class SpeechRecognitionService {
    private recognition;
    private baseText;
    private lastEmittedText;
    private hasStopped;
    private getSpeechRecognitionAPI;
    /** Whether this browser has speech recognition. */
    get isSupported(): boolean;
    /** Prepares a recogniser in `lang`; false where the browser has none. */
    setupRecognition(lang?: string): boolean;
    startRecognition({ baseText, onTranscript, onStop }: StartOptions): void;
    stopRecognition(): void;
}
export {};
