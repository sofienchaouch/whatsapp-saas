import Fastify from "fastify";

const app = Fastify({ logger: true });

app.get("/health", async () => {
  return { status: "ok", service: "api", ts: new Date().toISOString() };
});

const start = async () => {
  try {
    await app.listen({
      port: Number(process.env.API_PORT) || 3001,
      host: "0.0.0.0",
    });
    console.log(`API running on port ${process.env.API_PORT || 3001}`);
  } catch (err) {
    app.log.error(err);
    process.exit(1);
  }
};

start();
