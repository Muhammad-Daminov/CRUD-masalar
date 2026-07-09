import Author from "../schema/authors.schema.js";
import { ApiError } from "../utils/ApiError.js";

class AuthorController {
  async create(req, res) {
    try {
      const existsNick = await Author.findOne({ nick: req.body.nick });
      if (existsNick) {
        throw new ApiError("NICK ALREADY EXISTS", 409);
      }

      const author = await Author.create(req.body);
      return res.status(201).json(author);
    } catch (error) {
      const err = {
        statusCode: error.status ? error.status : 500,
        message: error.message ? error.message : "Internal server error",
      };
      return res.status(err.statusCode).json({
        message: err.message
      });
    }
  }







  async findAll(req, res) {
    try {
      const authors = await Author.find();
      return res.status(200).json(authors);
    } catch (error) {
      const err = {
        statusCode: error.status ? error.status : 500,
        message: error.message ? error.message : "Internal server error",
      };
      return res.status(
        err.statusCode.json({
          message: err.message,
        }),
      );
    }
  }

  async findBy(req, res) {
    try {
      const authors = await Author.findById(req.params.id);
      if (!author) {
        throw new ApiError("Author not found", 404);
      }
      return res.status(200).json(author);
    } catch (error) {
      const err = {
        statusCode: error.status ? error.message : 500,
        message: error.message ? error.message : "Internal server error",
      };
      return res.status(err.statusCode).json({
        message: err.message,
      });
    }
  }
  async;
}
export default new AuthorController();
