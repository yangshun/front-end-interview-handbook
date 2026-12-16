import { defineConfig } from 'vite-plus';

const generatedIgnores = [
  'website/.docusaurus/**',
  'website/build/**',
  'dist/**',
  'coverage/**',
];

export default defineConfig({
  staged: {
    '*': 'vp check --fix',
  },
  lint: {
    ignorePatterns: generatedIgnores,
    overrides: [
      {
        files: ['website/src/**/*.{js,jsx,ts,tsx}'],
        plugins: ['unicorn', 'typescript', 'oxc', 'react'],
        rules: {
          'react/forbid-elements': [
            'error',
            {
              forbid: [
                {
                  element: 'a',
                  message:
                    'Use @docusaurus/Link so external links open in a new tab.',
                },
              ],
            },
          ],
        },
      },
    ],
    options: {
      typeAware: false,
      typeCheck: false,
    },
  },
  fmt: {
    bracketSameLine: true,
    printWidth: 80,
    proseWrap: 'never',
    singleQuote: true,
    trailingComma: 'all',
    sortPackageJson: false,
    ignorePatterns: generatedIgnores,
  },
  test: {
    passWithNoTests: true,
  },
  run: {
    tasks: {
      dev: {
        command: 'vp run website#dev',
        cache: false,
      },
      start: {
        command: 'vp run website#start',
        cache: false,
      },
      build: {
        command: 'vp run website#build',
      },
      deploy: {
        command: 'vp run website#deploy',
        dependsOn: ['build'],
        cache: false,
      },
    },
  },
});
