/* Conteúdo ilustrativo da demonstração. Tipos: aula, exercicio, atividade, divulgar, equipamento */
var ETAPAS = [
  { n: 1, nome: "Aulas ao vivo", selo: "1 mês", resumo: "4 aulas no Zoom, uma por semana, do escaneamento ao BIM. Todas ficam gravadas na Hotmart.",
    blocos: [
      { nome: "Aula 1", titulo: "O que é captura de realidade", tarefas: [
        { id: "1a", tipo: "aula", t: "Assistir à aula 1" },
        { id: "1b", tipo: "atividade", t: "Listar 3 projetos seus que pedem levantamento preciso" } ] },
      { nome: "Aula 2", titulo: "Como planejar um levantamento", tarefas: [
        { id: "1c", tipo: "aula", t: "Assistir à aula 2" },
        { id: "1d", tipo: "atividade", t: "Marcar na planta as posições do scanner" } ] },
      { nome: "Aula 3", titulo: "Da captura à nuvem de pontos", tarefas: [
        { id: "1e", tipo: "aula", t: "Assistir à aula 3" },
        { id: "1f", tipo: "software", t: "Abrir a nuvem de exemplo no navegador e andar por ela" } ] },
      { nome: "Aula 4", titulo: "Da nuvem de pontos ao BIM", tarefas: [
        { id: "1g", tipo: "aula", t: "Assistir à aula 4" },
        { id: "1h", tipo: "software", t: "Levar a nuvem para o seu programa e gerar um corte" } ] } ] },
  { n: 2, nome: "Encontro presencial", selo: "1 dia", resumo: "Um dia de imersão para aprender a usar os scanners na prática e descobrir qual combina com você.",
    blocos: [
      { nome: "Antes", titulo: "Chegue pronto para praticar", tarefas: [
        { id: "2a", tipo: "atividade", t: "Escolher o ambiente que você quer aprender a escanear" } ] },
      { nome: "No dia", titulo: "Equipamento na prática", tarefas: [
        { id: "2b", tipo: "exercicio", t: "Comparar os equipamentos, montar e operar" },
        { id: "2c", tipo: "exercicio", t: "Fazer uma captura completa" } ] },
      { nome: "Depois", titulo: "Comece a oferecer o serviço", tarefas: [
        { id: "2d", tipo: "divulgar", t: "Publicar o primeiro post sobre o novo serviço" },
        { id: "2e", tipo: "equipamento", t: "Descobrir o melhor scanner para o seu trabalho" } ] } ] },
  { n: 3, nome: "Mentorias em grupo", selo: "3 encontros", resumo: "Encontros online personalizados, já trabalhando no software com o seu projeto.",
    blocos: [
      { nome: "Mentoria 1", titulo: "Sua nuvem de pontos no software", tarefas: [
        { id: "3a", tipo: "aula", t: "Participar da mentoria 1" },
        { id: "3b", tipo: "software", t: "Importar, limpar e organizar a sua nuvem" } ] },
      { nome: "Mentoria 2", titulo: "Do modelo BIM à entrega", tarefas: [
        { id: "3c", tipo: "aula", t: "Participar da mentoria 2" },
        { id: "3d", tipo: "software", t: "Gerar planta e cortes no programa que você usa" } ] },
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
  exercicio: { nome: "Exercício prático" }, software: { nome: "Exercício no software", botao: "Ver o caminho" },
  divulgar: { nome: "Divulgação", botao: "Ver modelos" }, equipamento: { nome: "Equipamento", botao: "Escolher scanner" }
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
  { id: "pro2", nome: "Matterport Pro2", tipo: "Câmera 3D", uso: "Apartamentos, casas e lojas", d: "Boa para começar: captura com um botão, em ambientes internos." },
  { id: "pro3", nome: "Matterport Pro3", tipo: "Câmera 3D com LiDAR", uso: "Interiores, fachadas e áreas externas", d: "Gera tour 3D e nuvem de pontos na mesma captura." },
  { id: "blk360", nome: "Leica BLK360 G2", tipo: "Scanner fixo", uso: "Ambientes internos e reformas", d: "Pequeno e leve: 850 g com a bateria." },
  { id: "blk2go", nome: "Leica BLK2GO", tipo: "Scanner portátil", uso: "Levantar caminhando", d: "775 g e até 420 mil pontos por segundo." },
  { id: "rtc360", nome: "Leica RTC360 VIS", tipo: "Scanner fixo", uso: "Obras e edifícios", d: "Captura 3D rápida, ágil e precisa." },
  { id: "c10", nome: "SHARE C10", tipo: "Scanner portátil", uso: "Grandes áreas", d: "Alcance de até 300 m, com nuvem colorida." }
];
/* Softwares com licença na Guandalini. Fonte: guandalinibr.com, consultado em 29/12/2026 */
var LICENCAS = [
  { nome: "Matterport", d: "Transforma a captura em tour 3D, com medidas e exportação da nuvem de pontos." },
  { nome: "Leica Cyclone Register 360+", d: "Junta e confere as varreduras feitas com os scanners Leica." },
  { nome: "GSB360", d: "Abre a nuvem no navegador, para medir, gerar plantas e fachadas e entregar ao cliente por link." },
  { nome: "Cintoo Cloud", d: "Compartilha o levantamento com a equipe inteira, direto na nuvem." }
];
/* Caminho da nuvem em cada programa. Fontes: ajuda da Autodesk, da Graphisoft e do SketchUp */
var PROGRAMAS = [
  { id: "autodesk", marca: "Autodesk", nome: "Revit, AutoCAD e ReCap", d: "Da nuvem ao modelo BIM e ao desenho técnico.",
    passos: ["Preparar a nuvem no ReCap Pro", "Inserir a nuvem no Revit ou no AutoCAD", "Acertar níveis e origem do projeto", "Fazer cortes e modelar sobre a nuvem"] },
  { id: "graphisoft", marca: "Graphisoft", nome: "Archicad", d: "A nuvem como base do projeto em BIM.",
    passos: ["Exportar a nuvem em E57 ou XYZ", "Importar a nuvem no Archicad", "Posicionar na origem do projeto", "Fazer cortes e modelar sobre a nuvem"] },
  { id: "trimble", marca: "Trimble", nome: "SketchUp", d: "O espaço real como ponto de partida do 3D.",
    passos: ["Exportar a nuvem em E57 ou LAS", "Abrir no SketchUp com o Scan Essentials", "Recortar a área de trabalho", "Modelar com encaixe nos pontos"] },
  { id: "comeco", marca: "Direcionamento básico", nome: "Ainda não uso BIM", d: "O que fazer com o escaneamento, sem saber BIM.",
    passos: ["Abrir a nuvem no navegador e andar por ela", "Tirar medidas e conferir o espaço", "Gerar planta, corte e fachada", "Escolher o programa para dar o próximo passo"] }
];
var USOS = [
  { nome: "Medidas e conferência", d: "Consultar qualquer medida sem voltar ao local." },
  { nome: "Plantas, cortes e fachadas", d: "Desenhar o existente a partir do espaço real." },
  { nome: "Modelo 3D e BIM", d: "Modelar sobre a nuvem, com o que existe de verdade." },
  { nome: "Projeto e obra lado a lado", d: "Comparar o que foi projetado com o que foi executado." },
  { nome: "Tour 3D para o cliente", d: "Mostrar o espaço por um link, no celular ou no computador." },
  { nome: "Registro do edifício", d: "Guardar o estado do espaço antes, durante e depois da obra." }
];
/* Guia de escolha: do tipo de trabalho ao equipamento sugerido */
var TRABALHOS = [
  { nome: "Apartamento, casa ou loja", eq: "pro2" }, { nome: "Reforma com fachada ou área externa", eq: "pro3" },
  { nome: "Detalhe em ambientes internos", eq: "blk360" }, { nome: "Obra ou edifício inteiro", eq: "rtc360" },
  { nome: "Muitos ambientes, caminhando", eq: "blk2go" }, { nome: "Terreno ou grande área", eq: "c10" }
];
var MODOS = [
  { id: "alugar", nome: "Alugar", d: "Para começar, testar ou atender um trabalho pontual" },
  { id: "comprar", nome: "Comprar", d: "Para quem vai escanear com frequência" }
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
  "1e": { img: "aula", r: "O caminho do arquivo: da captura até a nuvem pronta para trabalhar, passando pelos softwares da Matterport, da Leica, o GSB360 e o Cintoo Cloud.", arq: ["Slides da aula 3", "Nuvem de pontos de exemplo"] },
  "1g": { img: "aula", r: "Como levar a nuvem de pontos para o Revit, o AutoCAD, o Archicad e o SketchUp, tirar medidas, fazer cortes e usar tudo isso como base do projeto.", arq: ["Slides da aula 4", "Roteiro do exercício de cortes"] },
  "3a": { img: "aula", r: "Você abre no software a nuvem que capturou no encontro presencial e aprende a limpar e organizar.", arq: ["Roteiro da mentoria 1"] },
  "3c": { img: "estudio", r: "Da nuvem organizada à entrega: plantas, cortes e o que o cliente precisa receber.", arq: ["Roteiro da mentoria 2", "Modelo de entrega"] },
  "3e": { img: "aula", r: "Como encaixar o levantamento na rotina da empresa, treinar a equipe e apresentar o serviço.", arq: ["Roteiro da mentoria 3", "Modelo de apresentação do serviço"] }
};
/* Textos de divulgação e equipamento sugerido mudam com o perfil do aluno */
var PERFIS = {
  novo: { quem: "no meu trabalho", uso: "projetos e reformas", eq: "pro2" },
  ana: { quem: "no escritório", uso: "reformas e projetos de arquitetura", eq: "pro3" },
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
