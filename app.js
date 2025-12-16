const express = require("express");
const bodyParser = require("body-parser");
const path = require("path");
const bmiRoutes = require("./routes/bmiRoutes");

const app = express();

app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, "public")));
app.set("views", path.join(__dirname, "views"));

app.use("/", bmiRoutes);

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).sendFile(path.join(__dirname, "views", "error.html"));
});

const DEFAULT_PORT = Number(process.env.PORT) || 3000;
const MAX_PORT_TRIES = 10;

function startServer(port, attempts = 0) {
  const server = app.listen(port, () => {
    const p = server.address().port;
    console.log(`Server running on port ${p}`);
    console.log(`Health check: http://localhost:${p}/health`);
  });

  server.on('error', (err) => {
    if (err && err.code === 'EADDRINUSE') {
      if (attempts >= MAX_PORT_TRIES) {
        console.error(`Port ${port} in use and max attempts reached. Exiting.`);
        process.exit(1);
      }
      console.warn(`Port ${port} in use, trying ${port + 1}...`);
      setTimeout(() => startServer(port + 1, attempts + 1), 500);
    } else {
      console.error('Server error:', err);
      process.exit(1);
    }
  });
}

startServer(DEFAULT_PORT);