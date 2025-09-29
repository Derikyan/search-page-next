'use client'
import { FC } from "react";

import SearchBar from "./SearchBar"
import ItemsList from "../ui/ItemsList";
import Layout from "../ui/Layout"

import { useDebounceSearch } from "../hooks/useDebounceSearch";
import { useGetItems } from "../hooks/useGetItems";
import { ItemData } from "../utils/types";

type SearchPageClientProps = {
  initialItems: ItemData[];
  initialError: string;
  initialSearch: string;
}

const SearchPageClient: FC<SearchPageClientProps> = ({ initialItems, initialError, initialSearch }) => {
  const { search, updateSearchDebounce } = useDebounceSearch(initialSearch);
  const { items, loading, error } = useGetItems({ search, initialItems, initialError });

  return (
    <Layout
      searchBar={
        <SearchBar
          search={search}
          updateSearchDebounce={updateSearchDebounce}
        />
      }
    >
      <ItemsList
        items={items}
        loading={loading}
        error={error}
        isEmpty={items.length === 0}
      />
    </Layout>
  )
}

export default SearchPageClient