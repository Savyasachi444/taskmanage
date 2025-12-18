let bcrypt = require("bcrypt")
let jwt = require("jsonwebtoken")
const em = require("../model/empmodel")
let add = async (req, res) => {
    try {
        let obj = await em.findById(req.body._id)
        if (obj) {
            res.json({ "msg": "With given email account exists" })
        }
        else {
            let hashcode = await bcrypt.hash(req.body.pwd, 10)
            let data = new em({ ...req.body, "pwd": hashcode })
            await data.save()
            res.json({ "msg": "emp record added" })
        }


    }
    catch (err) {
        console.log(err.message);

        res.json({ "msg": "Error in adding emp" })
    }
}

let login = async (req, res) => {
    try {
        let obj = await em.findById(req.body._id)
        if (obj) {
            let f = await bcrypt.compare(req.body.pwd, obj.pwd)
            if (f) {
                res.json({ "token": jwt.sign({ "_id": obj._id }, "abcd"), "role": obj.role, "name": obj.name })
            }
            else {
                res.json({ "msg": "check pwd" })
            }

        }
        else {
            res.json({ "msg": "check email" })
        }

    }
    catch {
        res.json({ "msg": "error in login" })
    }
}
module.exports = { add, login }