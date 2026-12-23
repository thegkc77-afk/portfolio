// Adapted from threeui's structure-flow source bundle (SHA-256 verified).
// Upstream this file dispatches thirteen variants; only structure-flow ships here,
// so the sibling lazy imports (files that are not part of the bundle) are dropped.
import { lazy, Suspense } from "react";

import "../threeui.css";
import type { StructureFlowBackgroundProps } from "./StructureFlowBackground";

export type StructureFlowCollectionProps = StructureFlowBackgroundProps & { variant?: "structure-flow" };

const StructureVariant = lazy(() =>
  import("./StructureFlowBackground").then((module) => ({ default: module.StructureFlowBackground })),
);

const FALLBACK = <div className="threeui-background" style={{ background: "#050607" }} />;

export function StructureFlowCollection(props: StructureFlowCollectionProps) {
  const { variant: _variant, ...variantProps } = props;
  return <Suspense fallback={FALLBACK}><StructureVariant {...variantProps} /></Suspense>;
}
