let mongoose = require("mongoose")
let express = require("express")
let cors = require("cors")
const rt = require("./routes/rt")
mongoose.connect("mongodb+srv://Aditya:Aditya4444@cluster0.eumd3th.mongodb.net/?appName=Cluster0").then(() => {
    console.log("ok")
}).catch((err) => {
    console.log(err.message)
})
let app = express()
app.use(express.json())
app.use(cors())
app.use("/", rt)
app.listen(5000) 