# :classical_building: Nexus Core

![Node.js](https://img.shields.io/badge/Node.js-Runtime-339933?logo=node.js)
![Express.js](https://img.shields.io/badge/Express.js-Framework-000000?logo=express)
![Gemini AI](https://img.shields.io/badge/Google%20Gemini-2.5%20Flash-4285F4?logo=google)
![SQLite](https://img.shields.io/badge/SQLite3-Database-003B57?logo=sqlite)

> Plataforma inteligente para gestão de contratos. Converte documentos legais e eventos operacionais em indicadores financeiros e scores de risco para suporte à tomada de decisão de negócio.

## :dart: Objetivos

O **Nexus Core** automatiza a extração e o monitoramento de compromissos contratuais. Utilizando Inteligência Artificial (LLMs), o sistema lê contratos em formato PDF, interpreta cláusulas complexas e extrai dados estruturados (prazos, valores, obrigações e SLAs) diretamente para um banco de dados relacional, eliminando a "gestão de gaveta" e mitigando riscos operacionais.

## :fleur_de_lis: Funcionalidades (MVP)

- **Upload Simplificado:** UI intuitiva para envio de contratos locais em PDF.
- **Processamento Inteligente:** Leitura automatizada via Google Gemini SDK.
- **Extração Estruturada:** Conversão de texto livre jurídico para formato JSON rigoroso.
- **Dashboard de Obrigações:** Visualização em tabela dos compromissos, datas e valores extraídos.

## :hammer_and_wrench: Tecnologias Utilizadas

**:framed_picture: Frontend**

Interface de upload elistagem de compromissos

**:gear: Backend**

- **Runtime**: Node.js
- **Framework Web**: Express.js
- **IA**: Google Gemini SDK (`Gemini-2.5-flash`)
- **Banco de Dads**: SQLite3 (via `better-sqlite3`)
- **Middleware de arquivos**: Multer

## :file_folder: Estrutura do Projeto

```text
nexuscore/
├── backend/
│ ├── server.js # Ponto de entrada da API Express
│ ├── package.json # Dependências do projeto
│ └── .env # Variáveis de ambiente (não versionado)
├── database/ # Arquivo do banco SQLite
├── docs/ # Documentação
│ ├── diagram.puml
│ └── README.md
└── frontend/ # Arquivos da interface do usuário
```

## :hammer_and_wrench: Instalação & Execução

Para garantir a inicialização correta com o servidor, certifique-se de possuir o Node.js instalado em sua máquina, depois instale os pacotes do Node através de comandos no terminal, antes da execução do servidor

[`Node.js`](https://nodejs.org)

## 🚀 Como Executar Localmente

### Pré-requisitos

Certifique-se de ter o [Node.js](https://nodejs.org) (versão 18+ recomendada) instalado em sua máquina.

### 1. Clonar e Instalar

Faça o clone do repositório e instale todas as dependências do backend com um único comando:

```bash
cd backend
npm install
```

_(O `package.json` já deve conter express, multer, cors, better-sqlite3 e @google/generative-ai)_

### 2. Configurar Variáveis de Ambiente

Por segurança, nunca coloque sua chave de API direto no código. Crie um arquivo chamado `.env` na raiz da pasta `backend` e adicione sua chave do Google AI Studio:

```env
PORT=3000
GEMINI_API_KEY=sua_chave_de_api_aqui
```

### 3. Iniciar o Servidor

Com as dependências instaladas e o `.env` configurado, inicie o servidor:

```bash
node server.js
```

O servidor estará rodando em `http://localhost:3000`.
