import { Configuration, HotModuleReplacementPlugin } from "webpack";
import { join } from "path";
import ReactRefreshPlugin from "@pmmmwh/react-refresh-webpack-plugin";
import ForkTsCheckerWebpackPlugin from "fork-ts-checker-webpack-plugin";
import ReactRefreshTypeScript from "react-refresh-typescript";
import NodePolyfillPlugin from "node-polyfill-webpack-plugin";

const CURRENT_WORKING_DIR = process.cwd();

const isDevelopment = process.env.NODE_ENV !== "production";
const config: Configuration = {
  mode: isDevelopment ? "development" : "production",
  entry: [
    "webpack-hot-middleware/client?reload=true",
    join(CURRENT_WORKING_DIR, "client/src/index.tsx"),
  ],
  output: {
    path: join(CURRENT_WORKING_DIR, "/dist"),
    filename: "bundle.js",
    publicPath: "/dist/",
  },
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
                ? join(
                    CURRENT_WORKING_DIR,
                    "configuration/tsconfig/tsconfig.dev.client.json"
                  )
                : join(
                    CURRENT_WORKING_DIR,
                    "configuration/tsconfig/tsconfig.client.json"
                  ),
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
        test: /\.(png|svg|jpg|jpeg|gif|ico)$/i,
        type: "asset/resource",
        generator: {
          filename: "images/[hash][ext][query]",
        },
      },
    ],
  },
  resolve: {
    extensions: [".tsx", ".ts", ".js"],
  },
  plugins: [
    isDevelopment && new ReactRefreshPlugin(),
    new ForkTsCheckerWebpackPlugin({
      typescript: {
        configFile: join(
          CURRENT_WORKING_DIR,
          "configuration/tsconfig/tsconfig.dev.client.json"
        ),
      },
    }),
    isDevelopment && new HotModuleReplacementPlugin(),
    new NodePolyfillPlugin(),
  ].filter(Boolean),
  devtool: isDevelopment ? "cheap-module-source-map" : false,
};

export default config;
