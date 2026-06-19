import { Modality, Plan, Testimonial, Instructor, ClassSession } from "./types";
import instAvatar from "./assets/images/instructor_avatar_1781896438255.jpg";
import heroImg from "./assets/images/pilates_hero_1781896423384.jpg";
import detailImg from "./assets/images/pilates_class_detail_1781896453930.jpg";

export const INST_AVATAR_PATH = instAvatar;
export const HERO_PATH = heroImg;
export const DETAIL_PATH = detailImg;

export const STUDIO_INFO = {
  name: "Studio Equilíbrio Pilates",
  slogan: "Mais força, mais equilíbrio, mais você",
  whatsappNumber: "5511999998888", // Mock phone for styling and WhatsApp link
  address: "Av. Paulista, 1000 - Conjunto 42 - Cerqueira César, São Paulo - SP",
  phone: "(11) 99999-8888",
  email: "contato@studioequilibriopilates.com.br",
  instagram: "@studioequilibriopilates",
  workingHours: [
    { days: "Segunda a Sexta", hours: "06:00 às 21:00" },
    { days: "Sábados", hours: "08:00 às 13:00" },
    { days: "Domingos e Feriados", hours: "Fechado" }
  ]
};

export const INSTRUCTOR: Instructor = {
  name: "Dra. Carolina Mendes",
  role: "Fisioterapeuta e Fundadora do Studio",
  bio: "Com mais de 8 anos de experiência na área de reabilitação e movimento consciente, a Dra. Carolina Mendes idealizou o Studio Equilíbrio como uma extensão de seu propósito de vida: ajudar pessoas a reencontrarem o próprio bem-estar. Acredita em um Pilates individualizado, que respeita o momento atual de cada corpo e proporciona transformações físicas e mentais duradouras.",
  experienceYears: 8,
  specialties: [
    "Pilates Clínico e Reabilitação Geral",
    "Posturologia e Alinhamento Corporal",
    "Pilates para Gestantes e Saúde da Mulher",
    "Geriatria Funcional e Fortalecimento Integral"
  ],
  certificates: [
    "Graduação em Fisioterapia pela USP",
    "Certificação Internacional em Pilates Clássico e Contemporâneo",
    "Pós-Graduação em Fisioterapia Traumato-Ortopédica",
    "Formação Avançada em Escoliose e Patologias da Coluna"
  ],
  avatar: INST_AVATAR_PATH
};

export const MODALITIES: Modality[] = [
  {
    id: "solo",
    title: "Pilates Solo (Mat Pilates)",
    description: "Praticado no colchonete com o auxílio do próprio peso corporal e acessórios desafiadores como o Magic Circle (anel), Fitballs (bolas gigantes), rolos de espuma e faixas elásticas.",
    benefits: [
      "Desenvolvimento de força abdominal e estabilidade central (Powerhouse)",
      "Melhora significativa da flexibilidade e alongamento global",
      "Estimula a consciência corporal refinada e controle respiratório",
      "Exercícios dinâmicos adaptados de acordo com seu ritmo"
    ],
    iconName: "Compass"
  },
  {
    id: "aparelhos",
    title: "Pilates com Aparelhos",
    description: "Feito nos tradicionais aparelhos criados por Joseph Pilates: Reformer, Cadillac, Wunda Chair e Ladder Barrel. As molas trabalham como aliadas, oferecendo resistência e assistência precisas.",
    benefits: [
      "Perfeito para trabalhar força e alongamento simultaneamente sem impacto",
      "Molas calibradas para ajustar a carga ao perfil exato do aluno",
      "Combate de forma ativa a compressão articular dolorosa",
      "Variedade infinita de movimentos para motivar o praticante"
    ],
    iconName: "Settings"
  },
  {
    id: "gestantes",
    title: "Pilates para Gestantes",
    description: "Acompanhamento anatômico seguro focado nas mudanças posturais de cada trimestre. Fortalece o assoalho pélvico e apoia a musculatura de sustentação lombar.",
    benefits: [
      "Prevenção e alívio de desconfortos nas costas e inchaços nas pernas",
      "Fortalecimento da musculatura pélvica, facilitando o parto e recuperação",
      "Prática de técnicas respiratórias que promovem relaxamento físico",
      "Aulas tranquilas e altamente seguras para a mãe e o bebê"
    ],
    iconName: "Heart"
  },
  {
    id: "terapeutico",
    title: "Pilates Terapêutico (Clínico)",
    description: "Conduzido com olhar clínico para atuar na reabilitação de queixas comuns, como hérnias de disco, desvios posturais (escoliose, hipercifose), fibromialgia ou dores articulares.",
    benefits: [
      "Melhora postural guiada de forma individual por profissional fisioterapeuta",
      "Alívio duradouro de dores crônicas agudas ou persistentes",
      "Ganho progressivo de mobilidade e segurança nos movimentos diários",
      "Prevenção eficaz contra novas lesões ou crises osteomusculares"
    ],
    iconName: "Shield"
  }
];

export const PLANS: Plan[] = [
  {
    id: "experimental",
    name: "Aula Experimental",
    price: "Grátis",
    period: "Apenas agendar",
    description: "Espaço aberto para você nos conhecer, experimentar nossos aparelhos e fazer uma avaliação postural primária sem compromisso.",
    features: [
      "1 Aula prática inaugural de 45 minutos",
      "Avaliação física preliminar",
      "Demonstração personalizada de aparelhos",
      "Sem taxa de matrícula ou contrato"
    ],
    isHighlighted: false
  },
  {
    id: "mensal-1x",
    name: "Plano Mensal (1x por semana)",
    price: "R$ 240",
    period: "por mês",
    description: "Perfeito para quem deseja manter um ritmo básico mas contínuo de vitalidade e alongamento, integrando-o suavemente sob medida na semana.",
    features: [
      "4 aulas mensais supervisionadas",
      "Até de 3 alunos por horário",
      "Avaliação física inclusa",
      "Agendamento flexível de faltas"
    ],
    isHighlighted: false
  },
  {
    id: "trimestral-2x",
    name: "Plano Trimestral (2x por semana)",
    price: "R$ 380",
    period: "por mês",
    description: "A melhor relação custo-benefício e a frequência ideal recomendada para resultados consistentes em fortalecimento físico completo e alívio postural.",
    features: [
      "8 aulas mensais assistidas",
      "Apenas 3 alunos por instrutor",
      "Avaliação física corporal detalhada",
      "Agendamento via aplicativo exclusivo",
      "Prioridade na escolha de horários",
      "Acompanhamento ortopédico básico"
    ],
    isHighlighted: true
  },
  {
    id: "pacote-10",
    name: "Pacote 10 Aulas Flex",
    price: "R$ 650",
    period: "Créditos flexíveis",
    description: "Para quem tem uma rotina imprevisível, viaja muito ou deseja treinar no próprio ritmo sem fidelidades de mensalidade regular.",
    features: [
      "10 créditos de aula presenciais",
      "Validade estendida de 90 dias",
      "Liberdade total para marcar e desmarcar",
      "Turmas pequenas de alta qualidade",
      "Acesso livre a todas as modalidades"
    ],
    isHighlighted: false
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "test-1",
    name: "Juliana Rocha",
    role: "Designer Gráfica, 32 anos",
    rating: 5,
    text: "Mudei completamente minha relação com meu próprio corpo. As terríveis dores nas costas causadas por passar o dia inteiro sentada sumiram em menos de um mês de aulas no Studio Equilíbrio. O atendimento da Carol é extremamente carinhoso e técnico."
  },
  {
    id: "test-2",
    name: "Marcos Silva",
    role: "Engenheiro de Software, 41 anos",
    rating: 5,
    text: "O estúdio é excelente! Tem aparelhos novos, ambientes super arejados e confortáveis e os instrutores são muito cuidadosos. Iniciei para reabilitar uma lesão no joelho decorrente da corrida e hoje considero o Pilates um hábito diário essencial para mim."
  },
  {
    id: "test-3",
    name: "Patrícia Lima",
    role: "Médica Pediatra e Mamãe do Leo, 29 anos",
    rating: 5,
    text: "Pratiquei as aulas especiais de Pilates para gestantes do Studio Equilíbrio durante toda a gestação. Foi o que me manteve livre de dores nas pernas, com a coluna firme e com uma disposição imensa. Minha recuperação pós-parto está sendo fantástica."
  }
];

export const CLASS_SESSIONS: ClassSession[] = [
  { id: "s1", time: "07:00", day: "Segunda", modality: "Pilates com Aparelhos", instructor: "Dra. Carolina Mendes", availableSlots: 1 },
  { id: "s2", time: "08:30", day: "Segunda", modality: "Pilates Terapêutico", instructor: "Dra. Carolina Mendes", availableSlots: 2 },
  { id: "s3", time: "09:30", day: "Terça", modality: "Pilates para Gestantes", instructor: "Dra. Carolina Mendes", availableSlots: 1 },
  { id: "s4", time: "16:00", day: "Quarta", modality: "Pilates Solo (Mat)", instructor: "Dra. Carolina Mendes", availableSlots: 3 },
  { id: "s5", time: "18:30", day: "Quinta", modality: "Pilates com Aparelhos", instructor: "Dra. Carolina Mendes", availableSlots: 2 },
  { id: "s6", time: "19:30", day: "Sexta", modality: "Pilates Terapêutico", instructor: "Dra. Carolina Mendes", availableSlots: 1 }
];
