const http = require("http");
const httpProxy = require("http-proxy");

const proxy = httpProxy.createProxyServer({
  target: "ws://15.235.165.7:11399",
  ws: true,
  changeOrigin: true
});

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/plain" });
  res.end("CHADDI SMP WSS proxy is online!");
});

server.on("upgrade", (req, socket, head) => {
  proxy.ws(req, socket, head);
});

proxy.on("error", (err, req, socket) => {
  console.error("Proxy error:", err.message);
  if (socket && !socket.destroyed) socket.destroy();
});

server.listen(process.env.PORT || 10000, "0.0.0.0");
