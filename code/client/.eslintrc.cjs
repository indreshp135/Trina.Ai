module.exports = {
  extends: ['mantine', 'prettier'],
  plugins: ['prettier'],
  parserOptions: {
    project: './tsconfig.json',
  },
  rules: {
    'react/react-in-jsx-scope': 'off',
    'import/extensions': 'off',
    'no-console': 'warn',
    indent: [
      'error',
      2,
      {
        SwitchCase: 1,
      },
    ],
    'import/no-extraneous-dependencies': [
      'error',
      {
        devDependencies: true,
      },
    ],
    'linebreak-style': ['error', 'unix'],
    'eol-last': ['error', 'unix'],
    'import/prefer-default-export': 'off',
    'no-nested-ternary': 'off',
    'react/jsx-props-no-spreading': 'off',
    'no-multiple-empty-lines': ['error', { max: 1, maxEOF: 1 }],
    'react-refresh/only-export-components': 'off',
    'object-curly-spacing': ['error', 'always'],
    'prettier/prettier': 'error',
  },
};
