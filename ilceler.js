const el=id=>document.getElementById(id),town=el('town'),service=el('service'),rail=document.querySelector('.rail'),pause=el('pause')
function update(map=true){
 const t=town.value,q=encodeURIComponent(t+', Muğla, Türkiye')
 if(map){
 document.querySelector('iframe').src='https://www.google.com/maps?q='+q+'&z=12&output=embed'
 el('place').href='https://maps.google.com/?q='+q
 el('place').textContent=t+' · Muğla ↗'
 }
 el('request').href='https://wa.me/905444185302?text='+encodeURIComponent('Merhaba, Muğla / '+t+' bölgesindeyim. '+service.value+' hizmeti için fiyat ve tahmini varış süresini öğrenebilir miyim?')
}
town.onchange=()=>update()
service.onchange=()=>update(false)
document.querySelectorAll('[data-town]').forEach(a=>a.onclick=()=>{town.value=a.dataset.town;update()})
document.querySelectorAll('article a').forEach((a,i)=>a.onclick=()=>{service.selectedIndex=i;update(false)})
function toggle(stop){
 rail.classList.toggle('stop',stop)
 pause.textContent=stop?'▶':'Ⅱ'
 pause.setAttribute('aria-label',stop?'Kaydırmayı başlat':'Kaydırmayı durdur')
}
pause.onclick=()=>toggle(!rail.classList.contains('stop'))
toggle(matchMedia('(prefers-reduced-motion: reduce)').matches)
rail.onfocusin=e=>{if(e.target.matches(':focus-visible'))toggle(true)}
update(false)
