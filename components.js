const { categories, products } = require('./catalogue.js');

const productLinks = categories.map(({ legacy, name }) => `<a href="${legacy}">${name}</a>`).join('\n            ');
const footerProductLinks = categories.map(({ legacy, name }) => `<li><a href="${legacy}">${name}</a></li>`).join('');
const header = `
<div class="utility"><div class="wrap"><span>Your Trusted UAE Water Tank Supplier</span><a href="tel:+971509109633"><svg class="utility-phone-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M7 3H4a1 1 0 0 0-1 1c0 9.4 7.6 17 17 17a1 1 0 0 0 1-1v-3l-5-2-2 2a13 13 0 0 1-7-7l2-2-2-5Z"/></svg> +971 50 910 9633</a></div></div>
<header class="header"><div class="wrap header-row">
  <a class="brand" href="./"><img src="assets/Al%20Bassmar%20Water%20Tanks%20Logo.png" alt="AL Bassmar Water Tanks"></a>
  <nav id="main-navigation" aria-label="Main navigation">
      <a href="./">Home</a>
      <div class="products-nav">
        <a href="products.html">Products</a>
        <details class="products-menu">
          <summary aria-label="Show product pages"></summary>
          <div class="dropdown">
            ${productLinks}
          </div>
        </details>
      </div>
      <a href="who-we-supply.html">Who We Supply</a>
      <a href="about.html">About</a>
      <a href="contact.html">Contact</a>
  </nav>
  <a class="button primary" href="contact.html#quote">Get a Quote</a>
  <button class="nav-toggle" type="button" aria-label="Toggle navigation" aria-expanded="false" aria-controls="main-navigation"><span aria-hidden="true"></span></button>
</div></header>
`;
const footer = `
<footer class="site-footer" id="contact">
  <div class="wrap footer-content">
    <div class="footer-columns">
      <div class="footer-intro">
        <a class="brand footer-brand" href="./"><img src="assets/AL%20BASSMAR%20Water%20Tank%20Logo-White.png" alt="AL Bassmar Water Tanks"></a>
        <p>AL Bassmar supplies water and septic tanks for homes, businesses, and project sites across the UAE.</p>
        <div class="footer-social">
          <a href="https://www.facebook.com/search/pages/?q=AL%20Bassmar%20Water%20Tanks"><svg class="footer-social-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M14 22v-9h3l.5-3H14V8c0-.9.3-1.5 1.6-1.5H18V3.8a21 21 0 0 0-2.4-.2C12.9 3.6 11 5.2 11 8v2H8v3h3v9Z"/></svg> Facebook</a>
          <a href="https://www.instagram.com/explore/search/keyword/?q=AL%20Bassmar%20Water%20Tanks"><svg class="footer-social-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.5" cy="6.5" r="1.15" fill="currentColor"/></svg> Instagram</a>
        </div>
      </div>
      <section>
        <h2>Products</h2>
        <ul>${footerProductLinks}</ul>
      </section>
      <section>
        <h2>Who We Supply</h2>
        <ul><li>Factories &amp; Industrial</li><li>Labour Accommodation</li><li>Contractors</li><li>Building Owners</li><li>Hotels &amp; Hospitality</li><li>Farms &amp; Agriculture</li></ul>
      </section>
      <section>
        <h2>Company</h2>
        <ul><li><a href="about.html">About</a></li><li><a href="contact.html">Contact</a></li></ul>
      </section>
      <section>
        <h2>Get in Touch</h2>
        <ul class="footer-contact">
          <li><svg class="footer-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M7 3H4a1 1 0 0 0-1 1c0 9.4 7.6 17 17 17a1 1 0 0 0 1-1v-3l-5-2-2 2a13 13 0 0 1-7-7l2-2-2-5Z"/></svg><div><a href="tel:+971509109633">+971 50 910 9633</a><small>CEO's Contact Number</small></div></li>
          <li><svg class="footer-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></svg><a href="mailto:info@albassamwatertanks.ae">info@albassamwatertanks.ae</a></li>
          <li><svg class="footer-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M19 10c0 5-7 10-7 10S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2"/></svg><span>Al Quoz, Dubai, UAE</span></li>
          <li><svg class="footer-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg><span>Monday to Saturday</span></li>
        </ul>
        <a class="button footer-whatsapp" href="https://wa.me/971509109633">Chat on WhatsApp</a>
      </section>
    </div>
  </div>
  <div class="footer-bottom"><div class="wrap footer-bar">
    <span>&copy; AL Bassmar Water Tanks</span>
    <a href="terms-and-conditions.html">Terms &amp; Conditions</a>
  </div></div>
</footer>
<div class="floating-contact" role="group" aria-label="Quick contact">
  <a class="floating-contact-whatsapp" href="https://wa.me/971509109633" aria-label="Chat on WhatsApp" title="Chat on WhatsApp">
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M20.5 11.7a8.5 8.5 0 0 1-12.6 7.4L3 20.5l1.4-4.7a8.5 8.5 0 1 1 16.1-4.1Z"/><path d="M9 7.9 7.8 9c.1 3.2 3.9 6.9 7 7l1.3-1.4-2.5-1.4-1 1a8 8 0 0 1-2.8-2.8l.8-1.1Z"/></svg>
  </a>
  <a class="floating-contact-call" href="tel:+971509109633" aria-label="Call AL Bassmar at +971 50 910 9633" title="Call AL Bassmar">
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M7 3H4a1 1 0 0 0-1 1c0 9.4 7.6 17 17 17a1 1 0 0 0 1-1v-3l-5-2-2 2a13 13 0 0 1-7-7l2-2-2-5Z"/></svg>
  </a>
</div>
`;

function renderSharedLayout(page) {
  const currentHref = page === 'index.html' ? './' : page;
  const isProduct = categories.some(({ legacy }) => legacy === page) || products.some(({ slug }) => page === slug + '.html');
  const markCurrent = (markup) => markup.replace(
    /<a\b[^>]*>/g,
    (link) => link.includes('href="' + currentHref + '"') && !link.includes('class="brand')
      ? link.replace(/>$/, ' aria-current="page">')
      : link,
  );
  return {
    header: markCurrent(isProduct ? header.replace('class="products-nav"', 'class="products-nav is-active"') : header),
    footer: markCurrent(footer),
  };
}

const money = new Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const aed = (amount) => 'AED ' + money.format(amount);
const imagePath = (product) => 'assets/' + encodeURIComponent(product.image);
const whatsapp = 'https://wa.me/971509109633';
const whatsappIcon = '<svg class="quote-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M20.5 11.7a8.5 8.5 0 0 1-12.6 7.4L3 20.5l1.4-4.7a8.5 8.5 0 1 1 16.1-4.1Z"/><path d="M9 7.9 7.8 9c.1 3.2 3.9 6.9 7 7l1.3-1.4-2.5-1.4-1 1a8 8 0 0 1-2.8-2.8l.8-1.1Z"/></svg>';

function listedPrice(product) {
  return product.pricingType === 'discount'
    ? { original: aed(product.originalPrice), discounted: aed(product.discountedPrice) }
    : { range: aed(product.minPrice) + ' – ' + aed(product.maxPrice) };
}

function priceMarkup(product) {
  const price = listedPrice(product);
  return price.range ? `<strong>${price.range}</strong>` : `<del>${price.original}</del> <strong>${price.discounted}</strong>`;
}

function productImage(product, eager = false) {
  return `<img class="tank-image catalogue-image" src="${imagePath(product)}" alt="${product.name}"${eager ? '' : ' loading="lazy"'}>`;
}

function productCard(product) {
  return `<article class="card" data-category="${product.category}">
    ${productImage(product)}
    <div class="card-body">
      <h3>${product.name}</h3>
      <p>${product.capacity} gallons<br><span class="catalogue-price">${priceMarkup(product)}</span></p>
      <p class="card-exchange">
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 8h15m-4-4 4 4-4 4M20 16H5m4-4-4 4 4 4"/></svg>
        Exchange available for used or old tanks
      </p>
      <div class="card-actions">
        <a class="button primary card-sizes" href="${product.slug}.html" aria-label="View details for ${product.name}">View Details</a>
        <a class="button card-whatsapp" href="${product.slug}.html#product-order" aria-label="Order ${product.name} on WhatsApp">Order on WhatsApp</a>
      </div>
    </div>
  </article>`;
}

function renderCategories() {
  return categories.map((category) => {
    const product = products.find(({ category: id }) => id === category.id);
    return `<article class="card">
    ${productImage(product)}
    <div class="card-body">
      <h3>${category.name}</h3>
      <p>${category.description}</p>
      <div class="card-actions"><a class="button primary card-sizes" href="products.html?category=${category.id}" aria-label="View products in ${category.name}">View Products</a></div>
    </div>
  </article>`;
  }).join('\n');
}

function renderCatalogue(selected) {
  const filters = [{ id: 'all', name: 'All Products', legacy: 'products.html' }, ...categories];
  return `<nav class="catalogue-filters" aria-label="Product categories">
    ${filters.map(({ id, name, legacy }) => `<a class="button catalogue-filter" data-catalogue-filter="${id}" href="${legacy}"${(selected || 'all') === id ? ' aria-current="true"' : ''}>${name}</a>`).join('\n    ')}
  </nav>
  <div class="cards"${selected ? '' : ' data-filter-catalogue'}>
    ${products.filter(({ category }) => !selected || category === selected).map(productCard).join('\n')}
  </div>`;
}

function renderProductDetail(product) {
  const category = categories.find(({ id }) => id === product.category);
  const options = products.filter(({ category: id }) => id === category.id);
  const related = options.filter((item) => item !== product)
    .sort((a, b) => Math.abs(a.capacity - product.capacity) - Math.abs(b.capacity - product.capacity))
    .slice(0, 4);
  const price = listedPrice(product);
  const priceData = price.range ? `data-price-range="${price.range}"`
    : `data-original-price="${price.original}" data-discounted-price="${price.discounted}"`;
  return `  <section class="wrap section">
    <p><a href="products.html">All Products</a> / <a href="${category.legacy}">${category.name}</a></p>
    <div class="split product-detail">
      <div>
        <h1>${product.name}</h1>
        <p class="intro">${product.capacity} gallons</p>
        <p class="catalogue-price">${priceMarkup(product)}</p>
        <form class="product-order" id="product-order" data-whatsapp-order data-product-name="${product.name}" data-product-category="${category.name}" ${priceData} action="${whatsapp}">
          <fieldset class="order-options">
            <legend>Available Sizes</legend>
            <div class="order-choices">
              ${options.map((item) => `<label class="order-choice"><input type="radio" name="size" value="${item.capacity}" data-product-url="${item.slug}.html"${item === product ? ' checked' : ''}><span>${item.capacity} gallons</span></label>`).join('\n              ')}
            </div>
          </fieldset>
          <fieldset class="order-options">
            <legend>Product Condition</legend>
            <div class="order-choices">
              <label class="order-choice"><input type="radio" name="condition" value="New" required><span>New</span></label>
              <label class="order-choice"><input type="radio" name="condition" value="Used"><span>Used</span></label>
            </div>
          </fieldset>
          <button class="button order-whatsapp" type="submit" disabled>${whatsappIcon} Order on WhatsApp</button>
          <noscript><p><a href="${whatsapp}">Contact us on WhatsApp to order</a></p></noscript>
        </form>
      </div>
      ${productImage(product, true)}
    </div>
    <section class="product-description" aria-labelledby="product-description-title">
      <h2 id="product-description-title">Description</h2>
      <p>${product.description}</p>
    </section>
  </section>
  <section class="wrap section product-related" aria-labelledby="related-products">
    <h2 id="related-products">Other Products</h2>
    <div class="cards">
      ${related.map(productCard).join('\n')}
    </div>
  </section>`;
}

module.exports = { renderSharedLayout, renderCategories, renderCatalogue, renderProductDetail };
