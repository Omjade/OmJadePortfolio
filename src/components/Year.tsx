"use client";
import { useSyncExternalStore } from "react";

const never = () => () => {};
// This year, read from the visitor's clock: on 1 January the footer changes by itself, without a new release.
export default function Year() {
  return <>{useSyncExternalStore(never, () => new Date().getFullYear(), () => new Date().getFullYear())}</>;
}
