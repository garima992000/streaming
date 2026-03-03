import BlogModel from "../models/BlogSchema.js";

export const uploadBlog=async(req,res)=>{
    try {
        const {title,description}=req.body;
        if(!title||!description){
            return res.json({message:'All fields are required'});
        }
        const blog=new BlogModel({title,description});
        await blog.save();
        return res.status(201).json({message:'Blog uploaded successfully',status:true})
    } catch (error) {
        return res.status(500).json({message:error.message,status:false})
    }
}

export const getAllBlogs=async(req,res)=>{
    try {
        const blogs=await BlogModel.find();
        if(blogs.length===0){
            return res.json({message:"No Blogs found!!"});
        }
        return res.json({message:'List of all blogs:',Blogs:blogs,status:true});
    } catch (error) {
        return res.status(500).json({message:error.message,status:false});
    }
}

export const getBlogById=async(req,res)=>{
    try {
        const id=req.params.id;
        if(!id){
            return res.json({message:"Id not found !!",status:false})
        }
        const Blog=await BlogModel.findOne({_id:id});
        if(!Blog){
            return res.json({message:"Blog not found!!",status:false});
        }
        return res.json({message:'Blog',Blog:Blog,status:true})
    } catch (error) {
        return res.status(500).json({message:error.message,status:false});

    }
}

export const updateBlog=async(req,res)=>{
    try {
        const id=req.params.id;
        if(!id){
            return res.json({message:"Id not found !!",status:false})
        }
        const updatedBlog=await BlogModel.findByIdAndUpdate(id,req.body,{new:true});
        return res.json({message:'Updated Blog',updatedBlog:updatedBlog});
    } catch (error) {
      return res.status(500).json({message:error.message,status:false});
  
    }
}
export const deleteblog=async(req,res)=>{
    try {
        const id=req.params.id;
        if(!id){
            return res.json({message:"Id not found",status:false})
        }
        await BlogModel.findByIdAndDelete(id);
        return res.json({message:"Blog deleted successfully",status:true});
    } catch (error) {
             return res.status(500).json({message:error.message,status:false});
 
    }
}

