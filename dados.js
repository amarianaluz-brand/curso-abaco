/* Conteúdo ilustrativo da demonstração. Tipos: aula, exercicio, atividade, divulgar, equipamento */
var ETAPAS = [
  { n: 1, nome: "Aulas ao vivo", selo: "1 mês", resumo: "4 aulas teóricas no Zoom, uma por semana. Todas ficam gravadas na Hotmart.",
    blocos: [
      { nome: "Aula 1", titulo: "O que é captura de realidade", tarefas: [
        { id: "1a", tipo: "aula", t: "Assistir à aula 1" },
        { id: "1b", tipo: "atividade", t: "Listar 3 projetos seus que pedem levantamento preciso" } ] },
      { nome: "Aula 2", titulo: "Como planejar um levantamento", tarefas: [
        { id: "1c", tipo: "aula", t: "Assistir à aula 2" },
        { id: "1d", tipo: "atividade", t: "Marcar na planta as posições do scanner" } ] },
      { nome: "Aula 3", titulo: "Da captura à nuvem de pontos", tarefas: [
        { id: "1e", tipo: "aula", t: "Assistir à aula 3" },
        { id: "1f", tipo: "exercicio", t: "Abrir a nuvem de exemplo e navegar por ela" } ] },
      { nome: "Aula 4", titulo: "Da nuvem de pontos ao projeto", tarefas: [
        { id: "1g", tipo: "aula", t: "Assistir à aula 4" },
        { id: "1h", tipo: "exercicio", t: "Tirar medidas e gerar um corte da nuvem" } ] } ] },
  { n: 2, nome: "Encontro presencial", selo: "1 dia", resumo: "Um dia de imersão com o equipamento na mão, no meio da mentoria.",
    blocos: [
      { nome: "Antes", titulo: "Chegue pronto para praticar", tarefas: [
        { id: "2a", tipo: "atividade", t: "Escolher o ambiente que você quer aprender a escanear" } ] },
      { nome: "No dia", titulo: "Equipamento na prática", tarefas: [
        { id: "2b", tipo: "exercicio", t: "Montar e operar o scanner" },
        { id: "2c", tipo: "exercicio", t: "Fazer uma captura completa" } ] },
      { nome: "Depois", titulo: "Comece a oferecer o serviço", tarefas: [
        { id: "2d", tipo: "divulgar", t: "Publicar o primeiro post sobre o novo serviço" },
        { id: "2e", tipo: "equipamento", t: "Simular o aluguel do equipamento" } ] } ] },
  { n: 3, nome: "Mentorias em grupo", selo: "3 encontros", resumo: "Encontros online personalizados, já trabalhando no software com o seu projeto.",
    blocos: [
      { nome: "Mentoria 1", titulo: "Sua nuvem de pontos no software", tarefas: [
        { id: "3a", tipo: "aula", t: "Participar da mentoria 1" },
        { id: "3b", tipo: "exercicio", t: "Importar, limpar e organizar a sua nuvem" } ] },
      { nome: "Mentoria 2", titulo: "Do levantamento à entrega", tarefas: [
        { id: "3c", tipo: "aula", t: "Participar da mentoria 2" },
        { id: "3d", tipo: "exercicio", t: "Gerar planta e cortes a partir da nuvem" } ] },
      { nome: "Mentoria 3", titulo: "O serviço dentro da sua empresa", tarefas: [
        { id: "3e", tipo: "aula", t: "Participar da mentoria 3" },
        { id: "3f", tipo: "divulgar", t: "Montar a página do serviço no seu portfólio" } ] } ] },
  { n: 4, nome: "Comunidade", selo: "6 meses", resumo: "Suporte por 6 meses, com dúvidas respondidas pela IA a qualquer hora.",
    blocos: [
      { nome: "Primeiro trabalho", titulo: "Coloque o serviço na rua", tarefas: [
        { id: "4a", tipo: "divulgar", t: "Apresentar o serviço a um cliente" },
        { id: "4b", tipo: "equipamento", t: "Reservar o equipamento para o primeiro trabalho" } ] },
      { nome: "Equipe", titulo: "Multiplique o que aprendeu", tarefas: [
        { id: "4c", tipo: "atividade", t: "Treinar uma pessoa da sua equipe" },
        { id: "4d", tipo: "atividade", t: "Compartilhar um levantamento na comunidade" } ] } ] }
];
var TIPOS = {
  aula: { nome: "Aula", botao: "Assistir" }, atividade: { nome: "Atividade" },
  exercicio: { nome: "Exercício no software" },
  divulgar: { nome: "Divulgação", botao: "Ver modelos" }, equipamento: { nome: "Equipamento", botao: "Ver aluguel" }
};
var ALUNOS = {
  novo: { nome: "aluno", perfil: "Novo aluno", objetivo: "Fazer a trilha como se fosse a sua", feitas: [] },
  ana: { nome: "Ana", perfil: "Escritório de arquitetura", objetivo: "Fazer o próprio levantamento nas reformas",
    feitas: "1a 1b 1c 1d 1e 1f 1g 1h 2a 2b 2c 2d 2e 3a 3b".split(" ") },
  bruno: { nome: "Bruno", perfil: "Construtora", objetivo: "Comparar o projeto com o que foi executado",
    feitas: "1a 1b 1c 1d 1e".split(" ") },
  carla: { nome: "Carla", perfil: "Empresa de levantamento", objetivo: "Entregar nuvem de pontos para projetistas",
    feitas: "1a 1b 1c 1d 1e 1f 1g 1h 2a 2b 2c 2d 2e 3a 3b 3c 3d 3e 3f 4a".split(" ") }
};
/* Fonte dos equipamentos e períodos: guandalinibr.com, consultado em 28/12/2026 */
var EQUIP = [
  { id: "blk360", nome: "Leica BLK360 G2", tipo: "Scanner fixo", uso: "Ambientes internos e reformas", d: "Pequeno e leve: 850 g com a bateria." },
  { id: "blk2go", nome: "Leica BLK2GO", tipo: "Scanner portátil", uso: "Levantar caminhando", d: "775 g e até 420 mil pontos por segundo." },
  { id: "rtc360", nome: "Leica RTC360 VIS", tipo: "Scanner fixo", uso: "Obras e edifícios", d: "Captura 3D rápida, ágil e precisa." },
  { id: "c10", nome: "SHARE C10", tipo: "Scanner portátil", uso: "Grandes áreas", d: "Alcance de até 300 m, com nuvem colorida." }
];
var PERIODOS = [
  { id: "p1", nome: "Até 2 dias", d: "Testes e trabalhos pontuais" },
  { id: "p2", nome: "3 a 10 dias", d: "Alguns dias seguidos em campo" },
  { id: "p3", nome: "11 a 29 dias", d: "Várias semanas de obra" },
  { id: "p4", nome: "Mensal", d: "Uso contínuo na empresa" }
];
var ESTADOS = "Acre,Alagoas,Amapá,Amazonas,Bahia,Ceará,Distrito Federal,Espírito Santo,Goiás,Maranhão,Mato Grosso,Mato Grosso do Sul,Minas Gerais,Pará,Paraíba,Paraná,Pernambuco,Piauí,Rio de Janeiro,Rio Grande do Norte,Rio Grande do Sul,Rondônia,Roraima,Santa Catarina,São Paulo,Sergipe,Tocantins".split(",");
var AULAS = {
  "1a": { img: "aula", r: "O que é captura de realidade, o que é uma nuvem de pontos e em que tipo de projeto ela faz diferença.", arq: ["Slides da aula 1", "Glossário da nuvem de pontos"] },
  "1c": { img: "obra", r: "Como olhar o ambiente antes de ligar o scanner: posições, sobreposição entre elas e o que registrar no local.", arq: ["Slides da aula 2", "Checklist de campo"] },
  "1e": { img: "aula", r: "O caminho do arquivo: da captura no equipamento até a nuvem aberta no software, pronta para trabalhar.", arq: ["Slides da aula 3", "Nuvem de pontos de exemplo"] },
  "1g": { img: "aula", r: "Como tirar medidas, fazer cortes e usar a nuvem de pontos como base do projeto.", arq: ["Slides da aula 4", "Roteiro do exercício de cortes"] },
  "3a": { img: "aula", r: "Você abre no software a nuvem que capturou no encontro presencial e aprende a limpar e organizar.", arq: ["Roteiro da mentoria 1"] },
  "3c": { img: "estudio", r: "Da nuvem organizada à entrega: plantas, cortes e o que o cliente precisa receber.", arq: ["Roteiro da mentoria 2", "Modelo de entrega"] },
  "3e": { img: "aula", r: "Como encaixar o levantamento na rotina da empresa, treinar a equipe e apresentar o serviço.", arq: ["Roteiro da mentoria 3", "Modelo de apresentação do serviço"] }
};
/* Textos de divulgação e equipamento sugerido mudam com o perfil do aluno */
var PERFIS = {
  novo: { quem: "no meu trabalho", uso: "projetos e reformas", eq: "blk360" },
  ana: { quem: "no escritório", uso: "reformas e projetos de arquitetura", eq: "blk360" },
  bruno: { quem: "na construtora", uso: "acompanhar a obra e comparar com o projeto", eq: "rtc360" },
  carla: { quem: "na empresa", uso: "projetistas que precisam de uma base confiável", eq: "blk2go" }
};
function modelosDivulgacao(p) { return [
  { t: "Post para o Instagram", quando: "Logo depois do encontro presencial",
    x: "Novidade " + p.quem + ": agora fazemos levantamento em nuvem de pontos.\n\nO scanner registra o espaço em 3D e as medidas ficam disponíveis no computador, para consultar quando o projeto pedir.\n\nIndicado para " + p.uso + ".\n\nQuer ver como funciona? Me chama no Direct." },
  { t: "Mensagem para um cliente", quando: "Para quem já conhece o seu trabalho",
    x: "Oi, [nome]! Tudo bem?\n\nComecei a oferecer levantamento em nuvem de pontos: um scanner registra o espaço em 3D e o projeto parte das medidas reais.\n\nLembrei de você por causa de [projeto ou obra]. Posso te mostrar um exemplo?" },
  { t: "Texto para o portfólio", quando: "Para o site ou a apresentação da empresa",
    x: "Levantamento em nuvem de pontos\n\nRegistramos o espaço existente com scanner 3D e entregamos uma base precisa para o projeto.\n\nIndicado para: " + p.uso + ".\nEntrega: [nuvem de pontos, plantas e cortes].\nResponsável técnico: [nome e registro profissional]." }
]; }
