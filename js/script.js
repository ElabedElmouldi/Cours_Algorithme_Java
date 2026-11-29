document.addEventListener('DOMContentLoaded',function(){
document.querySelectorAll('nav a').forEach(function(a){if(a.getAttribute('href')===location.pathname.split('/').pop())a.classList.add('active')});
document.querySelectorAll('pre').forEach(function(pre){var b=document.createElement('button');b.textContent='Copier';b.style.cssText='float:right;font-size:.75rem;padding:3px 8px';
b.onclick=function(){navigator.clipboard.writeText(pre.innerText.replace(/^Copier\n?/,'')).then(function(){b.textContent='Copié !';setTimeout(function(){b.textContent='Copier'},1500)})};pre.insertBefore(b,pre.firstChild)});
});
function corriger(){var r={q1:'b',q2:'b',q3:'b',q4:'a'},s=0;for(var q in r){var c=document.querySelector('input[name='+q+']:checked');if(c&&c.value===r[q])s++}
document.getElementById('res').textContent='Score : '+s+' / 4'}
