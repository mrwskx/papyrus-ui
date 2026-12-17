import type { Linter } from 'eslint';

/** Keeps class strings on Papyrus tokens (ADR-0008). */
export declare function papyrus(options: {
  /** The app's CSS entry point, the file that imports `papyrus-ui/theme.css`. */
  entryPoint: string;
}): Linter.Config;
