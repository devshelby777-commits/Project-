# Bombacafé — proposta de site

Landing page responsiva para o **Bombacafé Gourmet** (Rua Anita Garibaldi, 25 — Sé, São Paulo).
Página estática, sem build: `index.html`, `styles.css`, `script.js` e a pasta `assets/`.

## Prévia local

```bash
python3 -m http.server 3000 --bind 0.0.0.0
# para preview local simples, use: node preview-server.mjs
# abra http://127.0.0.1:4175/
```

Sem Node, qualquer servidor estático serve:

```bash
python3 -m http.server 4175
```

## Estrutura

```
index.html            conteúdo e semântica
styles.css            identidade visual, layout responsivo e movimento
script.js             status ao vivo, menu, scroll suave, revelações, inclinação da foto
preview-server.mjs    servidor local (aceita Range, necessário para o vídeo)
assets/
  cappuccino-oficial.jpg   foto publicada pelo perfil oficial (17/09/2026)
  cafe-3d.png              ilustração PNG transparente da xícara, feita para esta página
  video/                   opcional: coloque bombacafe-hero.mp4 aqui
```

## Direção visual

Papel creme, espresso profundo e vermelho-sinal — as cores do próprio emblema da xícara.
Display em Fraunces (serifa variável, com itálico para "dos heróis"), texto em Instrument Sans
e etiquetas em DM Mono, o que dá o tom editorial de uma casa de café, não de um template.

Movimento contínuo, não dependente de scroll: a foto do cappuccino flutua lentamente e inclina
em 3D com o ponteiro (apenas em telas com mouse), um aro fino gira atrás dela, a xícara 3D ilustrativa flutua, inclina e acompanha o scroll na seção "A casa", a faixa vermelha corre em marquee e há um grão de textura sobre a
página. As entradas ao rolar são detalhe, não a única animação.

## Movimento (scroll orquestrado)

A animação é dirigida pela posição real do scroll, não por "aparecer e sumir":

- **Hero**: o texto sai em parallax mais rápido que a foto, que desce e cresce; o aro gira e desloca.
- **Ticker**: a velocidade e a direção da faixa respondem ao scroll — desce e acelera, sobe e inverte.
- **A casa**: seção fixada por ~2 telas; o título acende palavra por palavra, o grão gira e cresce, um
  "FUNDABOM" gigante desliza ao fundo e o cabeçalho troca para o modo escuro ao entrar na cena.
- **Balcão**: os três itens são cartões que se empilham (sticky) conforme você desce, com um holofote
  que segue o cursor dentro de cada um.
- **Instagram**: o aro gira com o scroll e a citação sobe em parallax.
- **Mapa**: entra por uma varredura da esquerda para a direita.
- **Rodapé**: o wordmark gigante sobe de dentro da borda.
- **Detalhes**: cursor próprio com anel que cresce em links (só ponteiro fino), botões magnéticos,
  barra de progresso lateral com marcador, títulos revelados por palavra em máscara.

Tudo é desligado com `prefers-reduced-motion` e nenhuma animação depende de vídeo ou de imagem extra.

## O que funciona de verdade

- **Status ao vivo**: calcula dia e hora em `America/Sao_Paulo` e mostra "Aberto agora · até 17h30",
  "Abre hoje · 8h30" ou "Fechado · abre segunda às 8h30". Atualiza a cada minuto.
- **Quadro de horários**: a linha do dia atual é destacada automaticamente.
- **Copiar endereço**: grava o endereço completo na área de transferência e confirma com um toast
  (com fallback para navegadores sem Clipboard API).
- **Menu mobile** acessível (`aria-expanded`, fecha com Esc e ao navegar).
- **Scroll suave** com Lenis, desligado em `prefers-reduced-motion`.
- **Mapa incorporado** (OpenStreetMap, sem chave e sem tela de consentimento) + botões para a
  ficha e a rota no Google Maps, telefone, WhatsApp e catálogo.
- **Vídeo opcional no hero**: se `assets/video/bombacafe-hero.mp4` existir, o script detecta e
  insere o vídeo em loop; sem o arquivo, o hero continua com a foto e o movimento ambiente.

## Dados usados (consultados em 06/12/2026)

- Nome público: **Bombacafé Gourmet** — assinatura "O café dos heróis".
- Endereço: Rua Anita Garibaldi, 25 — Sé, São Paulo — SP, CEP 01018-020.
- Telefone/WhatsApp: (11) 94967-0193 · catálogo: <https://wa.me/c/5511949670193>.
- Instagram oficial: <https://www.instagram.com/bombacafeoficial/> · Reels: `/reels/`.
- Foto do hero: publicação de 17/09/2026 — <https://www.instagram.com/bombacafeoficial/p/DdYUV7eNMsP/>.
- Google Maps: 4,6 ★ e 312 avaliações; horário segunda a sexta, 8h30–17h30; sábado e domingo fechado.
  <https://www.google.com/maps/place/Bombacaf%C3%A9/@-23.5521285,-46.6325363,17z>
- Cardápio: a ficha do Maps destaca café espresso, café com leite e trufas; a página não publica
  preços e direciona ao catálogo oficial.
- Contexto: Secretaria Municipal de Turismo de São Paulo cita a cafeteria temática no térreo da
  Fundabom, junto ao quartel histórico do Corpo de Bombeiros.
  <https://prefeitura.sp.gov.br/turismo/w/noticias/335113>

Nada foi inventado: não há preços, avaliações, história da casa, decoração ou serviços sem fonte.
O PNG 3D é uma ilustração gerada para o site, não uma foto ou representação de item real do cardápio.
O texto diz explicitamente que a história veio dessas fontes.

## Antes de publicar

1. **Autorização da foto**: `assets/cappuccino-oficial.jpg` é uma publicação do perfil oficial.
   Confirme com o Bombacafé o uso comercial antes de publicar; o rodapé já credita a fonte.
2. **Dados variáveis**: horário, nota, número de avaliações e cardápio mudam. Reconfira na ficha
   do Google Maps e nos canais oficiais; o rodapé e a seção "Visita" já avisam isso.
3. **Vídeo**: se for usar o clipe ilustrativo, deixe claro no rodapé que ele não é uma filmagem
   da cafeteria (a versão atual não inclui vídeo).
4. **Domínio antigo**: `bombacafe.com.br` abre hoje conteúdo sem relação com a cafeteria — não foi
   usado em nenhum link.
5. A página é uma **proposta independente**, não um canal oficial; isso está declarado no rodapé.
