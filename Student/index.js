//import
const express = require("express")
require("./connection")
var Stumodel = require("./models/student")

//initialize
const app = express()

//mid
app.use(express.json())

//create api
app.get('/', async(req, res) => {
    try {
        const v = await Stumodel.find()
        res.send(v)
    } catch (error) {
        console.log(error)
    }
})

//add api
app.post("/add", async (req, res) => {
    try {
        await Stumodel(req.body).save()
        res.send("data added")
    } catch (error) {
        console.log(error)
    }

})

//delete
app.delete("/remove/:id",async(req,res)=>{
    try{
        await Stumodel.findByIdAndDelete(req.params.id)
        res.send("data deleted")
    }catch(error) {
        console.log(error)
    }
    
})

//update
app.put("/update/:id",async(req,res)=>{
    try{
        await Stumodel.findByIdAndUpdate(req.params.id,req.body)
        res.send("data updated        ")
    }catch(error) {
        console.log(error)
    }
    
})
//port settings
app.listen(3004, () => {
    console.log("port is runnig at 3004")
})
