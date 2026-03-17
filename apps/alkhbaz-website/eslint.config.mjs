import nextConfig from '@tot/eslint/next';

const config = [
  ...nextConfig,
  {
    ignores: ['.next/**', 'out/**', 'node_modules/**'],
  },
];

export default config;
