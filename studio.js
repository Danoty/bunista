(()=>{const el=id=>document.getElementById(id),money=n=>'KES '+Math.round(n).toLocaleString('en-KE'),val=id=>Number(el(id).value),valid=ids=>ids.every(id=>el(id).value!==''&&el(id).checkValidity()&&Number.isFinite(val(id)));function watch(ids,fn){if(!ids.every(el))return;ids.forEach(id=>el(id).addEventListener('input',fn));fn()}
watch(['goal','saved','monthly'],()=>{let o=el('goal-result');if(!valid(['goal','saved','monthly'])){o.textContent='Enter valid amounts.';return}let left=Math.max(0,val('goal')-val('saved')),n=Math.ceil(left/val('monthly'));o.textContent=n?`${n} months · ${money(left)} remaining`:'Goal achieved';el('goal-progress').value=Math.min(100,val('saved')/val('goal')*100)});
watch(['income','expenses','debt','proposed'],()=>{let ids=['income','expenses','debt','proposed'];el('budget-result').textContent=valid(ids)?money(val('income')-val('expenses')-val('debt')-val('proposed'))+' monthly surplus / deficit':'Enter valid amounts.'});
watch(['balance','divrate'],()=>{el('div-result').textContent=valid(['balance','divrate'])?money(val('balance')*val('divrate')/100)+' hypothetical gross return':'Enter valid amounts.'});
watch(['compare-amount','compare-months'], () => {
  const out = el('compare-result');
  out.replaceChildren();
  if (!valid(['compare-amount','compare-months'])) {
    out.textContent = 'Enter a valid amount and period.';
    return;
  }
  const months = val('compare-months');
  for (const loan of window.BUNISTA_LOANS || []) {
    const row = document.createElement('div');
    row.className = 'compare-row';
    const name = document.createElement('span');
    const amount = document.createElement('strong');
    name.textContent = loan.name + ' · ' + loan.rate + '% monthly';
    amount.textContent = months <= loan.term
      ? money(window.bunistaMonthlyRepayment(val('compare-amount'), loan.rate, months)) + '/mo'
      : 'Up to ' + loan.term + ' months';
    row.append(name, amount);
    out.append(row);
  }
});
if(el('guide-form')){const aliases={mkopo:'loan',mikopo:'loan',akiba:'savings',uanachama:'membership',jiunge:'membership',dharura:'emergency',simu:'mobile',mawasiliano:'contact',riba:'interest',ada:'fee'};function search(){let q=el('guide-query').value.toLowerCase().match(/[a-z0-9]+/g)||[],stop=new Set(['how','do','i','can','what','is','the','a','to','my','of','for','and','you','me','please','bunista','sacco','na','ya','je']);q=q.filter(x=>!stop.has(x)).map(x=>aliases[x]||x);let out=el('guide-results');out.replaceChildren();let ranked=(window.BUNISTA_KNOWLEDGE||[]).map(e=>({e,score:q.reduce((n,w)=>n+(e.title.toLowerCase().includes(w)?4:0)+(e.text.toLowerCase().includes(w)?1:0),0)})).filter(x=>x.score>0).sort((a,b)=>b.score-a.score).slice(0,3);if(!ranked.length){out.textContent='No matching published information found. Please contact Bunista for assistance.';return}for(let {e} of ranked){let a=document.createElement('article');a.className='guide-answer';let h=document.createElement('h3'),p=document.createElement('p'),link=document.createElement('a');h.textContent=e.title;p.textContent=e.text;link.href=e.url;link.textContent='Read source page →';a.append(h,p,link);out.append(a)}}el('guide-form').addEventListener('submit',e=>{e.preventDefault();search()});document.querySelectorAll('[data-query]').forEach(b=>b.addEventListener('click',()=>{el('guide-query').value=b.dataset.query;search()}));let Speech=window.SpeechRecognition||window.webkitSpeechRecognition;if(Speech){el('voice').hidden=false;el('voice').addEventListener('click',()=>{if(!confirm('Voice recognition may send audio to your browser provider. Continue?'))return;let r=new Speech();r.lang='en-KE';r.onresult=e=>{el('guide-query').value=e.results[0][0].transcript;search()};r.onerror=()=>{el('guide-results').textContent='Voice unavailable. Please type your question.'};try{r.start()}catch{}})}}
let install;window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();install=e;document.querySelectorAll('.install-web').forEach(b=>b.hidden=false)});document.querySelectorAll('.install-web').forEach(b=>b.addEventListener('click',async()=>{if(install){await install.prompt();install=null;b.hidden=true}}));if('serviceWorker'in navigator&&window.isSecureContext)navigator.serviceWorker.register('./sw.js').catch(()=>{});
})();
