module.exports = function (conf) {
  conf.addPassthroughCopy('./src/assets');
  conf.addPassthroughCopy('./src/styles');

  return {
    dir: {
      input: './src'
    },
    htmlTemplateEngine: 'njk'
  }
}
