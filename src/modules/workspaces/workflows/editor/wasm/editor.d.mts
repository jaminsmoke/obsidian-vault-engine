declare const create: (options: {
  canvas: HTMLCanvasElement;
  wasmBinary: Uint8Array;
  locateFile: (file: string) => string;
  validateLink: (source: number, target: number) => boolean;
  submitLink: (source: number, target: number) => void;
}) => Promise<{
  ccall(name: string, result: "number" | null, types: string[], values: Array<string | number>): number;
}>;

export default create;
