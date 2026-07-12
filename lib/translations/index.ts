import fr from "./fr";
import en from "./en";
import it from "./it";

export const translations = { fr, en, it } as const;
export type Lang = keyof typeof translations;
export type { Translations } from "./fr";
export { fr, en, it };
