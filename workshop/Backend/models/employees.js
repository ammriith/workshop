const mongoose=require("mongoose")

var schema = mongoose.Schema(
    {
        Name:String,
        Age:Number,
        Dept:String,
        Sal:Number
    }
)

//model
var EmployeeModel=mongoose.model("Kmct Employee",schema)
module.exports=EmployeeModel