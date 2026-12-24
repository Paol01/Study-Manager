import js from '@eslint/js'
import globals from 'globals'

export default [
  { ignores: ['dist/', 'node_modules/', '.agent/', '.claude/', 'obsidian-plugin/'] },
  js.configs.recommended,
  {
    // i catch vuoti sono voluti (localStorage non disponibile)
    rules: { 'no-empty': ['error', { allowEmptyCatch: true }] },
  },
  {
    files: ['src/**/*.js'],
    languageOptions: { globals: globals.browser },
  },
  {
    files: ['public/sw.js'],
    languageOptions: { globals: globals.serviceworker },
  },
  {
    files: ['*.config.js'],
    languageOptions: { globals: globals.node },
  },
]
