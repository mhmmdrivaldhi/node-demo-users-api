import { Router } from "express";
import { createUserController, deleteUserController, getUsersController, updateUserController } from "../controllers/user.controller";

export const userRouter = Router();

userRouter.get('/demo-users', getUsersController);
userRouter.post('/demo-users', createUserController);
userRouter.put('/demo-users', updateUserController);
userRouter.delete('/demo-users', deleteUserController);