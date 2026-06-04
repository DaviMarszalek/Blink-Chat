import { EventEmitter } from "node:events";
import { Message, Queue } from "./chat.model.js";

/**
 * Serviço do Blink Chat.
 * Mantém a fila de mensagens e emite atualizações SSE.
 */
export class ChatService {
  constructor() {
    this.fila = new Queue(2);
    this.emitter = new EventEmitter();
    this.operacoes = [];
  }

  enviarMensagem({ autor, conteudo }) {
    const mensagem = new Message({ autor, conteudo });

    if (!mensagem.conteudo) {
      return {
        sucesso: false,
        erro: "A mensagem não pode ficar vazia.",
        mensagens: this.obterMensagens(),
        queueInfo: this.obterInfoQueue()
      };
    }

    let removida = null;
    if (this.fila.isFull()) {
      removida = this.fila.dequeue();
    }

    this.fila.enqueue(mensagem);

    const operacao = {
      tipo: "send",
      descricao: removida
        ? "Nova mensagem enviada e mensagem antiga removida"
        : "Nova mensagem enviada",
      mensagem,
      removida,
      timestamp: new Date().toISOString()
    };

    const estado = this.obterEstado();
    const payload = { estado, operacao };

    this.operacoes.push(operacao);
    this.emitirAtualizacao("queueUpdate", payload);

    return {
      sucesso: true,
      mensagem,
      removida,
      mensagens: estado.mensagens,
      queueInfo: estado.queueInfo
    };
  }

  obterMensagens() {
    return this.fila.getItems();
  }

  obterInfoQueue() {
    return this.fila.getInfo();
  }

  obterEstado() {
    return {
      mensagens: this.obterMensagens(),
      queueInfo: this.obterInfoQueue()
    };
  }

  emitirAtualizacao(tipo, payload) {
    this.emitter.emit("atualizacao", { tipo, payload });
  }

  onAtualizacao(callback) {
    this.emitter.on("atualizacao", callback);
  }

  offAtualizacao(callback) {
    this.emitter.off("atualizacao", callback);
  }
}
