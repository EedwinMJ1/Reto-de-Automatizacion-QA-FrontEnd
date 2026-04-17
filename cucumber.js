module.exports = {
  default: {
    require: [
      'src/step-definitions/*.js',
      'src/hooks/*.js'
    ],
    format: ['progress'],
    paths: ['src/features/*.feature']
  }
};