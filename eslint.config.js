import js from '@eslint/js';
import prettier from 'eslint-config-prettier';
import globals from 'globals';

export default [
  {
    ignores: ['node_modules', 'dist', 'eslint.config.js', 'esbuild.config.js'],
  },
  js.configs.recommended,
  prettier,
  {
    languageOptions: {
      ecmaVersion: 2020,
      sourceType: 'module',
      globals: {
        ...globals.browser,
      },
    },
    rules: {
      'no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],
      'linebreak-style': 0,

      /* This rule will warn when it encounters a reference to an identifier that has not yet been declared. */
      'no-use-before-define': [
        'error',
        {
          variables: false,
        },
      ],

      /* Enforce require() on the top-level module scope */
      'global-require': 0,

      'max-len': [
        'error',
        {
          code: 120,
        },
      ],

      'guard-for-in': 0,
      'no-underscore-dangle': 0,
    },
  },
];
