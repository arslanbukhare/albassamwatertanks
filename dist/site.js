const productMenu = document.querySelector('.products-menu');
const homeProductsNav = document.querySelector('.home-page .products-nav');
const mobileHeader = window.matchMedia('(max-width: 950px)');
const navToggle = document.querySelector('.nav-toggle');
const navigation = document.querySelector('#main-navigation');
const header = navToggle.closest('.header');

function setNavigationOpen(open) {
  header.classList.toggle('nav-open', open);
  navToggle.setAttribute('aria-expanded', String(open));
  navigation.inert = mobileHeader.matches && !open;
  if (!open) productMenu.open = false;
}

setNavigationOpen(false);
header.classList.add('nav-ready');
mobileHeader.addEventListener('change', () => setNavigationOpen(false));

navToggle.addEventListener('click', (event) => {
  const open = navToggle.getAttribute('aria-expanded') === 'false';
  setNavigationOpen(open);
  if (open && event.detail === 0) navigation.querySelector('a').focus();
});

header.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !event.defaultPrevented && header.classList.contains('nav-open')) {
    navToggle.focus();
    setNavigationOpen(false);
  }
});

if (homeProductsNav) {
  homeProductsNav.addEventListener('pointerenter', (event) => {
    if (!mobileHeader.matches && event.pointerType === 'mouse') {
      productMenu.open = true;
    }
  });

  homeProductsNav.addEventListener('pointerleave', (event) => {
    if (!mobileHeader.matches && event.pointerType === 'mouse' && !productMenu.querySelector('.dropdown').contains(document.activeElement)) {
      productMenu.open = false;
    }
  });
}

productMenu.closest('.products-nav').addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && productMenu.open) {
    event.preventDefault();
    productMenu.open = false;
    productMenu.querySelector('summary').focus();
  }
});

document.addEventListener('click', (event) => {
  if (!header.contains(event.target) && header.classList.contains('nav-open')) {
    if (navigation.contains(document.activeElement)) navToggle.focus();
    setNavigationOpen(false);
  }
  if (!productMenu.contains(event.target)) {
    productMenu.open = false;
  }
});

const quotationLink = document.querySelector('#quotation-link');
const selectedTank = new URLSearchParams(window.location.search).get('tank');

if (quotationLink && selectedTank) {
  const subject = encodeURIComponent('Quotation request: ' + selectedTank);
  quotationLink.href = 'mailto:sales@albassam.ae?subject=' + subject;
}

const catalogue = document.querySelector('[data-filter-catalogue]');
if (catalogue) {
  const filters = [...document.querySelectorAll('[data-catalogue-filter]')];
  const cards = catalogue.querySelectorAll('[data-category]');
  const showCategory = () => {
    const requested = new URLSearchParams(window.location.search).get('category');
    const active = filters.some((filter) => filter.dataset.catalogueFilter === requested) ? requested : 'all';
    for (const filter of filters) {
      if (filter.dataset.catalogueFilter === active) filter.setAttribute('aria-current', 'true');
      else filter.removeAttribute('aria-current');
    }
    for (const card of cards) card.hidden = active !== 'all' && card.dataset.category !== active;
  };
  for (const filter of filters) {
    filter.addEventListener('click', (event) => {
      if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const url = new URL(window.location.href);
      const category = filter.dataset.catalogueFilter;
      if (category === 'all') url.searchParams.delete('category');
      else url.searchParams.set('category', category);
      if (url.href !== window.location.href) window.history.pushState(null, '', url);
      showCategory();
    });
  }
  window.addEventListener('popstate', showCategory);
  showCategory();
}

for (const orderForm of document.querySelectorAll('[data-whatsapp-order]')) {
  const condition = new URLSearchParams(window.location.search).get('condition');
  for (const choice of orderForm.querySelectorAll('[name="condition"]')) {
    if (choice.value === condition) choice.checked = true;
  }
  orderForm.addEventListener('change', (event) => {
    const target = event.target.dataset.productUrl;
    if (!target) return;
    const url = new URL(target, window.location.href);
    const currentCondition = new FormData(orderForm).get('condition');
    if (currentCondition) url.searchParams.set('condition', currentCondition);
    orderForm.querySelector('[name="size"][checked]').checked = true;
    window.location.assign(url.href);
  });

  orderForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const selections = new FormData(orderForm);
    const { productName, productCategory, priceRange, originalPrice, discountedPrice } = orderForm.dataset;
    const pricing = priceRange ? ['Listed Price Range: ' + priceRange] : [
      'Listed Original Price: ' + originalPrice,
      'Listed Discounted Price: ' + discountedPrice,
    ];
    const message = [
      'Hello, I would like to order the following product:',
      'Product: ' + productName,
      'Category: ' + productCategory,
      'Capacity: ' + selections.get('size') + ' Gallons',
      'Condition: ' + selections.get('condition'),
      ...pricing,
      priceRange ? 'Please confirm the final price, availability and delivery details.'
        : 'Please confirm the final price for my selected condition, availability and delivery details.',
    ].join('\n');
    const whatsapp = new URL(orderForm.action);
    whatsapp.searchParams.set('text', message);
    window.location.assign(whatsapp.href);
  });

  orderForm.querySelector('button[type="submit"]').disabled = false;
}
