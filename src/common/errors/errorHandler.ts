import type { ErrorRequestHandler, RequestHandler } from "express";
import { ZodError } from "zod";
import { AppError } from "./AppError.js";

export const notFoundHandler: RequestHandler = (_req, _res, next) => {
  next(new AppError(404, "NOT_FOUND", "요청한 경로를 찾을 수 없어요."));
};

export const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
  if (err instanceof AppError) {
    res.status(err.status).json({ code: err.code, message: err.message });
    return;
  }

  if (err instanceof ZodError) {
    res.status(400).json({ code: "INVALID_REQUEST", message: "입력값이 올바르지 않아요." });
    return;
  }

  if (isClientError(err)) {
    res.status(400).json({ code: "INVALID_REQUEST", message: "요청 형식이 올바르지 않아요." });
    return;
  }

  console.error(err);
  res.status(500).json({ code: "INTERNAL_ERROR", message: "서버에 문제가 생겼어요." });
};

// express.json() 등 요청 파싱 단계의 4xx 오류 (예: 깨진 JSON)
function isClientError(err: unknown): boolean {
  if (typeof err !== "object" || err === null || !("status" in err)) {
    return false;
  }
  const { status } = err;
  return typeof status === "number" && status >= 400 && status < 500;
}
