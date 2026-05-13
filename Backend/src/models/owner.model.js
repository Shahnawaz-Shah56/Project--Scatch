const mongoose = require('mongoose')

const ownerSchema = new mongoose.Schema({
    username: String,
    email: String,
    password: String,

    products:{
        type:Array,
        default:[]},

    
    picture:String,
    gstin:String
})

const ownerModel = mongoose.model('owner', ownerSchema)

module.exports = ownerModel;