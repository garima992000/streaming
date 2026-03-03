import express from 'express';
import { deleteblog, getAllBlogs, getBlogById, updateBlog, uploadBlog } from '../controllers/BlogController.js';
const routes=express.Router();

routes.post('/uploadBlog',uploadBlog);
routes.get('/getAllBlogs',getAllBlogs);
routes.get('/getBlogById/:id',getBlogById);
routes.patch('/updateBlog/:id',updateBlog);
routes.delete('/deleteBlog/:id',deleteblog);
export default routes;