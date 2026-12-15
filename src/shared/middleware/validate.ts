import type { RequestHandler } from "express";
import type { ZodType } from "zod";

type Schemas = { body?: ZodType; params?: ZodType };

// A ZodError thrown here is turned into a 400 response by the central errorHandler.
export function validate(schemas: Schemas): RequestHandler {
  return (req, _res, next) => {
    if (schemas.params) schemas.params.parse(req.params);
    if (schemas.body) req.body = schemas.body.parse(req.body);
    next();
  };
}