import express from "express";
import { connectDB } from "./config/db.js";
import { env } from "./config/index.js";
import router from "./router/index.route.js";
import { globalErrorHandle } from "./middleware/globalErrorHandle.js";

const app = express();

app.use(express.json());

await connectDB();

app.use('/api', router);

app.use(globalErrorHandle);

app.listen(env.PORT, () => console.log("Server listening on port", env.PORT));
