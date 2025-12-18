let express=require("express")
const { add, login } = require("../controlers/empcont")
let rt=new express.Router()
rt.post("/reg",add)
rt.post("/login",login)
module.exports=rt