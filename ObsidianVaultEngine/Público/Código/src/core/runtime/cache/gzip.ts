type NodeZlib = {
  gzipSync: (data: Uint8Array) => Uint8Array;
  gunzipSync: (data: Uint8Array) => Uint8Array;
};

function getZlib(): NodeZlib | null {
  try {
    const nodeRequire = (window as unknown as { require?: (id: string) => unknown }).require;
    const zlib = nodeRequire?.("zlib") as NodeZlib | undefined;
    if (
      zlib &&
      typeof zlib.gzipSync === "function" &&
      typeof zlib.gunzipSync === "function"
    ) {
      return zlib;
    }
  } catch {
    // Sin zlib: se usa el JSON plano.
  }
  return null;
}

export function gzipText(value: string): ArrayBuffer | null {
  const zlib = getZlib();
  if (!zlib) return null;
  try {
    const bytes = zlib.gzipSync(new TextEncoder().encode(value));
    return bytes.buffer.slice(
      bytes.byteOffset,
      bytes.byteOffset + bytes.byteLength,
    ) as ArrayBuffer;
  } catch {
    return null;
  }
}

export function gunzipText(data: ArrayBuffer): string | null {
  const zlib = getZlib();
  if (!zlib) return null;
  try {
    return new TextDecoder().decode(zlib.gunzipSync(new Uint8Array(data)));
  } catch {
    return null;
  }
}
