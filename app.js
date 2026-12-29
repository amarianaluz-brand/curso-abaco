(function () {
  "use strict";
  var raiz = document.getElementById("app"), CHAVE = "trilha-aluno-demo", sim = { modo: "alugar", eq: "pro2", per: "p2", uf: "Distrito Federal" };
  var IC = {
    painel: '<path d="M4 11 12 4l8 7v9h-5v-6H9v6H4z"/>', etapa: '<circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h7a3.5 3.5 0 0 0 0-7H9a3.5 3.5 0 0 1 0-7h7"/>',
    divulgar: '<path d="M4 10v4h3l8 4V6l-8 4zM18.5 9.5a4 4 0 0 1 0 5"/>', equipamentos: '<path d="M8 4h8v7H8zM12 11v3M12 14l-5 7M12 14l5 7M12 14v6"/><circle cx="12" cy="7.5" r="1.4"/>',
    softwares: '<path d="M3 5h18v11H3zM9 20h6M12 16v4M8 12l2.5-3 2 2L16 8"/>',
    ia: '<path d="M4 5h16v11h-8l-5 4v-4H4zM8.5 10.5h.01M12 10.5h.01M15.5 10.5h.01"/>' };
  function svg(n) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + IC[n] + "</svg>"; }
  var OK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>';

  /* progresso guardado só neste navegador */
  var est;
  function zerar() { est = { aluno: "novo", feitas: {} }; Object.keys(ALUNOS).forEach(function (k) { est.feitas[k] = ALUNOS[k].feitas.slice(); }); }
  try { est = JSON.parse(localStorage.getItem(CHAVE)); } catch (e) {}
  if (!est || !est.feitas || !ALUNOS[est.aluno]) zerar();
  function salvar() { try { localStorage.setItem(CHAVE, JSON.stringify(est)); } catch (e) {} }

  function tarefas(e) { return e.blocos.reduce(function (l, b) { return l.concat(b.tarefas); }, []); }
  function feita(id) { return est.feitas[est.aluno].indexOf(id) >= 0; }
  function conta(e) { var t = tarefas(e); return { f: t.filter(function (x) { return feita(x.id); }).length, n: t.length }; }
  function total() { var f = 0, n = 0; ETAPAS.forEach(function (e) { var c = conta(e); f += c.f; n += c.n; }); return { f: f, n: n, p: f / n }; }
  function proxima() { for (var i = 0; i < ETAPAS.length; i++) { var t = tarefas(ETAPAS[i]).filter(function (x) { return !feita(x.id); })[0]; if (t) return { e: ETAPAS[i], t: t }; } return null; }

  function logos(cor, ir) { return '<a class="logos" href="' + ir + '"><img src="img/abaco-' + cor + '.webp" alt="Ábaco Arquitetura"><img src="img/guandalini-' + cor + '.webp" alt="Guandalini Posicionamento"></a>'; }
  function equip(q, tag) { return "<" + tag + '><img src="img/eq-' + q.id + '.webp" alt=""><small>' + q.tipo + "</small><h3>" + q.nome + "</h3><span><b>" + q.uso + ".</b> " + q.d + "</span></" + tag.split(" ")[0] + ">"; }

  function cartoes(lista, cls) { return '<ul class="' + cls + '">' + lista.map(function (l) { return "<li><h3>" + l.nome + "</h3><p>" + l.d + "</p></li>"; }).join("") + "</ul>"; }
  function programa() { return PROGRAMAS.filter(function (x) { return x.id === est.prog; })[0] || PROGRAMAS[0]; }

  function vendas() {
    raiz.innerHTML = '<div class="escuro"><header class="larg topo">' + logos("branca", "#/") + '<a class="btn linha" href="#/entrar">Já sou aluno</a></header>' +
      '<section class="larg abre"><div><h1>Scan to BIM<b>do início ao fim.</b></h1><p>Aprenda a escanear, a manipular a nuvem de pontos e a transformar o resultado em projeto. Mentoria com Juliana Gehlen e a Guandalini, com imersão presencial nos scanners, para quem já usa BIM e para quem ainda vai começar.</p>' +
      '<div class="acoes"><button class="btn ouro" data-acao="comprar">Quero participar da mentoria</button><a class="btn linha" href="#/entrar">Já sou aluno</a></div></div><canvas data-nuvem="1" role="img" aria-label="Edifício em nuvem de pontos"></canvas></section></div>' +
      '<section class="sec"><div class="larg"><h2>O que muda<b>na sua empresa</b></h2><div class="ganhos"><div><h3>Um serviço a mais para oferecer</h3><p>O Scan to BIM deixa de ser algo que você contrata e passa a ser algo que você entrega.</p></div>' +
      "<div><h3>Medida precisa desde o início</h3><p>O projeto parte do que existe de verdade, não de anotação feita à mão.</p></div><div><h3>Menos idas ao local</h3><p>Faltou uma medida? Ela está na nuvem de pontos, no seu computador.</p></div>" +
      "<div><h3>Equipe treinada</h3><p>Você aprende o processo inteiro e consegue ensinar quem trabalha com você.</p></div><div><h3>O scanner certo para você</h3><p>Orientação para alugar ou comprar, com condições exclusivas de aluno.</p></div></div></div></section>" +
      '<section class="sec escuro"><div class="larg"><h2>Aprenda, pratique<b>e siga acompanhado</b></h2><ol class="passos">' + ETAPAS.map(function (e) { return "<li><strong>" + e.selo + "</strong><h3>" + e.nome + "</h3><p>" + e.resumo + "</p></li>"; }).join("") + "</ol></div></section>" +
      '<section class="sec"><div class="larg"><h2>Manipule a nuvem de pontos<b>nos principais softwares</b></h2><p class="guia">Você não precisa aprender tudo do software para trabalhar com a nuvem. Aprende o que importa: abrir, limpar, medir, cortar e modelar a partir dela.</p><div class="progs">' + PROGRAMAS.slice(0, 3).map(function (x) { return '<div class="prog"><small>' + x.marca + "</small><h3>" + x.nome + "</h3><span>" + x.d + "</span></div>"; }).join("") + '</div>' +
      '<div class="niveis"><div><h3>Já usa BIM?</h3><p>Leve a nuvem direto para o seu programa e use o levantamento como base do projeto.</p></div><div><h3>Ainda não usa BIM?</h3><p>Receba o direcionamento básico para entender o que o escaneamento gera e o que fazer com cada arquivo.</p></div></div></div></section>' +
      '<section class="sec" style="background:var(--rosa)"><div class="larg"><h2>O que você faz<b>com a nuvem de pontos</b></h2>' + cartoes(USOS, "licencas usos") + '<h3 class="sub">Softwares com licença na Guandalini que você conhece na mentoria</h3>' + cartoes(LICENCAS, "licencas") + '<p class="guia nota">As marcas citadas pertencem aos seus donos.</p></div></section>' +
      '<section class="sec"><div class="larg duo"><div><h2>Um app exclusivo<b>com a sua trilha</b></h2><ul><li><b>Seu progresso</b> em um só lugar, aula por aula.</li><li><b>Atividades</b> para fazer depois de cada encontro.</li><li><b>Softwares</b> com o caminho da nuvem até o seu programa.</li><li><b>Divulgação</b> com modelos prontos para anunciar o serviço.</li><li><b>Scanner</b> certo para o seu trabalho, para alugar ou comprar.</li><li><b>Dúvidas</b> respondidas pela IA a qualquer hora.</li></ul><a class="btn" href="#/entrar">Ver o app por dentro</a></div><div class="fone"><img src="img/tela-app.webp" alt="Tela inicial do app com a trilha do aluno"></div></div></section>' +
      '<section class="sec" style="background:var(--rosa)"><div class="larg duo"><img class="foto" src="img/juliana.webp" alt="Juliana Gehlen com um scanner na loja da Guandalini"><div><h2>Quem conduz<b>Juliana Gehlen</b></h2><p style="margin-top:16px;font-size:1.12rem">Arquiteta e sócia da Ábaco Arquitetura. Une pesquisa, sala de aula e obra.</p><div class="credo"><div><b>Doutoranda na UnB</b>em Estruturas e Construção Civil</div><div><b>Professora de 2015 a 2024</b>no ensino universitário de arquitetura</div><div><b>+18 anos</b>na construção civil</div></div></div></div></section>' +
      '<section class="sec"><div class="larg"><h2>Aprenda a usar os scanners<b>e escolha o seu</b></h2><p class="guia">Matterport, Leica e SHARE. Você pratica na imersão presencial e recebe orientação para alugar ou comprar o melhor scanner para o seu trabalho, com condição de aluno na Rede Guandalini.</p><div class="vitrine">' + EQUIP.map(function (q) { return equip(q, 'div class="eq"'); }).join("") + "</div></div></section>" +
      '<section class="sec fim"><div class="larg"><h2>Sua próxima obra<b>pode começar pela nuvem de pontos</b></h2><div class="acoes"><button class="btn ouro" data-acao="comprar">Quero participar da mentoria</button></div></div></section>' +
      '<footer class="escuro"><div class="larg rodape">' + logos("branca", "#/") + '<span class="demo">Demonstração, conteúdo ilustrativo</span></div></footer>';
  }

  function casca(aba, corpo) {
    var px = proxima(), itens = [["painel", "Início", "#/painel"], ["etapa", "Trilha", "#/etapa/" + (px ? px.e.n : 4)], ["divulgar", "Divulgar", "#/divulgar"], ["equipamentos", "Scanner", "#/equipamentos"], ["ia", "Dúvidas", "#/ia"]];
    var nav = itens.map(function (i) { return '<a href="' + i[2] + '"' + (i[0] === aba ? ' aria-current="page"' : "") + ">" + svg(i[0]) + i[1] + "</a>"; }).join("");
    raiz.innerHTML = '<div class="casa"><aside class="lado escuro">' + logos("branca", "#/") + '<nav class="menu" aria-label="Área do aluno">' + nav + '</nav><div class="pe"><button data-acao="trocar">Trocar de aluno</button><button data-acao="reiniciar">Reiniciar demonstração</button><span class="demo">Demonstração, conteúdo ilustrativo</span></div></aside>' +
      '<div class="corpo"><header class="barra escuro">' + logos("branca", "#/") + '<button data-acao="trocar">Trocar aluno</button></header><main>' + corpo + '</main><footer class="pe-cel"><button data-acao="reiniciar">Reiniciar demonstração</button><span class="demo">Demonstração, conteúdo ilustrativo</span></footer></div><nav class="menu baixo" aria-label="Área do aluno">' + nav + "</nav></div>";
  }

  function painel() {
    var a = ALUNOS[est.aluno], t = total(), px = proxima(), pct = Math.round(t.p * 100);
    var trilha = ETAPAS.map(function (e) {
      var c = conta(e), cls = c.f === c.n ? "ok" : px && px.e === e ? "agora" : "", rot = cls === "ok" ? "Concluída" : cls ? "Você está aqui" : "A seguir";
      return '<li><a class="' + cls + '" href="#/etapa/' + e.n + '"><span class="est">' + rot + "</span><h3>" + e.n + ". " + e.nome + "</h3><p>" + c.f + " de " + c.n + " feitas</p></a></li>";
    }).join("");
    casca("painel", '<section class="painel"><div class="txt"><h1>Olá,<b>' + a.nome + '</b></h1><p class="quem">' + (est.aluno === "novo" ? "Esta é a sua trilha na mentoria." : a.perfil + ". Objetivo: " + a.objetivo.charAt(0).toLowerCase() + a.objetivo.slice(1) + ".") + "</p>" +
      (px ? '<div class="prox"><small>Seu próximo passo</small><h3>' + px.t.t + '</h3><a class="btn" href="#/etapa/' + px.e.n + '">Continuar a trilha</a></div>' : '<div class="prox"><small>Trilha completa</small><h3>Hora de colocar o serviço em prática</h3><a class="btn" href="#/equipamentos">Escolher o scanner</a></div>') +
      '</div><div class="cena"><canvas data-nuvem="' + t.p + '" role="img" aria-label="Edifício em nuvem de pontos, ' + pct + ' por cento escaneado"></canvas><div class="pct"><b>' + pct + '%</b>da sua trilha escaneada<div class="medidor"><i style="width:' + pct + '%"></i></div></div></div></section>' +
      '<div class="miolo"><section class="bloco"><h2>Minha <b style="display:inline">trilha</b></h2><ol class="trilha">' + trilha + '</ol></section><section class="bloco"><h2>Do aprendizado <b style="display:inline">ao serviço</b></h2><div class="atalhos">' +
      '<a href="#/divulgar">' + svg("divulgar") + "<h3>Divulgar o serviço</h3><p>Modelos de post, mensagem e portfólio para anunciar a novidade.</p></a>" +
      '<a href="#/softwares">' + svg("softwares") + "<h3>Usar a nuvem no seu programa</h3><p>O caminho no Revit, no Archicad ou no SketchUp.</p></a>" +
      '<a href="#/equipamentos">' + svg("equipamentos") + "<h3>Escolher o scanner</h3><p>Descubra o melhor para o seu trabalho, para alugar ou comprar.</p></a>" +
      '<a href="#/ia">' + svg("ia") + "<h3>Tirar dúvida com a IA</h3><p>Suporte e dúvidas da mentoria, a qualquer hora.</p></a></div></section></div>");
  }

  function etapa(n) {
    var e = ETAPAS[n - 1] || ETAPAS[0], c = conta(e);
    casca("etapa", '<header class="cab"><a class="volta" href="#/painel">Voltar ao início</a><h1>Etapa ' + e.n + "<b>" + e.nome + "</b></h1><p>" + e.resumo + '</p><div class="medidor"><i style="width:' + c.f / c.n * 100 + '%"></i></div><p>' + c.f + " de " + c.n + ' feitas</p></header><div class="miolo lista">' +
      e.blocos.map(function (b) {
        return '<section class="aula"><div><small>' + b.nome + "</small><h3>" + b.titulo + "</h3></div><div>" + b.tarefas.map(linhaTarefa).join("") + "</div></section>";
      }).join("") + (e.n < 4 ? '<a class="btn linha segue" href="#/etapa/' + (e.n + 1) + '">Próxima etapa: ' + ETAPAS[e.n].nome + "</a>" : "") + "</div>");
  }

  function equipamentos() {
    var q = EQUIP.filter(function (x) { return x.id === sim.eq; })[0], p = PERIODOS.filter(function (x) { return x.id === sim.per; })[0];
    casca("equipamentos", '<header class="cab"><h1>O melhor scanner<b>para o seu trabalho</b></h1><p>Conte o que você vai escanear e veja a sugestão. Depois, escolha se quer alugar ou comprar. O pedido vai para o representante da Rede Guandalini na sua região.</p></header><div class="miolo sim"><div>' +
      '<fieldset><legend>O que você vai escanear?</legend><div class="pers tres">' + TRABALHOS.map(function (x, i) { return '<button class="per" data-trab="' + i + '" aria-pressed="' + (x.eq === sim.eq) + '"><b>' + x.nome + "</b></button>"; }).join("") + "</div></fieldset>" +
      '<fieldset><legend>Seu scanner: ' + q.nome + '</legend><div class="eqs">' + EQUIP.map(function (x) { return equip(x, 'button class="eq" data-eq="' + x.id + '" aria-pressed="' + (x.id === sim.eq) + '"'); }).join("") + "</div></fieldset>" +
      '<fieldset><legend>Alugar ou comprar?</legend><div class="pers dois">' + MODOS.map(function (x) { return '<button class="per" data-modo="' + x.id + '" aria-pressed="' + (x.id === sim.modo) + '"><b>' + x.nome + "</b><span>" + x.d + "</span></button>"; }).join("") + "</div></fieldset>" +
      (sim.modo === "comprar" ? "" : '<fieldset><legend>Por quanto tempo?</legend><div class="pers">' + PERIODOS.map(function (x) { return '<button class="per" data-per="' + x.id + '" aria-pressed="' + (x.id === sim.per) + '"><b>' + x.nome + "</b><span>" + x.d + "</span></button>"; }).join("") + "</div></fieldset>") +
      '<fieldset><legend>Em qual estado?</legend><select aria-label="Estado da obra">' + ESTADOS.map(function (u) { return "<option" + (u === sim.uf ? " selected" : "") + ">" + u + "</option>"; }).join("") + "</select></fieldset></div>" +
      '<aside class="pedido"><div class="selo">Condição exclusiva para alunos da mentoria</div><h3>Seu pedido</h3><dl><dt>Equipamento</dt><dd>' + q.nome + "</dd><dt>Forma</dt><dd>" + (sim.modo === "comprar" ? "Compra" : "Aluguel, " + p.nome.toLowerCase()) + "</dd><dt>Estado</dt><dd>" + sim.uf + '</dd></dl><button class="btn ouro" data-acao="alugar">Consultar disponibilidade</button></aside></div>');
  }

  function softwares() {
    var g = programa(), ts = []; ETAPAS.forEach(function (e) { ts = ts.concat(tarefas(e).filter(function (t) { return t.tipo === "software"; })); });
    casca("etapa", '<header class="cab"><h1>A nuvem de pontos<b>no seu programa</b></h1><p>Escolha o seu ponto de partida e veja o caminho da nuvem até o projeto. Você não precisa dominar o software inteiro.</p></header><div class="miolo"><section class="bloco"><h2>De onde <b style="display:inline">você parte?</b></h2><div class="progs quatro">' +
      PROGRAMAS.map(function (x) { return '<button class="prog" data-prog="' + x.id + '" aria-pressed="' + (x === g) + '"><small>' + x.marca + "</small><h3>" + x.nome + "</h3><span>" + x.d + "</span></button>"; }).join("") + '</div><h3 class="sub">O caminho da nuvem: ' + g.nome + '</h3><ol class="caminho">' + g.passos.map(function (s) { return "<li>" + s + "</li>"; }).join("") + "</ol></section>" +
      '<section class="bloco"><h2>Seus exercícios <b style="display:inline">no software</b></h2><div class="espaco">' + ts.map(linhaTarefa).join("") + '</div></section><section class="bloco"><h2>O que você faz <b style="display:inline">com a nuvem</b></h2>' + cartoes(USOS, "licencas usos") + '</section><section class="bloco"><h2>Softwares com licença <b style="display:inline">na Guandalini</b></h2>' + cartoes(LICENCAS, "licencas") + '<button class="btn" data-acao="licenca">Consultar licença</button></section></div>');
  }

  function linhaTarefa(t) {
    var f = feita(t.id), T = TIPOS[t.tipo], ir = t.tipo === "aula" ? "#/aula/" + t.id : { divulgar: "#/divulgar", software: "#/softwares" }[t.tipo] || "#/equipamentos";
    return '<div class="tar' + (f ? " feita" : "") + '"><button class="marca" role="checkbox" aria-checked="' + f + '" aria-label="' + t.t + '" data-tarefa="' + t.id + '"><i>' + OK + '</i></button><div class="q"><small>' + T.nome + "</small><span>" + t.t + "</span></div>" + (T.botao && ir !== location.hash ? '<a class="btn linha" style="color:var(--vinho)" href="' + ir + '">' + T.botao + "</a>" : "") + "</div>";
  }

  function entrar() {
    raiz.innerHTML = '<div class="escuro entrar"><header class="larg topo">' + logos("branca", "#/") + '<a class="btn linha" href="#/">Voltar</a></header><main class="larg"><h1>Entrar<b>como aluno</b></h1><p>Cada aluno vê o próprio caminho. Escolha um perfil para acompanhar.</p><div class="perfis">' +
      Object.keys(ALUNOS).map(function (k) {
        var a = ALUNOS[k], pc = Math.round(est.feitas[k].length / total().n * 100);
        return '<button data-aluno="' + k + '"><span><small>' + a.perfil + "</small><h3>" + (k === "novo" ? "Entrar do zero" : a.nome) + "</h3><span>" + a.objetivo + '</span></span><span><b>' + pc + '%</b> da trilha<span class="medidor"><i style="width:' + pc + '%"></i></span></span></button>';
      }).join("") + '</div><p class="demo">Demonstração, conteúdo ilustrativo. Os perfis são fictícios.</p></main></div>';
  }

  function aula(id) {
    var A = AULAS[id], e, b, t; if (!A) { location.hash = "#/painel"; return; }
    ETAPAS.forEach(function (x) { x.blocos.forEach(function (y) { y.tarefas.forEach(function (z) { if (z.id === id) { e = x; b = y; t = z; } }); }); });
    casca("etapa", '<header class="cab"><a class="volta" href="#/etapa/' + e.n + '">Voltar para a etapa ' + e.n + "</a><h1>" + b.nome + "<b>" + b.titulo + '</b></h1></header><div class="miolo tela-aula"><div><button class="video" data-acao="video" aria-label="Assistir à gravação"><img src="img/' + A.img + '.webp" alt=""><i><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg></i></button>' +
      '<h2 class="menor">Resumo</h2><p>' + A.r + '</p></div><div><h2 class="menor">Marque o que já fez</h2>' + b.tarefas.map(linhaTarefa).join("") + '<h2 class="menor">Arquivos</h2>' +
      A.arq.map(function (q) { return '<button class="arq" data-acao="arquivo">' + q + "<span>Baixar</span></button>"; }).join("") + "</div></div>");
  }

  function divulgar() {
    var ts = []; ETAPAS.forEach(function (e) { ts = ts.concat(tarefas(e).filter(function (t) { return t.tipo === "divulgar"; })); });
    casca("divulgar", '<header class="cab"><h1>Conte ao mercado<b>o que você já faz</b></h1><p>Modelos prontos para anunciar o serviço. Copie, troque o que está entre colchetes e publique.</p></header><div class="miolo"><section class="bloco"><h2>Seus passos <b style="display:inline">de divulgação</b></h2><div class="espaco">' + ts.map(linhaTarefa).join("") + '</div></section><section class="bloco"><h2>Modelos <b style="display:inline">para copiar</b></h2><div class="modelos">' +
      modelosDivulgacao(PERFIS[est.aluno]).map(function (m, i) { return "<article><h3>" + m.t + "</h3><small>" + m.quando + '</small><p class="texto">' + m.x + '</p><button class="btn" data-copiar="' + i + '">Copiar texto</button></article>'; }).join("") + "</div></section></div>");
  }

  function perguntas() {
    var px = proxima(), p = PERFIS[est.aluno], q = EQUIP.filter(function (x) { return x.id === p.eq; })[0];
    return [
      { p: "Qual é o meu próximo passo?", r: px ? "Você está na etapa " + px.e.n + ", " + px.e.nome + ". O próximo passo é: " + px.t.t.charAt(0).toLowerCase() + px.t.t.slice(1) + "." : "Você concluiu a trilha inteira. Agora é usar a comunidade e reservar o equipamento para o próximo trabalho.", b: px ? ["Abrir a etapa", "#/etapa/" + px.e.n] : ["Escolher scanner", "#/equipamentos"] },
      { p: "De quantas posições de scanner eu preciso?", r: "Depende do que o scanner consegue enxergar. Cada superfície importante precisa aparecer em pelo menos uma posição, e posições vizinhas precisam ter uma área em comum para o software juntar tudo. Ambientes com muitos móveis e passagens entre cômodos pedem mais posições.", b: ["Rever a aula 2", "#/aula/1c"] },
      { p: "Qual equipamento combina com o meu trabalho?", r: "Para " + p.uso + ", comece avaliando o " + q.nome + ". " + q.d + " O representante da Rede Guandalini confirma a melhor opção para o seu caso.", b: ["Escolher scanner", "#/equipamentos"] },
      { p: "Preciso saber BIM para trabalhar com a nuvem?", r: "Não. Quem já usa Revit, AutoCAD, Archicad ou SketchUp leva a nuvem direto para o programa. Quem ainda não usa BIM começa pelo básico: abrir a nuvem, medir, gerar plantas e cortes e entender para que serve cada arquivo.", b: ["Ver o caminho", "#/softwares"] },
      { p: "Perdi a aula ao vivo. E agora?", r: "Sem problema: todas as aulas ficam gravadas na Hotmart. Assista quando puder, faça a atividade da aula e marque os dois na trilha.", b: ["Ver as aulas", "#/etapa/1"] },
      { p: "Como apresento o serviço a um cliente?", r: "Comece pelo problema dele: uma reforma sem planta confiável, por exemplo. Mostre uma nuvem de pontos na tela e explique o que ele recebe no final. Na aba Divulgar há uma mensagem pronta.", b: ["Ver modelos", "#/divulgar"] }
    ];
  }
  var conversa = [], digitando = false;
  function ia() {
    var qs = perguntas();
    casca("ia", '<header class="cab"><h1>Tire sua dúvida<b>a qualquer hora</b></h1><p>A IA da mentoria responde sobre as aulas, o software, o equipamento e o suporte.</p></header><div class="miolo conversa"><div class="falas" aria-live="polite"><p class="dela">Oi! Sou a IA da mentoria. Em que posso ajudar?</p>' +
      conversa.map(function (c) { return '<p class="minha">' + c.p + "</p>" + (c.r ? '<div class="dela"><p>' + c.r + '</p><a href="' + c.b[1] + '">' + c.b[0] + "</a></div>" : '<p class="dela pontos"><i></i><i></i><i></i><span class="oculto">Escrevendo</span></p>'); }).join("") +
      '</div><div class="escolha"><h2 class="menor">Escolha uma pergunta</h2>' + qs.map(function (q, i) { return '<button data-pergunta="' + i + '">' + q.p + "</button>"; }).join("") + '<p class="demo">Nesta demonstração, as respostas já estão escritas.</p></div></div>');
  }

  /* avisos e janelas */
  var aviso = document.createElement("div"), janela = document.createElement("dialog"), relogio;
  aviso.className = "aviso"; aviso.setAttribute("role", "status"); document.body.append(aviso, janela);
  function avisar(t) { aviso.textContent = t; aviso.classList.add("on"); clearTimeout(relogio); relogio = setTimeout(function () { aviso.classList.remove("on"); }, 3200); }
  function abrir(t, x, b) { janela.innerHTML = "<h2>" + t + "</h2>" + x + '<div class="acoes">' + b + '<button class="btn linha" data-acao="fechar">Fechar</button></div>'; janela.showModal(); }
  function pendente(tipo) { var r = null; ETAPAS.forEach(function (e) { tarefas(e).forEach(function (t) { if (!r && t.tipo === tipo && !feita(t.id)) r = t; }); }); return r; }
  function copiar(t) {
    function velho() { var a = document.createElement("textarea"); a.value = t; document.body.append(a); a.select(); var ok = document.execCommand("copy"); a.remove(); avisar(ok ? "Texto copiado" : "Não deu para copiar. Selecione o texto e copie."); }
    if (navigator.clipboard && isSecureContext) navigator.clipboard.writeText(t).then(function () { avisar("Texto copiado"); }, velho); else velho();
  }
  function entrarComo(k) { est.aluno = k; conversa = []; visto = 0; salvar(); if (location.hash === "#/painel") rota(); else location.hash = "#/painel"; }
  function marcar(id) {
    var l = est.feitas[est.aluno], i = l.indexOf(id); if (i < 0) l.push(id); else l.splice(i, 1); salvar(); manter(rota);
    var e = ETAPAS.filter(function (x) { return tarefas(x).some(function (t) { return t.id === id; }); })[0], c = conta(e);
    avisar((i < 0 && c.f === c.n ? "Etapa " + e.n + " concluída. " : "") + Math.round(total().p * 100) + "% da trilha escaneada");
  }
  var ACOES = {
    trocar: function () { location.hash = "#/entrar"; }, fechar: function () { janela.close(); },
    reiniciar: function () { zerar(); salvar(); conversa = []; visto = 0; sim = { modo: "alugar", eq: "pro2", per: "p2", uf: "Distrito Federal" }; location.hash = "#/"; setTimeout(function () { avisar("Demonstração reiniciada"); }, 60); },
    comprar: function () { abrir("Sua vaga<b>na mentoria</b>", "<p>Na versão final, este botão abre o pagamento na Hotmart. Depois da compra, o aluno recebe o acesso à trilha.</p>", '<button class="btn" data-aluno="novo">Entrar como novo aluno</button>'); },
    video: function () { abrir("Gravação<b>da aula</b>", "<p>Na versão final, a aula abre na Hotmart. Depois de assistir, o aluno volta aqui e marca o que fez.</p>", ""); },
    arquivo: function () { avisar("Arquivo ilustrativo: na versão final, o download começa aqui"); },
    licenca: function () { abrir("Licença<b>de software</b>", "<p>Na versão final, o pedido chega ao representante da Rede Guandalini. Nesta demonstração, nada foi enviado.</p>", ""); },
    alugar: function () {
      var t = pendente("equipamento"), q = EQUIP.filter(function (x) { return x.id === sim.eq; })[0], p = PERIODOS.filter(function (x) { return x.id === sim.per; })[0];
      abrir("Pedido<b>pronto para envio</b>", "<p><strong>" + q.nome + "</strong>, " + (sim.modo === "comprar" ? "compra" : "aluguel, " + p.nome.toLowerCase()) + ", " + sim.uf + ".</p><p>Na versão final, o pedido chega ao representante da Rede Guandalini com a condição de aluno. Nesta demonstração, nada foi enviado.</p>", t ? '<button class="btn" data-concluir="' + t.id + '">Marcar na minha trilha</button>' : "");
    }
  };
  janela.addEventListener("click", function (ev) { if (ev.target === janela) janela.close(); });

  var visto = 0;
  function rota() {
    var h = location.hash.replace(/^#\/?/, "").split("/"), pag = { painel: painel, entrar: entrar, divulgar: divulgar, ia: ia, softwares: softwares, equipamentos: equipamentos, aula: function () { aula(h[1]); }, etapa: function () { etapa(+h[1] || 1); } }[h[0]];
    (pag || vendas)();
    var c = raiz.querySelector("canvas[data-nuvem]");
    if (c) { criarNuvem(c, +c.dataset.nuvem, h[0] === "painel" ? visto : .3); if (h[0] === "painel") visto = +c.dataset.nuvem; }
  }
  /* redesenha sem perder a rolagem nem o foco do teclado */
  function manter(f) {
    var y = scrollY, a = document.activeElement, s = a && a.tagName === "SELECT" ? "select" : null;
    if (a && a.dataset) ["tarefa", "eq", "per", "trab", "modo", "prog", "pergunta"].forEach(function (k) { if (a.dataset[k]) s = "[data-" + k + '="' + a.dataset[k] + '"]'; });
    f(); scrollTo(0, y); var n = s && raiz.querySelector(s); if (n) n.focus({ preventScroll: true });
  }
  document.addEventListener("click", function (ev) {
    var b = ev.target.closest("button"); if (!b) return; var d = b.dataset;
    if (d.acao) ACOES[d.acao]();
    else if (d.tarefa) marcar(d.tarefa);
    else if (d.concluir) { janela.close(); marcar(d.concluir); }
    else if (d.aluno) { if (janela.open) janela.close(); entrarComo(d.aluno); }
    else if (d.trab) { sim.eq = TRABALHOS[d.trab].eq; manter(rota); } else if (d.modo) { sim.modo = d.modo; manter(rota); }
    else if (d.prog) { est.prog = d.prog; salvar(); manter(rota); }
    else if (d.eq) { sim.eq = d.eq; manter(rota); } else if (d.per) { sim.per = d.per; manter(rota); }
    else if (d.copiar) copiar(modelosDivulgacao(PERFIS[est.aluno])[d.copiar].x);
    else if (d.pergunta && !digitando) {
      var q = perguntas()[d.pergunta], item = { p: q.p }; conversa.push(item); digitando = true; manter(ia); descer();
      setTimeout(function () { item.r = q.r; item.b = q.b; digitando = false; if (location.hash === "#/ia") { manter(ia); descer(); } }, 1100);
    }
  });
  function descer() { var u = raiz.querySelectorAll(".falas>.minha"); if (u.length) u[u.length - 1].scrollIntoView({ block: "center" }); }
  raiz.addEventListener("change", function (ev) { if (ev.target.tagName === "SELECT") { sim.uf = ev.target.value; manter(rota); } });
  addEventListener("hashchange", function () { if (janela.open) janela.close(); aviso.classList.remove("on"); rota(); scrollTo({ top: 0, behavior: "instant" }); });
  rota();
})();
