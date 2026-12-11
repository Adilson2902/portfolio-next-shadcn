const nextJest = require('next/jest')

const createJestConfig = nextJest({
  dir: './',
})

const customJestConfig = {
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
  testEnvironment: 'jest-environment-jsdom',
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/src/$1',
    // aura-ui-effects/components são ESM-only (sem export "require"); o mapper
    // permite ao resolver CJS do Jest localizar o módulo antes do jest.mock em jest.setup.js.
    '^aura-ui-effects$': '<rootDir>/node_modules/aura-ui-effects/dist/index.js',
    '^aura-ui-effects/(.*)$': '<rootDir>/node_modules/aura-ui-effects/dist/$1.js',
    '^aura-ui-components$': '<rootDir>/node_modules/aura-ui-components/dist/index.js',
    '^aura-ui-components/(.*)$': '<rootDir>/node_modules/aura-ui-components/dist/$1.js',
  },
  collectCoverageFrom: [
    'src/components/**/*.{js,jsx,ts,tsx}',
    'src/lib/**/*.{js,jsx,ts,tsx}',
    'src/app/**/*.{js,jsx,ts,tsx}',
    '!src/**/*.d.ts',
    '!src/**/*.stories.{js,jsx,ts,tsx}',
    '!src/**/*.test.{js,jsx,ts,tsx}',
    '!src/**/__tests__/**',
    '!src/**/_*.{js,jsx,ts,tsx}',
  ],
  testMatch: [
    '**/__tests__/**/*.[jt]s?(x)',
    '**/?(*.)+(spec|test).[jt]s?(x)',
  ],
}

module.exports = createJestConfig(customJestConfig)
