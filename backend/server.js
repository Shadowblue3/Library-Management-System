const dotenv = require('dotenv')
const app = require("./src/app")
const connectDB = require("./src/db/db")
const PORT = 3000

dotenv.config()

connectDB()

app.listen(PORT, ()=>{
    console.log(`http://localhost:${PORT}`)
    console.log(`App is running on the port ${PORT}`)
})