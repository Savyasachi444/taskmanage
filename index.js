require("dotenv").config()
let mongoose = require("mongoose")
let express = require("express")
let cors = require("cors")
const rt = require("./routes/rt")

mongoose.connect(process.env.uri).then(() => {
    console.log("ok")
}).catch((err) => {
    console.log(err.message)
})
let app = express()
app.use(express.json())
app.use(cors())
app.use("/", rt)
app.listen(process.env.port || 3000) 