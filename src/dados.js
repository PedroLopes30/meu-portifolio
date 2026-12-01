export const perfil = {
  nome: 'Pedro Lopes',
  nomeCompleto: 'Pedro Henrique Lopes',
  titulo: 'Técnico em Informática · Desenvolvedor em formação',
  cidade: 'Portalegre, Rio Grande do Norte',
  instituicao: 'IFRN — Campus Pau dos Ferros',
  email: 'pedrohenriquelds30@gmail.com',
  github: 'https://github.com/PedroLopes30',
  linkedin: 'https://www.linkedin.com/in/pedrolopes55/',
  resumo: 'Gosto de transformar problemas em soluções digitais. Uno desenvolvimento web, curiosidade técnica e experiência prática com computadores para construir ferramentas úteis e bem pensadas.',
  sobre: 'Sou estudante do curso Técnico Integrado em Informática do Instituto Federal do Rio Grande do Norte, no Campus Pau dos Ferros. Tenho interesse em desenvolvimento de software e aplicações web, além de conhecimentos em montagem e manutenção de computadores. Busco evoluir por meio de projetos práticos, aprender com pessoas experientes e conquistar minha primeira oportunidade profissional na área de tecnologia.',
}

export const servicos = [
  { id: 'web', numero: '01', nome: 'Desenvolvimento web', descricao: 'Criação de páginas e aplicações web com foco em clareza, organização e experiência de uso.' },
  { id: 'api', numero: '02', nome: 'APIs e integração', descricao: 'Desenvolvimento de serviços e APIs para conectar aplicações e organizar o fluxo de dados.' },
  { id: 'montagem', numero: '03', nome: 'Montagem de computadores', descricao: 'Montagem, configuração de componentes e preparação de computadores para uso.' },
  { id: 'manutencao', numero: '04', nome: 'Manutenção e diagnóstico', descricao: 'Identificação de problemas, manutenção preventiva e suporte em computadores.' },
]

export const habilidades = [
  { id: 'desenvolvimento', grupo: 'Desenvolvimento', itens: ['Python', 'Django', 'FastAPI', 'React', 'JavaScript', 'HTML', 'CSS'] },
  { id: 'dados', grupo: 'Banco de dados', itens: ['PostgreSQL'] },
  { id: 'infraestrutura', grupo: 'Infraestrutura', itens: ['Montagem de computadores', 'Manutenção de computadores', 'Diagnóstico de hardware'] },
  { id: 'comportamentais', grupo: 'Comportamentais', itens: ['Proatividade', 'Comunicação'] },
]

export const projetos = [
  {
    id: 1,
    nome: "HawkIF",
    categoria: "Sistema de gerenciamento de ambientes",
    descricao: "Sistema automatizado de gerenciamento de salas que integra uma plataforma web a sensores para monitorar disponibilidade, consultar ambientes, realizar agendamentos e gerenciar recursos.",
    tecnologias: ["React", "TypeScript", "Python"],
    imagem: "/images/hawkif.png",
    status: "Em desenvolvimento",
    repositorio: "https://github.com/Hawk-IF"
  },
  {
    id: 'password-generator', numero: '02', nome: 'Password Generator', categoria: 'Projeto pessoal / estudo', status: 'Repositório disponível',
    descricao: 'Gerador de senhas com opções de personalização, permitindo definir características da senha e copiar o resultado gerado.',
    tecnologias: ['HTML', 'JavaScript', 'Tailwind CSS'], imagem: '/images/password-generator.png', alt: 'Ilustração de uma interface de gerador de senhas com caracteres protegidos.',
    github: 'https://github.com/PedroLopes30/password-generator', demo: '',
  },
  {
    id: 'sistema-escolar', numero: '03', nome: 'Sistema Escolar', categoria: 'Projeto acadêmico', status: 'Repositório disponível',
    descricao: 'Aplicação web para gerenciamento de alunos, com operações de cadastro, listagem e exclusão e uma API simulada para persistência dos dados.',
    tecnologias: ['React', 'Vite', 'JavaScript', 'JSON Server'], imagem: '/images/sistema-escolar.png', alt: 'Ilustração de uma interface de sistema escolar com lista de alunos.',
    github: 'https://github.com/PedroLopes30/Sistema-Escolar-PI', demo: '',
  },
]

export const trajetoria = [
  { id: 'ifrn', periodo: 'Formação atual', titulo: 'Técnico Integrado em Informática', descricao: 'Formação no Instituto Federal do Rio Grande do Norte, Campus Pau dos Ferros, com aprendizado em fundamentos da computação e desenvolvimento.' },
  { id: 'primeiros-projetos', periodo: 'Durante o curso', titulo: 'Primeiros projetos', descricao: 'Prática com desenvolvimento web, lógica de programação, interfaces e construção de aplicações.' },
  { id: 'hawkif', periodo: 'Projeto integrador', titulo: 'Desenvolvimento do HawkIF', descricao: 'Participação na construção de uma plataforma para gerenciamento de ambientes e recursos do campus. Projeto ainda em desenvolvimento.' },
  { id: 'proximos-passos', periodo: 'Próximo passo', titulo: 'Primeira oportunidade na área', descricao: 'Aprofundar conhecimentos, colaborar em projetos reais e iniciar a trajetória profissional em tecnologia.' },
]

export const contatos = [
  { id: 'email', rotulo: 'E-mail', valor: perfil.email, href: `mailto:${perfil.email}`, detalhe: 'Para oportunidades e conversas profissionais' },
  { id: 'linkedin', rotulo: 'LinkedIn', valor: 'linkedin.com/in/pedrolopes55', href: perfil.linkedin, detalhe: 'Conecte-se comigo profissionalmente' },
  { id: 'github', rotulo: 'GitHub', valor: 'github.com/PedroLopes30', href: perfil.github, detalhe: 'Veja meus códigos e projetos' },
]
