

export const fetchItemsQuery = async (search: string, signal?: AbortSignal) => {
  const response = await fetch(`http://localhost:3000/api/items?search=${search}`, {
    signal,
  });

  const data = await response.json();
  if (!response.ok) throw new Error(data.message || 'Error fetching items');

  return data;
}