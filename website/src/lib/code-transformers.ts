import { transformerNotationWordHighlight } from "@shikijs/transformers";

export const codeTransformers = [
  {
    name: "prepare-code",
    enforce: "pre" as const,
    preprocess(code: string) {
      return code.replace(/^\/\/ @ts-nocheck[ \t]*\r?\n+/m, "").trim();
    },
  },
  transformerNotationWordHighlight(),
];
