const express = require("express");
const helmet = require("helmet");
const path = require("path");

const app = express();
const PORT = Number(process.env.PORT || 3000);

app.use(helmet({ contentSecurityPolicy: false }));
app.use(express.static(path.join(__dirname, "public")));

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, service: "Node dashboard demo", mode: "local-demo" });
});

app.listen(PORT, "127.0.0.1", () => {
  console.log(`Dashboard running at http://127.0.0.1:${PORT}`);
});