import { Schema, Types, model } from "mongoose";

const book = new Schema(
  {
    id: { type: Types.ObjectId },
    name: { type: String, unique: true },
    relesaData: { type: Date },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

export default model("Book", book);
