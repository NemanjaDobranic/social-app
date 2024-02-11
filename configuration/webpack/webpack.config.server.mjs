import "dotenv/config";
import { join } from "path";
import nodeExternals from "webpack-node-externals";
const isDevelopment = process.env.NODE_ENV !== "production";
const CURRENT_WORKING_DIR = process.cwd();

const config = {
  mode: isDevelopment ? "development" : "production",
  entry: {
    main: "/server/index.ts",
  },
  externalsPresets: { node: true },
  externals: [nodeExternals()],
  output: {
    path: join(CURRENT_WORKING_DIR, "dist"),
    filename: "server.generated.js",
    publicPath: "/dist/",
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
              configFile: join(
                CURRENT_WORKING_DIR,
                "configuration/tsconfig/tsconfig.server.json"
              ),
              transpileOnly: true,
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
    extensions: [".js", ".ts", ".tsx"],
  },
};

export default config;
