import { join } from "path";
import nodeExternals from "webpack-node-externals";

const isDevelopment = process.env.NODE_ENV !== "production";
const CURRENT_WORKING_DIR = process.cwd();

const config = {
  mode: isDevelopment ? "development" : "production",
  entry: {
    main: "/server/index.ts",
  },
  externalsPresets: { node: true }, // in order to ignore built-in modules like path, fs, etc.
  externals: [nodeExternals()],
  output: {
    path: join(CURRENT_WORKING_DIR, "dist"),
    filename: "server.generated.js",
    publicPath: "/",
  },
  devServer: {
    client: { overlay: false },
    port: process.env.PORT || 7000,
  },
  module: {
    rules: [
      {
        test: /\.tsx?$/,
        use: [
          {
            loader: "ts-loader",
            options: {
              configFile: "tsconfig.server.json",
              transpileOnly: true,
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
  resolve: {
    extensions: [".js", ".ts", ".tsx"],
  },
};

export default config;
