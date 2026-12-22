import "react";

// Lets the design markup pass CSS custom properties (e.g. "--d") in style objects.
declare module "react" {
  interface CSSProperties {
    [key: `--${string}`]: string | number | undefined;
  }
}
