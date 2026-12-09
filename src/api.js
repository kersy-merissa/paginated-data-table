
const BASE = "https://dummyjson.com";

export async function getJSON(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Request failed (${response.status})`);
  }
  return response.json();
}

export const getProductsPage = (page, pageSize) => {
  const skip = (page - 1) * pageSize;
  return getJSON(
    `${BASE}/products?limit=${pageSize}&skip=${skip}&select=title,category,price,rating,stock`
  );
};