export type Service = {
  name: string;
  price: string;
  duration: string;
  bookingLabel: string;
};

export type TeamMember = {
  name: string;
  role: string;
  bookingLabel: string;
  photo?: string;
};

export type Amenity = {
  title: string;
  text: string;
};

export type Review = {
  name: string;
  text: string;
  source?: string;
};

export type OpeningDay = {
  day: number; // 1 = segunda ... 7 = domingo
  label: string;
  short: string;
  open: string | null;
  close: string | null;
};

const MAPS_QUERY =
  "Avenida+Nuno+%C3%81lvares+8M+Loja+1+6000-083+Castelo+Branco+Portugal";

export const site = {
  name: "CLEITON BARBER",
  description:
    "Barbearia em Castelo Branco. Corte, barba, pigmentação e platinado com atenção ao detalhe. Marcação online ou por telefone.",
  locale: "pt-PT",
  instagram: "https://www.instagram.com/cleiton_barber_portugal/",
  facebook: "https://www.facebook.com/cleitonbarber/",
  phoneDisplay: "+351 272 344 514",
  phoneHref: "tel:+351272344514",
  email: "cleitonbarberpt@gmail.com",
  emailHref: "mailto:cleitonbarberpt@gmail.com",
  whatsappHref:
    "https://wa.me/351272344514?text=Ol%C3%A1%21%20Vi%20o%20site%20do%20Cleiton%20Barber%20e%20gostava%20de%20marcar%20um%20hor%C3%A1rio.",
  address: "Avenida Nuno Álvares 8M, Loja 1, 6000-083 Castelo Branco, Portugal",
  addressShort: "Avenida Nuno Álvares 8M, Loja 1, Castelo Branco",
  mapsQuery:
    "https://www.google.com/maps/search/?api=1&query=Avenida+Nuno+%C3%81lvares+8M+Loja+1+6000-083+Castelo+Branco+Portugal",
  mapsEmbed:
    "https://www.google.com/maps?q=Avenida+Nuno+%C3%81lvares+8M+Loja+1+6000-083+Castelo+Branco+Portugal&z=17&hl=pt-PT&output=embed",
  directionsHref:
    "https://www.google.com/maps/dir/?api=1&destination=Avenida+Nuno+%C3%81lvares+8M+Loja+1+6000-083+Castelo+Branco+Portugal",
  appleMapsHref:
    "https://maps.apple.com/?q=Avenida+Nuno+%C3%81lvares+8M+Loja+1+6000-083+Castelo+Branco+Portugal",
  wazeHref:
    "https://waze.com/ul?q=Avenida+Nuno+%C3%81lvares+8M+Loja+1+6000-083+Castelo+Branco&navigate=yes",
  whatsappShareHref:
    "https://wa.me/?text=CLEITON%20BARBER%20%E2%80%94%20Avenida%20Nuno%20%C3%81lvares%208M%2C%20Loja%201%2C%206000-083%20Castelo%20Branco%20https%3A%2F%2Fwww.google.com%2Fmaps%2Fsearch%2F%3Fapi%3D1%26query%3D" +
    MAPS_QUERY,
  bookingUrl: "https://cleitonbarber.setmore.com/",
  bookingHref: "https://cleitonbarber.setmore.com/",
  googleRating: 4.9,
  googleReviewCount: 1200,
  googleReviewsUrl:
    "https://www.google.com/maps/search/?api=1&query=Cleiton+Barber+Castelo+Branco",
  hoursNote:
    "Atendimento por ordem de chegada, sem marcação. Para garantir o teu horário, marca online.",
  hours: [
    { day: 1, label: "Segunda-feira", short: "segunda", open: "09:00", close: "20:30" },
    { day: 2, label: "Terça-feira", short: "terça", open: "09:00", close: "20:30" },
    { day: 3, label: "Quarta-feira", short: "quarta", open: "09:00", close: "20:30" },
    { day: 4, label: "Quinta-feira", short: "quinta", open: "09:00", close: "20:30" },
    { day: 5, label: "Sexta-feira", short: "sexta", open: "09:00", close: "20:30" },
    { day: 6, label: "Sábado", short: "sábado", open: "09:00", close: "19:00" },
    { day: 7, label: "Domingo", short: "domingo", open: null, close: null },
  ] satisfies OpeningDay[],
  legal: {
    // Preencher com o NIF da empresa. Fica oculto no rodapé enquanto estiver vazio.
    nif: "",
    livroReclamacoes: "https://www.livroreclamacoes.pt/inicio",
  },
};

export const nav = [
  { label: "Início", href: "#inicio" },
  { label: "Serviços", href: "#servicos" },
  { label: "Trabalhos", href: "#trabalhos" },
  { label: "Equipa", href: "#equipa" },
  { label: "Avaliações", href: "#avaliacoes" },
  { label: "Localização", href: "#localizacao" },
];

export const hero = {
  eyebrow: "Barbearia em Castelo Branco",
  title: "O teu próximo grande corte.",
  text: "Corte e barba em Castelo Branco, com atenção ao detalhe e um estilo feito para ti.",
  primaryCta: { label: "Marcar online", href: site.bookingUrl },
  secondaryCta: { label: "Ver serviços", href: "#servicos" },
  note: "Marcação online, telefone ou WhatsApp.",
};

export const services: Service[] = [
  { name: "Corte", price: "13 €", duration: "40 min", bookingLabel: "Marcar" },
  { name: "Corte + barba", price: "18 €", duration: "50 min", bookingLabel: "Marcar" },
  { name: "Barba", price: "8 €", duration: "20 min", bookingLabel: "Marcar" },
  { name: "Corte infantil (até 6 anos)", price: "15 €", duration: "50 min", bookingLabel: "Marcar" },
  { name: "Corte + pigmentação simples", price: "17 €", duration: "Sob consulta", bookingLabel: "Marcar" },
  { name: "Corte + pigmentação completa", price: "A partir de 22 €", duration: "Sob consulta", bookingLabel: "Marcar" },
  { name: "Corte + pigmentação completa + barba", price: "A partir de 25 €", duration: "Sob consulta", bookingLabel: "Marcar" },
  { name: "Corte + mechas", price: "45 €", duration: "Sob consulta", bookingLabel: "Marcar" },
  { name: "Corte + platinado", price: "55 €", duration: "90 min", bookingLabel: "Marcar" },
  { name: "Corte + alisamento", price: "45 €", duration: "100 min", bookingLabel: "Marcar" },
  { name: "Prótese capilar", price: "De 300 € a 400 €", duration: "Sob consulta", bookingLabel: "Consultar" },
];

export const works = {
  eyebrow: "Trabalhos",
  title: "Cortes com identidade.",
  text: "Alguns dos nossos cortes e desenhos. Vê mais no Instagram.",
  instagramLabel: "Ver no Instagram",
  slots: [
    { label: "Corte + barba", file: "/images/cortes/corte-barba.webp" },
    { label: "Corte + platinado", file: "/images/cortes/corte-platinado.webp" },
    { label: "Degradê", file: "/images/cortes/corte.webp" },
    { label: "Corte + pigmentação completa", file: "/images/cortes/corte-pigmentacao-completa.webp" },
    { label: "Corte infantil", file: "/images/cortes/corte-infantil.webp" },
    { label: "Corte + mechas", file: "/images/cortes/corte-mechas.webp" },
  ],
};

export const team: TeamMember[] = [
  { name: "Cleiton", role: "Fundador e barbeiro", bookingLabel: "Marcar com Cleiton", photo: "/images/equipa/cleiton.webp" },
  { name: "Ahmed", role: "Barbeiro", bookingLabel: "Marcar com Ahmed", photo: "/images/equipa/ahmed.webp" },
  { name: "Dedé", role: "Barbeiro", bookingLabel: "Marcar com Dedé" },
  { name: "Luiz", role: "Barbeiro", bookingLabel: "Marcar com Luiz" },
];

export const space = {
  eyebrow: "O nosso espaço",
  title: "Conforto em cada detalhe.",
  text: "Um ambiente pensado para receber bem, com calma e atenção em cada visita.",
  imageLabel: "Fachada da barbearia Cleiton Barber",
  imageFile: "/images/barbearia/fachada-cleiton-barber.webp",
  amenities: [
    { title: "Acessibilidade", text: "Entrada acessível a pessoas em cadeira de rodas." },
    { title: "Casa de banho acessível", text: "Casa de banho acessível." },
    { title: "Estacionamento", text: "Estacionamento acessível." },
  ] satisfies Amenity[],
};

export const reviews = {
  eyebrow: "Avaliações",
  title: "A confiança de quem volta.",
  text: "Somos a barbearia melhor avaliada de Castelo Branco no Google.",
  items: [] as Review[],
  googleLabel: "Ver avaliações no Google",
  googleWriteLabel: "Deixar avaliação",
  instagramLabel: "Ver no Instagram",
};

export const faq = {
  eyebrow: "Perguntas frequentes",
  title: "Informação útil.",
  items: [
    {
      q: "Onde fica o Cleiton Barber?",
      a: "Estamos na Avenida Nuno Álvares 8M, Loja 1, em Castelo Branco (6000-083). Podes abrir a rota no Google Maps, Waze ou Apple Maps na secção de localização.",
    },
    {
      q: "Qual é o horário de funcionamento?",
      a: "De segunda a sexta das 09:00 às 20:30 e ao sábado das 09:00 às 19:00. Ao domingo estamos fechados.",
    },
    {
      q: "Como posso marcar horário?",
      a: "Podes marcar online na plataforma Setmore, ligar para +351 272 344 514 ou enviar mensagem de WhatsApp.",
    },
    {
      q: "Atendem sem marcação?",
      a: "Sim. Também temos atendimento por ordem de chegada. Se quiseres garantir o teu horário, faz marcação online.",
    },
    {
      q: "Que serviços têm?",
      a: "Corte, barba, corte infantil, pigmentação, mechas, platinado, alisamento e prótese capilar. Consulta a tabela de preços na secção de serviços.",
    },
    {
      q: "O espaço é acessível?",
      a: "Sim. A entrada, a casa de banho e o estacionamento são acessíveis a pessoas em cadeira de rodas.",
    },
  ],
};

export const contact = {
  eyebrow: "Localização e contactos",
  title: "Perto de ti, em Castelo Branco.",
  text: "Marca online, liga ou envia mensagem. Também podes aparecer por ordem de chegada.",
  directionsLabel: "Obter direções",
  callLabel: "Telefonar para marcar",
  onlineLabel: "Marcar online",
  whatsappLabel: "WhatsApp",
  emailLabel: "Enviar email",
  instagramLabel: "Instagram",
};
