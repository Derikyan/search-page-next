import { useEffect, useRef, useState } from "react";

import { fetchItemsQuery } from "../utils/itemsApi";
import { ItemData } from "../utils/types";

type getItems = {
  search: string;
  initialItems: ItemData[];
  initialError: string;
}

export const useGetItems = ({ search, initialItems, initialError }: getItems) => {
  const isFirstMount = useRef(true);

  const [items, setItems] = useState<ItemData[]>(initialItems);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>(initialError);

  useEffect(() => {
    if (isFirstMount.current) {
      isFirstMount.current = false;
      return;
    }

    const controller = new AbortController();


    fetchItems(search, controller.signal);

    return () => controller.abort();
  }, [search]);


  const fetchItems = async (search: string, signal: AbortSignal) => {
    setLoading(true);
    setError('');

    try {
      const data = await fetchItemsQuery(search, signal);

      setItems(data);
      setLoading(false);
    } catch (err) {
      if (err instanceof DOMException && err.name === "AbortError") return;
      
      const errorMessage = err instanceof Error ? err.message : "Something went wrong";

      setError(errorMessage);
      setLoading(false);
    }
  }

  return {
    items,
    loading,
    error
  };
}