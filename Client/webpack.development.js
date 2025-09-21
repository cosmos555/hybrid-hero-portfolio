var HtmlWebpackPlugin = require("html-webpack-plugin");
var CleanObsoleteChunks = require("webpack-clean-obsolete-chunks");
const UglifyJsPlugin = require("uglifyjs-webpack-plugin");

const config = () => ({
  entry: {
    bundle: "./src/main.js"
  },
  output: {
    path: __dirname + "/build/script",
    filename: "[name].[chunkhash].js"
  },
  mode: "development",
  devtool: "inline-source-map",
  stats: "errors-only",
  plugins: [
    new HtmlWebpackPlugin({
      // hash : true,
      filename: "../index.html",
      template: "index.html"
    }),
    new CleanObsoleteChunks()
  ],
  module: {
    rules: [
      {
        test: /\.js$/,
        exclude: [/node_modules/, /webgame.js/],
        use: {
          loader: "babel-loader",
          query: { compact: false }
        }
      },
      {
        test: /\.tar$/i,
        include: /\bcompress\b/,
        use: [
          {
            loader: "file-loader",
            options: {
              name: "../[path][name].[ext]"
            }
          }
        ]
      },
      {
        test: /\.(json|png|jp?g|gif|json|moc3|mp3|wav|woff|woff2|fnt|)$/i,
        exclude: [/\bcompress\b/, /\.tar$/],
        use: [
          {
            loader: "file-loader",
            options: {
              name: "../[path][name].[ext]"
            }
          }
        ]
      }
    ]
  },
  node: {
    fs: "empty"
 }
});

module.exports = config;