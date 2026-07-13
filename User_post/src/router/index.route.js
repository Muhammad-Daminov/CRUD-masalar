import { Router } from "express";
import userRouter from './user.route.js';
import postRouter from './post.route.js';


const router = Router();

router 
    .use('/user', userRouter)
    .use('/post', postRouter)

export default router;