import Lenis from "@studio-freight/lenis";
let instance: Lenis | null = null;
export const setLenisInstance = (l: Lenis) => { instance = l; };
export const getLenis = (): Lenis | null => instance;
