import { Router } from 'express';
import { createUser, findById, findAll, update, remove} from '../controller/user.controller.js';


const router = Router();

router
    .get('/', findAll)
    .get('/:id', findById)
    .get('/', createUser)
    .patch('/:id', update)
    .delete('/:id', remove)

export default router;