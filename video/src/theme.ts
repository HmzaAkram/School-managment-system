import { loadFont as loadSora } from "@remotion/google-fonts/Sora";
import { loadFont as loadDMSans } from "@remotion/google-fonts/DMSans";
import { loadFont as loadNastaliq } from "@remotion/google-fonts/NotoNastaliqUrdu";

// Same fonts and colours as the Skoolms website, so the ad feels like the product.
export const fonts = {
  heading: loadSora("normal", { weights: ["400", "600", "700", "800"], subsets: ["latin"] }).fontFamily,
  body: loadDMSans("normal", { weights: ["400", "500", "700"], subsets: ["latin"] }).fontFamily,
  urdu: loadNastaliq("normal", { weights: ["400", "700"], subsets: ["arabic"] }).fontFamily,
  logo: "Georgia, 'Times New Roman', serif",
};

export const colors = {
  ink: "#23201B",
  text: "#2D2823",
  muted: "#8C847B",
  cream: "#FDFBF7",
  creamDeep: "#F9F3E5",
  border: "#EBE5D9",
  gold: "#D4A843",
  goldDeep: "#C4993C",
  goldDark: "#996B1E",
  dark: "#1A1A1A",
  darkWarm: "#24221D",
  red: "#DC2626",
  redSoft: "#FDECEC",
  wa: "#25D366",
  waHeader: "#075E54",
  waChat: "#ECE5DD",
  white: "#FFFFFF",
};

export const FPS = 30;
export const WIDTH = 1920;
export const HEIGHT = 1080;
