import http from "node:http";
import { Server } from "socket.io";
import express from "express";
import path from "node:path";

async function main() {
  const app = express();
  app.use(express.static(path.resolve("./public")));

  const server = http.createServer(app);
  const io = new Server();

  io.attach(server);

  io.on("connection", (socket) => {
    console.log("a new socket has connected", socket.id);

    socket.on("user-message", (message) => {
      socket.broadcast.emit("server-message", message);
    });

    socket.on("user-typing", () => {
      socket.broadcast.emit("server-user-typing", { id: socket.id });
    });

    socket.on("user-stopped-typing", () => {
      socket.broadcast.emit("server-user-stopped-typing", { id: socket.id });
    });
  });

  server.listen(8000, () => {
    console.log("server is running on port 8000");
  });
}

main();
