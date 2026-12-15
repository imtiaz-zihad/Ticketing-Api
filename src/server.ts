import { app } from "./app";
import { env } from "./config/env";
import { logger } from "./config/logger";
import { prisma } from "./config/prisma";


const server = app.listen(env.PORT, () => {
  logger.info(`Server listening on port ${env.PORT} (${env.NODE_ENV})`);
});

// Graceful shutdown: stop accepting requests, finish in-flight ones, close DB pool.
function shutdown(signal: string): void {
  logger.info({ signal }, "Shutting down");
  server.close(() => {
    prisma
      .$disconnect()
      .catch((err) => logger.error({ err }, "Error while disconnecting Prisma"))
      .finally(() => process.exit(0));
  });
  setTimeout(() => process.exit(1), 10000).unref(); // force exit if something hangs
}

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));
