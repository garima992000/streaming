import express from 'express';
import { login, logoutToken, profile, refresh, signup } from '../controllers/AuthController.js';
import { Auth } from '../middleware/Auth.js';

const routes=express.Router();

routes.post('/user/signup',signup);
routes.post('/user/login',login);
routes.post('/user/refresh',refresh);
routes.post('/user/logout',logoutToken);
routes.get("/user/profile", Auth, profile);
export default routes;
