(function(){var b=document.getElementById('menubtn'),m=document.getElementById('mobmenu');if(!b||!m)return;
function set(o){m.classList.toggle('open',o);b.setAttribute('aria-expanded',o?'true':'false');b.setAttribute('aria-label',o?'Close menu':'Open menu');b.innerHTML=o?'&#10005;':'&#9776;';}
b.addEventListener('click',function(){set(!m.classList.contains('open'));});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&m.classList.contains('open')){set(false);b.focus();}});
window.addEventListener('resize',function(){if(window.innerWidth>900&&m.classList.contains('open'))set(false);});})();
