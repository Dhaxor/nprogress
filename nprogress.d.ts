// Type definitions for nprogress
// https://github.com/Dhaxor/nprogress
//
// nprogress was created by Rico Sta. Cruz (https://github.com/rstacruz).
// This is the community-maintained fork of the library.

export interface NProgressOptions {
  /**
   * Minimum percentage used upon starting.
   * @default 0.08
   */
  minimum?: number;

  /**
   * CSS easing to use for the bar animation.
   * @default 'linear'
   */
  easing?: string;

  /**
   * CSS positioning strategy: 'translate3d', 'translate' or 'margin'.
   * Detected automatically when left empty.
   */
  positionUsing?: string;

  /**
   * Animation speed, in milliseconds.
   * @default 200
   */
  speed?: number;

  /**
   * Automatically increment the progress bar.
   * @default true
   */
  trickle?: boolean;

  /**
   * How often to trickle, in milliseconds.
   * @default 200
   */
  trickleSpeed?: number;

  /**
   * Show the spinning icon in the corner.
   * @default true
   */
  showSpinner?: boolean;

  /** Selector used to find the bar element inside the template. */
  barSelector?: string;

  /** Selector used to find the spinner element inside the template. */
  spinnerSelector?: string;

  /**
   * Selector or element for the container the bar is attached to.
   * @default 'body'
   */
  parent?: string | HTMLElement;

  /** HTML markup for the bar. */
  template?: string;

  /**
   * Milliseconds to wait before showing the bar. If `done()` is called
   * within the delay, the bar is never shown at all — handy for avoiding
   * a flash of the bar on fast loads.
   * @default 0
   */
  delay?: number;

  /**
   * Animate the bar right-to-left, for right-to-left (RTL) languages.
   * @default false
   */
  rtl?: boolean;
}

export interface NProgressSettings extends Required<NProgressOptions> {
  [key: string]: unknown;
}

export interface NProgressStatic {
  /** Current version of the library. */
  version: string;

  /** Current progress status (`0..1`), or `null` when idle. */
  status: number | null;

  /** Current settings; prefer `configure()` to change them. */
  settings: NProgressSettings;

  /** Updates configuration with the given options. */
  configure(options: NProgressOptions): NProgressStatic;

  /** Shows the progress bar. */
  start(): NProgressStatic;

  /**
   * Hides the progress bar. Pass `true` to show (and complete) it even if
   * it was never started.
   */
  done(force?: boolean): NProgressStatic;

  /** Sets the progress to a percentage between `0..1`. */
  set(n: number): NProgressStatic;

  /** Increments by the given amount, or a random amount if omitted. */
  inc(amount?: number): NProgressStatic;

  /** Increments by a random amount. */
  trickle(): NProgressStatic;

  /** Removes the progress bar from the DOM. */
  remove(): NProgressStatic;

  /** Returns true if the progress bar is currently in the DOM. */
  isRendered(): boolean;

  /** Returns true if the progress bar has been started. */
  isStarted(): boolean;

  /** Returns the best supported CSS positioning strategy. */
  getPositioningCSS(): 'translate3d' | 'translate' | 'margin';

  /** Tracks jQuery promise objects, completing the bar when all settle. */
  promise($promise?: any): NProgressStatic;
}

declare const NProgress: NProgressStatic;

export = NProgress;
