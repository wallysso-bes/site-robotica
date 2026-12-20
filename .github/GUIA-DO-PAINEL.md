# Guia do Painel da Equipe — Robotic Nexus

Guia simples para o dono do site, Wallysson Sales. O Painel da Equipe é o
vigia automático do Robotic Nexus: ele confere o site sozinho e avisa se
alguma coisa quebrar. Ele só lê e comenta. Nunca apaga, nunca fecha nada
sozinho, nunca mexe no site publicado e não gasta dinheiro.

Tudo fica num link só para o dono: a Área do dono do site, com os botões
**Painel da Equipe** e **Avisos e problemas**.

## As três partes do vigia

### 1. Conferir o site (`workflows/conferir-site.yml`)

- Quando roda: toda vez que chega código novo (push na `main` ou pull
  request, que é um pedido de mudança) e também na mão, pelo botão
  "Run workflow" na aba Actions.
- O que confere: se existem a página principal, as 7 aulas, a tela de
  login, a página de segurança e a Área do dono; se o HTML de cada página
  está bem formado e com título; e se algum link interno aponta para uma
  página que não existe.
- Se quebrar: abre um aviso chamado "Site quebrado: a conferencia
  encontrou problema", com o link dos detalhes e o que fazer. Não repete
  o aviso se já existir um aberto.

### 2. Vigiar o site no ar (`workflows/vigiar-site-no-ar.yml`)

- Quando roda: a cada 6 horas, dia e noite, e também na mão.
- O que confere: abre o site publicado
  (https://wallysso-bes.github.io/site-robotica/) e todas as páginas,
  para ver se estão respondendo.
- Se cair: abre um aviso chamado "Site no ar com problema: pagina nao
  respondeu", dizendo quais páginas falharam. Não repete o aviso se já
  existir um aberto.

### 3. Painel da Equipe (`workflows/painel-equipe.yml`)

- Quando roda: a cada 6 horas e também na mão.
- Pedidos parados: procura pedidos de mudança abertos há mais de 7 dias e
  comenta pedindo revisão, sem repetir o mesmo aviso.
- Resumo de problemas: junta os problemas abertos com a etiqueta `bug`
  num resumo único, que se atualiza sozinho. Não cria resumo duplicado.

## Onde ver os avisos

- **Painel da Equipe** (as conferências rodando):
  https://github.com/wallysso-bes/site-robotica/actions
- **Avisos e problemas** (o que o vigia encontrou):
  https://github.com/wallysso-bes/site-robotica/issues

Os dois botões também estão na Área do dono do site, no mesmo link de
sempre, atrás da trava do dono.

## Modelos prontos

Na aba de problemas, o botão de novo problema oferece dois formulários:

- **Relatar um problema**: já entra com a etiqueta `bug`, então aparece no
  resumo automático.
- **Pedir uma aula nova**: já entra com a etiqueta `aula-nova`.

## Segurança

- Permissão mínima: ler o código e comentar/abrir avisos. Nada de escrever
  no site, apagar ou fechar coisas sozinho.
- Sem senhas e sem chaves guardadas nos arquivos.
- Não quebra o GitHub Pages: o vigia não publica nem altera o site.
- Contribuidores: Wallysson Sales, dono e criador, e Jarvis, assistente
  de IA do Wallysson.
