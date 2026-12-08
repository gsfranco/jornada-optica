# Jornada Ótica — Protótipo navegável (Venda+ v2)

Protótipo navegável da **Jornada Ótica**, uma venda guiada em 6 etapas dentro do shell da v2 do Venda+ (`acert-venda-mais-web`):

1. **Receita**: busca do cliente por CPF, faixa etária, receita (esférico, cilíndrico, eixo e adição), prisma, captura da receita por IA e alertas.
2. **Anamnese**: lente que o cliente usa hoje (abas **Por nome** e **Por marcação**), profissão, hobbies, tempo de tela e uso principal.
3. **Armação**: material e tipo, armação da loja (busca por SKU) ou do cliente, EPI, medidas do aro e de montagem, captura de medidas por IA.
4. **Catálogo**: filtros, material recomendado, lentes recomendadas e mídias de exemplo.
5. **Tratamentos e coloração**: tratamentos inclusos e adicionais, bloqueios e incompatibilidades.
6. **Resumo**: itens do pedido, parcelamento, sugestões para reduzir o valor, termo de ciência e assinatura.

As validações seguem o backend `prescriptions`. As telas que continuam na v1 aparecem como placeholders identificados.

## Como abrir

Abra o `index.html` no navegador ou publique o repositório no GitHub Pages. A página carrega React, lucide e a fonte Inter por CDN, então precisa de internet.

O botão **Protótipo**, no canto inferior direito, mostra os CPFs de teste e simula o modo totem, o erro no catálogo e o usuário sem permissão.

## Estrutura

| Caminho | Conteúdo |
|---|---|
| `index.html` | Protótipo compilado (CSS e JS embutidos) |
| `assets/` | Logo do Venda+ |
| `uploads/` | Mídias de exemplo do catálogo e dos tratamentos |
| `prototipo-src/` | Código-fonte editável (`app.jsx`, `template.html`, configuração do Tailwind e `build.sh`) |

## Como editar

1. Altere `prototipo-src/app.jsx`.
2. Na pasta `prototipo-src/`, instale as dependências uma vez: `npm i -D @babel/cli @babel/core @babel/preset-react tailwindcss@3.4.16`.
3. Rode `./build.sh`. O script gera de novo o `index.html` na raiz.
