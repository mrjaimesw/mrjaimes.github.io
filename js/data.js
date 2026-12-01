let cachedCatalog = null;

export async function getCatalog() {
  if (cachedCatalog) return cachedCatalog;

  try {
    const response = await fetch('./data/catalog.json', { cache: 'no-store' });
    if (!response.ok) throw new Error('No se pudo cargar el catálogo');
    const data = await response.json();
    cachedCatalog = Array.isArray(data) ? data : [];
    return cachedCatalog;
  } catch (error) {
    console.error('Error cargando catalog.json:', error);
    return [];
  }
}

export async function getProductBySlug(slug) {
  const catalog = await getCatalog();
  return catalog.find((item) => item.slug === slug) || null;
}