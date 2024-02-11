const path = require("path");
const isDevelopment = process.env.NODE_ENV !== "production";
const nodeExternals = require("webpack-node-externals");

module.exports = {
  mode: isDevelopment ? "development" : "production",
  devServer: {
    client: { overlay: false },
  },
  entry: {
    main: "/server/index.ts",
  },
  externalsPresets: { node: true }, // in order to ignore built-in modules like path, fs, etc.
  externals: [nodeExternals()],
  output: {
    path: path.resolve(__dirname, "dist"),
    filename: "server.generated.js",
    publicPath: "/",
  },
  devServer: {
    port: process.env.PORT || 7000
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
