import { getCatalog, getProductBySlug } from './data.js';
import { renderCatalog, renderProductDetail } from './render.js';

const yearEl = document.getElementById('currentYear');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

async function initHomePage() {
  const catalogContainer = document.getElementById('catalogContainer');
  if (!catalogContainer) return;

  const searchInput = document.getElementById('searchInput');
  const filterButtons = document.querySelectorAll('.filter-btn');

  const allProducts = await getCatalog();
  let activeCategory = 'all';
  let searchTerm = '';

  function updateView() {
    const filtered = allProducts.filter((item) => {
      const matchesCategory =
        activeCategory === 'all' || item.category === activeCategory;
      const text = `${item.name || ''} ${item.tagline || ''}`.toLowerCase();
      const matchesSearch = text.includes(searchTerm.toLowerCase().trim());
      return matchesCategory && matchesSearch;
    });

    const isFiltered = allProducts.length > 0 && (activeCategory !== 'all' || searchTerm.trim() !== '');
    renderCatalog(catalogContainer, filtered, { isFiltered });
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      activeCategory = btn.dataset.category || 'all';
      updateView();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchTerm = e.target.value;
      updateView();
    });
  }

  updateView();
}

async function initDetailPage() {
  const detailContainer = document.getElementById('detailContainer');
  if (!detailContainer) return;

  const params = new URLSearchParams(window.location.search);
  const slug = params.get('slug');
  const product = slug ? await getProductBySlug(slug) : null;

  renderProductDetail(detailContainer, product);
}

initHomePage();
initDetailPage();