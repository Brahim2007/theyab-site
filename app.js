const $=s=>document.querySelector(s)
const icon=id=>`<svg aria-hidden="true"><use href="#${id}"/></svg>`
const pages={home:'الرئيسية',about:'عن الدكتور',diwan:'الديوان الشعري',books:'الكتب',articles:'المقالات',media:'المشاركات',vision:'الرؤية والرسالة',search:'البحث الشامل',contact:'تواصل'}
const menu=$('nav')
menu.innerHTML=Object.keys(pages).slice(0,6).map(k=>`<a href="#${k}">${pages[k]}</a>`).join('')
function toggle(open){menu.classList.toggle('open',open);$('#toggle').setAttribute('aria-expanded',open)}
$('#toggle').onclick=()=>toggle(!menu.classList.contains('open'))
document.addEventListener('click',e=>{if(!e.target.closest('#toggle'))toggle(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)})
const groups={diwan:poemsData,books:booksData,articles:articlesData}
for(const [group,items] of Object.entries(groups)) items.forEach((item,i)=>Object.assign(item,{group,key:group+'/'+(i+1)}))
const all=Object.values(groups).flat()
const warning='<small>مواد تجريبية من النموذج الأولي، بانتظار التوثيق واعتماد النشر.</small>'
function card(p){
const poem=p.group==='diwan'
return `<a class="card ${p.group}" href="#${p.key}" dir="rtl">
${poem?`<i style="background-position:${((p.id-1)%3)*50}% center"></i>`:''}
<span class="label">${p.category||p.type} ${p.year?' · '+p.year:''}</span>
<h3>${p.title}</h3>
<p>${poem?p.excerpt.split('•')[0]:p.summary}</p>
<b>${poem?'اقرأ القصيدة':'عرض التفاصيل'} ${icon('arrow')}</b></a>`
}
function shelf(group,title){
return `<section class="wrap shelf"><div class="row heading"><h2>${title}</h2><a href="#${group}">عرض جميع ${{diwan:'القصائد',books:'الكتب',articles:'المقالات'}[group]} ${icon('arrow')}</a></div>
<div class="grid">${groups[group].slice(0,3).map(card).join('')}</div>${warning}</section>`
}
function home(){
return `<div class="hero"><div class="wrap"><div class="intro">
<div class="decor">الدكتور</div>
<h1><img class="signature" src="theyab-name.png" alt="ذياب بن غانم المزروعي"></h1>
<div class="tag">شاعر وباحث إماراتي</div>
<p>من بين النخيل ورمال الصحراء، تُطلّ الإمارات في القصيدة.<br>هنا تجدون الديوان والكتب والمقالات ومحطات من المسيرة.</p>
<div class="actions"><a class="btn" href="#diwan">${icon('book')} تصفّح الديوان</a><a class="btn outline" href="#about">عن الدكتور ${icon('arrow')}</a></div>
</div></div></div>
${shelf('diwan','مختارات من الديوان')}${shelf('books','الكتب والمؤلفات')}${shelf('articles','المقالات والدراسات')}`
}
const clean=s=>s.toLowerCase().replace(/[ً-ٰٟـ]/g,'').replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').trim()
function archive(k){
const items=groups[k]||all
const options=(label,values)=>`<select aria-label="${label}"><option value="">${label}</option>${[...new Set(values)].map(v=>`<option>${v}</option>`).join('')}</select>`
const category=p=>k==='search'?pages[p.group]:p.category||p.type
const year=p=>p.year||p.date.split(' ').pop()
$('.content').innerHTML=`<div class="filters"><input aria-label="بحث" type="search" placeholder="${k==='diwan'?'ابحث في القصائد والمناسبات…':'اكتب كلمة للبحث…'}">${options(k==='search'?'كل الأقسام':'كل التصنيفات',items.map(category))}${options('كل السنوات',items.map(year))}</div><div class="grid" aria-live="polite"></div>${warning}`
const [query,cat,yr]=$('.filters').children
function update(){
const term=clean(query.value)
const matches=items.filter(p=>(!cat.value||cat.value===category(p))&&(!yr.value||yr.value===year(p))&&clean(Object.values(p).join(' ')).includes(term))
let links=''
if(k==='search'&&!cat.value&&!yr.value&&term)links=Object.keys(pages).filter(id=>clean(pages[id]).includes(term)).map(id=>`<a class="card" href="#${id}"><h3>${pages[id]}</h3></a>`).join('')
$('.grid').innerHTML=links+matches.map(card).join('')||'<p>لم نجد نتائج. جرّب كلمة أخرى أو غيّر التصنيف.</p>'
history.replaceState({q:query.value,c:cat.value,y:yr.value},'')
}
if(history.state){query.value=history.state.q||'';cat.value=history.state.c||'';yr.value=history.state.y||''}
$('.filters').oninput=update
update()
if(k==='search')query.focus()
}
function read(p){
return `<article><div class="label">${[p.category||p.type,p.occasion||p.journal||p.publisher,p.year||p.date].join(' · ')}</div>
${p.verses?p.verses.map(v=>`<div class="verse">${v.split('•').map(t=>`<span>${t}</span>`).join('')}</div>`).join(''):`<p>${p.summary}</p>`}
${warning}<div class="actions"><button class="btn" id="copy">نسخ الرابط</button><a class="btn outline" href="#${p.group}">${pages[p.group]} ${icon('arrow')}</a></div></article>`
}
const extra={
about:`<article><h2>المسيرة الأدبية</h2><p>يجمع الديوان قصائد في الوطن والحكمة والوجدان والمناسبات. يمكن للقارئ تتبّع موضوع بعينه أو البحث عن بيت من القصيدة.</p><a class="btn" href="#diwan">استكشف الديوان</a><h2>المسيرة العلمية</h2><p>تضم المكتبة قسمًا للكتب وآخر للمقالات والدراسات. ستُضاف المؤهلات والمحطات المؤرخة بعد توثيقها.</p><a class="btn" href="#articles">المقالات والدراسات</a> <a class="btn outline" href="#vision">الرؤية والرسالة</a></article>`,
vision:'<article><h2>الكلمة والهوية الوطنية</h2><p>يحفظ هذا الأرشيف القصائد ويجمع الكتب والدراسات في مكان واحد، ليتمكن القرّاء والباحثون من تتبّع التجربة الأدبية والعلمية.</p><small>تُضاف صياغة الرؤية والرسالة الشخصية بعد اعتماد الدكتور ذياب.</small></article>',
media:`<div class="grid">${[['الحضور الإعلامي','الشعر الإماراتي ودوره في تعزيز الهوية الوطنية'],['الأمسيات الشعرية','قراءات مختارة في رحاب الوطن والحكمة'],['المشاركات المجتمعية','ندوات تشجيع القراءة واللغة العربية']].map(([t,s])=>`<div class="card"><span class="label">${t}</span><h3>${s}</h3></div>`).join('')}</div>${warning}`,
contact:'<article><h2>التواصل مع الدكتور ذياب</h2><p>للمراسلات الثقافية والعلمية ودعوات الأمسيات الشعرية، يمكنكم التواصل عبر إنستغرام.</p><a class="btn" dir="ltr" href="https://www.instagram.com/theyab_poet/">@theyab_poet ↗</a></article>'
}
function render(){
const key=location.hash.slice(1),p=all.find(x=>x.key===key)
const k=p?.group||(Object.hasOwn(pages,key)?key:'home')
const title=p?.title||pages[k]
document.title=title+' | الدكتور ذياب بن غانم المزروعي'
for(const a of menu.children)a.classList.toggle('active',a.hash==='#'+k)
$('main').innerHTML=k==='home'?home():`<section class="wrap page"><a href="#home">الرئيسية</a> / <a href="#${k}">${pages[k]}</a><h1>${title}</h1><div class="content">${p?read(p):extra[k]||''}</div></section>`
if(!p&&(groups[k]||k==='search'))archive(k)
if(p)$('#copy').onclick=async e=>{const button=e.currentTarget;try{await navigator.clipboard.writeText(location.href);button.textContent='تم نسخ الرابط'}catch{prompt('انسخ الرابط',location.href)}}
window.scrollTo(0,0)
}
window.addEventListener('hashchange',render)
render()



