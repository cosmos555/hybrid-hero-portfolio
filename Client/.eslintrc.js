module.exports = {
  env: {
    browser: true,
    es2021: true,
    node: true,
  },
  extends: [
    'eslint:recommended',
    'prettier',
  ],
  plugins: ['prettier'],
  parserOptions: {
    ecmaVersion: 2021,
    sourceType: 'module',
  },
  rules: {
    // Prettier 규칙
    'prettier/prettier': 'error',

    // 기본 JavaScript 규칙
    'no-console': 'warn', // console.log 경고
    'no-unused-vars': 'warn',
    'no-undef': 'error',

    // 게임 개발 관련 허용
    'no-global-assign': 'error',
    'no-implicit-globals': 'error',

    // 클래스 네이밍 (PascalCase)
    'new-cap': ['error', {
      'newIsCap': true,
      'capIsNew': false
    }],

    // Import/Export 규칙
    'no-duplicate-imports': 'error',
  },
  globals: {
    // 게임 엔진 전역 변수
    WG: 'readonly',
    Matter: 'readonly',

    // 개발 환경 전역 변수
    __GAME_DEBUG__: 'writable',
  },
};