# Blink Chat

Chat em tempo real com fila de duas mensagens. Somente as duas mensagens mais recentes ficam visíveis — quando uma nova chega, a mais antiga é automaticamente removida.

## Como funciona

O backend mantém uma fila de tamanho fixo (máx. 2 mensagens) implementada do zero com lista encadeada. Quando a fila está cheia e uma nova mensagem é enviada, a mais antiga é removida (`dequeue`) antes de inserir a nova (`enqueue`). As atualizações são transmitidas para todos os clientes conectados via **SSE (Server-Sent Events)**, sem necessidade de polling ou WebSocket.

## Tecnologias

- **Node.js** com ES Modules
- **Express 5**
- **SSE** (Server-Sent Events) para atualização em tempo real
- **HTML/CSS/JS** puro no frontend (sem frameworks)

## Estrutura

```
src/
├── index.js              # Servidor Express
├── chat.html             # Interface do chat
└── chat/
    ├── chat.model.js     # Estruturas Queue e Message
    ├── chat.service.js   # Lógica de negócio + EventEmitter
    └── chat.controller.js # Rotas HTTP e SSE
```

## Instalação e uso

```bash
npm install
npm run dev
```

Acesse `http://localhost:8080` no navegador.

## API

| Método | Rota             | Descrição                        |
|--------|------------------|----------------------------------|
| GET    | `/`              | Interface do chat                |
| POST   | `/chat/mensagem` | Envia uma nova mensagem          |
| GET    | `/chat/estado`   | Retorna o estado atual da fila   |
| GET    | `/chat/eventos`  | Stream SSE de atualizações       |

### POST `/chat/mensagem`

```json
{ "autor": "Nome", "conteudo": "Texto da mensagem" }
```

## Conceito de fila aplicado

Este projeto foi desenvolvido para demonstrar a estrutura de dados **fila (Queue)** com capacidade limitada:

- `enqueue` — insere mensagem no final
- `dequeue` — remove a mensagem mais antiga (FIFO)
- Capacidade máxima: 2 mensagens
- Quando cheia, a mensagem mais antiga é descartada automaticamente ao receber uma nova
