---
title: Modelo de dados
description: Tabelas do banco PostgreSQL do iScout, seus campos principais e como elas se relacionam.
sidebar_position: 2
---

O banco do iScout é um PostgreSQL com nove tabelas. O esquema é escrito em TypeScript no arquivo `src/db/schema.ts` da [API](https://github.com/iscout-app/proint-api) e aplicado ao banco pelo Drizzle com o comando `bun run db:push`, executado na [instalação](../guia-do-usuario/instalacao.mdx). As tabelas principais usam UUIDs gerados pelo banco como chave primária.

## Tabelas

| Tabela | O que guarda | Campos principais |
| --- | --- | --- |
| `users` | Contas de acesso | `name`, `email` (único), `password` |
| `teams` | Times de futebol | `fullName`, `shortName`, `iconUrl`, cores e `createdBy` (dono do time) |
| `athlete` | Dados pessoais do atleta | `name`, `birthdate` |
| `athlete_career` | Passagem de um atleta por um time | `athleteId` e `teamId` (chave), `shirtNumber`, `position`, `startedAt`, `finishedAt` e totais da carreira |
| `matches` | Partidas disputadas | `timestamp`, `homeTeamId`, `awayTeamId`, `homeScore`, `awayScore` |
| `match_athletes` | Desempenho de um atleta em uma partida | `athleteId`, `matchId` e `teamId` (chave), `position`, `goals`, `assists`, `yellowCards`, `redCards` |
| `trainings` | Dia de treino de um time | `teamId`, `date`, `concluded` |
| `training_class` | Atividade dentro de um treino | `trainingId`, `title`, `description`, `notes` |
| `athlete_training_class_stats` | Participação do atleta em uma atividade | `athleteId` e `trainingClassId` (chave), `present`, `notes`, `stats` (JSON livre) |

Os nomes das colunas no banco seguem o mesmo padrão *camelCase* do código, como `shirtNumber` e `homeTeamId`. As colunas terminadas em `Id`, além de `createdBy`, são chaves estrangeiras para a tabela correspondente.

## Relacionamentos

```mermaid
erDiagram
  users ||--o{ teams : cria
  teams ||--o{ athlete_career : elenco
  athlete ||--o{ athlete_career : carreira
  teams ||--o{ matches : "mandante ou visitante"
  matches ||--o{ match_athletes : escalação
  athlete ||--o{ match_athletes : desempenho
  teams ||--o{ trainings : agenda
  trainings ||--o{ training_class : atividades
  training_class ||--o{ athlete_training_class_stats : participação
  athlete ||--o{ athlete_training_class_stats : participação
```

## Atletas e times

Um atleta pode passar por vários times ao longo da carreira. Cada passagem é uma linha em `athlete_career`, com o número da camisa e a posição naquele time. Enquanto `finishedAt` está vazio, o atleta faz parte do elenco atual. Ao transferir o atleta, a API preenche `finishedAt` na passagem antiga e cria uma passagem no novo time.

:::note[Totais desnormalizados]
As colunas `matches`, `goals`, `assists`, `yellowCards` e `redCards` de `athlete_career` repetem a soma dos registros de `match_athletes`. A API atualiza esses totais ao registrar uma partida, para que a lista de jogadores não precise somar todas as partidas a cada consulta.
:::

## Senhas

A coluna `password` de `users` guarda apenas o hash da senha, gerado com `Bun.password.hash`. No login, a API compara a senha informada com esse hash e remove o campo da resposta.

:::warning[Alterações no esquema]
O `bun run db:push` aplica o esquema diretamente no banco configurado no `.env`. Para mudar uma tabela em um banco com dados reais, gere uma migração com `bun run db:generate` e revise o SQL antes de aplicá-la com `bun run db:migrate`.
:::

Para ver como a API usa essas tabelas, volte à [visão geral da arquitetura](./visao-geral.md).
