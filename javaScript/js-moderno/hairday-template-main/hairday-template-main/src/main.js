// importação css
import "./styles/global.css"
import "./styles/form.css"
import "./styles/schedule.css"

const client = {
    name: "André"
}

const showClient = () => {
    console.log(client?.name)
}

showClient()