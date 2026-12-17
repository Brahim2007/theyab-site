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
function toast(msg){
const t=$('#toast');t.querySelector('span').textContent=msg;t.classList.add('show')
clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove('show'),3400)
}
async function copyText(text,msg){
try{await navigator.clipboard.writeText(text);toast(msg)}
catch{const ta=document.createElement('textarea');ta.value=text;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();try{document.execCommand('copy');toast(msg)}catch{toast('تعذر النسخ التلقائي')}document.body.removeChild(ta)}
}
const quotesData=[
{s:'a',text:'«الكلمةُ الصادقةُ أمانةٌ في عُنقِ صاحبِها، تبقى شاهدةً على عصرِهِ، وجسراً يَعبُرُ بهِ الأجيالُ نحو المعرفة.»',src:'من كتاب: تأملات في الفكر والأدب'},
{s:'b',text:'إِذا ما العِلمُ زانَ الفِكرَ يَوماً<br>تَسامى المَرءُ في أُفُقِ الكَمالِ',copy:'إِذا ما العِلمُ زانَ الفِكرَ يَوماً / تَسامى المَرءُ في أُفُقِ الكَمالِ',src:'الديوان الشعري — باب الحكمة'},
{s:'a',text:'«ليسَ التراثُ ماضياً يُروى فحسب، بل هو روحٌ حيّةٌ تُلهمُ الحاضرَ وتُحصّنُ الهويةَ في وجهِ التحديات.»',src:'ندوة الهوية الثقافية'}
]
function quotesSec(){
return `<section class="wrap quotes-sec"><div class="center-head"><span class="eyebrow">مختارات قابلة للمشاركة</span><h2>أبيات وأقوال مأثورة</h2><p>بطاقات موثقة تحمل الهوية البصرية والمصدر، جاهزة للنسخ والمشاركة عبر منصات التواصل.</p></div>
<div class="grid">${quotesData.map((q,i)=>`<div class="quote-card ${q.s}">
<div>${icon(q.s==='a'?'quote':'feather')}<p class="quote-text">${q.text}</p></div>
<div class="quote-foot"><div><strong>د. ذياب بن غانم المزروعي</strong><small>${q.src}</small></div>
<button class="quote-copy" data-i="${i}" aria-label="نسخ الاقتباس للمشاركة" title="نسخ الاقتباس للمشاركة">${icon('share')}</button></div></div>`).join('')}</div></section>`
}
function wireQuotes(){
document.querySelectorAll('.quote-copy').forEach(b=>b.onclick=()=>{const q=quotesData[b.dataset.i];copyText((q.copy||q.text.replace(/<br>/g,' / '))+' — د. ذياب بن غانم المزروعي','تم نسخ النص الموثق بنجاح للمشاركة')})
}
function home(){
return `<div class="hero"><div class="wrap"><div class="intro">
<div class="decor">الدكتور</div>
<h1><img class="signature" src="theyab-name.png" alt="ذياب بن غانم المزروعي"></h1>
<div class="tag">شاعر وباحث إماراتي</div>
<p>حيث يلتقي الشعر بالفكر، وتنبض الكلمة بروح الوطن.<br>فضاء يوثّق المسيرة الأدبية والعلمية، ويحتضن الديوان الشعري والمؤلفات والمقالات ومحطات من العطاء الثقافي والمعرفي.</p>
<div class="actions"><a class="btn" href="#diwan">${icon('book')} تصفّح الديوان</a><a class="btn outline" href="#about">عن الدكتور ${icon('arrow')}</a></div>
</div></div></div>
${shelf('diwan','مختارات من الديوان')}${shelf('books','الكتب والمؤلفات')}${shelf('articles','المقالات والدراسات')}${quotesSec()}`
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
about:`<div class="center-head"><span class="eyebrow">التعريف بالشخصية</span><h2>المسيرة العلمية والأدبية</h2>
<p class="bio-lead">الدكتور ذياب بن غانم المزروعي، كاتب وباحث وشاعر إماراتي من إمارة دبي، يجمع بين المسيرة الأكاديمية والفكرية والإبداع الأدبي، وله إسهامات في العلوم السياسية والدراسات الاستراتيجية والشعر النبطي.</p></div>
<div class="about-grid">
<div class="track-card">
<div class="track-head"><span class="icon-box">${icon('cap')}</span><div><h3>المسيرة العلمية والبحثية</h3><small>المؤهلات الأكاديمية والاهتمامات المعرفية</small></div></div>
<div class="timeline">
<div class="tl-item"><span class="dot gold"></span><span class="k">الدرجة العلمية</span><h4>الدكتوراه في العلوم السياسية</h4><p>جامعة مؤتة.</p></div>
<div class="tl-item"><span class="dot"></span><span class="k">الدراسات العليا</span><h4>الماجستير في العلاقات الدولية</h4><p>جامعة أبوظبي.</p></div>
<div class="tl-item"><span class="dot"></span><span class="k">الدراسات العليا</span><h4>الماجستير في إدارة الجودة</h4><p>جامعة وولونغونغ الأسترالية.</p></div>
<div class="tl-item"><span class="dot"></span><span class="k">الدراسات العليا</span><h4>الماجستير في الإدارة والدراسات الاستراتيجية</h4><p>جامعة مؤتة.</p></div>
<div class="tl-item"><span class="dot"></span><span class="k">الاهتمامات البحثية</span><h4>العلوم السياسية والدراسات الاستراتيجية</h4><p>إسهامات فكرية وبحثية في العلوم السياسية والدراسات الاستراتيجية والشعر النبطي.</p></div>
</div></div>
<div class="track-card">
<div class="track-head"><span class="icon-box sand">${icon('feather')}</span><div><h3>المسيرة الأدبية والشعرية</h3><small>التجربة الإبداعية والمشاركات الأدبية</small></div></div>
<div class="timeline">
<div class="tl-item"><span class="dot gold"></span><span class="k">الأغراض الشعرية</span><h4>القصائد الوطنية والاجتماعية والغزلية</h4><p>له العديد من القصائد الوطنية والاجتماعية والغزلية، ومشاركات في الأمسيات والمهرجانات الشعرية داخل الإمارات وخارجها، منها ملتقى الشارقة للشعر الشعبي ومهرجان الجنادرية في السعودية.</p></div>
<div class="tl-item"><span class="dot"></span><span class="k">أبرز قصائده</span><h4>مختارات من شعره</h4>
<div class="notable">${['فخر الرتب','زايد وراشد','الزعيم الحر','النهج الواضح','العهد المبرم','وصية شهيد','عيد الحق','عزاز النفوس'].map(t=>`<span>${t}</span>`).join('')}</div></div>
</div></div></div>
<div class="pubs">
<div class="track-head"><span class="icon-box">${icon('book')}</span><div><h3>المؤلفات والإصدارات العلمية</h3><small>صدرت عن مركز تريندز للبحوث والاستشارات</small></div></div>
<div class="pub-list">${booksData.slice(0,2).map(b=>`<a class="pub-item" href="#${b.key}"><span class="pub-year">${b.year}</span><div><h4>${b.title}</h4><p>صدر عن ${b.publisher}.</p></div>${icon('arrow')}</a>`).join('')}</div>
</div>`,
vision:`<div class="vision-panel">
<div class="vision-intro"><span class="eyebrow">الفكر والقيم</span><h2>الرؤية والرسالة الثقافية</h2>
<p>تُصاغ هذه المرتكزات الفكرية لتعكس الإيمان العميق بدور الكلمة المسؤولة، والشعر الأصيل، والبحث العلمي في صون الهوية الوطنية وبناء جسور المعرفة.</p>
<span class="vision-badge">${icon('shield')} وثيقة فكرية معتمدة للتوثيق والنشر</span></div>
<div class="vision-cards">
<div class="vision-card"><span class="icon-box gold-bg">${icon('eye')}</span><h3>الرؤية</h3><p>أن يكون الأدب الأصيل والبحث العلمي الرصين رافدين أساسيين لحفظ الذاكرة الوطنية الإماراتية، وإلهام الأجيال الشابة للاعتزاز بلغتها وهويتها وقيمها.</p></div>
<div class="vision-card"><span class="icon-box gold-bg">${icon('compass')}</span><h3>الرسالة</h3><p>توثيق النتاج الشعري والفكري بأمانة علمية، وتقديم محتوى معرفي موثوق يجمع بين أصالة الموروث الإماراتي وروح العصر.</p></div>
</div></div>`,
media:`<div class="media-grid">
<div>
<span class="eyebrow">الصوت والصورة</span><h2 class="sec-title">الحضور الإعلامي والأمسيات</h2>
<div class="media-list">
<div class="media-item"><div class="thumb tv"><span>لقاء تلفزيوني</span><i class="play">${icon('play')}</i></div>
<div class="media-body"><div class="k">حوار تلفزيوني <b>•</b> 2025</div><h3>الشعر الإماراتي ودوره في تعزيز الهوية الوطنية</h3><p>لقاء ثقافي حول تحولات القصيدة الإماراتية وتوثيق الموروث الأدبي للأجيال الجديدة.</p></div></div>
<div class="media-item"><div class="thumb radio"><span>أمسية شعرية</span><i class="play">${icon('volume')}</i></div>
<div class="media-body"><div class="k">أمسية شعرية <b>•</b> أبوظبي</div><h3>قراءات مختارة في رحاب الوطن والحكمة</h3><p>مشاركة شعرية ضمن فعاليات الملتقى الأدبي السنوي بحضور نخبة من الأدباء والمثقفين.</p></div></div>
</div></div>
<div>
<span class="eyebrow">الحضور المجتمعي</span><h2 class="sec-title">المشاركات الوطنية والثقافية</h2>
<div class="community-card">
<div><span class="k">احتفالات عيد الاتحاد</span><h3>المشاركة الشعرية في المحافل الوطنية</h3><p>إلقاء قصائد وطنية موثقة تجسد مسيرة الاتحاد وقيم الولاء والانتماء.</p></div>
<div><span class="k">المبادرات المعرفية</span><h3>ندوات تشجيع القراءة واللغة العربية</h3><p>المساهمة في البرامج الثقافية الموجهة للشباب والباحثين في الجامعات والمراكز الثقافية.</p></div>
<div><span class="k">المجالس الأدبية</span><h3>إثراء الحوار الثقافي المجتمعي</h3><p>حضور فاعل في المجالس الرمضانية والأدبية لمناقشة قضايا الفكر والأدب.</p></div>
</div></div></div>${warning}`
}
function bookCard(b){
return `<a class="book-card" href="#${b.key}">
<div class="cover${b.cover?' has-img':''}" style="--cover:#${b.coverColor||'0F2E24'}">${b.cover?`<img src="${b.cover}" alt="غلاف كتاب ${b.title}">`:`<span class="cover-brand">د. ذياب بن غانم المزروعي</span><strong>${b.title}</strong><span class="cover-year">${b.year}</span>`}</div>
<div class="book-body"><div class="meta"><span>${b.type}</span><span>${b.year}</span></div><h3>${b.title}</h3><p class="publisher">${b.publisher}</p><p>${b.summary}</p><b>فهرس الكتاب ومقتطفات ${icon('arrow')}</b></div></a>`
}
function booksPage(){
return `<div class="pills">${['all',...new Set(booksData.map(b=>b.type))].map((t,i)=>`<button class="pill${i?'':' active'}" data-type="${t}">${t==='all'?'الكل':t==='دراسات'?'دراسات نقدية':t==='دواوين'?'دواوين شعرية':t}</button>`).join('')}</div>
<div class="grid books-grid" aria-live="polite"></div>${warning}`
}
function wireBooks(){
const renderBooks=type=>{
const items=booksData.filter(b=>type==='all'||b.type===type)
$('.books-grid').innerHTML=items.map(bookCard).join('')||'<p>لا توجد إصدارات في هذا التصنيف.</p>'
}
document.querySelectorAll('.pill').forEach(p=>p.onclick=()=>{
document.querySelectorAll('.pill').forEach(x=>x.classList.remove('active'));p.classList.add('active');renderBooks(p.dataset.type)
})
renderBooks('all')
}
function articlesPage(){
return `<div class="article-list">${articlesData.map(a=>`<div class="article-row">
<div><div class="row-tags"><span class="chip">${a.type}</span><span class="gold">${a.journal}</span><span class="muted">• ${a.year}</span></div>
<h3>${a.title}</h3><p>${a.summary}</p></div>
<a class="card-btn" href="#${a.key}">بطاقة الدراسة ${icon('arrow')}</a></div>`).join('')}</div>${warning}`
}
function instagramLink(label){
return `<a href="https://www.instagram.com/theyab_poet/" target="_blank" rel="noopener noreferrer" dir="ltr">${label||'@theyab_poet'} ↗</a>`
}
function contactPage(){
return `<div class="contact-panel">
<div class="contact-info">
<div class="contact-brand"><span class="brand-mark">ذ</span><div><h3>د. ذياب بن غانم المزروعي</h3><small>الموقع الإلكتروني الشخصي الرسمي</small></div></div>
<p>منصة ثقافية وأكاديمية تُعنى بتوثيق الإنتاج الشعري والفكري والعلمي للدكتور ذياب بن غانم المزروعي. جميع النصوص والمواد المنشورة خاضعة لحقوق الملكية الفكرية والتوثيق المعتمد.</p>
<div class="instagram-btn">${instagramLink('instagram.com/theyab_poet')}</div>
</div>
<div class="contact-form-box">
<h3>التواصل والمراسلات الثقافية والعلمية</h3><p class="sub">للدعوات الثقافية، الاستفسارات البحثية، أو طلبات إذن النشر والاقتباس.</p>
<form id="contact-form">
<input type="text" name="name" required placeholder="الاسم الكامل / الجهة">
<input type="email" name="email" required placeholder="البريد الإلكتروني">
<select name="topic"><option>استفسار علمي أو بحثي</option><option>دعوة لأمسية شعرية أو ندوة ثقافية</option><option>طلب إذن نشر أو توثيق نص</option><option>رسالة عامة</option></select>
<textarea name="message" rows="3" required placeholder="نص الرسالة..."></textarea>
<div class="form-actions"><button type="submit" class="btn gold-btn">إرسال الرسالة</button></div>
</form></div></div>`
}
function wireContact(){
const form=$('#contact-form')
form.onsubmit=e=>{
e.preventDefault()
const d=Object.fromEntries(new FormData(form).entries())
const text=`الاسم: ${d.name}\nالبريد: ${d.email}\nالموضوع: ${d.topic}\n\n${d.message}`
copyText(text,'تم نسخ نص الرسالة، أرسله عبر حساب إنستغرام')
form.reset()
}
}
function render(){
const key=location.hash.slice(1),p=all.find(x=>x.key===key)
const k=p?.group||(Object.hasOwn(pages,key)?key:'home')
const title=p?.title||pages[k]
document.title=title+' | الدكتور ذياب بن غانم المزروعي'
for(const a of menu.children)a.classList.toggle('active',a.hash==='#'+k)
let body=k==='home'?home():p?read(p):k==='books'?booksPage():k==='articles'?articlesPage():k==='contact'?contactPage():k==='about'||k==='vision'||k==='media'?extra[k]:''
if(k==='home'){$('main').innerHTML=home();wireQuotes()}
else{
const wide=k==='about'||k==='vision'||k==='media'||k==='contact'
$('main').innerHTML=`<section class="wrap page${wide?' wide':''}"><a href="#home">الرئيسية</a> / <a href="#${k}">${pages[k]}</a>${wide?'':`<h1>${title}</h1>`}<div class="content">${body}</div></section>`
if(p)$('#copy').onclick=async e=>{const button=e.currentTarget;try{await navigator.clipboard.writeText(location.href);button.textContent='تم نسخ الرابط'}catch{prompt('انسخ الرابط',location.href)}}
if(k==='books'&&!p)wireBooks()
if(k==='contact')wireContact()
if(!p&&(k==='diwan'||k==='search'))archive(k)
}
window.scrollTo(0,0)
}
window.addEventListener('hashchange',render)
render()
