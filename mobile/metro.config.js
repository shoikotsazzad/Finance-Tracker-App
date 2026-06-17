const { getDefaultConfig } = require('expo/metro-config');
const path = require('path');

const config = getDefaultConfig(__dirname);

const nodeModulesPath = path.resolve(__dirname, 'node_modules');

// Metro's NodeWatcher opens one file descriptor per watched file.
// With 36,000+ files in node_modules this crashes macOS (EMFILE).
// Blocking node_modules from the HasteMap eliminates those watchers.
// npm packages still resolve correctly via nodeModulesPaths (Node resolution
// algorithm — no HasteMap needed for regular require/import statements).
config.resolver.blockList = [
  new RegExp(
    '^' + nodeModulesPath.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\/.*$'
  ),
];

// Explicit resolution path so Metro can still find and bundle packages
config.resolver.nodeModulesPaths = [nodeModulesPath];

// Fewer workers = fewer concurrent file handles during initial scan
config.maxWorkers = 2;

module.exports = config;
