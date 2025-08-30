import "reflect-metadata";

import { Hono } from "hono";
import { cors } from "hono/cors";
import { logger } from "hono/logger";
import { container } from "tsyringe";
import { HelloController } from "@/controllers/hello";

const app = new Hono<{ Bindings: Env }>().basePath("/api");
app.use("*", cors({ origin: "*" }));
app.use(logger());

const helloRoutes = container.resolve(HelloController).routes();

app.route("/hello", helloRoutes);

export default app;
