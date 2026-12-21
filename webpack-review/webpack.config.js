import path from "node:path"
import HtmlWebpackPlugin from "html-webpack-plugin"

export default {
    entry: "./src/main.js",

    output: {
        filename: "bundle.js",
        path: path.resolve("dist"),
        clean: true
    },

    module: {
        rules: [
            {
                test: /\.css$/,
                use: ["style-loader", "css-loader"]
            },
            {
                test: /\.js$/,
                exclude: /node_modules/,
                use: {
                    loader: "babel-loader",
                    options: {
                        presets: [
                            [
                                "@babel/preset-env",
                                {
                                    targets: {
                                        chrome: "40"
                                    }
                                }
                            ]
                        ]
                    }
                }
            }
        ]
    },

    plugins: [
        new HtmlWebpackPlugin({
            template: "./src/index.html",
            filename: "index.html"
        })
    ],

    devServer: {
        port: 8080,
        open: true,
        hot: true,
        liveReload: true
    }
}