/*
  Links do menu, usados pela barra do computador e pelo menu do celular.

  As âncoras levam a barra na frente ("/#faq", não "#faq") porque o menu
  também aparece em /investir, onde essas seções não existem.
*/
export const NAV_LINKS = [
  { href: "/#processo", label: "Como funciona?" },
  { href: "/#sobre", label: "Sobre" },
  { href: "/#faq", label: "Dúvidas" },
  { href: "/investir", label: "Quero investir" },
];

// TODO: confirmar com o cliente se esta é a URL definitiva de login da plataforma
export const LOGIN_URL =
  "https://digital.celercapital.com.br/#/authentication/login";
