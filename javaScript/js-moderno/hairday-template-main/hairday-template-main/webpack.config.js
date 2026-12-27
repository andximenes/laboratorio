const path = require("path")
const htmlWebPackPlugin = require("html-webpack-plugin")

module.exports = {
    
    target: "web", //onde meu código será executado?
    mode: "development", //Em qual moodo estou trabalhnado?

    entry: path.resolve(__dirname, "src", "main.js"), //Onde começa minha aplicação?

    //Onde será gerado meu Bundle?
    output: {
        filename: "main.js",
        path: path.resolve(__dirname, "dist")
    },

    //Como executarei meu ambiente de desenvolvimento?
    devServer: {
        static: {
            directory: path.join(__dirname, "dist"),

        },

        port: 8080,
        open: true,
        hot: true,
        liveReload: true
    },

    //Quais funcionalidades adicionais preciso incorporar ao Webpack?
    plugins: [
        new htmlWebPackPlugin({
            template: path.resolve(__dirname, "index.html"),
            favicon: path.resolve(__dirname, "src", "assets", "scissors.svg")
        })
    ]
}