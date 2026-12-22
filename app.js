const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const lg=(n,c)=>LOGO[n]?`<img class="lg${c?" "+c:""}" src="${LOGO[n]}" alt="${n}" loading="lazy">`:"";
const pal=['#171E2F','#3B5BDB','#0E9F6E','#C2410C','#7C3AED','#0891B2','#BE185D','#4D7C0F'];
const mono=n=>n.replace(/[^A-Za-zА-Яа-я0-9 ]/g,'').split(' ').filter(Boolean).map(w=>w[0]).join('').slice(0,2).toUpperCase()||n[0];
const pcard=(p,i)=>{const k=p[2],pr=p[1]?`<span class="pp">${p[1]}${k?`<em>${P[k].code}</em>`:''}</span>`:'<span class="pp" style="color:var(--muted);font-weight:500;font-size:12px">Не опубликовано</span>';
 return `<a href="${k?k+'.html':'providers.html'}" class="pcard" style="animation-delay:${i*20}ms"><span class="mono" style="--b:${k?P[k].b:pal[i%pal.length]}">${k?P[k].mono:mono(p[0])}</span><div><b>${p[0]}</b><small>#${ALL.indexOf(p)+1} в рейтинге</small></div>${pr}</a>`};


const strip=(p,i,hide)=>{const k=p[2],c=k?P[k]:null,b=c?c.b:pal[i%pal.length],n=ALL.indexOf(p)+1;
 const tags=(c?c.tags.slice(0,3):(TAGS[p[0]]||[])).map(t=>`<span class="tag">${t}</span>`).join('');
 const pc=c?`<div class="pc"><span class="disc">${c.disc}</span><code data-copy="${c.code}" title="Скопировать">${c.code}</code></div>`:`<div class="pc"><span class="nop">Промокода пока нет</span></div>`;
 const price=c?`<div class="price"><b>${c.price}</b><s>${c.old}</s></div>`:`<div class="price"><b>${p[1]||'—'}</b><small>${p[1]?'выпуск':'цена не опубликована'}</small></div>`;
 return `<a href="${k?k+'.html':'providers.html'}" class="strip${c?' promo':''}${hide?' hidden':''}" style="--b:${b}"><span class="rk">${n}</span>${lg(p[0])||`<span class="mono" style="--b:${b}">${mono(p[0])}</span>`}<div><h4>${p[0]}</h4><div class="tg">${tags}</div></div>${pc}${price}<span class="btn ${c?'acc':'ghost'}">${c?'Со скидкой':'Условия'}</span></a>`};
const services=[['ChatGPT','ИИ-ассистент OpenAI',14,'ai'],['Spotify','Музыка и подкасты',18,'media'],['Netflix','Фильмы и сериалы',16,'media'],['Booking','Бронирование жилья',12,'travel'],['Canva','Графический редактор',15,'work'],['ElevenLabs','Синтез голоса',11,'ai'],['Figma','Дизайн интерфейсов',13,'work'],['Claude','ИИ-ассистент Anthropic',12,'ai'],['Amazon','Маркетплейс',10,'work'],['Cursor AI','ИИ-редактор кода',11,'ai'],['Midjourney','Генерация изображений',13,'ai'],['Freepik','Стоки и ИИ-графика',12,'work'],['Google One','Облако Google',14,'work'],['Patreon','Подписки на авторов',10,'media'],['Zoom','Видеозвонки',13,'work'],['Airbnb','Аренда жилья',11,'travel'],['Prime Video','Видео Amazon',10,'media'],['Discord Nitro','Подписка Discord',15,'media'],['Google Ads','Реклама Google',9,'work'],['Agoda','Отели в Азии',10,'travel']];
const deal=k=>{const p=P[k];return `<article class="deal" data-k="${k}"><div class="deal-top">${lg(p.name)}<div><h3>${p.name}</h3><small>${p.sub}</small></div><span class="disc">${p.disc}</span></div>
<div class="coupon"><code>${p.code}</code><button data-copy="${p.code}">Копировать</button></div>
<div class="deal-body"><div class="pr"><b>${p.price}</b><s>${p.old}</s><small>выпуск</small></div><div class="tags">${p.tags.map(t=>`<span class="tag">${t}</span>`).join('')}</div>
<div class="deal-actions"><a href="${GO[k]}" target="_blank" rel="sponsored noopener" class="btn acc">Оформить</a><a href="${k}.html" class="btn ghost">Условия</a></div></div></article>`};
function provider(k){const p=P[k];return `<a href="index.html" class="back">← Каталог</a>
<div class="p-hero"><div><div class="p-head">${lg(p.name,"big")}<div><span class="eyebrow" style="margin:0 0 8px">#${ALL.findIndex(a=>a[2]===k)+1} в рейтинге · партнёр</span><h1>${p.name}</h1></div></div>
<p class="lead" style="margin:0">${p.lead}</p><div class="p-meta">${p.tags.map(t=>`<span class="tag">${t}</span>`).join('')}</div>
<section style="padding-top:36px"><div class="facts">${p.facts.map(f=>`<div class="fact"><span>${f[0]}</span><b>${f[1]}</b></div>`).join('')}</div></section></div>
<aside class="side"><h4>Промокод ${p.disc}</h4><p>${p.promoNote}</p><div class="coupon"><code>${p.code}</code><button data-copy="${p.code}">Копировать</button></div>
<div class="pr"><b>${p.price}</b><s>${p.old}</s><small>выпуск</small></div><a href="${GO[k]}" target="_blank" rel="sponsored noopener" class="btn acc" style="width:100%;justify-content:center">Оформить карту <span class="arr">→</span></a>
<p style="margin-top:12px;font-size:12px">Переход на официальный сайт ${p.site}. Партнёрская ссылка.</p></aside></div>
<section><h2 style="margin-bottom:20px">Тарифы</h2><div class="tblw"><table class="tbl"><tr><th>Карта</th><th>Выпуск</th><th>Срок</th><th>Для чего</th></tr>${p.tariffs.map(t=>`<tr><td><b>${t[0]}</b></td><td style="white-space:nowrap">${t[1]}</td><td>${t[2]}</td><td>${t[3]}</td></tr>`).join('')}</table></div></section>
<section><div class="sec-head"><h2>Что можно оплатить</h2><p>В базе ${p.svcN} совместимых сервисов. Успех платежа зависит от страны аккаунта и правил продавца.</p></div><div class="grid-svc">${p.services.map(n=>`<div class="svc"><span class="av">${ico(n)}</span><div><h4>${n}</h4></div></div>`).join('')}</div></section>
<section><div class="two"><div class="box"><h3>Плюсы</h3><ul>${p.pros.map(x=>`<li>${x}</li>`).join('')}</ul></div><div class="box"><h3>Что учесть</h3><ul>${p.cons.map(x=>`<li>${x}</li>`).join('')}</ul></div></div></section>
<section><h2 style="margin-bottom:20px">Как оформить со скидкой</h2><div class="box"><ol>${p.steps.map(x=>`<li>${x}</li>`).join('')}</ol></div></section>
<section class="faq"><h2 style="margin-bottom:20px">Частые вопросы</h2>${p.faq.map(f=>`<details><summary>${f[0]}</summary><p>${f[1]}</p></details>`).join('')}</section>
<p class="src">Условия сверены редакцией ${p.checked}. Источник: ${p.site}. Поддержка провайдера: ${p.support}. ПромоКодер не является эмитентом карты.</p>
<section><div class="sec-head"><h2>Другие карты с промокодом</h2></div><div class="deals">${Object.keys(P).filter(x=>x!==k).map(deal).join('')}</div></section>`}

function count(el){const t=+el.dataset.count,s=performance.now();(function f(n){const k=Math.min((n-s)/1100,1);el.textContent=Math.round(t*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(f)})(s)}
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){count(e.target);io.unobserve(e.target)}}),{threshold:.3});
function bindCopy(){$$('[data-copy]').forEach(b=>{if(b._c)return;b._c=1;b.addEventListener('click',async e=>{e.stopPropagation();e.preventDefault();try{await navigator.clipboard.writeText(b.dataset.copy)}catch(x){}b.textContent='Готово ✓';$('#toast').textContent='Промокод '+b.dataset.copy+' скопирован';$('#toast').classList.add('show');setTimeout(()=>{$('#toast').classList.remove('show');b.textContent='Копировать'},1800)})})}
const PAGE=document.body.dataset.page;
if(PAGE==='home'){
let filter='all';
function apply(){const q=$('#q').value.trim().toLowerCase();let n=0;$$('#svc .svc').forEach(el=>{const ok=(filter==='all'||el.dataset.f===filter)&&el.dataset.n.includes(q);el.classList.toggle('hide',!ok);if(ok)n++});$('#empty').style.display=n?'none':'block'}
$('#q').addEventListener('input',apply);
$('#chips').addEventListener('click',e=>{const b=e.target.closest('.chip-btn');if(!b)return;$$('#chips .chip-btn').forEach(x=>x.classList.remove('on'));b.classList.add('on');filter=b.dataset.f;apply()});
$('#svc').innerHTML=services.map((s,i)=>`<a href="#" class="svc" data-f="${s[3]}" data-n="${s[0].toLowerCase()} ${s[1].toLowerCase()}" style="animation-delay:${i*25}ms"><span class="av">${ico(s[0])}</span><div><h4>${s[0]}</h4><p>${s[1]}</p></div><span class="cnt">${s[2]} карт</span></a>`).join('');
$('#quick').innerHTML=['ChatGPT','Claude','Netflix','Spotify','Booking','Figma','Midjourney'].map(n=>`<a href="#catalog" data-q="${n}">${ico(n)}${n}</a>`).join('');
$$('#quick a').forEach(a=>a.onclick=e=>{e.preventDefault();$('#q').value=a.dataset.q;apply();$('#catalog').scrollIntoView({behavior:'smooth'})});
$('#hs').onsubmit=e=>{e.preventDefault();$('#q').value=$('#hq').value;apply();$('#catalog').scrollIntoView({behavior:'smooth'})};

$('#deals').innerHTML=Object.keys(P).map(deal).join('');
$$('.deal').forEach(d=>d.addEventListener('click',e=>{if(!e.target.closest('a,button'))location.href=d.dataset.k+'.html'}));
$('#st-home').innerHTML=ALL.map((p,i)=>strip(p,i,i>=8)).join('');
$('#more').onclick=()=>{const h=$$('#st-home .strip.hidden');if(!h.length){$$('#st-home .strip').forEach((x,i)=>{if(i>=8)x.classList.add('hidden')});$('#more').innerHTML='Показать ещё 25 <span class="arr">↓</span>';$('#rating').scrollIntoView({behavior:'smooth'});return}
 h.forEach((x,i)=>{x.classList.remove('hidden');x.classList.add('reveal-in');x.style.animationDelay=i*35+'ms'});$('#more').innerHTML='Свернуть <span class="arr">↑</span>'};


const ks=Object.keys(P);
$('#hdeals').innerHTML=ks.map((k,i)=>{const p=P[k];return `<div class="hd" data-pos="${i}" data-k="${k}">${lg(p.name)}<div><h4>${p.name}</h4><small>${p.tags[0]}</small></div><span class="disc">${p.disc}</span><div class="cp"><code>${p.code}</code><span><s>${p.old}</s><b>${p.price}</b></span></div></div>`}).join('');
$$('.hd').forEach(d=>d.onclick=()=>location.href=d.dataset.k+'.html');
let rot=0;setInterval(()=>{if(document.hidden||!$('#v-home'))return;rot=(rot+1)%3;$$('.hd').forEach((d,i)=>d.dataset.pos=(i-rot+3)%3)},3200);
const tk=ALL.map(p=>`<a href="${p[2]?p[2]+'.html':'providers.html'}">${lg(p[0])}${p[0]}</a>`).join('');$('#ticker').innerHTML=tk+tk;
const countries=['Австралия','Армения','Великобритания','Германия','Грузия','Индия','Индонезия','Испания','Италия','Казахстан','Кипр','Китай','Мальдивы','ОАЭ','Сербия','США','Таиланд','Турция','Франция','Черногория','Япония'];
$('#countries-list').innerHTML=countries.map(c=>`<a href="#" class="country">${c}</a>`).join('')+'<a href="#" class="country more">Все 95 стран →</a>';

const q=new URLSearchParams(location.search).get('q');if(q){$('#q').value=q;apply()}
}
if(PAGE==='providers'){
let psort='rank';
function renderAll(){const q=$('#pq').value.toLowerCase();let l=ALL.filter(p=>p[0].toLowerCase().includes(q));
 if(psort==='promo')l=l.filter(p=>p[2]);if(psort==='rub')l=l.filter(p=>p[1].includes('₽'));
 $('#pg-all').innerHTML=l.map((p,i)=>strip(p,ALL.indexOf(p))).join('')||'<div class="empty" style="display:block">Не нашли такого провайдера.</div>';if(window.bindCopy)bindCopy()}
$('#pq').oninput=renderAll;
$('#pchips').onclick=e=>{const b=e.target.closest('.chip-btn');if(!b)return;$$('#pchips .chip-btn').forEach(x=>x.classList.remove('on'));b.classList.add('on');psort=b.dataset.s;renderAll()};renderAll();

}
if(PAGE==='provider'){
$('#v-provider').innerHTML=provider(document.body.dataset.provider);
$$('#v-provider .deal').forEach(d=>d.addEventListener('click',e=>{if(!e.target.closest('a,button'))location.href=d.dataset.k+'.html'}));
}
bindCopy();$$('[data-count]').forEach(el=>io.observe(el));
addEventListener('scroll',()=>{const h=document.documentElement;$('#bar').style.width=h.scrollTop/(h.scrollHeight-h.clientHeight)*100+'%';$('#hdr').classList.toggle('scrolled',h.scrollTop>10);$('#totop').classList.toggle('show',h.scrollTop>700)},{passive:true});
$('#totop').onclick=()=>scrollTo({top:0,behavior:'smooth'});$('#burger').onclick=()=>$('#menu').classList.toggle('open');
