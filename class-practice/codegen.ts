import type { CodegenConfig } from "@graphql-codegen/cli";

const config: CodegenConfig = {
  overwrite: true,
  schema: "http://main-practice.codebootcamp.co.kr/graphql",
  // documents: ["src/**/*.tsx", "src/**/*.ts"],
  documents: ["src/app/section19/19-04-search-debouncing-keywoard-typescript"],
  generates: {
    "src/commons/graphql/": {
      preset: "client",
    },
  },
};

export default config;
