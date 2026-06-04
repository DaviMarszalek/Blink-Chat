import { Router } from "express";
import { ChatService } from "./chat.service.js";

/**
 * Controller do Blink Chat.
 * Expõe rotas HTTP e SSE para o fluxo de mensagens.
 */
export class ChatController {
  constructor() {
    this.router = Router();
    this.chatService = new ChatService();
    this.clientes = new Set();
    this.inicializaRouter();
  }

  inicializaRouter() {
    this.router.post("/mensagem", (req, res) => this.handleMensagem(req, res));
    this.router.get("/estado", (req, res) => this.handleEstado(req, res));
    this.router.get("/eventos", (req, res) => this.handleSSE(req, res));
  }

  handleMensagem(req, res) {
    const { autor, conteudo } = req.body;
    const resultado = this.chatService.enviarMensagem({ autor, conteudo });
    res.json(resultado);
  }

  handleEstado(req, res) {
    res.json(this.chatService.obterEstado());
  }

  handleSSE(req, res) {
    res.setHeader("Content-Type", "text/event-stream");
    res.setHeader("Cache-Control", "no-cache");
    res.setHeader("Connection", "keep-alive");
    res.setHeader("Access-Control-Allow-Origin", "*");

    const estado = this.chatService.obterEstado();
    res.write(`data: ${JSON.stringify({ tipo: "conexao", estado })}\n\n`);

    const callback = (update) => {
      res.write(`data: ${JSON.stringify(update)}\n\n`);
    };

    this.chatService.onAtualizacao(callback);
    this.clientes.add({ res, callback });

    const heartbeat = setInterval(() => {
      res.write(`: heartbeat\n\n`);
    }, 25000);

    req.on("close", () => {
      clearInterval(heartbeat);
      this.chatService.offAtualizacao(callback);
      this.clientes.delete({ res, callback });
    });
  }

  obterRouter() {
    return this.router;
  }
}
