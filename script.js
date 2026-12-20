
function alternarMenu(){document.getElementById('menu').classList.toggle('aberto');}
function mostrar(id,botao){
 document.querySelectorAll('.exemplo').forEach(function(e){e.classList.remove('aberto');});
 document.querySelectorAll('.solucoes button').forEach(function(b){b.classList.remove('ativo');});
 var caixa=document.getElementById(id);caixa.classList.add('aberto');botao.classList.add('ativo');
 caixa.scrollIntoView({behavior:'smooth',block:'nearest'});
}
function copiarCodigo(botao){
 var codigo=botao.parentElement.querySelector('pre').innerText;
 function pronto(){botao.textContent='Copiado!';setTimeout(function(){botao.textContent='Copiar código';},2000);}
 if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(codigo).then(pronto).catch(function(){copiarAntigo(codigo,pronto);});}
 else{copiarAntigo(codigo,pronto);}
}
function copiarAntigo(texto,pronto){
 var area=document.createElement('textarea');area.value=texto;document.body.appendChild(area);
 area.select();try{document.execCommand('copy');pronto();}catch(e){}
 document.body.removeChild(area);
}
function aulasFeitas(){try{return JSON.parse(localStorage.getItem('aulasFeitas')||'[]');}catch(e){return[];}}
function marcarFeita(numero,botao){
 var feitas=aulasFeitas();
 if(feitas.indexOf(numero)===-1){feitas.push(numero);}
 else{feitas=feitas.filter(function(n){return n!==numero;});}
 localStorage.setItem('aulasFeitas',JSON.stringify(feitas));
 atualizarBotaoFeita(numero,botao);
 if(window.sincronizarProgresso){window.sincronizarProgresso();}
}
function atualizarBotaoFeita(numero,botao){
 var feita=aulasFeitas().indexOf(numero)!==-1;
 botao.textContent=feita?'Aula concluída. Toque para desmarcar':'Marcar aula como concluída';
 botao.classList.toggle('sec',feita);
}
function atualizarProgresso(total){
 var feitas=aulasFeitas().filter(function(n){return n>=1&&n<=total;});
 var pct=total?Math.round(feitas.length/total*100):0;
 var barra=document.getElementById('barra-progresso');
 var texto=document.getElementById('texto-progresso');
 if(barra){barra.style.width=pct+'%';}
 if(texto){texto.textContent='Você concluiu '+feitas.length+' de '+total+' aulas ('+pct+'%).';}
 document.querySelectorAll('.aula').forEach(function(a){
  var n=parseInt(a.getAttribute('data-aula'),10);
  a.classList.toggle('concluida',feitas.indexOf(n)!==-1);
 });
}
function filtrarAulas(campo){
 var termo=campo.value.toLowerCase();
 document.querySelectorAll('.aula').forEach(function(a){
  a.style.display=a.textContent.toLowerCase().indexOf(termo)!==-1?'block':'none';
 });
}
