const { getDefaultConfig } = require('expo/metro-config');
const path = require('path');

const config = getDefaultConfig(__dirname);

// Exclude everything inside node_modules from the file-change watcher.
// Metro still resolves packages from there — it just won't open 36k file watchers.
config.resolver.blockList = [
  new RegExp(
    `^${path.resolve(__dirname, 'node_modules').replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\/\\..*`
  ),
];

// Limit parallel workers → fewer simultaneous file handles
config.maxWorkers = 2;

module.exports = config;
