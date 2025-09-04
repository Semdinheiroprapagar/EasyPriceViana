const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Configurações para resolver módulos
config.resolver.alias = {
  '@': './src',
  '@/components': './src/components',
  '@/screens': './src/screens',
  '@/store': './src/store',
  '@/types': './src/types',
  '@/utils': './src/utils',
  '@/lib': './src/lib',
};

// Configurações para resolver extensões de arquivo
config.resolver.sourceExts = [
  'expo.ts',
  'expo.tsx',
  'expo.js',
  'expo.jsx',
  'ts',
  'tsx',
  'js',
  'jsx',
  'json',
  'wasm',
  'svg',
];

// Configurações para assets
config.resolver.assetExts = [
  'bmp',
  'gif',
  'jpg',
  'jpeg',
  'png',
  'psd',
  'svg',
  'webp',
  'ico',
  'mp4',
  'webm',
  'mov',
  'avi',
  'mp3',
  'wav',
  'aac',
  'm4a',
  'ttf',
  'otf',
  'woff',
  'woff2',
  'eot',
];

// Configurações para transformação
config.transformer = {
  ...config.transformer,
};

// Configurações para watchman
config.watchFolders = [
  __dirname,
];

// Configurações para resolver plataformas
config.resolver.platforms = ['ios', 'android', 'native', 'web'];

module.exports = config;
