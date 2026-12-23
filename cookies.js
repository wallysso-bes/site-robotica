(function(){try{if(localStorage.getItem('rn-cookies')==='ok')return;}catch(e){}
var d=document.createElement('div');d.setAttribute('role','region');d.setAttribute('aria-label','Aviso de cookies');
d.style.cssText='position:fixed;left:12px;right:12px;bottom:12px;z-index:50;background:#111833;border:1px solid #ff7a1a;border-radius:14px;padding:14px 16px;color:#fff;font-size:14px;box-shadow:0 8px 30px rgba(0,0,0,.5)';
d.innerHTML='Usamos cookies e o sistema de contas para guardar seu login e progresso. <a href="termos.html" style="color:#ff9a3c">Termos e cookies</a> ';
var b=document.createElement('button');b.textContent='Entendi';b.style.cssText='background:#ff7a1a;color:#fff;border:0;border-radius:20px;padding:8px 18px;font-weight:bold;cursor:pointer;margin-left:8px';
b.onclick=function(){try{localStorage.setItem('rn-cookies','ok');}catch(e){}d.remove();};
d.appendChild(b);document.body.appendChild(d);})();
