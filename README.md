# bio-arvore

Gerador das páginas **Presença** da Femik: uma página de links para a bio, feita a partir de um arquivo de configuração por negócio.

- **Exemplo publicado:** https://kimciddev.github.io/bio-arvore/studio-aurora/
- **Estado:** protótipo, etapa 1 de 5, em validação.

Este repositório é público. **Aqui só entram negócios fictícios.** Configuração e fotos de clientes reais ficarão em um repositório privado, a partir da etapa 3.

## Como usar

Precisa do Node 20 ou mais novo. Não há nada para instalar.

```bash
npm run gerar   # confere os dados e grava as páginas em docs/
npm run teste   # testes do gerador
```

Se algum dado estiver errado, o gerador lista os problemas e não grava nada.

## Publicação

GitHub Pages em Settings → Pages: "Deploy from a branch", branch `main`, pasta `/docs`. Cada envio para o `main` publica de novo.

## Pastas

| Pasta | O que tem |
|---|---|
| `exemplos/<slug>/` | `config.json` e imagens de cada negócio fictício |
| `temas/` | Cores, fonte e formato da moldura das fotos |
| `layouts/v1/` | O layout, igual para todos os negócios |
| `gerador/` | Conferência dos dados, textos da interface e geração |
| `docs/` | Resultado publicado no GitHub Pages. Não editar à mão |

## Criar outro exemplo

1. Copie `exemplos/studio-aurora` com o nome do novo endereço.
2. Edite o `config.json`; o `slug` precisa ser igual ao nome da pasta.
3. Rode `npm run gerar`, confira e envie as mudanças.

`"demonstracao": true` mostra o aviso de modelo demonstrativo e impede a página de aparecer no Google.

Limites atuais: 6 fotos, 8 links e 300 KB por imagem. A foto principal aparece um pouco mais alta que larga; em logos, deixe uma margem nas laterais.

## Etapas

- [ ] 1. Uma página fictícia no ar (em validação)
- [ ] 2. Três segmentos, três idiomas e QR code
- [ ] 3. `link.femik.ca` e repositório privado de clientes
- [ ] 4. Contagem de visitas e cliques, com relatório
- [ ] 5. Cadastro no CRM com botão "Publicar"

Fonte DM Sans sob licença OFL (`temas/fontes/dm-sans-OFL.txt`).
