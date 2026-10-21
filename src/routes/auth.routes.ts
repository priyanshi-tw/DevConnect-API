import { Router } from 'express';
import { getProfile, login, signup } from '../controllers/auth.controller.js';
import { userAuth } from '../middlewares/auth.js';

const authRouter = Router();

authRouter.post('/signup', signup);

authRouter.post('/login', login);

authRouter.get('/profile', userAuth, getProfile);

export default authRouter;
