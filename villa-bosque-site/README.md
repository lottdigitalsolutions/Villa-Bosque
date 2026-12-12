# Villa Bosque · site

Código do protótipo feito no Claude Design: a tela de escolha (Litoral Norte × Litoral Sul) e o site completo da Villa Bosque, com os mesmos componentes, animações, traduções (PT/EN/ES) e imagens.

## Rodar

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # gera a pasta dist/ para publicar
```

Precisa de Node 20 ou mais novo.

## Páginas

| Endereço         | Arquivo                    | O que é |
|------------------|----------------------------|---------|
| `/`              | `index.html`               | Tela de escolha. HTML e CSS puros, sem JavaScript. |
| `/villa-bosque/` | `villa-bosque/index.html`  | Site da Villa Bosque, em React. |

## Estrutura

```
index.html                  tela de escolha
src/escolha.css             estilos da tela de escolha
villa-bosque/index.html     página da Villa Bosque
src/villa/main.jsx          ponto de entrada
src/villa/VillaBosque.jsx   lógica (classe Component) + template JSX da página
src/villa/villa.css         estilos globais da página
src/villa/dc-runtime.jsx    base que liga a lógica ao template
public/assets/              fotos (WebP), vídeo e imagens da CasaBelga
```

### Como o `VillaBosque.jsx` está organizado

- `class Component extends DCLogic`: estado, galeria, calendário, traduções (`this.I18N`), animação do coelho, guia do hóspede etc. O `renderVals()` devolve os valores que o template usa.
- `template(v)`: o HTML da página em JSX. Valores dinâmicos vêm de `v.algumaCoisa`.
- Os estilos inline do protótipo foram mantidos como texto (`__css("...")`) para ficar idêntico ao protótipo.
- `setState` é síncrono como no protótipo (`dc-runtime.jsx`), então a lógica funciona sem adaptações.

## Antes de publicar

- **Link da CasaBelga**: na tela de escolha o botão "Conhecer a CasaBelga" ainda aponta para o protótipo no Claude. Troque pelo endereço do site da CasaBelga em `index.html`.
- **Endereço do site**: as imagens usam caminhos absolutos (`/assets/...`), então publique na raiz do domínio (Vercel, Netlify, Hostinger etc.).
- **Calendário**: as datas ocupadas ainda são fixas na lógica. Para sincronizar com o Airbnb é preciso o link iCal (.ics) da cliente e uma função no servidor que leia esse link.
- **Depoimentos**: os textos de exemplo devem ser trocados pelos reais.
