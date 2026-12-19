# Equipe

* Eike Fabrício da Silva
* João Henrique Barbosa Fernandes Alencar

# Documentação do iScout

Site Docusaurus da atividade Docs as Code do IFAL Campus Maceió. O iScout é composto pelo [frontend](https://github.com/iscout-app/proint-web) e pela [API](https://github.com/iscout-app/proint-api).

- [Site da documentação no GitHub Pages](https://iscout-app.github.io/iscout-docs/)
- [Repositório da documentação](https://github.com/iscout-app/iscout-docs)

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

## Publicação

A fonte de publicação é **GitHub Actions**, conforme a [configuração do repositório](https://github.com/iscout-app/iscout-docs/settings/pages). A cada push na `main`, o workflow instala as dependências com `npm ci`, gera o site com `npm run build` e publica o conteúdo de `build/`. A execução pode ser acompanhada na [aba Actions](https://github.com/iscout-app/iscout-docs/actions).

## Estrutura

- `docs/` contém as páginas que aparecem na barra lateral. As categorias são definidas por `_category_.json`.
- `src/pages/` contém a home e as páginas independentes.
- `blog/` recebe os posts de novidades, os autores e as tags.
- `static/img/` recebe as imagens do site.
- `docusaurus.config.js` concentra a configuração do site.
- `build/` é a saída gerada para publicação.
