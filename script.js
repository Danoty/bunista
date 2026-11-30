const $ = (selector, context = document) => context.querySelector(selector);
const $$ = (selector, context = document) => [...context.querySelectorAll(selector)];

const header = $('.site-header');
const drawer = $('#site-drawer');
const openDrawer = $('.drawer-open');
const desktop = matchMedia('(width > 1080px)');

if (header) {
  const updateHeaderHeight = () => {
    document.documentElement.style.setProperty('--header-height', header.offsetHeight + 'px');
  };
  updateHeaderHeight();
  if ('ResizeObserver' in window) {
    new ResizeObserver(updateHeaderHeight).observe(header);
  } else {
    window.addEventListener('resize', updateHeaderHeight);
  }
}

function closeDropdowns(container, except) {
  $$('details[open]', container).forEach(details => {
    if (details !== except) details.open = false;
  });
}

if (header && drawer && openDrawer) {
  openDrawer.addEventListener('click', () => {
    drawer.showModal();
    openDrawer.setAttribute('aria-expanded', 'true');
  });

  $('.drawer-close', drawer).addEventListener('click', () => drawer.close());
  drawer.addEventListener('click', event => {
    if (event.target === drawer || event.target.closest('a')) drawer.close();
  });
  drawer.addEventListener('close', () => {
    openDrawer.setAttribute('aria-expanded', 'false');
    closeDropdowns(drawer);
    if (!desktop.matches) openDrawer.focus();
  });

  desktop.addEventListener('change', () => {
    if (drawer.open) drawer.close();
    closeDropdowns(header);
  });

  $$('.primary-nav details', header).forEach(details => {
    details.addEventListener('toggle', () => {
      if (details.open) closeDropdowns(details.closest('nav'), details);
    });
  });

  document.addEventListener('click', event => {
    const desktopNav = $('.desktop-nav', header);
    if (!event.target.closest('.desktop-nav details')) closeDropdowns(desktopNav);
  });

  header.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    const details = event.target.closest('details[open]');
    if (!details) return;
    event.preventDefault();
    details.open = false;
    $('summary', details).focus();
  });
}

const themeButtons = $$('.appearance-toggle');
function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  themeButtons.forEach(button => button.setAttribute('aria-pressed', String(theme === 'dark')));
}

let savedTheme;
try { savedTheme = localStorage.getItem('bunista-theme'); } catch {}
applyTheme(savedTheme === 'dark' ? 'dark' : 'light');
themeButtons.forEach(button => button.addEventListener('click', () => {
  const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  applyTheme(theme);
  try { localStorage.setItem('bunista-theme', theme); } catch {}
}));

const observer='IntersectionObserver'in window?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:.08}):null;
$$('.reveal').forEach(el=>observer?observer.observe(el):el.classList.add('visible'));
const year=$('[data-year]');if(year)year.textContent=new Date().getFullYear();

const years=$('[data-years]');if(years)years.firstChild.textContent=String(new Date().getFullYear()-Number(years.dataset.years));
if(location.pathname.endsWith('products.html')){
  const table=$('.table-wrap');if(table){const tools=document.createElement('section');tools.className='container finance-tools reveal visible';tools.id='calculator';tools.innerHTML=`<div class="section-head"><span class="kicker">Smart planning tool</span><h2>Estimate your monthly repayment</h2><p>Choose one of the four supported loan products to estimate repayment using reducing-balance amortisation.</p></div><div class="calculator"><form id="loan-form"><label>Loan amount (KES)<input id="amount" type="number" min="1000" step="1000" value="100000" required></label><label>Loan product<select id="product"><option value="9.75,48">Normal Loan</option><option value="13,48">Super Normal Loan</option><option value="9.75,24">Emergency Loan</option><option value="9.75,48">Home Development Loan</option></select></label><label>Annual interest rate (%)<input id="rate" type="number" value="9.75" readonly></label><label>Repayment period (months)<input id="months" type="range" min="1" max="48" value="24"><output id="month-label">24 months</output></label></form><div class="result-card"><span>Estimated monthly payment</span><strong id="payment" aria-live="polite">KES 0</strong><p class="estimate-note">Indicative estimate. Bunista confirms final eligibility and terms.</p><div><small>Total repayment</small><b id="total">KES 0</b></div><div><small>Estimated interest</small><b id="interest">KES 0</b></div></div></div>`;table.before(tools);const calc=()=>{if(!$('#amount').checkValidity()){['payment','total','interest'].forEach(id=>$('#'+id).textContent='—');return;}const p=+$(`#amount`).value,r=+$(`#rate`).value/1200,n=+$(`#months`).value,m=r?p*r*Math.pow(1+r,n)/(Math.pow(1+r,n)-1):p/n;$('#month-label').value=`${n} months`;$('#payment').textContent=`KES ${Math.round(m).toLocaleString()}`;$('#total').textContent=`KES ${Math.round(m*n).toLocaleString()}`;$('#interest').textContent=`KES ${Math.round(m*n-p).toLocaleString()}`};$('#product').addEventListener('change',()=>{const [rate,max]=$('#product').value.split(',').map(Number);$('#rate').value=rate;$('#months').max=max;$('#months').value=Math.min(+$('#months').value,max);calc()});$$('#loan-form input').forEach(i=>i.addEventListener('input',calc));calc()}
  const productSelect = $('#product');
  if (productSelect) {
    $$('[data-calculator-product]').forEach(link => link.addEventListener('click', () => {
      const option = [...productSelect.options].find(item => item.text === link.dataset.calculatorProduct);
      if (!option) return;
      productSelect.selectedIndex = option.index;
      productSelect.dispatchEvent(new Event('change'));
    }));
  }
  if (location.hash === '#calculator') $('#calculator')?.scrollIntoView();
}



const offlineStatus = $('#offline-status');
if (offlineStatus) {
  const updateConnection = () => { offlineStatus.hidden = navigator.onLine; };
  window.addEventListener('online', updateConnection);
  window.addEventListener('offline', updateConnection);
  updateConnection();
}

const printChecklist = $('#print-checklist');
if (printChecklist) {
  printChecklist.hidden = false;
  printChecklist.addEventListener('click', () => window.print());
}
