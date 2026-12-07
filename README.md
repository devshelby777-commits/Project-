# Bombacafé Gourmet — site

Site responsivo do Bombacafé Gourmet, cafeteria temática na Rua Anita Garibaldi, 25 — Sé, São Paulo. A página reúne localização, horários, catálogo oficial, WhatsApp, Instagram e mapa.

## Estrutura

- `index.html` — conteúdo, metadados e links.
- `styles.css` — identidade visual, responsividade e animações.
- `script.js` — horários ao vivo, navegação, movimentos ligados ao scroll e interações.
- `assets/cafe-3d.png` — ilustração transparente da xícara.
- `assets/cappuccino-oficial.jpg` — foto do perfil oficial do Bombacafé.

## Movimento

A foto oficial do cappuccino cobre o hero de ponta a ponta e fica atrás do texto, sem painel branco; a sobreposição escura mantém a leitura e um acento sálvia discreto dialoga com a referência visual recebida. O enquadramento agora prioriza o lettering “O Café dos Heróis” na parte superior, com mais luminosidade, cor e contraste. A foto ganha entrada em máscara, vapor animado sobre a espuma, reflexo quente e deslocamento suave do enquadramento conforme o hero sai de cena. A xícara ilustrativa também flutua, solta vapor e acompanha a rolagem na seção “A casa”. O restante do site usa parallax, títulos revelados, faixa responsiva ao scroll, cartões empilhados e mapa revelado. As animações respeitam `prefers-reduced-motion`.

## Desenvolvimento

```bash
python3 -m http.server 3000 --bind 0.0.0.0
```

A publicação estática é montada em `dist/` pelo comando configurado no projeto WebDev. Para testar a lógica sem publicação, basta servir a raiz do repositório.

## Informações e cuidados para entrega comercial

Endereço, telefone, canais, horário e os destaques do cardápio estão descritos no site e devem ser reconfirmados pela empresa antes da entrega final, pois podem mudar. A página não inventa preços nem disponibilidade diária e direciona ao catálogo do WhatsApp.

A foto do cappuccino veio do perfil oficial. Obtenha autorização do Bombacafé para o uso comercial da imagem antes de vender/entregar uma versão final. A xícara PNG é uma ilustração, não uma fotografia de produto.

“Fundabom” é a Fundação de Apoio ao Corpo de Bombeiros; a cafeteria fica no térreo do edifício, segundo a Prefeitura de São Paulo e a própria Fundação.
- `assets/cappuccino-oficial.jpg` — foto do perfil oficial do Bombacafé.
- `assets/bombacafe-logo.png` — emblema enviado pelo usuário, preparado para uso futuro; ainda não substitui os elementos gráficos atuais do site.
