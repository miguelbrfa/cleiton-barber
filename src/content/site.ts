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

export const site = {
  name: "CLEITON BARBER",
  description:
    "Barbearia em Castelo Branco. Corte e barba com atenção ao detalhe e um estilo feito para ti.",
  locale: "pt-PT",
  instagram: "https://www.instagram.com/cleiton_barber_portugal/",
  phoneDisplay: "+351 272 344 514",
  phoneHref: "tel:+351272344514",
  address: "Avenida Nuno Álvares 8M, Loja 1, 6000-083 Castelo Branco, Portugal",
  addressShort: "Avenida Nuno Álvares 8M, Loja 1, Castelo Branco",
  mapsQuery:
    "https://www.google.com/maps/search/?api=1&query=Avenida+Nuno+%C3%81lvares+8M+Loja+1+6000-083+Castelo+Branco+Portugal",
  bookingHref: "#localizacao",
  hoursNote: "Horário a confirmar. Liga para saber a disponibilidade.",
  hours: [
    { label: "Segunda a sexta", value: "A preencher" },
    { label: "Sábado", value: "A preencher" },
    { label: "Domingo", value: "A preencher" },
  ],
};

export const nav = [
  { label: "Início", href: "#inicio" },
  { label: "Serviços", href: "#servicos" },
  { label: "Trabalhos", href: "#trabalhos" },
  { label: "Equipa", href: "#equipa" },
  { label: "Localização", href: "#localizacao" },
];

export const hero = {
  eyebrow: "Barbearia em Castelo Branco",
  title: "O teu próximo grande corte.",
  text: "Corte e barba em Castelo Branco, com atenção ao detalhe e um estilo feito para ti.",
  primaryCta: { label: "Marcar horário", href: site.bookingHref },
  secondaryCta: { label: "Ver serviços", href: "#servicos" },
  note: "Atendimento por marcação telefónica.",
};

export const services: Service[] = [
  { name: "Corte", price: "13 €", duration: "40 min", bookingLabel: "Marcar" },
  { name: "Corte + barba", price: "18 €", duration: "50 min", bookingLabel: "Marcar" },
  { name: "Corte infantil", price: "15 €", duration: "50 min", bookingLabel: "Marcar" },
  { name: "Barba", price: "8 €", duration: "20 min", bookingLabel: "Marcar" },
  { name: "Corte + platinado", price: "55 €", duration: "90 min", bookingLabel: "Marcar" },
  { name: "Corte + alisamento", price: "45 €", duration: "100 min", bookingLabel: "Marcar" },
];

export const works = {
  eyebrow: "Trabalhos",
  title: "Cortes com identidade.",
  text: "Um espaço preparado para mostrar os trabalhos da barbearia. As fotografias podem ser adicionadas localmente em public/images/trabalhos.",
  instagramLabel: "Ver no Instagram",
  slots: [
    { label: "Corte clássico", file: "/images/trabalhos/trabalho-01.jpg" },
    { label: "Fade", file: "/images/trabalhos/trabalho-02.jpg" },
    { label: "Barba", file: "/images/trabalhos/trabalho-03.jpg" },
    { label: "Corte + barba", file: "/images/trabalhos/trabalho-04.jpg" },
  ],
};

export const team: TeamMember[] = [
  { name: "Cleiton", role: "Fundador e barbeiro", bookingLabel: "Marcar com Cleiton" },
  { name: "Ahmed", role: "Barbeiro", bookingLabel: "Marcar com Ahmed" },
  { name: "Dedé", role: "Barbeiro", bookingLabel: "Marcar com Dedé" },
  { name: "Luiz", role: "Barbeiro", bookingLabel: "Marcar com Luiz" },
];

export const space = {
  eyebrow: "O nosso espaço",
  title: "Conforto em cada detalhe.",
  text: "Um ambiente pensado para receber bem, com calma e atenção em cada visita.",
  imageLabel: "Fotografia do espaço",
  imageFile: "/images/espaco/espaco-01.jpg",
  amenities: [
    { title: "Acessibilidade", text: "Entrada acessível a pessoas em cadeira de rodas." },
    { title: "Casa de banho", text: "Casa de banho acessível." },
    { title: "Estacionamento", text: "Estacionamento acessível." },
    { title: "Comodidade", text: "Casa de banho disponível." },
  ] satisfies Amenity[],
};

export const reviews = {
  eyebrow: "Avaliações",
  title: "A confiança de quem volta.",
  text: "Comentários reais de clientes podem ser adicionados neste ficheiro.",
  items: [] as Review[],
};

export const contact = {
  eyebrow: "Localização e contactos",
  title: "Perto de ti, em Castelo Branco.",
  text: "Para marcar horário, liga para a barbearia. Os botões de marcação direcionam para aqui enquanto a marcação online não está disponível.",
  directionsLabel: "Obter direções",
  callLabel: "Telefonar",
  instagramLabel: "Instagram",
};
