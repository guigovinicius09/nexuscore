# 🏛️ Nexus Core

[![English](https://img.shields.io/badge/Language-English-blue?style=for-the-badge)](README.md)

![Next JS](https://img.shields.io/badge/Next-black?style=for-the-badge&logo=next.js&logoColor=white)
![Python](https://img.shields.io/badge/python-3670A0?style=for-the-badge&logo=python&logoColor=ffdd54)
![FastAPI](https://img.shields.io/badge/FastAPI-005571?style=for-the-badge&logo=fastapi)
![MySQL](https://img.shields.io/badge/mysql-4479A1.svg?style=for-the-badge&logo=mysql&logoColor=white)
![Google Gemini](https://img.shields.io/badge/google%20gemini-8E75B2?style=for-the-badge&logo=google%20gemini&logoColor=white)
![UML](https://img.shields.io/badge/UML-Documentation-333333?style=for-the-badge&logo=uml&logoColor=white)
![Status](https://img.shields.io/badge/status-em_desenvolvimento-blue?style=for-the-badge)
![License](https://img.shields.io/badge/license-MIT-green?style=for-the-badge)
![Version](https://img.shields.io/badge/version-0.2.0-darkred?style=for-the-badge)

> Plataforma inteligente para gestão de contratos. Converte documentos legais e eventos operacionais em indicadores financeiros e scores de risco para apoiar na tomada de decisão de negócios.

## 🎯 Objetivos

O **NexusCore** automatiza a extração e o monitoramento de obrigações contratuais. Impulsionado por IA (LLMs), o sistema analisa contratos em PDF, interpreta cláusulas complexas e extrai dados estruturados — como prazos, valores, obrigações e SLAs — diretamente para um banco de dados relacional. Isso elimina a "gestão de gavetas" (contratos não rastreados) e mitiga os riscos operacionais.

## ⚜️ Funcionalidades do MVP

### 🚀 Prova de Conceito (PoC) disponível no diretório `legacy_mvp`
- **Upload Simplificado:** Interface intuitiva para a ingestão local de contratos em PDF.

- **Processamento com IA:** Análise automatizada de documentos utilizando o Google Gemini SDK.

- **Extração de Dados Estruturados:** Conversão de alta precisão de textos jurídicos não estruturados em JSON com validação de formato rigorosa.

- **Dashboard de Obrigações:** Visão centralizada dos compromissos extraídos, prazos e valores financeiros.

## 📢 Nota da Evolução do Projeto: Do MVP ao Next-Gen

**Bem-vindo à nova fase do NexusCore!**

Tenho o prazer de anunciar que o **MVP Inicial (v0.1.0)** foi um sucesso absoluto. Na primeira fase, validei com sucesso o conceito central da aplicação: permitir que os usuários façam o upload de contratos em PDF, processá-los através de um LLM para extrair com precisão os prazos, valores financeiros e compromissos, e retornar dados estruturados ao usuário.

Tendo comprovado o valor e a viabilidade da lógica básica, iniciamos a transição oficial para a **Fase de Escalabilidade e Expansão de Recursos (v0.2.0+)**. 

Para suportar o roadmap do projeto e garantir uma maior escalabilidade em nível corporativo, toda a tecnologia base foi atualizada. Houve uma transição do uso direto do SQLite em um monolito leve para uma arquitetura robusta **Docker-First**, apoiada por **FastAPI** (Python), **Next.js 16** e **MySQL**. Esta reestruturação moderna abre os caminhos para novas funcionalidades avançadas, desempenho superior e melhor escala do produto.

Obrigado por acompanhar esta jornada enquanto o NexusCore evolui!

## 🏗️ Arquitetura

O NexusCore foi atualizado para uma arquitetura moderna e desacoplada, utilizando uma abordagem `Docker-First` para garantir a consistência do ambiente de desenvolvimento.

* **Frontend:** Next.js 16 (Framework React)
* **Backend:** Python com FastAPI (Alta performance, fácil construção de APIs)
* **Banco de Dados:** MySQL 8.0 (Banco de dados relacional robusto)
* **Infraestrutura:** Docker & Docker Compose
