import path from "node:path"
import HtmlWebpackPlugin from "html-webpack-plugin"

export default {
    entry: "./src/js/index.js",

    output: {
        filename: "bundle.js"
    },

    mode: "development",

    plugins: [
        new HtmlWebpackPlugin({
            template: "./src/index.html"
        })
    ],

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
                        presets: ["@babel/preset-env"]
                    }
                }
            }
        ]
    },
    
    devServer: {
        static: {
            directory: path.resolve("dist")
        },
        port: 3000,
        open: true,
        liveReload: true
    }
}