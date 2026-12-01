function escapeHtml(text = '') {
  const div = document.createElement('div');
  div.textContent = String(text);
  return div.innerHTML;
}

export function renderCatalog(container, products, { isFiltered = false } = {}) {
  if (!container) return;

  if (!products.length) {
    container.innerHTML = isFiltered
      ? `
        <div class="empty-state">
          <h3>Sin resultados para esa búsqueda</h3>
          <p>Prueba con otro término o selecciona "Todos" para ver el catálogo completo.</p>
        </div>
      `
      : `
        <div class="empty-state">
          <h3>Próximos lanzamientos en preparación</h3>
          <p>El catálogo se está preparando. Muy pronto estarán disponibles las primeras apps y herramientas de MrJaimes.</p>
        </div>
      `;
    return;
  }

  const cardsHtml = products
    .map((item) => {
      const slug = encodeURIComponent(item.slug || '');
      const name = escapeHtml(item.name || 'Producto');
      const tagline = escapeHtml(item.tagline || '');
      const category = escapeHtml((item.category || 'app').toUpperCase());
      const version = escapeHtml(item.version ? `v${item.version}` : '');
      const priceLabel = escapeHtml(item.priceLabel || 'Ver en Guaybo');
      const imageHtml = item.image
        ? `<img src="${escapeHtml(item.image)}" alt="${name}" loading="lazy" decoding="async" />`
        : '';

      return `
        <article class="product-card">
          <div class="card-thumb">${imageHtml}</div>
          <div class="card-body">
            <div class="card-meta">
              <span>[${category}]</span>
              <span>${version}</span>
            </div>
            <h3 class="card-title">${name}</h3>
            <p class="card-desc">${tagline}</p>
            <div class="card-footer">
              <span class="price-tag">${priceLabel}</span>
              <a href="./app.html?slug=${slug}" class="btn btn-primary">Ver detalles</a>
            </div>
          </div>
        </article>
      `;
    })
    .join('');

  container.innerHTML = `<div class="catalog-grid">${cardsHtml}</div>`;
}

export function renderProductDetail(container, product) {
  if (!container) return;

  if (!product) {
    container.innerHTML = `
      <div class="empty-state">
        <h3>Producto no encontrado</h3>
        <p>El enlace puede estar desactualizado o este lanzamiento aún no está publicado.</p>
      </div>
    `;
    return;
  }

  document.title = `${product.name} — MrJaimes`;

  const name = escapeHtml(product.name);
  const tagline = escapeHtml(product.tagline || '');
  const version = escapeHtml(product.version ? `v${product.version}` : '');
  const platforms = Array.isArray(product.platforms)
    ? escapeHtml(product.platforms.join(' • '))
    : '';
  const requirements = escapeHtml(product.requirements || 'Consultar detalles en la ficha.');
  const guayboUrl = escapeHtml(product.guayboUrl || '#');
  const highlights = Array.isArray(product.highlights)
    ? product.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join('')
    : '';
  const bannerHtml = product.image
    ? `<img class="detail-banner" src="${escapeHtml(product.image)}" alt="${name}" decoding="async" />`
    : '';

  container.innerHTML = `
    <article class="detail-card">
      ${bannerHtml}
      <div class="detail-content">
        <div class="detail-header">
          <div>
            <div class="card-meta">
              <span>${platforms}</span>
              <span>${version}</span>
            </div>
            <h1>${name}</h1>
          </div>
          <a href="${guayboUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
            Obtener en Guaybo →
          </a>
        </div>
        <p style="color: var(--text-muted); font-size: 0.92rem;">${tagline}</p>
        ${highlights ? `<ul class="detail-list">${highlights}</ul>` : ''}
        <div class="spec-box">
          <strong style="color: var(--text-snow);">Requisitos / Compatibilidad:</strong> ${requirements}
        </div>
      </div>
    </article>
  `;
}