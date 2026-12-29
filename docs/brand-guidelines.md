# Brand Guidelines v1.0 — Celer Capital

> Consolidado a partir de: Manual de Marca (PDF oficial), S — Segmentação de Mercado, T — Tagueamento (Persona Rodrigo) e do mockup HTML v3 já validado conceitualmente. Fonte única de verdade para a construção do site.

## ⚠️ Correção de escopo (ler antes de tudo)

O texto institucional do PDF do manual de marca (seção "Apresentação da Empresa") descreve a Celer como **"indústria de investimentos"**, **"instituição financeira"** e **"parceiro de investimentos"**. Isso é boilerplate genérico de template de manual de marca — **não reflete o negócio real** e é exatamente o erro que já ocorreu na v1 do site (ver histórico do projeto).

**O que a Celer realmente é:** uma **securitizadora** sediada em Curitiba, especializada em **antecipação de recebíveis** (duplicatas, cheques pré, notas fiscais a prazo) para PMEs industriais e distribuidoras. Ela **compra o recebível a desconto e entrega capital imediato** — não gerencia investimentos de terceiros, não é assessoria, não existe uma "carteira" que o cliente do Lado 1 acompanha.

Toda vez que este documento (ou qualquer copy) precisar descrever "o que a Celer é", usar a formulação acima — nunca a linguagem de "instituição financeira"/"parceiro de investimentos" do PDF. Cores e o conceito "agilidade + sofisticação clássica" do manual continuam 100% válidos — só a descrição textual do negócio está errada.

**Exceção (2026-12-29): a página `/investir`.** A Celer também capta investidores, e o cliente forneceu copy própria para eles. Nessa página, termos como "soluções de investimento" e "carteira de recebíveis" estão corretos e vieram do cliente. As regras acima, e a lista de termos proibidos da seção 2, continuam valendo para a home, que fala com quem antecipa recebíveis.

**`/investir` também tem visual próprio.** O cliente achou a primeira versão "muito branca" e "muito sóbria" e pediu mais azul e imagens, com a C4S como referência. Por isso a página não segue o fundo único claro da home: alterna blocos navy com foto e blocos em `--color-celeste` (#E3EBF8, o navy-bright diluído). As fotos escuras usam `FotoAzul`, que pinta a imagem com o azul do fundo. O contraste foi medido de 320 a 1920px: no pior ponto, 4,7:1 em texto normal e 3,8:1 no título grande. **Quem trocar uma foto precisa medir de novo.**

## ⚠️ Pivô visual v2 (2026-07-10 — ler antes de implementar UI)

Depois de ver a v1 implementada, o usuário pediu uma correção de rumo visual significativa em relação ao que este documento descrevia originalmente. As seções 3–6 abaixo já foram atualizadas para refletir isso, mas o resumo da mudança:

1. **Logo real substitui o conceito do manual.** O manual oficial (PDF) descrevia duas letras "C" sobrepostas em geometria hexagonal. O cliente forneceu arquivos de logo reais (`3_celerlogo.webp`, `7_celerlogo.webp`) com um design diferente: um ícone oval contendo um gráfico de barras ascendentes (formando um "C" por espaço negativo) + wordmark "celer." / "capital" em minúsculas. **Esse é o logo válido agora** — a descrição da seção 5 foi reescrita para refletir isso. Os arquivos fornecidos só existem na versão branca/clara (funcionam sobre fundo escuro; não existe ainda uma versão navy/dourada para uso sobre fundo claro).
2. **Coolvetica substitui Cormorant Garamond como fonte de display.** É a fonte de marca real do cliente (Adobe Fonts). Arquivo já recebido e integrado (5 cortes: Light/Regular/Bold + itálico normal e bold) — ver seção 4.
3. **Sistema de "cor única de fundo" substitui a alternância Navy→Black→Cream.** O usuário quer o site majoritariamente numa cor clara única (cream), com variação vinda de **cards com tons suaves** (soft tints), não de seções inteiras em cores diferentes — nas referências que inspiraram esse pivô (Clause, Finpay), o padrão é fundo claro dominante + 1-2 seções escuras como pontuação, não alternância seção-a-seção. Hero e CTA Final são os dois "bookends" escuros (navy/ink) mantidos de propósito; todo o resto do site é cream.
4. **Cantos arredondados em tudo.** Botões viraram pill (`rounded-full`), cards `rounded-2xl`/`rounded-3xl`. O antigo padrão "institucional flat" (`rounded-none`) foi abandonado.
5. **Blocos centralizados.** Títulos de seção e containers centralizados na página (Hero virou coluna única centralizada, sem o split assimétrico 55/45 da v1). Parágrafos longos dentro de cards continuam alinhados à esquerda — só os blocos/títulos centralizam, não todo texto corrido.

## ⚠️ Pivô de paleta + conteúdo v3 (2026-07-12 — ler antes de implementar UI)

Nova rodada de correções, desta vez sobre cor e conteúdo (não mais sobre layout/estrutura, que ficou definido no pivô v2 acima):

1. **Paleta trocada pelas cores oficiais reais da identidade Celer.** As cores usadas nos pivôs v1/v2 (#011E2E navy, #996515 gold, #096993 teal, #F7F4EF cream) eram aproximações — o cliente confirmou a paleta institucional real: `#001A4B` (Navy) / `#E2AF0C` (Gold) / `#EFF1F4` (Cream) / `#0B0C0C` (Ink). O token Teal e o token Silver foram **removidos** — não fazem parte da paleta real e não têm mais uso no site. Ver seção 3 (já atualizada) para a tabela completa.
2. **Novo gold é bem mais claro que o antigo** (#E2AF0C vs. #996515) — isso quebrou contraste em dois pontos e exigiu correção: texto branco sobre gold (botões) caiu pra ~2:1, corrigido trocando pra texto navy (~8.3:1); texto gold sobre cream (eyebrows/labels) caiu pra ~1.8:1, corrigido com um novo token só-para-texto, `gold-dark` (#7C6007, ~5.2:1 sobre cream — ver seção 3). Regra: `gold` puro é só para fundo (botões, backgrounds) ou texto sobre fundo escuro; `gold-dark` é para texto sobre fundo claro.
3. **Eyebrows removidos de todas as seções.** O padrão "LABEL PEQUENA EM CAPS + linha dourada" que aparecia acima de cada H2 (Processo, Para Quem, CTA Final) foi removido inteiramente — os H2 agora lideram a seção diretamente, sem rótulo acima.
4. **Seções "Diferenciais" e "Quebra de Objeção" removidas.** Comparavam a Celer com bancos/outras operações ("isso não é empréstimo", "banco vê score, Celer vê nota fiscal") — linguagem educacional/comparativa desnecessária pro público-alvo, que já chega ao site sabendo o que é securitização e já esperando essa diferença. Substituídas por duas seções novas, ambas derivadas do documento de Segmentação de Público do cliente:
   - **Soluções** — catálogo direto dos instrumentos que a Celer antecipa (duplicatas, notas fiscais a prazo, cheques pré-datados, contratos e mensalidades). Sem H2/subtexto visível (só um `h2` `sr-only` pra manter landmark de acessibilidade) — é puramente uma grade de referência rápida.
   - **Atendimento** — foca em atendimento direto e resposta rápida, sem nenhuma comparação com bancos/concorrentes. Reforça que o cliente recebe o crédito quando precisa, não depois de um processo lento.
5. **"Para Quem" reescrita com frases-gancho por segmento.** Os 4 cards agora abrem com uma frase de identificação direta por segmento (indústria/metalurgia, distribuidora/atacado, serviços B2B, restrição bancária) em vez de descrição genérica de "situação". O card de restrição bancária tem destaque visual (borda superior dourada) — maior potencial de conversão segundo a Segmentação.
6. **Pill "Securitizadora" removida da Hero**, e a segunda linha do headline ("não deveria esperar.") passou a usar `gold` (não mais itálico dourado — ver correção na seção 4/tagline abaixo, que também estava desatualizada apontando pra Cormorant Garamond).

## ⚠️ Rodada de gradientes + institucional (2026-07-31 — ler antes de implementar UI)

Pedido do cliente depois de ver o site pronto. Não mexe na estrutura definida
nos pivôs anteriores, só na superfície e em duas seções novas:

1. **Nada de cor chapada.** Ver "Sistema de gradientes" na seção 6. O token
   `#003599` (Navy Bright) entrou por pedido do cliente e não é uma variação
   gerada a partir da paleta.
2. **Seção "Sobre" adicionada, com duas exceções deliberadas a este manual:**
   - É a **única seção com título alinhado à esquerda** — o manual pede blocos
     de seção centralizados (pivô v2, item 5). O layout de duas colunas com
     Missão e Visão à direita foi pedido explicitamente pelo cliente.
   - É a **única seção que explica o mecanismo da antecipação** ("não precisa
     esperar 30, 60 ou 90 dias"). O pivô v3 tinha removido esse tipo de texto
     por considerar que o visitante já chega sabendo. O texto veio pronto do
     cliente.
3. **Seção "Valores" adicionada**, com um acordeão de 6 painéis em gradiente
   escuro. Painéis são cards, não fundo de seção: a regra dos dois únicos
   momentos escuros da página continua valendo, porque a seção em si fica no
   wash claro.

## ⚠️ Rodada 2026-11-24 — favicon e a resposta sobre sigilo

1. **O site passou a ter favicon.** Não tinha nenhum, e o navegador mostrava o globo genérico na aba. São `web/src/app/icon.png` (512px) e `apple-icon.png` (180px), gerados a partir de `public/logo/celer-icon.png` pela convenção de arquivo do Next — sem `<link>` escrito à mão.

   O desenho é quadrado navy com a marca em creme por cima. **O ícone sozinho não serve de favicon:** ele é creme claro sobre transparente e sumiria na aba clara do navegador. O navy é o que o torna visível.

   A marca ocupa 86% do quadrado, não menos. Comparado em 16px, que é o tamanho real da aba: em 74% o oval e as barras viram um borrão só; em 94% encosta nos cantos. Quem for trocar o ícone **precisa olhar o resultado em 16px**, não em tamanho cheio.

   O `apple-icon` vai sem canto arredondado e com fundo cheio: a tela inicial do iPhone não respeita alfa e arredonda por conta própria.

2. **A resposta "Meu cliente vai saber que antecipei?" mudou.** Era um "sim" seco; agora distingue a modalidade tradicional da operação em sigilo. Copy do cliente, verbatim.

   O campo `resposta` do FAQ virou lista de parágrafos (`string[]`), porque essa resposta tem dois. Emendar os dois num parágrafo só mudaria o texto que o cliente escreveu.

## ⚠️ Rodada 2026-08-12b — rolagem suave e CTAs apontando para o formulário

1. **Rolagem suave em toda âncora**, via `scroll-behavior: smooth` no `html` (`globals.css`). Fica na CSS e não em JavaScript: assim vale também para o link colado na barra de endereço com `#faq`, para o botão voltar do navegador e para a navegação por teclado. O bloco de `prefers-reduced-motion` devolve para `auto` — rolagem animada é gatilho real de enjoo em quem tem sensibilidade vestibular.

   **A duração não é ajustável em CSS.** Se o cliente pedir mais rápido ou mais devagar, aí sim entra JavaScript.

2. **`scroll-padding-top: 6rem` no `html`.** A navbar é `fixed` e mede 84px: sem essa folga, pular para uma âncora deixa o título da seção escondido atrás dela, e a pessoa chega no lugar certo mas vê o parágrafo. Medido depois da correção: os títulos param entre 60 e 128px abaixo da navbar. **Se a altura da navbar mudar, esse valor precisa acompanhar.**

3. **"Antecipar agora" e "Antecipar meus recebíveis" passaram a apontar para `#formulario`**, e não mais para o WhatsApp. O `target="_blank"` e o `rel` saíram junto: são atributos de link externo, e âncora interna que abre em aba nova perde a rolagem suave e o histórico.

## ⚠️ Rodada 2026-08-12 — o fechamento vira formulário e o WhatsApp vira botão flutuante (ler antes de implementar UI)

Esta rodada revoga duas regras que estavam no checklist desde a v1. Ambas por pedido do cliente.

1. **A seção CTA Final não existe mais.** O checklist mandava "CTA final sempre aponta para WhatsApp, nunca formulário". O fechamento agora **é** o formulário: título "Algo está segurando o ritmo da sua operação?", dois parágrafos e o embed do Tally. O botão de WhatsApp saiu de lá.

2. **O WhatsApp virou botão flutuante**, fixo no canto inferior direito, em toda a página (`components/ui/whatsapp-flutuante.tsx`, montado no `layout.tsx`). É o que preserva o caminho de baixo atrito depois que o CTA saiu — sem ele, a página inteira ficaria com um único caminho de conversão, de seis campos obrigatórios.

   O glifo é desenhado à mão em SVG, não o `MessageCircle` do lucide: o balão genérico não é reconhecido como WhatsApp, e é o reconhecimento imediato que faz esse botão funcionar.

   **O rodapé ganhou `pb-28` por causa dele.** Sendo `fixed`, o botão mora na viewport e não sai de lá: com o padding simétrico anterior, ele cobria o texto do rodapé exatamente quando a pessoa rolava até o fim para ler o CNPJ. Medido em 375px antes da correção: botão de y 732 a 788, texto de 754 a 784. Qualquer elemento fixo novo no rodapé precisa refazer essa conta.

3. **Sobrou um bookend escuro, não dois.** O Hero abre a página escuro e o fim agora é claro. O `CTA_GRADIENT` foi removido de `gradient-background.tsx` por ficar sem uso.

4. **A seção "Para quem" saiu**, e o link do menu que apontava para ela virou "Dúvidas", para `#faq`. Sem a troca, o menu ficaria com um link morto.

5. **Dois H2 em caixa alta:** Processo e FAQ. **A caixa alta vem da CSS (`uppercase`), nunca digitada no texto** — leitor de tela soletra palavra em caixa alta literal, e o Ctrl+F continua achando a frase escrita normalmente. As demais seções seguem em caixa normal, então isto é uma inconsistência deliberada, vinda de como o cliente escreveu os dois títulos.

6. **FAQ reduzido de seis para quatro perguntas**, com copy nova.

## ⚠️ Rodada 2026-08-06b — copy do cliente, FAQ e o CTA no meio (ler antes de implementar UI)

Rodada de copy: o cliente reescreveu Processo, Sobre, Números, Valores e o fim de "Para quem", e mandou uma seção nova de FAQ.

1. **O CTA Final deixou de ser a última seção.** A ordem agora é `… Para quem → tagline → FAQ → CTA Final → Formulário → Footer`.

   Isso muda a regra dos **dois bookends escuros**. O Hero continua abrindo a página, mas o bloco escuro do fim passou a ter uma seção clara depois dele. A regra do checklist — "CTA final sempre aponta para WhatsApp, nunca formulário" — **continua intacta**: o CTA é WhatsApp, e o formulário é o caminho alternativo logo abaixo, com a copy "Prefere que a gente ligue?".

   O wash fecha assim: o FAQ termina em cream, o CTA escuro é corte duro dos dois lados, e o Formulário é `surface-wash-down`, começando branco e terminando em cream — que é a cor do `body`, onde o rodapé se apoia.

2. **Seção FAQ nova (`#faq`)**, seis perguntas, `surface-wash-down`. Usa `<details>` nativo, não acordeão em React: abre sem JavaScript, já vem com teclado e papel de acessibilidade corretos, e o Ctrl+F do navegador acha texto dentro de item fechado. Numa seção que existe para responder objeção, ser encontrável vale mais que a animação.

3. **O link do WhatsApp virou constante** em `web/src/lib/contato.ts`. Estava escrito inline em três componentes, e a troca de número desta rodada obrigou a caçar as três cópias. Uma cópia esquecida manda o visitante para um telefone que não atende, sem erro nenhum que denuncie. **Nunca mais escrever o link inline.**

4. **Números que eram placeholder agora vêm do cliente e são verbatim:** fundada em Curitiba em 2017, 30+ anos de experiência dos sócios, 9 anos de Celer, R$ 1 bi+ antecipado desde 2017, 100+ indústrias e distribuidoras atendidas.

5. **Pendência fechada:** a cobrança do devedor no vencimento **é** feita pela Celer. O passo 5 do Processo agora afirma isso, e o `TODO` que marcava a dúvida saiu do código.

**Armadilha de medição registrada.** Ao conferir no navegador que o mais do FAQ vira xis ao abrir, `getComputedStyle(icone).rotate` logo depois de abrir devolve `0deg` — o primeiro quadro da transição, não o valor final. Desligue a transição antes de medir. E não confie em varrer `document.styleSheets` para concluir que uma regra não existe: em dev, as regras do Tailwind não aparecem nessa enumeração mesmo quando estão aplicadas.

## ⚠️ Rodada 2026-08-06 — fotos, e Soluções vira "Para quem" (ler antes de implementar UI)

1. **A seção "Soluções" foi removida.** Era o diagrama de feixes animados ligando duplicatas, notas fiscais, cheques e contratos até a Celer e depois até o cliente. Saiu inteira, junto com o componente `AnimatedBeam`.

   **Os quatro tipos de recebível não se perderam:** o passo 1 da seção Processo já os nomeia ("nota fiscal, cheque pré, duplicata"). Se a página voltar a precisar de um catálogo explícito, é lá que ele encosta — não numa seção nova.

2. **Entrou "Para quem" (`#publico`) no mesmo lugar**, com copy do cliente, verbatim. Herdou o `surface-wash-down` da seção que saiu, para não rederivar a alternância até o CTA Final.

   A copy traz um travessão, que este manual desaconselha em texto visível. **Copy do cliente ganha da regra de estilo** — a regra vale para texto que nós escrevemos.

3. **O link "Soluções" do menu virou "Para quem"**, apontando para `#publico`.

4. **As fotos entraram.** Ver "Fotografia" na seção 6, incluindo a exceção à regra de não usar banco de imagens e o método de calibrar o véu por contraste.

5. **O espaçamento entre seções caiu quase pela metade.** O padding externo de toda seção de conteúdo passou a ser `py-8 lg:py-10`, uniforme. O intervalo entre duas seções é a soma do padding de baixo de uma com o de cima da seguinte: era 128px no desktop, virou **80px**. Em volta da tagline era 208px, porque ela carregava `py-20 lg:py-28` — agora segue o mesmo ritmo das outras.

   O padding **interno** das caixas não mudou: a caixa navy da Sobre e a dourada da Números continuam com o próprio respiro. Quem for mexer nisso de novo precisa distinguir os dois: só o externo produz o intervalo.

   A `surface-wash-*` é um gradiente em porcentagem, então ela encolhe junto e não precisa de ajuste.

6. **O retrato do Processo não é mais quadrado.** A caixa usa `aspect-[900/1432]`, que é a proporção do arquivo, para a foto aparecer inteira: num quadrado, `cover` cortava na altura do peito e `contain` deixaria faixas vazias dos lados. Se a foto for trocada, **a proporção da caixa precisa acompanhar o novo arquivo**.

## ⚠️ Rodada 2026-08-01 — reestruturação visual, Números e tagline (ler antes de implementar UI)

Rodada que mexe na ordem da página e em duas seções específicas — não no
sistema de gradientes, que já ficou fechado na rodada anterior:

1. **Seção "Para Quem" removida e página reordenada.** Ordem atual: Hero,
   Processo, Sobre, Números, Valores, tagline, FAQ, Formulário
   Final. Isso
   torna histórico o item 5 do pivô v3 (2026-07-12, acima), que descreve o
   conteúdo de "Para Quem" — a seção não existe mais no site.
2. **Seção "Números" adicionada**, entre Sobre e Valores: uma caixa em
   gradiente dourado (ver seção 6, "Gradiente de caixa") com 4 estatísticas
   institucionais (anos de mercado, anos de empresa, valor antecipado,
   empresas parceiras) contadas via `CountingNumber` ao entrar na viewport.
   É a maior superfície dourada do site — ver a exceção registrada na regra
   de proporção da seção 3.
3. **Sobre reformulada como caixa navy** (Missão/Visão em caixas cream
   sólidas dentro dela) — já refletido na entrada do token Navy Bright
   (seção 3) e em "Gradiente de caixa" (seção 6).
4. **Atendimento virou a tagline animada da marca** ("Conectando Valor,
   Crescendo Juntos", revelada palavra a palavra no scroll — ver seção 5,
   Tagline). Isso torna histórico o segundo item da lista no pivô v3 (item 4
   acima), que descreve o antigo conteúdo textual de "Atendimento" (foco em
   atendimento direto e resposta rápida) — esse texto não existe mais na
   seção.

## ⚠️ Rodada de escala (2026-08-02 — ler antes de implementar UI)

O cliente reclamou que os elementos estavam pequenos, deixando espaço vazio, e enviou seis referências (One7 Partner, Mais Crédito e Grupo, em celular e desktop).

O diagnóstico, medido no site em execução, foi que a escala não estava pequena: estava **bimodal**. Ver a seção 4 para a escala nova e a seção 6 para o sistema de larguras.

**Ficou explicitamente fora desta rodada**, mesmo aparecendo nas três referências de desktop: Hero full-bleed com foto sangrando na borda, rodapé escuro com marca-d'água, e cards densos com lista de bullets. Se a distância visual para as referências ainda incomodar, é aí que ela mora — não em tamanho de fonte.

---

## Quick Reference
- **Primary Color:** #001A4B (Navy) — só Hero e CTA Final; o resto do site é #EFF1F4 (Cream)
- **Secondary Color:** #C68622 (Gold) — uso em fundo/CTA; para texto sobre fundo claro usar `gold-dark` #6D4A13
- **Ink:** #0B0C0C — variação mais densa do bookend escuro (CTA Final)
- **Primary Font (display):** Coolvetica (fonte real do cliente — integrada, ver seção 4)
- **Secondary Font (corpo/UI):** Roboto
- **Voice:** Direta, Sólida, Parceira

---

## 1. Personalidade da Marca

O manual oficial define o conceito como fusão de **agilidade moderna** com **sofisticação clássica** — duas letras "C" sobrepostas simbolizando velocidade de execução *e* parceria colaborativa. Isso é o eixo visual. Mas a persona (Rodrigo, 46, dono de metalúrgica — ver Tagueamento) despreza "financês", desconfia de processo lento e decide por confiança, não por anúncio bonito. A personalidade da Celer precisa resolver essa tensão: **parecer sólida e séria com os olhos, falar direto e sem rodeio com as palavras.**

### Os 5 traços

### Brand Personality
| Traço | Somos | Não somos |
|---|---|---|
| **Ágil, sem ser apressada** | Resposta em horas, processo claro, sem semanas de espera | Afobada, informal a ponto de parecer amadora |
| **Direta, sem ser fria** | Fala o número, o prazo, o "quanto cai na conta" — sem enrolação | Robótica, burocrática, cheia de "prezado(a)" |
| **Sólida, sem ser distante** | Visual navy + dourado transmite estabilidade e peso institucional | Inacessível, hierárquica, difícil de contatar |
| **Parceira, não fornecedora** | Entende sazonalidade do setor, atende antes da crise virar emergência | Transacional, "cliente é só um número" |
| **Justa, sem ser paternalista** | Analisa o recebível, não o CNPJ no Serasa — sem julgar o "nome sujo" | Condescendente com quem tem restrição bancária |

**Por que isso importa na prática:** o Rodrigo (persona central) tem 46 anos, dono de metalúrgica, decide sozinho, foi recusado pelo banco mais de uma vez e desconfia de "produto financeiro que demora para explicar o que é". Ele não é o público de uma gestora de patrimônio. A estética pode (e deve) ser premium — é a oportunidade de diferenciação real, nenhum concorrente (AG Antecipa, Solo, Express) tem esse posicionamento visual. Mas o texto sempre resolve em concreto: número, prazo, "sim ou não", sem jargão.

---

## 2. Voz e Tom

### Como soamos
- **Concreto, não abstrato.** "Em até [X horas/dias úteis]" em vez de "processo ágil". "Antecipe [X]% do recebível" em vez de "condições vantajosas".
- **Sem financês.** Nunca usar "instituição financeira", "parceiro de investimentos", "carteira", "portfólio de soluções". O Rodrigo pensa em "dinheiro que já é meu, só não chegou ainda" — não em produtos financeiros.
- **Primeira pergunta do cliente, respondida primeiro.** Segundo o Tagueamento, a primeira coisa que o público com restrição bancária pergunta é "vocês aprovam para empresa com score ruim?". A comunicação deve antecipar essa dúvida, não escondê-la atrás de institucionalidade.
- **Sem promessa que o atendimento não confirma.** O caso do @fabiovannuchi (comentário público reclamando de um concorrente) é o alerta: gerar expectativa que a operação não sustenta vira reputação negativa. Nunca prometer número não confirmado pelo cliente.

### Tom por contexto

| Contexto | Tom | Exemplo |
|---|---|---|
| Hero / headline | Confiante, direto, uma frase que carrega posse | "O capital que já é seu não deveria esperar." |
| Explicação de processo | Didático, sequencial, sem jargão | "Você vende a prazo. A Celer analisa os recebíveis — não o seu histórico bancário." |
| Quebra de objeção (não é empréstimo) | Direto, comparativo | "Isso não é dívida. É receber hoje o que já é seu por direito." |
| CTA / WhatsApp | Convite de baixo atrito — um dos dois caminhos de conversão (ver nota abaixo) | "Manda uma mensagem. Sem compromisso, resposta rápida." |
| Dado não confirmado | Nunca inventar — usar placeholder explícito | `[prazo de aprovação — confirmar com cliente]` |

**Onde cada caminho vive (revisto em 2026-08-12).** Todo botão de conversão da página — "Antecipar agora" no menu e "Antecipar meus recebíveis" no Hero — aponta para `#formulario`. **O WhatsApp existe num lugar só: o botão flutuante.** Quem for adicionar um CTA novo precisa decidir conscientemente para qual dos dois caminhos ele vai, em vez de copiar o link do vizinho.

**Investidor tem caminho próprio (2026-12-29).** Em `/investir`, o botão "Fale com um especialista" abre o formulário "Investidores" do Tally (`J1L0qz`) na própria página. É separado do formulário da home (`jelVR6`) para que o cliente saiba, já no aviso por e-mail, quem quer investir e quem quer antecipar.

**Dois caminhos de conversão (2026-08-05).** O site passou a ter um formulário de captação qualificada, na seção `#formulario`. Ele coleta nome, CNPJ, empresa, WhatsApp, e-mail e faixa de faturamento anual, todos obrigatórios.

Isso muda a regra de "convite de baixo atrito, sem formulário" que valia até aqui. O raciocínio original, ancorado na persona (Rodrigo, 46, dono de metalúrgica, que desconfia de processo lento), era que atrito baixo converte melhor nesse público — e seis campos obrigatórios são atrito alto.

A mudança é deliberada e do cliente: a faixa de faturamento qualifica o lead antes do primeiro contato. **O caminho de baixo atrito não foi removido:** o CTA Final em WhatsApp continua logo abaixo, para quem não quiser preencher. Quem for medir conversão deve comparar os dois, não só o formulário.

**O formulário passou a ser um embed do Tally (2026-08-06).** A implementação própria — Server Action, validação de CNPJ, gravação em planilha do Google e notificação por Resend — foi construída e depois removida, porque o cliente montou o mesmo formulário no Tally, que já resolve armazenamento, notificação e acesso compartilhado. O código está no histórico do git até o commit `f0e29d3`, caso um dia se queira sair do Tally.

Consequência para quem for mexer: **os campos, os rótulos e as sete faixas de faturamento não estão mais neste repositório.** Eles vivem no painel do Tally, no formulário **`jelVR6`** (era `XxAJGL` até 2026-11-24). Mudança de campo é lá, não aqui. O que o site controla é a casca da seção: título, subtítulo, largura e wash.

**Ao trocar o formulário, aproveite só o id do snippet que o Tally entrega.** Ele é o de página inteira: põe `overflow: hidden` no `html` e o iframe em posição absoluta cobrindo a viewport, o que quebraria a rolagem do site. Os parâmetros da URL também são nossos — em especial `dynamicHeight=1`, que faz o iframe crescer conforme o formulário avança e que o snippet não traz. Use o caminho `/embed/`, não `/r/`.

### Prohibited Terms (Termos proibidos)
- "instituição financeira" (linguagem genérica do PDF — não reflete o modelo de securitizadora, ver correção de escopo acima)
- "assessoria de investimentos" (Celer não gerencia investimentos de terceiros)
- "parceiro de investimentos" (mesma razão)
- "Celer significa veloz em latim" (testado e removido — sem impacto para o visitante)
- "score ruim"/"nome sujo" como acusação direta ao cliente (sempre framed como limitação do banco — "A Celer analisa o recebível, não o seu CNPJ na Serasa")

### Teste rápido antes de publicar copy
1. O Rodrigo entenderia isso sem precisar reler? (Nada de financês)
2. Tem número ou é vago? Se for vago, é genérico — reescrever.
3. Um concorrente (AG Antecipa, Solo, Express) poderia dizer a mesma frase? Se sim, não está diferenciado o suficiente.
4. Isso é uma promessa que o time comercial confirma na prática?

---

## 3. Paleta de Cores

Paleta institucional real da Celer (confirmada com o cliente no pivô v3, 2026-07-12) — **não gerar tons/variações fora desta lista**, é regra explícita do manual ("não usar a logo em outra cor ou forma que não seja uma das exemplificadas").

### Primary Colors
| Name | Hex | RGB | Usage |
|------|-----|-----|-------|
| Navy | #001A4B | rgb(0,26,75) | Um dos dois "bookends" escuros (Hero) — ver "Sistema de fundo único" abaixo |
| Navy Bright | #003599 | rgb(0,53,153) | Ponta clara do gradiente da Hero, dos painéis de Valores e da caixa da seção Sobre (2026-08-01). Entrou por pedido do cliente em 2026-07-31, fora da paleta original — não é uma variação gerada |
| Ink | #0B0C0C | rgb(11,12,12) | O outro bookend escuro (CTA Final) — mais denso que o navy |

### Secondary Colors
| Name | Hex | RGB | Usage |
|------|-----|-----|-------|
| Gold | #C68622 | rgb(198,134,34) | Cor de destaque — CTAs, backgrounds, dividers. Uso deliberadamente escasso (5–10% da superfície): é o que carrega "premium". **Não usar como cor de texto sobre fundo claro** (ver `gold-dark` abaixo e nota de acessibilidade) |
| Gold Light | #E1A951 | rgb(225,169,81) | Tom claro do gold — hover de botões (`hover:bg-gold-light`) |
| Gold Dark | #6D4A13 | rgb(109,74,19) | **Variante só-para-texto**, mesma matiz do Gold mas escurecida para passar em contraste AA (7,0:1, e AAA para texto grande) sobre o fundo Cream. Usar em qualquer lugar que antes usaria `text-gold` sobre fundo claro: eyebrows/labels (quando existirem), ícones de destaque em cards, tagline |
| Gold Bright | #F2AA3A | rgb(242,170,58) | Ponta clara do gradiente da seção Números. Entrou por pedido do cliente em 2026-08-01, fora da paleta original — não é uma variação gerada |

### Neutral Palette
| Name | Hex | RGB | Usage |
|------|-----|-----|-------|
| White | #FFFFFF | rgb(255,255,255) | Texto sobre fundo escuro, fundo de seções claras |
| Cream | #EFF1F4 | rgb(239,241,244) | **Fundo único e dominante do site** (pivô v2) — todas as seções exceto Hero e CTA Final |

### Cor funcional (exceção documentada)
| Name | Hex | Usage |
|------|-----|-------|
| WhatsApp Green | #1DA851 | **Única cor fora da paleta institucional aprovada para uso.** Reservada exclusivamente ao botão de CTA final "Falar pelo WhatsApp" — o reconhecimento de marca do WhatsApp supera a consistência de paleta nesse ponto de conversão. Não usar em mais nenhum outro contexto. |

### Regra de proporção (pivô v2/v3)
- Cream: ~80–85% da superfície do site inteiro (dominante — todas as seções exceto os dois bookends)
- Navy + Ink (Hero + CTA Final): os únicos dois momentos escuros da página inteira — não alternar seção a seção como na v1
- Gold: ~5–8% fora da seção Números (destaque — CTAs, backgrounds), consistente nos dois modos (claro e escuro); `gold-dark` para texto, nunca `gold` puro como cor de texto sobre Cream. **Exceção deliberada (2026-08-01):** a seção Números é uma caixa inteira em gradiente dourado, bem acima desse teto — pedido do cliente para dar peso visual aos números institucionais, não um desvio acidental da regra. É a única exceção; fora dela, a escassez continua valendo.
- Cards sobre o fundo cream usam **tons suaves** (soft tints) em vez de branco+borda — desde 2026-07-31 como gradientes diagonais, não mais tom plano (ver seção 6, "Sistema de gradientes"): `from-navy/[0.07] to-navy/[0.015]` e `from-gold/[0.16] to-gold/[0.05]` — nunca a cor sólida cheia num card inteiro (isso é reservado para os CTAs). Padrão descrito, mas sem exemplo em uso atual no site (2026-08-01) — ver seção 6, "Cards"
- WhatsApp Green: 1 elemento por página (o CTA final)

### Acessibilidade
- Texto branco sobre Navy (#001A4B): contraste 16,8:1 — AAA
- Texto navy sobre Gold (#C68622) — usado em botões: contraste 5,5:1 — AA. **Atenção:** com o dourado antigo (#E2AF0C) esse par passava em AAA (~8,3:1); com o dourado real, cai para AA. **Não usar texto branco sobre gold** (3,1:1, reprova)
- Gold Dark (#6D4A13) sobre Cream (#EFF1F4): contraste 7,0:1 — AA para texto normal (e AAA para texto grande)
- Gold (#C68622) sobre Cream: contraste 2,7:1 — **falha, nunca usar `text-gold` diretamente sobre fundo claro**, sempre `text-gold-dark`
- Navy sobre Cream (#EFF1F4): contraste 14,9:1 — AAA
- **Cuidado com opacidade de navy sobre cream para texto de corpo:** `text-navy` abaixo de ~65% de opacidade cai abaixo de 4.5:1 (AA) sobre o fundo cream — testado e corrigido várias vezes durante a implementação (`text-navy/50` ≈ 3.3:1, insuficiente; `text-navy/70` ≈ 6.2:1, seguro). Usar `/65` a `/70` como piso para texto de corpo secundário sobre cream, nunca menos.
- **Piso de opacidade para texto branco sobre o gradiente escuro:** `/70`. O gradiente da Hero termina em #003599, bem mais claro que o navy — `text-white/50` dá 5,0:1 sobre #001A4B mas cai para 3,7:1 sobre #003599, reprovando AA. Medido e corrigido em 2026-07-31.
- **Texto sobre superfície dourada é sempre navy, sem opacidade.** Branco reprova nos dois extremos do gradiente da seção Números (3,1:1 sobre #C68622, 2,0:1 sobre #F2AA3A), e navy com opacidade também escorrega: `text-navy/80` cai para 4,31:1 na ponta escura, abaixo do AA. Navy cheio dá 5,5:1 na ponta escura e 8,5:1 na clara. Isso generaliza a regra que já valia para os botões dourados.

---

## 4. Tipografia

### Fontes oficiais vs. fontes de implementação

**Histórico:** o manual de marca (PDF) especifica **Distrampler** (clássica, serifada) como tipografia de destaque. Isso foi substituído por **Cormorant Garamond** na v1 (Google Font, licença aberta), e depois **substituído de novo por Coolvetica na v2 (2026-07-10)** — Coolvetica é a fonte de marca real usada pelo cliente (ativa no Adobe Creative Cloud dele), não Distrampler nem Cormorant Garamond.

**Estado da implementação (atualizado 2026-07-10):** o cliente enviou a família completa da Coolvetica (34 arquivos OTF). Só os 5 cortes realmente usados foram convertidos pra WOFF2 (via `fonttools`) e integrados em `web/public/fonts/` — família "Rg"/Regular, não as variantes Condensed/Compressed/Crammed/Heavy/UltraLight, que não têm uso no site:

| Peso/estilo | Arquivo fonte | Arquivo web |
|---|---|---|
| Light (300) | `Coolvetica-Light-Regular.otf` | `coolvetica-light.woff2` |
| Regular (400) | `Coolvetica-Regular.otf` | `coolvetica-regular.woff2` |
| Regular Italic (400i) | `Coolvetica-Italic.otf` | `coolvetica-italic.woff2` |
| Bold (700) | `Coolvetica-Bold.otf` | `coolvetica-bold.woff2` |
| Bold Italic (700i) | `Coolvetica-Bold-Italic.otf` | `coolvetica-bold-italic.woff2` |

**Regra importante:** nunca usar `font-semibold` (600) na fonte de display — não existe um corte 600 real, e o navegador teria que *sintetizar* um bold falso a partir do 400, o que fica visivelmente ruim numa fonte com personalidade forte como a Coolvetica. Use sempre `font-bold` (700, corte real) para ênfase forte, ou `font-light` (300) para o tratamento "stat/valor em destaque".

```css
--font-display: 'Coolvetica', 'Arial Narrow', sans-serif; /* headlines, valores em destaque */
--font-body: 'Roboto', system-ui, sans-serif;              /* corpo, UI, navegação, labels — inalterado */
```

Roboto continua carregado via `next/font/google` (auto-hospedado pelo Next.js, sem `<link>` manual). Os dois cortes acima da dobra (Regular + Bold) têm `<link rel="preload">` no `<head>` (`web/src/app/layout.tsx`), já que aparecem no Hero em toda visita.

### Escala tipográfica (2026-08-02)

A escala vive em tokens no `@theme` do `globals.css`, não em valores espalhados pelos componentes. Cada token é fluido: um `clamp()` que interpola entre o tamanho de mobile e o de desktop.

| Token | Papel | Mobile → Desktop | Fonte |
|---|---|---|---|
| `text-micro` | disclaimer, legenda mínima | 10 → 11 | Roboto |
| `text-caption` | botões, labels em caixa alta | 12 → 13 | Roboto |
| `text-body` | corpo de texto | 16 → 17 | Roboto |
| `text-lead` | parágrafo de destaque | 19 → 21 | Roboto |
| `text-node` | ~~nó do diagrama de Soluções~~ — sem uso desde 2026-08-06, quando a seção saiu | 12 → 22 | Roboto |
| `text-h3` | H3 de card | 20 → 22 | Roboto e Coolvetica |
| `text-h2` | título de seção | 32 → 44 | Coolvetica |
| `text-stat` | numeral da seção Números | 48 → 68 | Coolvetica |
| `text-display` | H1 da Hero e tagline | 44 → 88 | Coolvetica |

`text-h3` tem quatro usos e só um é Roboto (`processo.tsx`); os outros três (`sobre.tsx`, e as duas ocorrências em `interactive-accordion.tsx`) são `font-heading` (Coolvetica). O mínimo do `clamp()` desse token é exatamente `1.25rem` = 20px, em cima do piso rígido da fonte de display — não reduza esse mínimo.

**Não use `sm:` ou `lg:` de tamanho junto com esses tokens.** O `clamp()` já cobre a faixa inteira; um breakpoint por cima reintroduz o salto que a escala fluida existe para eliminar.

**A âncora em `rem` do `clamp()` não é opcional.** Um `clamp()` que interpola em `vw` puro ignora o zoom do navegador: o texto para de crescer quando o usuário aumenta a fonte. A forma `rem + vw` preserva o zoom.

**Por que esta escala substituiu a anterior:** a antiga era bimodal. Tinha dois ou três elementos grandes e todo o resto comprimido entre 11 e 16px, sem nada entre 20 e 36. O H3 de card tinha 16px e o corpo 14px, e dois pixels de diferença não estabelecem hierarquia, então os cards liam como bloco cinza uniforme.

**Armadilha de namespace nº 1 — colisão com token de cor.** O token do H3 se chamava originalmente `text-card`. `--color-card` já existe (shadcn define), e o Tailwind resolve a utility `text-*` a partir dos namespaces `--color-*` **e** `--text-*` — escolheu a cor, descartando o tamanho por completo (o H3 renderizava em 16px em vez de 22px). Renomeado para `text-h3`; os valores do `clamp()` não mudaram. **Regra:** nenhum token de tamanho pode ter nome igual a um token de cor.

**Armadilha de namespace nº 2 — `tailwind-merge`.** Como os nove tokens vivem em `text-*`, o mesmo namespace que o `tailwind-merge` usa para cor de texto, ele classificava `text-body` (por exemplo) como cor e descartava o tamanho sempre que a mesma `className` também trazia uma cor (ex.: `text-white/70`) e passava pela função `cn()`. Resolvido com um `extendTailwindMerge` em `web/src/lib/utils.ts`, que registra os nove nomes como grupo `font-size`. **Todo token novo precisa entrar nesse registro também**, senão o bug volta.

### Uso do itálico
Itálico dourado no display (dentro do H1) marca a palavra de maior carga emocional da headline — convenção já estabelecida ("não deveria *esperar*"). Usar com moderação: no máximo 1 palavra/expressão em itálico por headline. Usa o corte itálico real (`coolvetica-bold-italic.woff2`), nunca um itálico sintético/inclinado via CSS.

### Regras
- Nunca usar a fonte de display abaixo de 20px (perde o impacto em tamanhos pequenos)
- Nunca usar `font-semibold`/600 na fonte de display — só existem cortes 300/400/700, `font-bold` é o corte real pra ênfase forte
- Corpo de texto sempre em Roboto, nunca na fonte de display — legibilidade prática para o público que "não para para ler texto longo" (Tagueamento)

---

## 5. Logo

### Conceito (atualizado v2 — logo real do cliente)
O manual oficial (PDF) descrevia duas letras "C" sobrepostas em geometria isométrica/hexagonal — esse conceito **não é o logo usado na prática**. O logo real, fornecido pelo cliente (`3_celerlogo.webp` horizontal, `7_celerlogo.webp` vertical), é: um ícone oval contendo um gráfico de barras ascendentes (as barras formam o corte que lê como "C" por espaço negativo dentro do oval) + wordmark "celer." (fonte leve/script-like) sobre "capital" (bold) em minúsculas, sem versalete.

Assets recortados e prontos em `web/public/logo/`:
- `celer-icon.png` — só o ícone (oval + barras), usado compacto (navbar compilada, favicon)
- `celer-horizontal.png` — ícone + wordmark lado a lado, usado na navbar expandida
- `celer-vertical.png` — ícone em cima, wordmark embaixo (empilhado) — ainda sem uso definido no site, disponível para materiais futuros

### Variantes de cor — limitação atual
Os arquivos fornecidos **só existem na versão branca/clara** (confirmado: os pixels do ícone/wordmark são ~quase-brancos com canal alpha, ficam invisíveis num fundo claro e só aparecem legíveis sobre fundo escuro). **Não existe ainda uma versão navy/dourada** do logo para uso sobre fundo claro. Isso é o motivo pelo qual o Hero e a navbar transparente inicial permanecem em fundo escuro (navy) — é onde essa logo funciona. Se o site precisar do logo sobre fundo claro em algum ponto futuro, é necessário pedir ao cliente uma versão colorida (navy ou gold) do mesmo arquivo.

### Regras de uso
- **Nunca** recolorir a logo livremente — se precisar de uma versão em outra cor, pedir ao cliente o arquivo, não improvisar via filtro/CSS
- **Nunca** aplicar gradiente, sombra ou contorno à marca
- **Nunca** esticar, comprimir ou rotacionar
- **Nunca** sobrepor a fundos com muita informação visual sem uma área de proteção sólida
- Tamanho mínimo digital: ~120px de largura para o lockup horizontal completo; 32px para o ícone isolado (navbar compilada, favicon)

### Tagline
**"Com celeridade e compromisso, abrimos portas e impulsionamos negócios."** — a tagline é uma **seção própria** da página (entre Valores e o FAQ), em caixa alta, revelando **uma linha por vez** no scroll.

A frase mudou em 2026-08-12: era "Conectando Valor, Crescendo Juntos". A nova era a linha de apoio da seção Sobre, e **saiu de lá ao virar tagline** — nos dois lugares, apareceria duas vezes na mesma página.

A frase tem **três quebras declaradas**, não deixadas para o navegador:

```
COM CELERIDADE E COMPROMISSO,
ABRIMOS PORTAS E
IMPULSIONAMOS NEGÓCIOS.
```

A escala é `text-stat` (48 → 68), não `text-display` (44 → 88): medida no navegador, a linha mais longa ocupa 730px com a fonte no teto de 68px.

**As três linhas só aparecem como três a partir de cerca de 810px de viewport.** Medido: 1024px dá três, 768px dá quatro (a primeira reparte), 375px dá sete. Forçar três em qualquer largura exigiria a fonte cair para perto de 21px no celular, menor que o H2 das seções — a assinatura da marca ficaria menor que os títulos.

Trocar a frase exige refazer essa medição.

Continua sendo assinatura de marca, não argumento de conversão — não usar como headline de venda. Em materiais fora do site (apresentações, peças institucionais), o uso antigo continua válido: itálico, entre aspas, em `gold-dark` sobre fundo claro.

---

## 6. Componentes de UI

Biblioteca de padrões já validada no mockup v3 — base para os componentes do site final. Cada seção nova do site (além das 6 do mockup) deve reaproveitar estes padrões antes de inventar um novo.

### Larguras de container (2026-08-02)

Duas faixas, com critério:

| Faixa | Largura | Onde |
|---|---|---|
| Conteúdo | 1280px (`max-w-7xl`) | Hero, Processo, Sobre, Números, Valores, tagline, FAQ, Formulário |
| Texto corrido | 768px (`max-w-3xl`) | CTA Final |

Antes desta rodada eram quatro larguras diferentes sem critério: 512, 672, 768 e 1024, o que fazia as seções estreitas deixarem margens laterais grandes e vazias no desktop.

**Exceção documentada:** o Footer (`web/src/components/footer.tsx`) usa `max-w-4xl` (896px), uma terceira largura fora das duas faixas acima. Não é um defeito, só não cabia em nenhuma das duas faixas e ficou fora deste levantamento até agora.

**Trava de legibilidade, obrigatória junto:** todo bloco de texto corrido dentro da faixa de conteúdo fica limitado a `max-w-[68ch]`. Container largo sem essa trava produz linhas de mais de 100 caracteres, e a página trocaria "pequeno demais" por "difícil de ler".

**Cuidado com limites internos.** Alargar o container não adianta se o conteúdo tem o próprio teto por dentro. A seção Processo tinha um `max-w-[440px]` no texto de cada passo que precisou sair junto, senão a seção ficaria larga e vazia.

### Fotografia (2026-08-06)

O cliente forneceu oito fotos e elas estão no ar. **Os slots de placeholder acabaram**, e o componente `PhotoSlot` foi removido.

| Onde | Arquivo | Tratamento |
|---|---|---|
| Processo, ao lado da linha do tempo | `dono.webp` | Recorte sem fundo sobre degradê navy, com o ícone da Celer grande atrás como sombra |
| Sobre, a caixa inteira | `sobre-fundo.webp` | Fundo da caixa, desfoque de 3px, véu do gradiente da marca a 0.88 |
| Valores, os seis painéis | `celeridade`, `confianca`, `compromisso`, `parceria`, `crescimento`, `excelencia` | Fundo do painel, véu do gradiente a 0.86 |

**A regra de 2026-07-31 de não usar banco de imagens caiu.** As oito fotos são de banco. O raciocínio original continua de pé — o visual próprio é o diferencial da marca, e stock genérico trabalha contra isso — mas quem decide o que entra no site é o cliente, e ele escolheu estas. Fica registrado como exceção consciente, não como regra revogada: **fotografia própria continua sendo o alvo**, e substituir estas quando existir material real é melhoria, não retrabalho.

Duas consequências que valem para qualquer foto que entrar depois:

**Toda foto passa por véu do gradiente da marca.** Não é enfeite. As fotos trazem cor de fora da paleta fechada — a de Celeridade é uma rodovia à noite, vermelha — e sem véu cada peça puxa a página para uma direção diferente.

**A opacidade do véu é calibrada por contraste, não escolhida a olho.** O pior caso é sempre o texto `text-white/75` sobre o ponto mais claro da foto. Nos painéis de Valores, 0.82 dava 4.64:1, a 3% do piso AA de 4.5:1 — e o recorte da foto muda com a largura da tela, então essa margem não sobreviveria. 0.86 dá 5.08:1 no pior ponto do painel inteiro. Quem trocar uma foto **precisa refazer essa medição**: o número depende da imagem, não do componente.

**Recorte de fundo depende de canal alfa.** `dono.webp` tem transparência, e o quadrado navy é o fundo que a foto perdeu. O otimizador do Next devolve JPEG para navegador que não anuncia WebP, e JPEG não tem alfa — nesse caminho o recorte viraria um bloco preto. O caminho é inalcançável hoje porque a máscara do fade tem o mesmo suporte de navegador que o WebP, mas a garantia é essa e não outra.

Os arquivos originais em PNG somam 32 MB e **não entram no repositório** — ficam com o cliente. O que está versionado é a saída em WebP, 356 KB no total, em `web/public/fotos/`.

### Botões — todos pill (`rounded-full`), pivô v2
| Variante | Uso | Estilo |
|---|---|---|
| Primário (gold) | CTA principal (hero, navbar, CTA final secundário) | `rounded-full`, fundo Gold sólido, texto branco, uppercase |
| Outline | CTA secundário/terciário, Login | `rounded-full`, borda translúcida, sem fundo |
| WhatsApp | CTA de conversão final | `rounded-full`, fundo verde WhatsApp — único uso aprovado dessa cor |

### Sistema de fundo único + bookends escuros (substitui a "alternância" da v1)
O site inteiro usa **Cream como fundo único**, exceto dois momentos deliberadamente escuros (navy/ink): o **Hero** (abertura) e o **CTA Final** (fechamento) — como parênteses ao redor do conteúdo claro. Isso substitui o padrão v1 de alternar Navy→Black→Cream seção a seção. Novas seções: usar Cream, nunca inventar uma terceira cor de fundo de seção inteira.

### Sistema de gradientes (2026-07-31)

O cliente pediu para tirar o aspecto chapado do site. O sistema de fundo único
acima continua valendo na estrutura (cream dominante, dois bookends escuros) —
o que muda é que nenhuma dessas superfícies é mais uma cor sólida.

**Bookends escuros.** Os dois fazem o mesmo movimento horizontal, o do CTA Final
uma oitava mais escuro, para as duas pontas da página rimarem sem ficarem iguais:

| Seção | Gradiente |
|---|---|
| Hero | `linear-gradient(90deg, #001A4B 0%, #003599 100%)` |
| CTA Final | `linear-gradient(90deg, #0B0C0C 0%, #001A4B 100%)` |

Implementados pelo componente `GradientBackground` (`components/ui/`), que os
exporta como `HERO_GRADIENT` e `CTA_GRADIENT`. Nunca repetir o hex solto no
componente da seção.

**Gradiente de caixa (2026-08-01).** Além dos dois bookends de seção inteira, duas seções usam uma caixa grande arredondada preenchida com gradiente, sobre o wash claro:

| Seção | Gradiente | Texto |
|---|---|---|
| Sobre | `linear-gradient(135deg, #001A4B 0%, #003599 100%)` | branco (piso `/70`) |
| Números | `linear-gradient(135deg, #C68622 0%, #F2AA3A 100%)` | navy cheio, sem opacidade |

Implementados no mesmo módulo `GradientBackground` (`components/ui/`), que os
exporta como `SOBRE_BOX_GRADIENT` e `NUMEROS_BOX_GRADIENT`. Mesma regra dos
bookends: nunca repetir o hex solto no componente da seção — `sobre.tsx` e
`numeros.tsx` importam a constante em vez de escrever o `linear-gradient(...)`
inline.

Caixas usam 135°, bookends usam 90°. A distinção é proposital: bookend é fundo de largura total, onde o movimento horizontal funciona; caixa arredondada lê melhor na diagonal. As caixas de Missão e Visão dentro da caixa Sobre são cream sólido, não tint translúcido — sobre fundo navy, um tint navy desapareceria.

**Seções claras.** Wash sutil entre branco e Cream, aplicado pelas utilities
`surface-wash-down` e `surface-wash-up` (definidas em `globals.css`). A direção
alterna a cada seção, de propósito: a cor do fim de uma seção é a mesma do
início da próxima, então a emenda fica invisível e o scroll lê como uma
superfície contínua em vez de faixas empilhadas. Ordem atual: Processo (down),
Sobre (up), Números (down), Valores (up), tagline (down), FAQ (up),
Formulário (down).
**Ao inserir uma seção nova, conferir a alternância das vizinhas** — colocar
duas `down` seguidas cria uma faixa visível na emenda.

**Cards.** Os tints planos viraram gradientes diagonais (`bg-linear-to-br`),
mantendo os mesmos valores como ponta mais forte: `from-navy/[0.07]
to-navy/[0.015]` e `from-gold/[0.16] to-gold/[0.05]`. Em Tailwind v4 a utility
é `bg-linear-to-*`; `bg-gradient-to-*` está depreciado. Padrão descrito, mas
sem exemplo em uso atual no site (2026-08-01): os dois consumidores eram
`para-quem.tsx` (seção removida nesta rodada) e as caixas Missão/Visão em
`sobre.tsx` (viraram cream sólido nesta rodada) — `bg-linear-to-br` não
aparece mais em `web/src`.

### Cards com tons suaves (soft tints) — substitui "cards brancos com borda colorida"
Variação de conteúdo dentro do fundo cream vem de **cards com tons suaves da paleta**, não de bordas coloridas sobre branco — desde 2026-07-31, como gradientes diagonais (`bg-linear-to-br`, ver "Sistema de gradientes" acima): `from-navy/[0.07] to-navy/[0.015]` e `from-gold/[0.16] to-gold/[0.05]` (padrão descrito, mas sem exemplo em uso atual no site — ver seção 6, "Cards"). Cantos sempre arredondados (`rounded-2xl` a `rounded-3xl`, nunca `rounded-none`). Um card pode ganhar destaque pontual com `border-t-4 border-gold` — padrão descrito, mas sem exemplo em uso atual no site (era exclusivo do card de restrição bancária da antiga seção "Para Quem", removida em 2026-08-01).

### Timeline numerada
Linha vertical conectando dots numerados, progressão de cor gold → navy → navy claro — comunica visualmente "início urgente, chegada tranquila". Reaproveitar para qualquer sequência de processo/etapas no site. Cores dos dots: `border-gold bg-gold/10 text-gold-dark` (início) até `border-navy/15 bg-navy/5 text-navy/35` (final, mais apagado).

### Grid de cards (2×2 ou 2×N)
Cards com tom suave de fundo (não branco+borda), número fantasma grande no canto em opacidade baixa. Padrão usado em "Soluções" (catálogo de instrumentos antecipáveis).

### Sem eyebrows, sem linguagem comparativa
Nenhuma seção usa mais o padrão "LABEL EM CAPS + linha dourada" acima do H2 (removido no pivô v3) — o H2 lidera a seção diretamente. Nenhuma seção compara a Celer com bancos ou concorrentes ponto a ponto (a antiga "Tabela comparativa" foi removida junto com "Quebra de Objeção") — o público-alvo já entende a categoria; o foco é em atendimento e nos casos de uso reais do cliente, não em desmontar objeções que ele não tem.

### Blocos centralizados
Títulos de seção e containers centralizados na página (`mx-auto text-center` no bloco de intro de cada seção). Parágrafos longos dentro de cards continuam alinhados à esquerda dentro do próprio card — só o bloco como um todo centraliza, não cada linha de texto corrido. Exceção deliberada: a seção "Soluções" não tem H2/subtexto visível (só um `h2` `sr-only`), então não há bloco de intro pra centralizar — só a grade de cards. Segunda exceção (2026-07-31): a seção "Sobre" tem título alinhado à esquerda, em duas colunas — pedido explícito do cliente, ver bloco de pivô no topo do documento.

---

## 7. Consistência — Checklist antes de publicar

### Visual
- [ ] Logo só na versão fornecida (branca), só sobre fundo escuro (Hero/CTA Final) — nunca recolorida via CSS
- [ ] Nenhuma cor fora da paleta institucional (exceto o verde do botão WhatsApp): `navy` `#001A4B`, `navy-bright` `#003599`, `gold` `#C68622`, `gold-bright` `#F2AA3A`, `cream` `#EFF1F4`, `ink` `#0B0C0C`
- [ ] `text-gold` nunca usado como cor de texto sobre fundo claro — usar `text-gold-dark` (texto sobre fundo escuro pode usar `text-gold` normalmente)
- [ ] Fonte de display só em ≥20px, nunca para corpo de texto
- [ ] Fundo claro em todas as seções, exceto os dois bookends escuros (Hero, CTA Final) — com o wash de gradiente da seção 6, e a direção alternando em relação às seções vizinhas
- [ ] Cantos arredondados em botões (pill) e cards (`rounded-2xl`+) — nunca `rounded-none`
- [ ] Tamanhos de texto vindos dos tokens da escala (`text-body`, `text-h3`, `text-h2`...), nunca valores soltos, e sem `sm:`/`lg:` de tamanho por cima

  Exceções deliberadas a esta regra, ambas avaliadas e mantidas:
  - `interactive-accordion.tsx` (`text-[1.75rem] lg:text-[2rem]` no título do painel aberto) — o painel já varia a própria largura via `flex-grow`; um token fluido criaria um segundo eixo de variação competindo com o primeiro.
  - `processo.tsx` (`text-2xl` no número do passo, dentro de um círculo `size-12`) — o tamanho do texto aqui segue o círculo, não a escala tipográfica.
- [ ] Texto corrido em container largo limitado a `max-w-[68ch]`
- [ ] Nenhuma seção com eyebrow (label caps + linha dourada acima do H2) — removido no pivô v3
- [ ] Blocos/títulos de seção centralizados; parágrafos longos dentro de cards continuam à esquerda. Exceção única: a seção "Sobre", em duas colunas com título à esquerda (pedido do cliente, 2026-07-31)
- [ ] Texto navy sobre cream em pelo menos 65% de opacidade (corpo de texto) — abaixo disso cai fora do AA
- [ ] Texto branco sobre o gradiente escuro em pelo menos 70% de opacidade — abaixo disso reprova AA na ponta clara (#003599)
- [ ] Texto sobre superfície dourada em navy cheio, sem opacidade — branco e navy translúcido reprovam AA nos dois extremos do gradiente
- [ ] Dourado usado com escassez (5–8% da superfície) fora da seção Números — se está em toda parte, perdeu o efeito de destaque. Exceção deliberada: a caixa da seção Números, ver seção 3

### Copy
- [ ] Nenhum número, prazo ou processo sem confirmação do cliente (usar placeholder explícito, nunca inventar)
- [ ] Nenhuma menção a "instituição financeira", "assessoria de investimentos" ou "parceiro de investimentos"
- [ ] Nenhuma referência ao latim ("Celer = veloz") — testado e descartado
- [ ] Linguagem testável pelo "teste do Rodrigo" (seção 2): concreto, sem financês, diferenciado, sustentável na prática
- [ ] "Nome sujo"/restrição bancária tratado com respeito — nunca como acusação ao cliente
- [ ] **Pendência conhecida, e agora sem nenhuma mitigação na página:** o site não tem política de privacidade, e o aviso curto que ficava abaixo do formulário foi removido a pedido do cliente em 2026-08-12. O formulário coleta nome, e-mail, WhatsApp e CNPJ de pessoa identificável, e com o Tally esses dados ficam hospedados num terceiro. Hoje a página não diz nada sobre isso a quem preenche. Decisão do cliente, registrada aqui para não ser redescoberta como surpresa por um compliance

### Estrutural
- [ ] ~~CTA final sempre aponta para WhatsApp, nunca formulário~~ — **regra revogada em 2026-08-12**, ver a rodada no topo. O fechamento da página é o formulário, e o WhatsApp virou botão flutuante presente em toda a página
- [ ] Nenhuma seção explicando "o que é securitização" — o visitante já chega sabendo que precisa do serviço
- [ ] Placeholders de dado pendente marcados de forma visível no código (`[confirmar com cliente]`), nunca silenciosamente substituídos por número plausível

---

## Extractable Fields
- `colors.primary` = Navy #001A4B (bookends only) · `colors.primaryBright` = Navy Bright #003599 (gradient endpoint, Hero + Valores + Sobre box) · `colors.background` = Cream #EFF1F4 (site-wide default) · `colors.secondary` = Gold #C68622 (backgrounds) · `colors.secondaryBright` = Gold Bright #F2AA3A (gradient endpoint, Números box) · `colors.secondaryText` = Gold Dark #6D4A13 (text on light bg) · `colors.ink` = #0B0C0C
- `typography.heading` = Coolvetica (integrada — Light/Regular/Bold + itálico, `font-bold` não `font-semibold`) · `typography.body` = Roboto
- `voice.traits` = Ágil sem apressada, Direta sem fria, Sólida sem distante, Parceira não fornecedora, Justa não paternalista
- `voice.prohibited` = instituição financeira, assessoria de investimentos, parceiro de investimentos, referência ao latim
- `logo.variants` = só branco/claro disponível, uso restrito a fundo escuro (Hero, CTA Final)
- `logo.minSize` = ~120px (lockup horizontal) / 32px (ícone)
- `layout.radius` = pill (botões) / rounded-2xl–3xl (cards) — nunca rounded-none
- `layout.background` = cream dominante com wash de gradiente sutil (branco↔cream, alternando por seção), bookends escuros em gradiente só em Hero e CTA Final
