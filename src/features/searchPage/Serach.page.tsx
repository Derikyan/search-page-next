import SearchPageClient from "./components/SearchPageClient";

import { fetchItemsQuery } from "./utils/itemsApi";

type Props = {
  searchParams: { [key: string]: string | string[] | undefined };
};

const SearchPage = async ({ searchParams }: Props) => {
  const params = await searchParams;
  const search = typeof params.search === 'string' ? params.search : '';

  const ItemsData = {
    items: [],
    error: '',
  }
  
  try {
    const data = await fetchItemsQuery(search);

    ItemsData.items = data;
  } catch (err) {
    ItemsData.error = err instanceof Error ? err.message : "Something went wrong";
  }

  return (
    <SearchPageClient
      initialItems={ItemsData.items}
      initialError={ItemsData.error}
      initialSearch={search}
    />
  )
}

export default SearchPage