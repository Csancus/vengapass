import { Bricolage_Grotesque, Inter } from "next/font/google";

// Cyrillic for the Russian pages (Bricolage has no Cyrillic: headings fall back per glyph).
export const inter = Inter({ variable: "--font-inter", subsets: ["latin", "cyrillic"] });
export const bricolage = Bricolage_Grotesque({ variable: "--font-bricolage", subsets: ["latin"] });
