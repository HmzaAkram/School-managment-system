import { Config } from "@remotion/cli/config";

Config.setEntryPoint("src/index.ts");
Config.setVideoImageFormat("jpeg");
Config.setJpegQuality(92);
Config.setOverwriteOutput(true);
// H.264 at high quality: plays everywhere (WhatsApp, YouTube, CapCut, phones).
Config.setCodec("h264");
Config.setCrf(18);
