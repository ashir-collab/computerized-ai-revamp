import nextCoreWebVitals from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";

const eslintConfig = [
  ...nextCoreWebVitals,
  ...nextTypescript,
  {
    ignores: [".next/**", "node_modules/**", "out/**", "build/**"],
  },
  {
    rules: {
      // Hydration-mount guards (next-themes) and reduced-motion / media-query
      // detection legitimately set state from an effect. Keep visible but
      // non-blocking rather than rewrite these standard patterns.
      "react-hooks/set-state-in-effect": "warn",
    },
  },
];

export default eslintConfig;
