import mongoose from "mongoose";

const AuthSchema=new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true
    },
    password:{
        type:String,
        required:true
    }
})

const AuthModel=mongoose.model('auth',AuthSchema);

export default AuthModel;