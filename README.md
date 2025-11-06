# ang-simulador-financiamento

Simulador simples de financiamento imobiliário construído em Angular. Permite inserir o valor do imóvel e visualizar duas modalidades de simulação (básica e com reforço de entrada), apresentando valores financiados, entradas, juros e parcelas.

- **Deploy:** https://ang-simulador-financiamento.vercel.app/
- **Stack principal:** Angular 17 standalone + TypeScript + CSS puro

## Funcionalidades

- Entrada com máscara monetária em tempo real (`R$ 0.000,00`)
- Cálculo automático dos seguintes itens:
  - Valor do imóvel
  - Valor para simulação
  - Valor da entrada
  - Valor a ser financiado sem juros (80% Caixa)
  - Valor a ser financiado com juros (multiplicador 2,5)
  - Valor estimado das parcelas (420 meses)
- Tema noturno responsivo com cartões e dados destacados

## Executando localmente

```bash
npm install
npm start
```

O servidor de desenvolvimento inicia em `http://localhost:4200`. Salve as alterações para recarregar a página automaticamente.

## Scripts disponíveis

- `npm start` – executa o servidor de desenvolvimento (`ng serve`)
- `npm run build` – gera a versão de produção em `dist/simulador`
- `npm test` – executa a suíte de testes (Karma + Jasmine)

## Estrutura relevante

- `src/main.ts` – bootstrap do app standalone
- `src/app/app.component.*` – componente principal com lógica e layout das simulações
- `src/styles.css` – estilos globais (tema noturno)

## Hospedagem

O projeto `ang-simulador-financiamento` está publicado na Vercel e acessível via https://ang-simulador-financiamento.vercel.app/.

## Licença

Livre para uso interno. Adapte conforme necessário.

