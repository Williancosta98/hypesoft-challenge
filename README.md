# 🍔 Hypesoft Challenge - Controle de Estoque Fullstack

Este projeto foi desenvolvido como parte do desafio técnico para a vaga de Desenvolvedor. Trata-se de um sistema de gestão de estoque Fullstack.

## 🚀 Tecnologias Utilizadas

**Backend (API):**
- .NET 9 (C#)
- Clean Architecture (Domain, Infrastructure, API)
- MongoDB (NoSQL) containerizado via Docker

**Frontend (Dashboard):**
- React com TypeScript (Vite)
- Tailwind CSS para estilização responsiva
- Axios para integração de API
- Recharts para gráficos de BI

## ⚙️ Como rodar o projeto localmente

1. **Subir o Banco de Dados:**
   Certifique-se de ter o Docker instalado e rodando. Suba o container do MongoDB na porta `27017`.
2. **Iniciar a API (Backend):**
   Navegue até a pasta `src/Hypesoft.API` e execute o comando:
   `dotnet run`
3. **Iniciar o Dashboard (Frontend):**
   Navegue até a pasta do frontend, instale as dependências com `npm install` e inicie com:
   `npm run dev`

## 📋 Arquitetura e Decisões de Negócio

Optei por implementar uma base sólida de **Clean Architecture** no C# para garantir que as regras de negócio fiquem isoladas. O maior desafio técnico solucionado foi a serialização do tipo `Guid` do .NET para a persistência em binário/string no MongoDB, configurado via Injeção de Dependência e atributos Bson.

### 🚧 Próximos Passos (Backlog - Fase 2)
Para garantir uma entrega estável, funcional e de alta qualidade dentro do prazo estipulado, o escopo do **Sistema de Autenticação com Keycloak** foi estruturado para a Fase 2 do projeto. A arquitetura atual já está preparada para receber os *middlewares* de validação de token OAuth2 (JWT) nas rotas da API e a implementação do *React Router* para proteção das telas no frontend.
