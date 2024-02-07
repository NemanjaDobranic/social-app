import { Configuration, HotModuleReplacementPlugin } from "webpack";
import { resolve } from "path";
import ReactRefreshPlugin from "@pmmmwh/react-refresh-webpack-plugin";
import ForkTsCheckerWebpackPlugin from "fork-ts-checker-webpack-plugin";
import HtmlWebpackPlugin from "html-webpack-plugin";
import ReactRefreshTypeScript from "react-refresh-typescript";

const isDevelopment = process.env.NODE_ENV !== "production";
const config: Configuration = {
  mode: isDevelopment ? "development" : "production",
  entry: [
    "webpack-hot-middleware/client?reload=true",
    "./client/src/index.tsx",
  ],
  module: {
    rules: [
      {
        test: /\.tsx?$/,
        exclude: /node_modules/,
        use: [
          {
            loader: "ts-loader",
            options: {
              configFile: isDevelopment
                ? "tsconfig.dev.client.json"
                : "tsconfig.client.json",
              transpileOnly: true,
              ...(isDevelopment && {
                getCustomTransformers: () => ({
                  before: [ReactRefreshTypeScript()],
                }),
              }),
            },
          },
        ],
      },
      {
        test: /\.(png|svg|jpg|jpeg|gif)$/i,
        type: "asset/resource",
      },
    ],
  },
  optimization: {
    runtimeChunk: "single",
  },
  devtool: "source-map",
  resolve: {
    extensions: [".tsx", ".ts", ".js"],
  },
  output: {
    filename: "[name].js",
    path: resolve(__dirname, "dist"),
  },
  plugins: [
    isDevelopment && new ReactRefreshPlugin(),
    new ForkTsCheckerWebpackPlugin({
      typescript: {
        configFile: "tsconfig.dev.client.json",
      },
    }),
    new HtmlWebpackPlugin({
      filename: "index.html",
      template: "./client/public/index.html",
    }),
    isDevelopment && new HotModuleReplacementPlugin(),
  ].filter(Boolean),
};

export default config;
