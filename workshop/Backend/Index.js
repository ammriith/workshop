//import
const express=require("express")
require("./connection")
var Empmodel=require("./models/employees")
var cors = require('cors')


//initialize
const app=express()

//mid
app.use(express.json())
app.use(cors())

//api create
app.get('/', (req, res) => {
  res.send('Hello World')
})

//add api
app.post("/add",async(req,res)=>{
    try{
        await Empmodel(req.body).save()
        res.send("data added")
    }catch(error) {
        console.log(error)
    }
    
})

//view
app.get("/view",async(req,res)=>{
    try{
        const v= await Empmodel.find()
        res.send(v)
    }catch(error) {
        console.log(error)
    }
    
})

//delete
app.delete("/remove/:id",async(req,res)=>{
    try{
        await Empmodel.findByIdAndDelete(req.params.id)
        res.send("data deleted")
    }catch(error) {
        console.log(error)
    }
    
})

//update
app.put("/update/:id",async(req,res)=>{
    try{
        await Empmodel.findByIdAndUpdate(req.params.id,req.body)
        res.send("data updated        ")
    }catch(error) {
        console.log(error)
    }
    
})
//port settings
app.listen(3004,()=>{
    console.log("port is runnig at 3004")
})