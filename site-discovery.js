const bunistaSearchItems = [
  [
    "Loan calculator",
    "products.html#calculator",
    "Estimate monthly repayments"
  ],
  [
    "Apply for membership",
    "membership.html#join-checklist",
    "Eligibility and application forms"
  ],
  [
    "Downloads",
    "downloads.html",
    "Official forms, brochure and by-laws"
  ],
  [
    "Member Portal",
    "https://coopmis.coretec.co.ke:8858/Account/Login/",
    "Account access and sign-in"
  ],
  [
    "Mobile banking app",
    "app.html",
    "Android and Google Play"
  ],
  [
    "Compare loan products",
    "products.html#loan-comparison",
    "Borrowing limits, rates, and terms"
  ],
  [
    "Savings programmes",
    "products.html#savings",
    "Shares, deposits, education, Christmas and BBF"
  ],
  [
    "Member notices",
    "notices.html",
    "Latest updates and brochure"
  ],
  [
    "Contact Bunista",
    "contact.html",
    "Phone, email, and WhatsApp"
  ],
  [
    "Planning tools",
    "tools.html",
    "Savings goals, affordability and dividends"
  ],
  [
    "Smart Guide",
    "assistant.html",
    "Find published answers"
  ],
  [
    "About Bunista",
    "about.html",
    "History and registration"
  ],
  [
    "Leadership",
    "management.html",
    "Board and management"
  ],
  [
    "Normal Loan",
    "products.html#loan-normal",
    "Loan products"
  ],
  [
    "Bahari Loan",
    "products.html#loan-bahari",
    "Loan products"
  ],
  [
    "Home Development Loan",
    "products.html#loan-home",
    "Loan products"
  ],
  [
    "Emergency Loan",
    "products.html#loan-emergency",
    "Loan products"
  ],
  [
    "Instant Loan",
    "products.html#loan-instant",
    "Loan products"
  ],
  [
    "Asset Financing",
    "products.html#loan-asset",
    "Loan products"
  ],
  [
    "School Fees Loan",
    "products.html#loan-school",
    "Loan products"
  ],
  [
    "Karibu Loan",
    "products.html#loan-karibu",
    "Loan products"
  ],
  [
    "Okoa Loan",
    "products.html#loan-okoa",
    "Loan products"
  ],
  [
    "Membership form",
    "downloads.html?form=Membership%20form",
    "Forms and documents"
  ],
  [
    "Spouse application form",
    "downloads.html?form=Spouse%20application%20form",
    "Forms and documents"
  ],
  [
    "Membership withdrawal and share capital transfer form",
    "downloads.html?form=Membership%20withdrawal%20and%20share%20capital%20transfer%20form",
    "Forms and documents"
  ],
  [
    "Loan form",
    "downloads.html?form=Loan%20form",
    "Forms and documents"
  ],
  [
    "Alternative guarantors form",
    "downloads.html?form=Alternative%20guarantors%20form",
    "Forms and documents"
  ],
  [
    "Loan variation form",
    "downloads.html?form=Loan%20variation%20form",
    "Forms and documents"
  ],
  [
    "Christmas Package Savings request form",
    "downloads.html?form=Christmas%20Package%20Savings%20request%20form",
    "Forms and documents"
  ],
  [
    "Christmas Package Savings variation form",
    "downloads.html?form=Christmas%20Package%20Savings%20variation%20form",
    "Forms and documents"
  ],
  [
    "Education Savings Scheme request form",
    "downloads.html?form=Education%20Savings%20Scheme%20request%20form",
    "Forms and documents"
  ],
  [
    "Education Savings Scheme variation form",
    "downloads.html?form=Education%20Savings%20Scheme%20variation%20form",
    "Forms and documents"
  ],
  [
    "Share deposits variation form",
    "downloads.html?form=Share%20deposits%20variation%20form",
    "Forms and documents"
  ],
  [
    "Refund form",
    "downloads.html?form=Refund%20form",
    "Forms and documents"
  ],
  [
    "BBF application form",
    "downloads.html?form=BBF%20application%20form",
    "Forms and documents"
  ],
  [
    "BBF claim form",
    "downloads.html?form=BBF%20claim%20form",
    "Forms and documents"
  ],
  [
    "Bunista brochure",
    "downloads.html?form=Bunista%20brochure",
    "Forms and documents"
  ],
  [
    "By-laws areas for amendment (2021)",
    "downloads.html?form=By-laws%20areas%20for%20amendment%20(2021)",
    "Forms and documents"
  ]
];

const searchDialog = document.getElementById('site-search');
if (searchDialog && typeof searchDialog.showModal === 'function') {
  const searchInput = searchDialog.querySelector('#site-query');
  const searchResults = searchDialog.querySelector('#search-results');
  const searchCount = searchDialog.querySelector('#search-count');
  const mobileDrawer = document.getElementById('site-drawer');
  let launcher;

  const words = value => value.toLowerCase().match(/[a-z0-9]+/g) || [];
  const searchIndex = bunistaSearchItems.map(item => ({ item, keywords: words(item[0] + ' ' + item[2]) }));

  function renderSearch() {
    const terms = words(searchInput.value);
    const matches = terms.length
      ? searchIndex.filter(({keywords}) => terms.every(term => keywords.some(word => word.startsWith(term))))
      : searchIndex.slice(0, 4);
    const visible = matches.slice(0, 12);
    searchResults.replaceChildren();
    for (const {item: [label, href, detail]} of visible) {
      const row = document.createElement('li');
      const link = document.createElement('a');
      link.href = href;
      if (href.startsWith('https:')) {
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
      }
      const title = document.createElement('strong');
      title.textContent = label;
      const context = document.createElement('span');
      context.textContent = detail;
      link.append(title, context);
      row.append(link);
      searchResults.append(row);
    }
    searchCount.textContent = !terms.length ? 'Popular tasks'
      : !matches.length ? 'No results. Try a shorter search.'
      : matches.length <= visible.length ? matches.length + (matches.length === 1 ? ' result' : ' results')
      : 'Showing ' + visible.length + ' of ' + matches.length + ' results. Add a word to narrow the search.';
  }

  function openSearch(trigger) {
    if (searchDialog.open) return;
    launcher = trigger;
    searchInput.value = '';
    renderSearch();
    searchDialog.showModal();
    searchInput.focus();
  }

  for (const trigger of document.querySelectorAll('.search-launch')) {
    trigger.hidden = false;
    trigger.addEventListener('click', () => {
      if (mobileDrawer.open) {
        mobileDrawer.addEventListener('close', () => openSearch(document.querySelector('.drawer-open')), {once:true});
        mobileDrawer.close();
      } else openSearch(trigger);
    });
  }

  document.addEventListener('keydown', event => {
    if (event.key.toLowerCase() !== 'k' || (!event.ctrlKey && !event.metaKey) || mobileDrawer.open) return;
    event.preventDefault();
    const desktopTrigger = document.querySelector('.masthead-actions .search-launch');
    openSearch(desktopTrigger.offsetWidth ? desktopTrigger : document.querySelector('.drawer-open'));
  });
  searchDialog.addEventListener('click', event => {
    if (event.target === searchDialog || event.target.closest('#search-results a')) searchDialog.close();
  });
  searchDialog.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    event.preventDefault();
    searchDialog.close();
  });
  searchInput.addEventListener('input', renderSearch);
  searchDialog.addEventListener('close', () => launcher?.focus({preventScroll:true}));
}

const loanFilters = document.querySelector('.comparison-filters');
if (loanFilters) {
  const purpose = loanFilters.querySelector('#loan-purpose');
  const basis = loanFilters.querySelector('#loan-rate-basis');
  const count = loanFilters.querySelector('#loan-filter-count');
  const reset = loanFilters.querySelector('#clear-loan-filter');
  const table = document.querySelector('.comparison-scroll');
  const rows = [...table.querySelectorAll('tbody tr')];

  function filterLoans() {
    let visible = 0;
    for (const row of rows) {
      const matchesPurpose = !purpose.value || row.dataset.purpose === purpose.value;
      const matchesBasis = !basis.value || row.dataset.basis === basis.value;
      row.hidden = !matchesPurpose || !matchesBasis;
      if (!row.hidden) visible++;
    }
    table.hidden = visible === 0;
    reset.hidden = !purpose.value && !basis.value;
    count.textContent = visible ? visible + (visible === 1 ? ' loan' : ' loans') : 'No loans match both filters.';
  }

  purpose.addEventListener('change', filterLoans);
  basis.addEventListener('change', filterLoans);
  reset.addEventListener('click', () => {
    purpose.value = basis.value = '';
    filterLoans();
    purpose.focus();
  });
  loanFilters.hidden = false;
  filterLoans();
}


const mobileCompare = document.querySelector('.compare-mobile');
if (mobileCompare) {
  const choices = mobileCompare.querySelector('#compare-choices');
  const results = mobileCompare.querySelector('#compare-mobile-results');
  const status = mobileCompare.querySelector('#compare-mobile-status');
  const loans = [...document.querySelectorAll('.comparison-scroll tbody tr')].map(row => {
    const [name, limit, basis, term] = row.cells;
    const productLink = name.querySelector('a');
    const card = document.querySelector(productLink.getAttribute('href'));
    return {
      id: card.id, name: productLink.textContent, limit: limit.textContent.trim(),
      rate: [...basis.childNodes].map(node => node.textContent.trim()).filter(Boolean).join(' · '),
      term: term.textContent.trim(), actionLinks: card.querySelectorAll('.loan-actions a')
    };
  });
  const initial = new Set(['loan-normal','loan-emergency']);
  const options = loans.map(loan => {
    const label = document.createElement('label');
    const input = document.createElement('input');
    input.type = 'checkbox';
    input.value = loan.id;
    input.checked = initial.has(loan.id);
    label.append(input, document.createTextNode(loan.name));
    choices.append(label);
    return {loan, input};
  });

  function renderComparison() {
    const selected = options.filter(({input}) => input.checked);
    const maxSelected = selected.length === 3;
    options.forEach(({input}) => { input.disabled = maxSelected && !input.checked; });
    status.textContent = selected.length + ' of 3 selected' +
      (selected.length < 2 ? ' · Choose at least two to compare.' : '');
    results.replaceChildren();
    for (const {loan} of selected) {
      const card = document.createElement('article');
      card.className = 'compare-mobile-card';
      const title = document.createElement('h4');
      title.textContent = loan.name;
      const facts = document.createElement('dl');
      for (const [label, value] of [['Amount limit',loan.limit],['Rate and basis',loan.rate],['Repayment term',loan.term]]) {
        const term = document.createElement('dt');
        term.textContent = label;
        const description = document.createElement('dd');
        description.textContent = value;
        facts.append(term, description);
      }
      const actions = document.createElement('div');
      actions.className = 'loan-actions';
      for (const link of loan.actionLinks) actions.append(link.cloneNode(true));
      card.append(title, facts, actions);
      results.append(card);
    }
  }

  choices.addEventListener('change', renderComparison);
  mobileCompare.hidden = false;
  renderComparison();
}
