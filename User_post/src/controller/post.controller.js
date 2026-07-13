import { BaseController } from "./base.controller.js";
import Post from '../schema/post.schema.js';

class PostController extends BaseController {

};

export default new PostController(Post, 'userId');