import {Router} from 'express';
import {validator} from '../middleware/validator.js';
import {UserValidation} from '../validation/user.validation.js';
import controller from '../controller/user.controller.js';

const router = Router();


router 
    .post('/', validator(UserValidation.create), controller.create)
    .get('/', controller.findAll)
    .get('/:id', controller.findById )
    .patch('/:id', validator(UserValidation.update), controller.update)
    .delete('/:id', controller.remove)

    export default router;