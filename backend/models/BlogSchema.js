import mongoose from 'mongoose';

const BlogSchema=new mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    description:{
        type:String,
        required:true
    }
});

const BlogModel=mongoose.model('blog',BlogSchema);

export default BlogModel;
