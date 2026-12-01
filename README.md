# Arfox Sodré Advocacia — landing page

Primeira versão para apresentação. Site estático em [Astro](https://astro.build).

## Rodar

Precisa do Node.js 22.23.4 ou mais novo.

```bash
npm install
npm run dev      # http://localhost:4321
npm test         # gera o site e confere o HTML
npm run preview  # serve a versão gerada
```

## Onde mudar o conteúdo

| O quê | Arquivo |
|---|---|
| Telefone, endereço, nota do Google, registros OAB | `src/data/site.ts` |
| Textos, áreas, sócias, passos, dúvidas | `src/data/conteudo.ts` |
| Avaliações do carrossel | `src/data/avaliacoes.ts` |
| Cores e tipografia | `src/styles/global.css` |
| Fotos e logo | `src/assets/img/` |

A nota e o total de avaliações são fixos (copiados em 01/12/2026), não se atualizam sozinhos.

## Animações

- Para um bloco surgir ao rolar a página, adicione o atributo `data-revelar` nele. O efeito está em
  `src/layouts/Layout.astro` (quando) e `src/styles/global.css` (como).
- O carrossel troca por esmaecimento; os tempos ficam no início do script de `src/components/Avaliacoes.astro`.
- Em aparelhos que pedem menos movimento, os blocos só esmaecem, sem deslizar.

## Publicar na Vercel

Em [vercel.com/new](https://vercel.com/new), importe este repositório e clique em **Deploy**.
O Astro é reconhecido automaticamente.

## Antes de publicar de verdade

- [ ] Cliente validar os textos, as listas de serviços e a descrição de cada sócia.
- [ ] Informar os números de inscrição na OAB (`registros` em `src/data/site.ts`).
- [ ] Confirmar WhatsApp, endereço (e sala) e demais dados.
- [ ] Advogada responsável validar a exibição das avaliações conforme o Provimento 205/2021.
- [ ] Trocar as fotos individuais pelas atuais e dizer quem aparece em cada uma.
- [ ] Pedir o logo em vetor.
- [ ] Antes de anunciar: medição de conversão, aviso de cookies e política de privacidade.
- [ ] Ligar a indexação (`indexar: true` em `src/data/site.ts`) e configurar o domínio.
