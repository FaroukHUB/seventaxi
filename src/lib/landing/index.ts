export * from "./types";
import { LANDING } from "./pages";
export { LANDING };
export const getLanding = (slug: string) => LANDING.find((p) => p.slug === slug);
