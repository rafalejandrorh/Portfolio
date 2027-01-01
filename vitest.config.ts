import { getViteConfig } from "astro/config";

const TEST_ENV = {
  APPLICATION_VERSION: "2.0.0",
  FULL_NAME_DEVELOPER: "Test Developer",
  NAME_DEVELOPER: "Test",
  USER_LINKEDIN: "test-linkedin",
  USER_GITHUB: "test-github",
  USER_TELEGRAM: "test-telegram",
  PHONE_NUMBER: "584120000000",
  EMAIL: "test@example.com",
  GITHUB_REPOSITORY: "https://github.com/example/portfolio",
};

export default getViteConfig({
  test: {
    environment: "jsdom",
    include: ["tests/unit/**/*.test.ts"],
    setupFiles: ["tests/setup.ts"],
    env: TEST_ENV,
    coverage: {
      provider: "v8",
      reporter: ["text", "lcov"],
      reportsDirectory: "coverage",
      include: ["src/**/*.{ts,js,mjs}", "scripts/**/*.{mjs,js,ts}"],
      exclude: ["src/env.d.ts", "src/data/types.ts", "**/*.astro"],
      thresholds: {
        lines: 90,
        statements: 90,
        functions: 90,
        branches: 90,
      },
    },
  },
});
