import express from "express";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";
import { ChatController } from "./chat/chat.controller.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 8080;

const app = express();
app.use(cors());
app.use(express.json());

const chatController = new ChatController();

app.use("/chat", chatController.obterRouter());

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "chat.html"));
});

app.listen(PORT, () =>
  console.log(`Server running at http://localhost:${PORT}`),
);
