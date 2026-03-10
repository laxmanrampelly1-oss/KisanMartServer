const mangoose= require("mangoose")

let customerSchema = new mangoose.schema({
    name:{
        name:String,
        email:String,
        phone:String,
        password:String,
        name:String,
        role:String
    }
})

let customerModel = mangoose.model("customer",customerSchema)

module.exports=customerModel;