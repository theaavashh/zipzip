import "dotenv/config";
import app from "./app";

const port = Number(process.env.PORT) || 4000;

const server = app.listen(port, () => {
  process.stdout.write(`api listening on http://localhost:${port}\n`);
});

process.on("SIGTERM", () => {
  server.close(() => process.exit(0));
});

process.on("SIGINT", () => {
  server.close(() => process.exit(0));
});
