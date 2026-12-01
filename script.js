const $ = (selector, context = document) => context.querySelector(selector);
const $$ = (selector, context = document) => [...context.querySelectorAll(selector)];

const header = $('.site-header');
const drawer = $('#site-drawer');
const openDrawer = $('.drawer-open');
const desktop = matchMedia('(width > 1180px)');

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
const calculatorProducts = window.BUNISTA_LOANS;
const savingsSection = $('#savings.brochure-savings');
if (savingsSection && calculatorProducts?.length) {
  const calculator = document.createElement('section');
  calculator.className = 'section';
  calculator.id = 'calculator';
  calculator.innerHTML = `<div class="container">
  <div class="section-head"><h2>Estimate your monthly repayment</h2><p>Compare principal and interest using the brochure’s monthly reducing-balance rates. The estimate excludes processing fees, insurance and other upfront deductions.</p></div>
  <div class="calculator"><form id="loan-form">
    <label>Loan product<select id="product"></select></label>
    <label>Loan amount (KES)<input id="amount" type="number" min="1" value="100000" required></label>
    <label>Monthly interest rate (%)<input id="rate" type="number" readonly></label>
    <label>Repayment period (months)<input id="months" type="range" min="1" value="12"><output id="month-label"></output></label>
  </form><div class="result-card"><span>Estimated monthly payment</span><strong id="payment" aria-live="polite">—</strong><p class="estimate-note">Indicative estimate. Bunista confirms final eligibility and terms.</p><div><small>Total repayment</small><b id="total">—</b></div><div><small>Estimated interest</small><b id="interest">—</b></div></div></div></div>`;
  savingsSection.before(calculator);
  const select = $('#product');
  const term = $('#months');
  const principal = $('#amount');
  const money = value => 'KES ' + Math.round(value).toLocaleString('en-KE');
  calculatorProducts.forEach(loan => select.add(new Option(loan.name, loan.name)));
  function updateRepayment() {
    const loan = calculatorProducts[select.selectedIndex];
    const months = Number(term.value);
    $('#month-label').value = months + ' months';
    const amount = Number(principal.value);
    const payment = principal.checkValidity() && Number.isFinite(amount)
      ? window.bunistaMonthlyRepayment(amount, loan.rate, months)
      : NaN;
    $('#payment').textContent = Number.isFinite(payment) ? money(payment) : '—';
    $('#total').textContent = Number.isFinite(payment) ? money(payment * months) : '—';
    $('#interest').textContent = Number.isFinite(payment) ? money(payment * months - amount) : '—';
  }
  function updateProduct() {
    const loan = calculatorProducts[select.selectedIndex];
    $('#rate').value = loan.rate;
    term.max = loan.term;
    updateRepayment();
  }
  select.addEventListener('change', updateProduct);
  [term, principal].forEach(field => field.addEventListener('input', updateRepayment));
  document.getElementById('main').addEventListener('click', event => {
    const link = event.target.closest('[data-calculator-product]');
    if (!link || !calculatorProducts.some(loan => loan.name === link.dataset.calculatorProduct)) return;
    select.value = link.dataset.calculatorProduct;
    updateProduct();
  });
  updateProduct();
  if (location.hash === '#calculator') calculator.scrollIntoView();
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

