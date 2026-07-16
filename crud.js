const mongoose = require('mongoose');
const { connectDB } = require('./db');

const empSchema = mongoose.Schema({
    name: {
        type:String,
        required: true
    },
    sal :{
        type: Number,
        min : 12900,
        max: 52900,
        required : true
    },
    dept: {
        type : String,
        enum : ["Acct", "HR", "DEV"],
        required: true
    }  ,
    address:{
        type: String,
        default : "BOV"
    }
}, {timestamps : true})

const empModel = mongoose.model("emp1", empSchema);

connectDB()

async function addEmp(){
    try {
        const data = new empModel({
            name: "pqr",
            sal: 22900,
            dept: "DEV6090",
            address: "Xyz"
        })
        const result = await data.save()
        console.log(result);
    } catch (error) {
        console.log(error);
    }
}

// addEmp()

async function displayEmp() {
    try {
       const result =await empModel.find()
       console.log(result);
    } catch (error) {
        console.log(error);
    }
}
// displayEmp()

async function updateEmp() {
    try {
        const result = await empModel.updateOne({name:"tom"},{$set: {sal:32900}})
        console.log(result);
    } catch (error) {
        console.log(error);
    }
}
updateEmp()

