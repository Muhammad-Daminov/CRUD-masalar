import { BaseController } from "./base.controller.js";
import User from "../schema/user.schema.js";

class UserController extends BaseController{

};

export default new UserController(User, 'Posts');