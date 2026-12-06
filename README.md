# Equipe

* Eike Fabrício da Silva
* João Henrique Barbosa Fernandes Alencar

# Documentação do iScout

Site Docusaurus da atividade Docs as Code do IFAL Campus Maceió. O iScout é composto pelo [frontend](https://github.com/iscout-app/proint-web) e pela [API](https://github.com/iscout-app/proint-api).

## Rodar a documentação

Use Node.js 22 ou superior com npm para rodar a documentação. No Node.js 20, uma dependência do Docusaurus emite um aviso de compatibilidade.

```bash
npm ci
npm run start -- --port 3001
```

Acesse [http://localhost:3001/iscout-docs/](http://localhost:3001/iscout-docs/). A porta 3001 permite rodar a documentação ao lado da API do iScout, que usa 3000 por padrão.

Para validar o build de produção:

```bash
npm run build
```

## Estrutura

- `docs/` contém as páginas que aparecem na barra lateral. As categorias são definidas por `_category_.json`.
- `src/pages/` contém a home e as páginas independentes.
- `blog/` recebe os posts de novidades, os autores e as tags.
- `static/img/` recebe as imagens do site.
- `docusaurus.config.js` concentra a configuração do site.
- `build/` é a saída gerada para publicação.
