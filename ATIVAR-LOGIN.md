# Login do Robotic Nexus: ATIVADO ✅

Ativado em 20/12/2026. Projeto "Robotic Nexus" no Firebase (plano gratuito
Spark), Authentication e-mail/senha ligado, domínio wallysso-bes.github.io
autorizado, Firestore criado e configuração pública já colocada no
`config.js`. A tela de login já cria contas de verdade: abrir o link
principal leva ao login, e depois de entrar o aluno cai nas aulas, com o
progresso guardado na conta (documento `usuarios/{uid}` no Firestore).

O passo a passo abaixo fica guardado só como registro de como foi feito.

---

# Como ativar o login de verdade do Robotic Nexus

O site já está pronto: tela de criar conta e entrar (nome, e-mail e senha),
progresso guardado na conta do aluno e botão Sair. Falta só ligar o site ao
Firebase, que é o serviço gratuito do Google que guarda as contas com segurança.

Você não precisa pagar nada: o plano gratuito (Spark) guarda as contas dos
alunos sem custo. Nunca envie a sua senha do Google pelo chat: o cadastro é
feito por você, na tela segura do Google.

## Passo a passo (um de cada vez)

1. Abra https://console.firebase.google.com e entre com a sua conta do Google.
2. Toque em **Criar um projeto**, dê o nome **Robotic Nexus** e confirme.
   Se perguntar do Google Analytics, pode desativar, não precisa.
3. Dentro do projeto, no menu da esquerda, abra **Authentication** e toque em
   **Começar**. Depois, em **Método de login**, ative **E-mail/senha** e salve.
4. Ainda no menu da esquerda, abra **Firestore Database**, toque em
   **Criar banco de dados**, escolha **modo de produção** e a região mais
   perto do Brasil (por exemplo, southamerica-east1, São Paulo). É aqui que
   fica guardado o progresso de cada aluno.
5. Na aba **Regras** do Firestore, apague o que estiver lá, cole o conteúdo do
   arquivo `regras-firestore.txt` deste repositório e toque em **Publicar**.
   Essas regras fazem cada aluno enxergar só o próprio progresso.
6. Volte à página inicial do projeto e toque no ícone **</>** (Web) para
   registrar o site. Dê o nome **Robotic Nexus** e confirme.
7. O Firebase vai mostrar um bloco chamado `firebaseConfig`, com linhas como
   `apiKey`, `authDomain`, `projectId` e `appId`. Copie esses quatro valores.
   Eles são dados públicos do site, não são a sua senha.
8. Cole os quatro valores no arquivo `config.js` deste repositório, trocando
   os textos `COLE_AQUI...`, e publique. Se preferir, mande os quatro valores
   no chat para o Jarvis colar e publicar para você (só esses quatro, nunca
   a sua senha).

Pronto: a tela de login passa a criar contas de verdade na hora, sem mudar
mais nada no site. As aulas continuam abertas para quem não tem conta, e o
progresso de quem entrar fica guardado na conta, valendo no celular e no
computador.
