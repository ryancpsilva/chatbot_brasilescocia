# Chatbot de Atendimento para WhatsApp

## Sobre o Projeto

Este projeto consiste em um chatbot automatizado para WhatsApp desenvolvido com Node.js e a biblioteca `whatsapp-web.js`. O sistema foi criado para automatizar o primeiro contato de clientes interessados em eventos culturais, organizando informações e encaminhando os dados para um atendente responsável.

O chatbot realiza:

- Saudação automática baseada no horário;
- Identificação de mensagens iniciais;
- Coleta de informações do evento;
- Validação dos dados enviados;
- Encaminhamento do atendimento;
- Cancelamento de atendimento;
- Controle de fluxo de conversa.

---

# Tecnologias Utilizadas

- JavaScript
- Node.js
- whatsapp-web.js
- qrcode-terminal
- dotenv
- puppeteer

---

# Estrutura do Projeto

```bash
chatbot/
│
├── chatbot.js
├── package.json
├── package-lock.json
└── .env
```

---

# Instalação

## 1. Clonar o projeto

```bash
git clone <repositorio>
cd chatbot
```

## 2. Instalar dependências

```bash
npm install
```

## 3. Criar arquivo `.env`

```env
AGENDA=true
ATENDENTE=5511999999999@c.us
```

---

# Execução

```bash
node chatbot.js
```

Ao iniciar o sistema, será exibido um QR Code no terminal.

Escaneie utilizando o WhatsApp para autenticar o bot.

---

# Funcionamento do Fluxo

## 1. Primeiro contato

O chatbot aguarda mensagens como:

- oi
- olá
- bom dia
- boa tarde
- boa noite
- menu
- atendimento

Após isso, o sistema envia uma saudação automática baseada no horário atual.

---

## 2. Verificação da agenda

O sistema verifica a variável:

```js
AGENDA=true
```

Caso esteja disponível, o chatbot solicita:

- Local
- Tipo de evento
- Horário

Caso contrário, informa que a agenda está fechada.

---

## 3. Validação de mensagens

Uma das partes mais importantes do projeto foi a criação da função de validação das mensagens.

O sistema tenta identificar automaticamente:

- Local do evento;
- Tipo de evento;
- Horário.

Isso acontece mesmo quando o usuário envia mensagens desorganizadas.

Exemplo:

```text
São Gonçalo
Show ao vivo
22h
```

Ou:

```text
Local: São Gonçalo
Evento: Show
Horário: 22h
```

O chatbot tenta interpretar ambos os formatos.

---

# Conceitos Aprendidos no Desenvolvimento

## Programação Assíncrona

O projeto utilizou funções assíncronas com `async/await` para envio e recebimento de mensagens.

Exemplo:

```js
await client.sendMessage(msg.from, 'Mensagem')
```

Isso foi importante para entender melhor:

- execução assíncrona;
- eventos;
- tempo de resposta;
- comunicação em tempo real.

---

## Eventos no Node.js

Grande parte da lógica funciona através de eventos.

Exemplo:

```js
client.on('message_create', async msg => {
```

Durante o desenvolvimento foi possível aprender:

- event listeners;
- callbacks;
- manipulação de eventos;
- arquitetura orientada a eventos.

---

## Estruturas de Dados

Foram utilizadas estruturas `Map` para armazenar:

- estado atual do usuário;
- pedidos realizados;
- fluxo de atendimento.

Exemplo:

```js
const fluxoUsuarios = new Map()
```

Isso ajudou a compreender melhor:

- armazenamento em memória;
- gerenciamento de estados;
- associação chave-valor.

---

## Expressões Regulares

O chatbot utiliza Regex para identificar palavras-chave.

Exemplo:

```js
msg.body.match(/(bom dia|boa tarde|oi|olá)/i)
```

Durante o projeto foi possível aprender:

- validação de texto;
- busca de padrões;
- tratamento de entrada do usuário.

---

## Variáveis de Ambiente

O projeto utiliza `dotenv` para ocultar informações sensíveis.

Exemplo:

```env
ATENDENTE=5511999999999@c.us
```

Isso ajudou a entender:

- segurança básica;
- configuração de ambientes;
- separação de credenciais.

---

## Automação com WhatsApp Web

A biblioteca `whatsapp-web.js` foi utilizada para:

- autenticação;
- leitura de mensagens;
- envio automático;
- gerenciamento da sessão.

Também foi necessário compreender:

- QR Code de autenticação;
- integração com Puppeteer;
- funcionamento do WhatsApp Web.

---

# Dificuldades Encontradas

Durante o desenvolvimento ocorreram algumas dificuldades:

- interpretação das mensagens enviadas pelos usuários;
- controle do fluxo de atendimento;
- tratamento de mensagens incompletas;
- autenticação inicial do WhatsApp;
- gerenciamento de estados do usuário.

Esses problemas exigiram ajustes na lógica do sistema e melhorias na validação das entradas.

---

# Melhorias Futuras

Possíveis melhorias para o projeto:

- integração com banco de dados;
- painel administrativo;
- respostas por IA;
- envio de mídia;
- histórico de atendimentos;
- múltiplos atendentes;
- integração com APIs externas.

---

# Conhecimentos Aplicados

Durante o projeto foram aplicados conhecimentos de:

- Algoritmos;
- Estruturas de Dados;
- Engenharia de Software;
- JavaScript;
- Node.js;
- Programação Assíncrona;
- Manipulação de Eventos;
- Automação.

---

# Considerações Finais

O desenvolvimento do chatbot permitiu aplicar conhecimentos acadêmicos em um projeto real, envolvendo automação de mensagens e organização de atendimento. Além do aprendizado técnico, o projeto também ajudou no desenvolvimento da lógica de programação, resolução de problemas e entendimento sobre integração entre sistemas.

