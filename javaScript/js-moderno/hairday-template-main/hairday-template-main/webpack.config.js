const path = require("path")

module.exports = {
    target: "web",
    mode: "development",

    entry: path.resolve(__dirname, "src", "main.js"),
    output: {
        filename: "main.js",
        path: path.resolve(__dirname, "dist")
    },

    devServer: {
        static: {
            directory: path.join(__dirname, "disty"),

        },

        port: 8080,
        open: true,
        hot: true,
        liveReload: true
    }
}