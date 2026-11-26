const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const typing = document.querySelector('#typing');
const message = typing?.textContent || '';
let index = 0;
function typeText() {
    typing.textContent = message.slice(0, ++index);
    if (index < message.length) setTimeout(typeText, 55);
}
if (!reducedMotion) {
    if (typing) { typing.textContent = ''; typeText(); }
    if ('IntersectionObserver' in window) {
        document.documentElement.classList.add('js');
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.08 });
        document.querySelectorAll('.reveal').forEach(section => observer.observe(section));
    }
}
const topButton = document.querySelector('#top');
window.addEventListener('scroll', () => {
    topButton.classList.toggle('visible', window.scrollY > 350);
});
topButton.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' }));

const menu = document.querySelector('#menu');
menu.addEventListener('click', () => { const open = document.querySelector('#nav').classList.toggle('open'); menu.setAttribute('aria-expanded', String(open)); });
const bars = document.querySelector('#bars');
if (bars) {
 let values = []; const sort = document.querySelector('#sort'), shuffle = document.querySelector('#shuffle'), status = document.querySelector('#sort-status');
 function draw(a=-1,b=-1){ bars.replaceChildren(...values.map((v,i)=>{const el=document.createElement('div');el.className='bar'+(i===a||i===b?' active':'');el.style.height=v+'%';el.textContent=v;return el;})); }
 function reset(){values=Array.from({length:10},()=>15+Math.floor(Math.random()*81));draw();status.textContent='Початковий масив';}
 shuffle.addEventListener('click',reset); reset();
 sort.addEventListener('click',async()=>{const method=document.querySelector('#sort-method');sort.disabled=shuffle.disabled=method.disabled=true;const pause=async(a,b)=>{draw(a,b);status.textContent=`Порівнюємо ${values[a]} і ${values[b]}`;if(!reducedMotion)await new Promise(r=>setTimeout(r,130));};const swap=(a,b)=>{[values[a],values[b]]=[values[b],values[a]];draw(a,b);};if(method.value==='selection'){for(let i=0;i<values.length-1;i++){let m=i;for(let j=i+1;j<values.length;j++){await pause(m,j);if(values[j]<values[m])m=j;}swap(i,m);}}else if(method.value==='insertion'){for(let i=1;i<values.length;i++){for(let j=i;j>0;j--){await pause(j-1,j);if(values[j-1]<=values[j])break;swap(j-1,j);}}}else{for(let i=0;i<values.length-1;i++)for(let j=0;j<values.length-i-1;j++){await pause(j,j+1);if(values[j]>values[j+1])swap(j,j+1);}}draw();status.textContent='Масив відсортовано!';sort.disabled=shuffle.disabled=method.disabled=false;});
}
const contact=document.querySelector('#contact');if(contact)contact.addEventListener('submit',e=>{e.preventDefault();document.querySelector('#form-status').textContent='Форма заповнена правильно. Дані не надіслано.';});

// Theme and startup animation
const theme=document.querySelector('#theme');
let light=false;try{light=localStorage.getItem('pa-theme')==='light'}catch(e){}
function applyTheme(){document.documentElement.classList.toggle('light',light);theme.textContent=light?'☾':'☀';theme.setAttribute('aria-pressed',String(light));}
applyTheme();theme.addEventListener('click',()=>{light=!light;applyTheme();try{localStorage.setItem('pa-theme',light?'light':'dark')}catch(e){}});
if(!reducedMotion){document.body.classList.add('loading');setTimeout(()=>document.body.classList.remove('loading'),700);}
// Digital background
const canvas=document.querySelector('#particles'),ctx=canvas.getContext('2d');
if(ctx&&!reducedMotion){let dots=[];function resize(){canvas.width=innerWidth;canvas.height=innerHeight;dots=Array.from({length:45},()=>({x:Math.random()*canvas.width,y:Math.random()*canvas.height,vx:Math.random()-.5,vy:Math.random()-.5}));}resize();window.addEventListener('resize',resize);function frame(){ctx.clearRect(0,0,canvas.width,canvas.height);for(const d of dots){d.x=(d.x+d.vx+canvas.width)%canvas.width;d.y=(d.y+d.vy+canvas.height)%canvas.height;ctx.fillStyle=light?'#6366f155':'#67e8f966';ctx.beginPath();ctx.arc(d.x,d.y,2,0,Math.PI*2);ctx.fill();}for(let i=0;i<dots.length;i++)for(let j=i+1;j<dots.length;j++){const a=dots[i],b=dots[j];if(Math.hypot(a.x-b.x,a.y-b.y)<100){ctx.strokeStyle='#818cf822';ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();}}requestAnimationFrame(frame);}frame();}
// Counters
if(!reducedMotion&&'IntersectionObserver' in window){const counts=new IntersectionObserver(entries=>entries.forEach(e=>{if(!e.isIntersecting)return;counts.unobserve(e.target);const n=Number(e.target.dataset.count);let start;function tick(t){start??=t;const progress=Math.min(1,(t-start)/850);e.target.textContent=Math.round(n*progress);if(progress<1)requestAnimationFrame(tick);}requestAnimationFrame(tick); }));document.querySelectorAll('[data-count]').forEach(el=>counts.observe(el));}
// Safe simulated terminal: no execution of user code
const command=document.querySelector('#command');if(command){const out=document.querySelector('#output'),input=document.querySelector('#cmd');const replies={help:'Команди: help, about, skills, date, clear',about:'Програмування та алгоритми — навчальний сайт.',skills:'Python | C++ | C# | HTML | CSS | JavaScript'};command.addEventListener('submit',e=>{e.preventDefault();const c=input.value.trim().toLowerCase();if(c==='clear')out.textContent='';else out.textContent+='\n> '+c+'\n'+(c==='date'?new Date().toLocaleDateString('uk-UA'):Object.hasOwn(replies,c)?replies[c]:'Невідома команда. Введи help.');input.value='';out.scrollTop=out.scrollHeight;});}
// Gallery filters
const filters=document.querySelectorAll('[data-filter]');filters.forEach(b=>{b.setAttribute('aria-pressed',String(b.dataset.filter==='all'));b.addEventListener('click',()=>{filters.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));document.querySelectorAll('[data-category]').forEach(a=>a.hidden=b.dataset.filter!=='all'&&a.dataset.category!==b.dataset.filter);});});
// Quiz
const quiz=document.querySelector('#quiz');if(quiz){const questions=[['Яка мова відповідає за оформлення сайту?',['HTML','CSS','Python'],1],['Що таке алгоритм?',['Послідовність дій','Файл зображення','Назва браузера'],0],['Який цикл є в Python?',['repeat-only','looping','for'],2],['Яка технологія додає інтерактивність сайту?',['JavaScript','CSS','PNG'],0],['Що робить Bubble Sort?',['Видаляє файли','Сортує масив','Створює сайт'],1]];let q=0,score=0;function render(){quiz.replaceChildren();const h=document.createElement('h2');quiz.append(h);if(q===questions.length){h.textContent=`Результат: ${score} / ${questions.length}`;const b=document.createElement('button');b.className='button';b.textContent='Спробувати ще';b.onclick=()=>{q=score=0;render()};quiz.append(b);return;}h.textContent=`${q+1}/${questions.length}. ${questions[q][0]}`;const form=document.createElement('form');questions[q][1].forEach((a,i)=>{const l=document.createElement('label'),r=document.createElement('input');r.type='radio';r.name='answer';r.value=i;r.required=true;l.append(r,a);form.append(l);});const b=document.createElement('button');b.className='button';b.textContent='Далі';form.append(b);form.onsubmit=e=>{e.preventDefault();if(Number(new FormData(form).get('answer'))===questions[q][2])score++;q++;render();};quiz.append(form);}render();}
