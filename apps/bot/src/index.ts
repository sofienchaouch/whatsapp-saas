import Fastify from "fastify";

const app = Fastify({
  logger: {
    transport: {
      target: "pino-pretty",
      options: { colorize: true },
    },
  },
});

// Health check
app.get("/health", async () => {
  return { status: "ok", service: "bot", ts: new Date().toISOString() };
});

// Webhook verify (Meta GET challenge)
app.get("/webhook", async (req, reply) => {
  const query = req.query as Record<string, string>;
  const mode = query["hub.mode"];
  const token = query["hub.verify_token"];
  const challenge = query["hub.challenge"];

  if (mode === "subscribe" && token === process.env.META_VERIFY_TOKEN) {
    console.log("Webhook verified by Meta");
    return reply.code(200).send(challenge);
  }
  return reply.code(403).send("Forbidden");
});

// Webhook receive (Meta POST)
app.post("/webhook", async (req, reply) => {
  // ACK immediately — never keep Meta waiting
  reply.code(200).send({ status: "ok" });

  const body = req.body as any;
  console.log("Incoming webhook:", JSON.stringify(body, null, 2));
  // TODO: push to BullMQ queue
});

const start = async () => {
  try {
    await app.listen({
      port: Number(process.env.PORT) || 3000,
      host: "0.0.0.0",
    });
    console.log(`Bot running on port ${process.env.PORT || 3000}`);
  } catch (err) {
    app.log.error(err);
    process.exit(1);
  }
};

start();
