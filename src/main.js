import express from "express";
import { env } from "./config/index.js";
import { connectDb } from "./config/db.js";
import authorRouter from "./router/author.route.js";
import bookRouter from './router/book.route.js'

const app = express();
app.use(express.json());
await connectDb();

app.use("/author", authorRouter);
app.use('/book', bookRouter)

app.listen(env.PORT, () => console.log("Server  listening on port", env.PORT));
