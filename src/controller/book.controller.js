import Book from "../schema/books.schema.js";
import { ApiError } from "../utils/ApiError.js";

class BookController {
  async create(req, res) {
    try {
      const existsName = await Book.findOne({ name: req.body.name });
      if (existsName) {
        throw new ApiError("NAME ALREADY EXISTS", 409);
      }
      const book = await Book.create(req.body);
      return res.status(201).json(book);
    } catch (error) {
      const err = {
        statusCode: error.status ? error.status : 500,
        message: error.message ? error.message : "Internal server error",
      };
      return res.status(err.statusCode).json({
        message: err.message,
      });
    }
  }

  async findAll(req, res) {
    try {
      const book = await Book.find();
      return res.status(200).json(book);
    } catch (error) {
      const err = {
        statusCode: error.status ? error.status : 500,
        message: error.message ? error.message : "Internal server error",
      };
      return res.status(err.statusCode).json({
        message: err.message,
      });
    }
  }

  async findBy(req, res) {
    try {
      const book = await Book.findById(req.params.id);

      if (!book) {
        throw new ApiError("Book not found", 404);
      }
      return res.status(200).json(book);
    } catch (error) {
      const err = {
        statusCode: error.status ? error.status : 500,
        message: error.message ? error.message : "Internal server error",
      };
      return res.status(err.statusCode).json({
        message: error.message,
      });
    }
  }

  async update(req, res) {
    try {
      const book = await Book.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
      });
      if (!book) {
        throw new ApiError("Book not found", 404);
      }
      return res.status(200).json(book);
    } catch (error) {
      const err = {
        statusCode: error.status ? error.status : 500,
        message: error.message ? error.message : "Internal server error",
      };
      return res.status(err.statusCode).json({
        message: error.message,
      });
    }
  }

  async remove(req, res) {
    try {
      await Book.findOneAndDelete(req.params.id);
      return res.status(200).json({
        message: "Succes",
      });
    } catch (error) {
      const err = {
        statusCode: error.status ? error.status : 500,
        message: error.message ? error.message : "Internal server error",
      };
      return res.status(err.statusCode).json({
        message: error.message,
      });
    }
  }
}

export default new BookController();
