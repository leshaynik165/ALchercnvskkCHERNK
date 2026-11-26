
(async()=>{
 const toggle=document.querySelector('.menu-toggle'),nav=document.querySelector('.nav');
 if(toggle&&nav)toggle.addEventListener('click',()=>{nav.classList.toggle('open');toggle.setAttribute('aria-expanded',nav.classList.contains('open')?'true':'false')});
 const input=document.querySelector('#site-search'),results=document.querySelector('#search-results');
 if(!input||!results)return;
 let data=[];try{data=await (await fetch('assets/search-index.json')).json()}catch(e){}
 const esc=s=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 function search(q){
  q=q.trim().toLocaleLowerCase('ru');if(q.length<2){results.classList.remove('open');results.innerHTML='';return}
  const found=data.map(p=>({...p,score:(p.title+' '+p.description).toLocaleLowerCase('ru').includes(q)?3:0}))
   .filter(p=>(p.title+' '+p.description+' '+p.text).toLocaleLowerCase('ru').includes(q)).slice(0,8);
  results.innerHTML=found.length?found.map(p=>`<a class="search-result" href="${esc(p.url)}"><strong>${esc(p.title)}</strong><span>${esc(p.description)}</span></a>`).join(''):'<div class="search-result"><span>Ничего не найдено</span></div>';
  results.classList.add('open');
 }
 input.addEventListener('input',()=>search(input.value));
 input.addEventListener('keydown',e=>{if(e.key==='Escape'){results.classList.remove('open');input.blur()}if(e.key==='Enter'){const first=results.querySelector('a');if(first)location.href=first.href}});
 document.addEventListener('click',e=>{if(!e.target.closest('.search-wrap'))results.classList.remove('open')});
})();
