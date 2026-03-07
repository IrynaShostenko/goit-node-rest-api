import express from "express";
import morgan from "morgan";
import cors from "cors";

import "dotenv/config";

const PORT = process.env.PORT || 3000;

import connectDatabase from "./db/connectDatabase.js";

import authRouter from "./routes/authRouter.js";
import validationRouter from "./routes/validationRouter.js";
import contactsRouter from "./routes/contactsRouter.js";

import notFoundHandler from "./middlewares/notFondHandler.js";
import errorHandler from "./middlewares/errorHandler.js";

const app = express();

app.use(morgan("tiny"));
app.use(cors());
app.use(express.json());
app.use(express.static("public"));

app.use("/api/auth", authRouter);
app.use("/api/contacts", contactsRouter);
app.use("/api/validation", validationRouter);

app.use(notFoundHandler);
app.use(errorHandler);

await connectDatabase();

app.listen(PORT, () => {
  console.log(`Server running. Use our API on port: ${PORT}`);
});