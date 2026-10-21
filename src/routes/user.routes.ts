import { Router } from 'express';
import { deleteUser, getFeed, getUserByEmail, getUserById, updateUser } from '../controllers/user.controller.js';

const userRouter = Router();

userRouter.get('/user', getUserByEmail);

userRouter.get('/user/:id', getUserById);

userRouter.delete('/user', deleteUser);

userRouter.get('/feed', getFeed);

userRouter.patch('/user/:userId', updateUser);

export default userRouter;
