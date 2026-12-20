// Conta do aluno (login de verdade com Firebase).
// Enquanto o arquivo config.js não tiver os dados do projeto,
// o site continua funcionando normalmente e a tela de login
// avisa que o cadastro abre em breve.

var contaAtiva = false;
var usuarioAtual = null;
var banco = null;

function loginConfigurado() {
  var c = window.ROBOTIC_NEXUS_FIREBASE || {};
  return !!(c.apiKey && c.apiKey.indexOf("COLE_AQUI") === -1 &&
            c.projectId && c.projectId.indexOf("COLE_AQUI") === -1 &&
            typeof firebase !== "undefined");
}

function primeiroNome(usuario) {
  var nome = (usuario && usuario.displayName) || "";
  if (!nome && usuario && usuario.email) { nome = usuario.email.split("@")[0]; }
  return nome.split(" ")[0] || "aluno";
}

// Botão "Área do dono" no menu: só aparece para o dono logado.
// Aluno logado ou visitante não vê o botão, e a página dono.html
// continua trancada mesmo digitando o endereço direto.
var EMAIL_DONO = "saleswallysson52@gmail.com";

function atualizarBotaoDono() {
  var menu = document.getElementById("menu");
  if (!menu) { return; }
  var antigo = document.getElementById("link-dono");
  if (antigo) { antigo.remove(); }
  var ehDono = !!(usuarioAtual && usuarioAtual.email &&
                  usuarioAtual.email.toLowerCase() === EMAIL_DONO);
  if (ehDono) {
    var botao = document.createElement("a");
    botao.id = "link-dono";
    botao.href = "dono.html";
    botao.textContent = "Área do dono";
    menu.appendChild(botao);
  }
}

function atualizarTopo() {
  atualizarBotaoDono();
  var link = document.getElementById("link-conta");
  if (!link) { return; }
  var antigo = document.getElementById("botao-sair");
  if (antigo) { antigo.remove(); }
  if (usuarioAtual) {
    link.textContent = "Olá, " + primeiroNome(usuarioAtual);
    link.href = "login.html?conta=1";
    var sair = document.createElement("a");
    sair.id = "botao-sair";
    sair.href = "#";
    sair.textContent = "Sair";
    sair.onclick = function (e) {
      e.preventDefault();
      firebase.auth().signOut().then(function () { window.location.href = "index.html"; });
    };
    link.parentNode.appendChild(sair);
  } else {
    link.textContent = "Entrar";
    link.href = "login.html";
  }
  var saudacao = document.getElementById("saudacao-progresso");
  if (saudacao) {
    saudacao.textContent = usuarioAtual
      ? "Progresso de " + primeiroNome(usuarioAtual) + ", guardado na sua conta."
      : "Entre na sua conta para guardar o progresso em qualquer aparelho.";
  }
}

// Junta o progresso deste aparelho com o da conta e guarda nos dois.
function sincronizarProgresso() {
  if (!usuarioAtual || !banco) { return; }
  var ref = banco.collection("usuarios").doc(usuarioAtual.uid);
  ref.get().then(function (doc) {
    var daConta = (doc.exists && doc.data().aulasFeitas) || [];
    var doAparelho = aulasFeitas();
    var juntas = daConta.slice();
    doAparelho.forEach(function (n) { if (juntas.indexOf(n) === -1) { juntas.push(n); } });
    juntas.sort(function (a, b) { return a - b; });
    localStorage.setItem("aulasFeitas", JSON.stringify(juntas));
    return ref.set({
      nome: usuarioAtual.displayName || "",
      email: usuarioAtual.email || "",
      aulasFeitas: juntas,
      atualizadoEm: firebase.firestore.FieldValue.serverTimestamp()
    }, { merge: true });
  }).then(function () {
    if (typeof atualizarProgresso === "function" && document.getElementById("barra-progresso")) {
      atualizarProgresso(7);
    }
    var botao = document.getElementById("botao-feita");
    if (botao && typeof atualizarBotaoFeita === "function") {
      var m = window.location.pathname.match(/aula(\d)\.html/);
      if (m) { atualizarBotaoFeita(parseInt(m[1], 10), botao); }
    }
  }).catch(function () { /* sem internet: o progresso fica no aparelho */ });
}
window.sincronizarProgresso = sincronizarProgresso;

function mensagemErro(erro) {
  var codigo = (erro && erro.code) || "";
  var mensagens = {
    "auth/email-already-in-use": "Não foi possível criar a conta com esses dados. Se você já tiver conta, toque em Entrar.",
    "auth/invalid-email": "Confira o e-mail: parece que falta alguma parte, como o @.",
    "auth/weak-password": "A senha precisa ter pelo menos 6 letras ou números.",
    "auth/user-not-found": "E-mail ou senha errados. Confira e tente de novo.",
    "auth/wrong-password": "E-mail ou senha errados. Confira e tente de novo.",
    "auth/invalid-credential": "E-mail ou senha errados. Confira e tente de novo.",
    "auth/too-many-requests": "Muitas tentativas seguidas. Espere um pouco e tente de novo.",
    "auth/network-request-failed": "Sem internet agora. Conecte e tente de novo."
  };
  return mensagens[codigo] || "Algo deu errado. Confira os dados e tente de novo.";
}


// Caminho pedido: abrir o link principal -> login -> aulas.
// So redireciona quando o Firebase ja esta ativado (config preenchido).
// Enquanto nao estiver, as aulas ficam abertas com o botao Entrar no topo,
// para ninguem ficar preso numa tela que ainda nao cria conta.
function paginaAtual() {
  var caminho = window.location.pathname;
  if (/login\.html$/.test(caminho)) { return "login"; }
  if (/(^|\/)index\.html$/.test(caminho) || /\/$/.test(caminho)) { return "inicio"; }
  return "outra";
}

function direcionar(usuario) {
  var pagina = paginaAtual();
  if (pagina === "inicio" && !usuario) {
    window.location.replace("login.html");
  } else if (pagina === "login" && usuario &&
             window.location.search.indexOf("conta=1") === -1) {
    window.location.replace("index.html#aulas");
  }
}

function iniciarConta() {
  atualizarTopo();
  if (!loginConfigurado()) {
    var aviso = document.getElementById("aviso-em-breve");
    if (aviso) { aviso.style.display = "block"; }
    document.querySelectorAll("#form-entrar button, #form-cadastro button, #botao-esqueci").forEach(function (b) {
      b.disabled = true;
    });
    return;
  }
  try {
    if (!firebase.apps.length) { firebase.initializeApp(window.ROBOTIC_NEXUS_FIREBASE); }
    banco = firebase.firestore();
    contaAtiva = true;
  } catch (e) { return; }

  firebase.auth().onAuthStateChanged(function (usuario) {
    usuarioAtual = usuario;
    atualizarTopo();
    direcionar(usuario);
    if (usuario) { sincronizarProgresso(); }
    var caixaConta = document.getElementById("minha-conta");
    if (caixaConta) {
      if (usuario) {
        caixaConta.style.display = "block";
        document.getElementById("conta-nome").textContent = usuario.displayName || primeiroNome(usuario);
        document.getElementById("conta-email").textContent = usuario.email || "";
        document.getElementById("caixa-formularios").style.display = "none";
      } else {
        caixaConta.style.display = "none";
        document.getElementById("caixa-formularios").style.display = "block";
      }
    }
  });

  var formEntrar = document.getElementById("form-entrar");
  if (formEntrar) {
    formEntrar.addEventListener("submit", function (e) {
      e.preventDefault();
      var email = document.getElementById("entrar-email").value.trim();
      var senha = document.getElementById("entrar-senha").value;
      mostrarMensagem("Entrando...", "");
      firebase.auth().signInWithEmailAndPassword(email, senha)
        .then(function () { mostrarMensagem("Pronto, você entrou!", "ok"); setTimeout(function(){ window.location.href = "index.html#aulas"; }, 700); })
        .catch(function (erro) { mostrarMensagem(mensagemErro(erro), "erro"); });
    });
  }
  var formCadastro = document.getElementById("form-cadastro");
  if (formCadastro) {
    formCadastro.addEventListener("submit", function (e) {
      e.preventDefault();
      var nome = document.getElementById("cadastro-nome").value.replace(/[<>"']/g, "").trim().slice(0, 60);
      var email = document.getElementById("cadastro-email").value.trim();
      var senha = document.getElementById("cadastro-senha").value;
      if (!nome) { mostrarMensagem("Escreva o seu nome para criar a conta.", "erro"); return; }
      if (senha.length < 6) { mostrarMensagem("A senha precisa ter pelo menos 6 letras ou números.", "erro"); return; }
      mostrarMensagem("Criando a sua conta...", "");
      firebase.auth().createUserWithEmailAndPassword(email, senha)
        .then(function (cred) { return cred.user.updateProfile({ displayName: nome }); })
        .then(function () {
          mostrarMensagem("Conta criada! Bem-vindo(a) ao Robotic Nexus.", "ok");
          setTimeout(function(){ window.location.href = "index.html#aulas"; }, 900);
        })
        .catch(function (erro) { mostrarMensagem(mensagemErro(erro), "erro"); });
    });
  }
  var esqueci = document.getElementById("botao-esqueci");
  if (esqueci) {
    esqueci.addEventListener("click", function () {
      var email = document.getElementById("entrar-email").value.trim();
      if (!email) { mostrarMensagem("Escreva o seu e-mail no campo acima e toque de novo.", "erro"); return; }
      firebase.auth().sendPasswordResetEmail(email)
        .then(function () { mostrarMensagem("Enviamos um e-mail para você criar uma senha nova.", "ok"); })
        .catch(function (erro) { mostrarMensagem(mensagemErro(erro), "erro"); });
    });
  }
  var sairConta = document.getElementById("botao-sair-conta");
  if (sairConta) {
    sairConta.addEventListener("click", function () {
      firebase.auth().signOut().then(function () { window.location.href = "index.html"; });
    });
  }
}

function mostrarMensagem(texto, tipo) {
  var caixa = document.getElementById("mensagem-conta");
  if (!caixa) { return; }
  caixa.textContent = texto;
  caixa.className = "mensagem-conta " + tipo;
  caixa.style.display = "block";
}

function mostrarAba(qual) {
  document.getElementById("form-entrar").style.display = qual === "entrar" ? "block" : "none";
  document.getElementById("form-cadastro").style.display = qual === "cadastro" ? "block" : "none";
  document.getElementById("aba-entrar").classList.toggle("ativo", qual === "entrar");
  document.getElementById("aba-cadastro").classList.toggle("ativo", qual === "cadastro");
}

document.addEventListener("DOMContentLoaded", iniciarConta);
