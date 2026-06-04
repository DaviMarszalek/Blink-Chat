/**
 * Nó da fila para armazenar mensagens.
 */
class QueueNode {
  constructor(value) {
    this.value = value;
    this.next = null;
  }
}

/**
 * Modelo de Mensagem do Blink Chat.
 */
export class Message {
  constructor({ autor = "Anônimo", conteudo = "" }) {
    this.id = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    this.autor = String(autor).trim() || "Anônimo";
    this.conteudo = String(conteudo).trim();
    this.enviadoEm = new Date().toISOString();
  }
}

/**
 * Modelo de Fila com tamanho limitado.
 * Mantém o histórico das mensagens recentes em memória.
 */
export class Queue {
  constructor(maxSize = 2) {
    this.head = null;
    this.tail = null;
    this._size = 0;
    this.maxSize = maxSize;
  }

  enqueue(element) {
    if (this.isFull()) {
      return false;
    }

    const node = new QueueNode(element);
    if (this.isEmpty()) {
      this.head = node;
      this.tail = node;
    } else {
      this.tail.next = node;
      this.tail = node;
    }

    this._size += 1;
    return true;
  }

  dequeue() {
    if (this.isEmpty()) {
      return undefined;
    }

    const removed = this.head.value;
    this.head = this.head.next;
    this._size -= 1;

    if (this.isEmpty()) {
      this.tail = null;
    }

    return removed;
  }

  peek() {
    return this.head ? this.head.value : undefined;
  }

  isEmpty() {
    return this._size === 0;
  }

  isFull() {
    return this._size >= this.maxSize;
  }

  size() {
    return this._size;
  }

  clear() {
    this.head = null;
    this.tail = null;
    this._size = 0;
  }

  getItems() {
    const items = [];
    let current = this.head;
    while (current) {
      items.push(current.value);
      current = current.next;
    }
    return items;
  }

  getInfo() {
    return {
      size: this.size(),
      isEmpty: this.isEmpty(),
      isFull: this.isFull(),
      maxSize: this.maxSize,
      items: this.getItems(),
      oldestMessage: this.peek()
    };
  }
}
