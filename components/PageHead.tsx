import React from "react";
import Scene, { SceneVariant } from "./Scene";

export default function PageHead({
  title,
  kicker,
  scene,
  children,
}: {
  title: string;
  kicker?: string;
  scene: SceneVariant;
  children?: React.ReactNode;
}) {
  return (
    <div className="page-head">
      <div className="wrap page-head-text" data-intro="">
        {kicker && <p className="kicker">{kicker}</p>}
        <h1 className="h1-inner">{title}</h1>
        {children}
      </div>
      <Scene variant={scene} />
    </div>
  );
}
