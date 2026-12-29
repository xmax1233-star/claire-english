document.documentElement.classList.add('js');
const t=[...document.querySelectorAll('[role=tab]')],p=t.map(b=>document.getElementById(b.getAttribute('aria-controls')));
const pick=(i,f)=>{t.forEach((b,k)=>{b.setAttribute('aria-selected',k===i);b.tabIndex=k===i?0:-1;p[k].hidden=k!==i});if(f)t[i].focus()};
t.forEach((b,i)=>{b.onclick=()=>pick(i);b.onkeydown=e=>{const d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(d){e.preventDefault();pick((i+d+t.length)%t.length,true)}}});
if(t.length)pick(0);
