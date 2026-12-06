---
title: Visão geral da arquitetura
description: Componentes do iScout, como eles se comunicam e como o código da API está organizado.
sidebar_label: Visão geral
sidebar_position: 1
---

O iScout tem três partes: uma interface web que roda no navegador, uma API REST que concentra as regras de negócio e um banco de dados PostgreSQL. Cada parte pode ser executada e publicada de forma independente.

```mermaid
flowchart LR
  U([Usuário]) --> F["Frontend web<br/>React + Vite"]
  F -- "JSON em /api/v1" --> A["API REST<br/>Bun + Elysia"]
  A -- "SQL via Drizzle" --> B[("PostgreSQL")]
```

## Componentes

| Componente | Tecnologias | Responsabilidade | Repositório |
| --- | --- | --- | --- |
| Frontend | React, Vite, TanStack Query, Tailwind CSS | Telas, gráficos, cálculo da nota de desempenho e geração dos relatórios em PDF | [proint-web](https://github.com/iscout-app/proint-web) |
| API | Bun, Elysia, Zod, JWT | Autenticação, validação dos dados e regras de negócio | [proint-api](https://github.com/iscout-app/proint-api) |
| Banco de dados | PostgreSQL, Drizzle ORM | Armazena usuários, times, atletas, partidas e treinos | [proint-api](https://github.com/iscout-app/proint-api) |

## Como uma requisição percorre o sistema

1. O usuário age em uma tela, por exemplo ao salvar as estatísticas de uma partida.
2. O frontend envia a requisição para `/api/v1`. Em desenvolvimento, o proxy do Vite repassa esse caminho para a API na porta `3000`, como descrito na [instalação](../guia-do-usuario/instalacao.mdx).
3. A API confere o cookie de sessão, valida o corpo da requisição com um esquema Zod e executa a regra de negócio.
4. O Drizzle ORM traduz a operação em SQL e o PostgreSQL grava ou devolve os dados.
5. A API responde em JSON e o frontend atualiza a tela.

## Autenticação

A rota `/auth/sign-up` cria a conta e a rota `/auth/sign-in` faz o login. Nas duas, a API gera um token JWT válido por um dia e o devolve em um cookie `httpOnly` chamado `auth`, que o JavaScript da página não consegue ler. O navegador envia esse cookie automaticamente nas chamadas seguintes, e todas as demais rotas recusam requisições sem um token válido.

:::info[Sessão expirada]
Quando a API responde com o status 401 ou 403, o frontend avisa que a sessão expirou e leva o usuário de volta para a tela de login.
:::

## Organização da API

Cada funcionalidade da API fica em um módulo próprio dentro de `src/modules`, sempre com a mesma divisão de arquivos:

```text title="proint-api/src"
db/schema.ts          # tabelas e relações do banco
index.ts              # cria o servidor com o prefixo /api/v1
modules/
├── auth/             # cadastro, login e verificação do cookie
├── team/             # times, elenco e treinos
│   └── submodules/
│       ├── athlete/
│       └── trainings/
├── athletes/         # perfil e partidas de um atleta
└── matches/          # partidas e estatísticas por atleta
```

| Arquivo do módulo | Conteúdo |
| --- | --- |
| `index.ts` | Rotas HTTP do módulo |
| `model.ts` | Esquemas Zod que validam parâmetros e corpos de requisição, com mensagens em português |
| `service.ts` | Regras de negócio e acesso ao banco pelo Drizzle |

As rotas ficam agrupadas por recurso:

| Prefixo | Uso |
| --- | --- |
| `/api/v1/auth` | Cadastro e login |
| `/api/v1/teams` | Times do usuário, elenco, transferências e treinos |
| `/api/v1/athletes` | Perfil de um atleta e histórico de partidas |
| `/api/v1/matches` | Registro, consulta e edição de partidas |

:::note[Cálculos feitos no navegador]
A API guarda gols, assistências e cartões, mas não guarda a nota de desempenho. O frontend calcula essa nota e monta os relatórios em PDF no próprio navegador, com a biblioteca jsPDF.
:::

As tabelas usadas por esses módulos estão descritas no [modelo de dados](./modelo-de-dados.md).
