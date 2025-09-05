import js from '@eslint/js'
import globals from 'globals'
import { globalIgnores } from 'eslint/config'
import prettier from 'eslint-config-prettier'

export default [
  globalIgnores(['node_modules', 'dist']),
  {
    files: ['**/*.js'],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: 'module',
      globals: {
        ...globals.node,
      },
    },
    ignores: ['node_modules', 'dist'],
    rules: {
      ...js.configs.recommended.rules,
    },
    extends: [prettier],
  },
]
