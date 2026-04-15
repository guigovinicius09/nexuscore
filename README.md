# 🏛️ Nexus Core

[![Português](https://img.shields.io/badge/Language-Portuguese-darkgreen?style=for-the-badge)](README.pt-br.md)

![Next JS](https://img.shields.io/badge/Next-black?style=for-the-badge&logo=next.js&logoColor=white)
![Python](https://img.shields.io/badge/python-3670A0?style=for-the-badge&logo=python&logoColor=ffdd54)
![FastAPI](https://img.shields.io/badge/FastAPI-005571?style=for-the-badge&logo=fastapi)
![MySQL](https://img.shields.io/badge/mysql-4479A1.svg?style=for-the-badge&logo=mysql&logoColor=white)
![Google Gemini](https://img.shields.io/badge/google%20gemini-8E75B2?style=for-the-badge&logo=google%20gemini&logoColor=white)
![UML](https://img.shields.io/badge/UML-Documentation-333333?style=for-the-badge&logo=uml&logoColor=white)
![Status](https://img.shields.io/badge/status-in_development-blue?style=for-the-badge)
![License](https://img.shields.io/badge/license-MIT-green?style=for-the-badge)
![Version](https://img.shields.io/badge/version-0.2.0-darkred?style=for-the-badge)

> Intelligent platform for contract management. Converts legal documents and operational events into financial indicators and risk scores to support business decision-making.

## 🎯 Objectives

**NexusCore** automates the extraction and monitoring of contractual commitments. Powered by Artificial Intelligence (LLMs), the system parses PDF contracts, interprets complex clauses, and extracts structured data—such as deadlines, values, obligations, and SLAs—directly into a relational database. This eliminates "drawer management" (untracked contracts) and mitigates operational risks.

## ⚜️ MVP Features

### 🚀 Proof of Concept (PoC) available in the `legacy_mvp` directory
- **Streamlined Upload:** Intuitive UI for local PDF contract ingestion.

- **AI-Powered Processing:** Automated document parsing leveraging the Google Gemini SDK.

- **Structured Data Extraction:** High-precision conversion of unstructured legal text into schema-strict JSON.

- **Obligations Dashboard:** Centralized view of extracted commitments, deadlines, and financial values.

## 📢 Project Evolution Note: From MVP to Next-Gen

**Welcome to the new phase of NexusCore!**

I'm thrilled to announce that my **Initial MVP (v0.1.0)** was a complete success. In my first phase, I successfully validated the core concept of my application: enabling users to upload PDF contracts, processing them through an LLM to accurately extract deadlines, financial values, and commitments, and returning organized data to the user.

Having proven the value and viability of this core logic, I am now officially transitioning into the **Scaling and Feature Expansion Phase (v0.2.0+)**. 

To support my growing roadmap and ensure enterprise-grade reliability, I have upgraded my foundational tech stack. I transitioned from a lightweight SQLite setup to a robust, **Docker-First** architecture powered by **FastAPI** (Python), **Next.js 16**, and **MySQL**. This modern restructuring paves the way for advanced functionalities, superior performance, and a highly scalable environment.

Thank you for following this journey as I continue to evolve NexusCore!

## 🏗️ Architecture

NexusCore has been upgraded to a modern, decoupled architecture using a `Docker First` approach to ensure consistency across all environments.

* **Frontend:** Next.js 16 (React framework)
* **Backend:** Python with FastAPI (High performance, easy to build APIs)
* **Database:** MySQL 8.0 (Robust relational database)
* **Infrastructure:** Docker & Docker Compose

<!-- ## :hammer_and_wrench: Tecnologias Utilizadas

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

O servidor estará rodando em `http://localhost:3000`. -->
