const presets = [
  ['@babel/preset-env', {
    targets: {
      edge: '17',
      ie: '11',
      firefox: '50',
      chrome: '64',
      safari: '11.1'
    },
    useBuiltIns: "entry",
    corejs: '3',
    modules: 'commonjs'  // Changed from false to 'commonjs'
  }]
];

module.exports = {
  sourceType: 'module',  // Changed from 'unambiguous' to 'module'
  presets
};