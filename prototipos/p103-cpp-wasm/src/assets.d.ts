declare module "*.workflow" {
  const source: string;
  export default source;
}

declare module "*.mjs" {
  const create: (options: {
    canvas: HTMLCanvasElement;
    validateLink: (source: number, target: number) => boolean;
    submitLink: (source: number, target: number) => void;
  }) => Promise<{
    ccall(name: string, result: "number" | null, types: string[], values: Array<string | number>): number;
  }>;
  export default create;
}
