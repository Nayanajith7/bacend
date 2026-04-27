import mongoose from "mongoose";

const ItemShema = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    description:{
        type:String,
        required:true
    },
    price:{
        type:Number,
        required:true
    }
},{timestamps:true})

const Item=mongoose.model('Item',ItemShema);
export default Item;