/**
 * @import {FlatXoConfig} from 'xo'
 */

/** @type {FlatXoConfig} */
const xoConfig = [
  {
    name: 'default',
    prettier: 'compat',
    rules: {
      'jsdoc/check-indentation': 'off',
      'jsdoc/check-line-alignment': 'off',
      'jsdoc/informative-docs': 'off',
      'jsdoc/require-asterisk-prefix': 'off',
      'max-lines': 'off',
      'prefer-arrow-callback': 'off',
      'regexp/no-super-linear-move': 'off',
      'regexp/prefer-named-capture-group': 'off',
      'require-unicode-regexp': 'off',
      'unicorn/no-break-in-nested-loop': 'off',
      'unicorn/prefer-at': 'off',
      'unicorn/prefer-continue': 'off',
      'unicorn/prefer-simple-condition-first': 'off',
      'unicorn/single-line-block-comment-style': 'off'
    },
    space: true
  },
  {ignores: ['**/*.md']},
  {
    files: ['script/**/*.js'],
    rules: {
      camelcase: 'off',
      'max-depth': 'off',
      'no-await-in-loop': 'off'
    }
  },
  {
    files: ['package.json'],
    rules: {
      'package-json/require-engines': 'off',
      'package-json/sort-files': 'off',
      'package-json/sort-properties': 'off'
    }
  }
]

export default xoConfig
