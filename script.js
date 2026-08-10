const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
const toggle=$('.menu-toggle'),nav=$('.nav-menu');
if(toggle&&nav){toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',open)});$$('.nav-links a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')))}
const theme=$('.theme-toggle');const saved=localStorage.getItem('bunista-theme');if(saved)document.documentElement.dataset.theme=saved;
if(theme)theme.addEventListener('click',()=>{const next=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=next;localStorage.setItem('bunista-theme',next)});
const observer='IntersectionObserver'in window?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:.08}):null;
$$('.reveal').forEach(el=>observer?observer.observe(el):el.classList.add('visible'));
const year=$('[data-year]');if(year)year.textContent=new Date().getFullYear();

// Restrained ambient luxury: gold glints and depth, disabled for reduced motion.
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const heroImage=$('.hero-image');
if(heroImage&&!reduce){
  const field=document.createElement('div');field.className='glint-field';field.setAttribute('aria-hidden','true');
  for(let i=0;i<18;i++){const s=document.createElement('i');s.style.setProperty('--x',`${4+Math.random()*92}%`);s.style.setProperty('--y',`${5+Math.random()*88}%`);s.style.setProperty('--d',`${2+Math.random()*5}s`);s.style.setProperty('--delay',`${Math.random()*6}s`);s.style.setProperty('--size',`${2+Math.random()*4}px`);field.appendChild(s)}
  heroImage.appendChild(field);
  heroImage.addEventListener('pointermove',e=>{const r=heroImage.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;heroImage.style.setProperty('--mx',`${x*12}px`);heroImage.style.setProperty('--my',`${y*8}px`)});
  heroImage.addEventListener('pointerleave',()=>{heroImage.style.setProperty('--mx','0px');heroImage.style.setProperty('--my','0px')});
}

if(location.pathname.endsWith('products.html')){
  const table=$('.table-wrap');if(table){table.id='loans';const tools=document.createElement('section');tools.className='container finance-tools reveal visible';tools.id='calculator';tools.innerHTML=`<div class="section-head"><span class="kicker">Smart planning tool</span><h2>Estimate your monthly repayment</h2><p>This estimate uses reducing-balance amortisation and is for planning only. Final eligibility and terms are confirmed by Bunista.</p></div><div class="calculator"><form id="loan-form"><label>Loan amount (KES)<input id="amount" type="number" min="1000" step="1000" value="100000" required></label><label>Annual interest rate (%)<input id="rate" type="number" min="0" max="100" step="0.01" value="9.75" required></label><label>Repayment period (months)<input id="months" type="range" min="1" max="48" value="24"><output id="month-label">24 months</output></label></form><div class="result-card"><span>Estimated monthly payment</span><strong id="payment">KES 0</strong><div><small>Total repayment</small><b id="total">KES 0</b></div><div><small>Estimated interest</small><b id="interest">KES 0</b></div></div></div>`;table.parentElement.parentElement.insertBefore(tools,table.parentElement);const calc=()=>{const p=+$(`#amount`).value,r=+$(`#rate`).value/1200,n=+$(`#months`).value,m=r?p*r*Math.pow(1+r,n)/(Math.pow(1+r,n)-1):p/n;$('#month-label').value=`${n} months`;$('#payment').textContent=`KES ${Math.round(m).toLocaleString()}`;$('#total').textContent=`KES ${Math.round(m*n).toLocaleString()}`;$('#interest').textContent=`KES ${Math.round(m*n-p).toLocaleString()}`};$$('#loan-form input').forEach(i=>i.addEventListener('input',calc));calc()}
  const savings=$('.notice-card:last-child');if(savings)savings.id='savings';
}
