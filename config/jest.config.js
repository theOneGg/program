const nextJest = require('next/jest')

const createJestConfig = nextJest({
  dir: './frontend',
})

const customJestConfig = {
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
  testEnvironment: 'jest-environment-jsdom',
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/src/$1',
    '\\.(css|less|scss|sass)$': 'identity-obj-proxy',
    '^@ant-design/charts$': '<rootDir>/src/pages/admin/payment/__mocks__/@ant-design/charts.tsx'
  },
  transformIgnorePatterns: [
    '/node_modules/(?!(@ant-design|@antv|d3|internmap|delaunator|robust-predicates)/)',
  ],
  testEnvironmentOptions: {
    customExportConditions: [''],
  }
}

module.exports = createJestConfig(customJestConfig)


