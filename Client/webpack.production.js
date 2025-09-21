const HtmlWebpackPlugin = require("html-webpack-plugin");
const CleanObsoleteChunks = require("webpack-clean-obsolete-chunks");
const UglifyJsPlugin = require("uglifyjs-webpack-plugin");
const TerserPlugin = require("terser-webpack-plugin");

const config = () => ({
  entry: {
    bundle: "./src/main.js"
  },

  output: {
    path: __dirname + "/build/script",
    filename: "[name].js"
  },
  mode: "production",
  stats: "errors-only",
  plugins: [
    new HtmlWebpackPlugin({
      // hash : true,
      filename: "../index.html",
      template: "index.html"
    }),
    new CleanObsoleteChunks()
  ],
  optimization: {
    minimize: true,
    minimizer: [
      new TerserPlugin({
        terserOptions: {
          keep_fnames: true
        }
      })
    ]
  },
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
        test: /\.tar$/,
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