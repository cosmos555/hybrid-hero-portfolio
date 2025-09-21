const development = require('./webpack.development');
const production = require('./webpack.production');

const path = { development, production };
module.exports = env => path[env]();
