import Joi from 'joi';

export class PostValidation{
    static create(data){
        const post = Joi.object({
            title: Joi.string().required(),
            description: Joi.string().required(),
            userId: Joi.string().required()
        });
        return post.validate(data);
    };

    static update(data) {
        const post = Joi.object({
            title: Joi.string().optional(),
            description: Joi.string().optional(),
            userId: Joi.string().optional()
        });
        return post.validate(data);
    }
}