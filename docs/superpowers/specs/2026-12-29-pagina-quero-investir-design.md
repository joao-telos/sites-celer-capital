# Página "Quero investir"

**Data:** 2026-12-29 · **Status:** implementado na branch `pagina-quero-investir`

## O que é

Página nova em `/investir`, com link "Quero investir" no menu, para captar pessoas interessadas em investir com a Celer. É o outro lado do negócio: a home fala com a empresa que antecipa recebíveis, esta fala com quem aplica o dinheiro.

A copy, o layout de referência e as perguntas do formulário vieram do cliente.

## Decisões

**E-mail pelo Tally.** O cliente pediu que os contatos chegassem por e-mail. Um link `mailto:` foi descartado: em computador sem programa de e-mail configurado o clique não faz nada, e o contato se perde sem aviso. O Tally já atendia o formulário da home, guarda cada resposta no painel e avisa por e-mail. No plano grátis o aviso vai só para o e-mail do dono da conta, que é o do cliente.

**Formulário na página, não em pop-up.** O botão "Fale com um especialista" abre o formulário logo abaixo. Com dez campos ele mede cerca de 2.400px no celular, e o pop-up do Tally mostra 568px por vez.

**Fallback do botão.** Ele é um link real para `tally.so/r/J1L0qz`. Sem JavaScript, ainda leva ao formulário.

**Menu no celular.** Os links do menu não apareciam abaixo de 768px, então "Quero investir" ficaria invisível no celular. Entrou um menu que abre ao toque, abaixo de 1024px. Isso também corrigiu o "Antecipar agora", que ia até 421px numa tela de 375 e saía cortado.

**`TallyEmbed` compartilhado.** Com duas páginas, a navegação entre elas deixa de recarregar o site, e o `onLoad` usado antes não roda de novo. O formulário da home sumiria ao voltar de `/investir`. Os dois formulários agora usam o mesmo componente, com `src` direto no iframe e `onReady`.

## Formulário

Id `J1L0qz`, "Investidores - Celer Capital". Perguntas e opções vivem no painel do Tally. Tudo é obrigatório, menos a pergunta 6 (mensagem livre).

## Pendências

- **Política de Privacidade.** O texto de autorização do formulário cita uma, e o site não tem essa página. Em 2026-12-29 ficou decidido deixar assim.
- Confirmar com um envio de teste que o aviso chega à caixa do cliente.

## Segunda versão (2026-12-29)

O cliente mandou textos novos e pediu a página menos branca, com imagens e mais azul. Referência: c4s.credit/investidores.

Ordem: topo, apresentação, Jornada do Investidor, diferenciais, encerramento, formulário.

- **Topo sem botão.** O cliente riscou o "Entenda como funciona" no rascunho.
- **Etapa 1 da jornada.** O texto "Conversa inicial e alinhamento de perfil", enviado por escrito, substitui o "Conhecimento do perfil" da imagem.
- **Apresentação mantida.** "Seja um investidor Celer Capital!" e seus três parágrafos são a copy aprovada da primeira versão. Repetem parte do topo novo; cabe ao cliente decidir se saem. É também onde fica o primeiro botão da página.
- **Jornada sem foto.** Chegou a ir ao ar com a estrada de Celeridade ao fundo; o cliente pediu só o azul.
- **Topo mais suave.** O cliente achou a foto estourada. No desktop ela caiu de 0.75 para 0.55 de opacidade e de 0.75 para 0.6 de brilho.
- **Remuneração pré-fixada.** Substitui "Remuneração referenciada ao CDI" no primeiro diferencial, a pedido do cliente.
- **Fotos.** São as que o cliente já tinha fornecido para a home. Nenhuma imagem nova entrou.
- **Os dois botões abrem o mesmo formulário**, no fim da página.
