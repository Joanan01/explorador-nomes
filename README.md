# Explorador de Nomes do Brasil

Atividade 3 da disciplina de Tecnologias para interfaces de aplicações web.

O projeto consulta a API de nomes do IBGE (Censo 2010), permitindo buscar e comparar até três nomes por década, consultar um ranking por década e sexo e salvar nomes favoritos no navegador.

## Tema visual

Utilizei um fundo preto, painéis cinza escuro e detalhes em vermelho, seguindo o estilo do meu portfólio anterior. A interface foi feita com Tailwind CSS.

## Como executar

```bash
npm install
npm run dev
```

Abra o endereço mostrado no terminal. É necessário ter Node.js e internet para consultar o IBGE.

## Tecnologias

- React, TypeScript, Vite e Tailwind CSS.
- useFetch: faz a consulta à API, trata erros e cancela requisições anteriores.
- useLocalStorage: salva os nomes favoritos no navegador.
- Gráfico de barras feito com divs, sem biblioteca de gráficos.

## API utilizada

- https://servicodados.ibge.gov.br/api/v2/censos/nomes/ana
- https://servicodados.ibge.gov.br/api/v2/censos/nomes/ana%7Cjoao
- https://servicodados.ibge.gov.br/api/v2/censos/nomes/ranking?decada=1990&sexo=F

## Print da tela

![Tela inicial](docs/print.png)

### Exemplo de comparação (dados simulados para testar a interface)

![Comparação com valores simulados](docs/comparacao-simulada.png)

Os números do segundo print são fictícios. Para a entrega, recomenda-se substituir essa captura por uma consulta real à API do IBGE.

