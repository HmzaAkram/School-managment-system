import React from "react";
import { Composition } from "remotion";
import { FPS, HEIGHT, WIDTH } from "./theme";
import { PakistanAd } from "./pakistan/PakistanAd";
import { PK_DURATION } from "./pakistan/content";

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="PakistanAd" component={PakistanAd} durationInFrames={PK_DURATION} fps={FPS} width={WIDTH} height={HEIGHT} />
  </>
);
