module.exports = function(api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    plugins: [
      ['module:babel-plugin-transform-import-meta', { module: 'ES6' }]
    ],
  };
};
