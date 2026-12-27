export type LilyPondFormat = 'svg' | 'pdf' | 'png' | 'ps' | 'eps' | 'midi'
export type LilyPondBackend = 'svg' | 'cairo'
export type RuntimeAssets = readonly (readonly [path: string, bytes: Uint8Array])[]

export interface CompileOptions {
  /** From `loadRuntime`; load once and reuse across compiles. */
  readonly assets?: RuntimeAssets
  /** From `loadWasm`; compile once and reuse across compiles. */
  readonly wasmModule?: WebAssembly.Module
  /** Extra files visible to `\include`, keyed by relative path. */
  readonly files?: Readonly<Record<string, Uint8Array | string>>
  /** Extra fonts (.otf, .ttf, .ttc, …), keyed by file name. Scores use them by family name,
   *  as they would system fonts, e.g. `\paper { property-defaults.fonts.serif = "Caladea" }`. */
  readonly fonts?: Readonly<Record<string, Uint8Array>>
  /** Virtual directories from `files` to search for `\include` files, in order. */
  readonly includePaths?: readonly string[]
  /** The name the source is compiled under. Affects `\include` resolution and log messages;
   *  output files are always named `score.*` regardless. */
  readonly filename?: string
  /** One format or several. MIDI is written whenever the score has a \midi block; 'midi'
   *  alone skips engraving. SVG on its own uses LilyPond's SVG backend unless `backend` says
   *  otherwise, everything else Cairo.
   *  EPS must be requested alone: LilyPond then writes one file per system. */
  readonly format?: LilyPondFormat | readonly LilyPondFormat[]
  /** What draws SVG on its own. 'cairo' is several times faster on real scores, but its files
   *  are larger and can't link notes to the source. Default: 'svg'. */
  readonly backend?: LilyPondBackend
  /** Dots per inch for PNG output, 10 to 1200 (LilyPond's default is 101). */
  readonly resolution?: number
  /** A file from `files` passed as `-dinclude-settings`. */
  readonly includeSettings?: string
  readonly onLog?: (text: string) => void
}

export interface CompileResult {
  readonly exitCode: number
  readonly logs: readonly string[]
  readonly files: Readonly<Record<string, Uint8Array>>
}

/** Callback for creating progress bars */
export type DownloadProgressCallback = (loadedBytes: number, totalBytes: number) => void

export function loadRuntime(
  bytes?: ArrayBuffer | Uint8Array,
  options?: { readonly onProgress?: DownloadProgressCallback },
): Promise<RuntimeAssets>
export function loadWasm(options?: {
  readonly onProgress?: DownloadProgressCallback
}): Promise<WebAssembly.Module>
export function compile(source: string, options?: CompileOptions): Promise<CompileResult>
