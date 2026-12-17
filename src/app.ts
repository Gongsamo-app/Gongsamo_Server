import express from "express";
import { apiRouter } from "./routes.js";
import { errorHandler, notFoundHandler } from "./common/errors/errorHandler.js";

export const app = express();

app.use(express.json());
app.use("/api/v1", apiRouter);
app.use(notFoundHandler);
app.use(errorHandler);
