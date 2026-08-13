module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    [
      'module-resolver',
      {
        root: ['./src'],
        extensions: ['.ts', '.tsx', '.js', '.jsx', '.json'],
        alias: {
          '@app': './src/app',
          '@config': './src/config',
          '@modules': './src/modules',
          '@navigation': './src/navigation',
          '@services': './src/services',
          '@shared': './src/shared',
          '@theme': './src/theme',
        },
      },
    ],
  ],
};
