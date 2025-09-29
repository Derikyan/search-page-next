import { useRef, useState } from "react";
import { useRouter } from "next/navigation";

import { getSearchParamValue } from "../utils/searchParams";

export const useDebounceSearch = (initialSearch: string) => {
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const router = useRouter();

  const [search, setSearch] = useState(initialSearch);

  const updateSearch = (value: string) => {
    if (search === value) return;

    setSearch(value);

    const newParams = getSearchParamValue(value);

    router.replace(newParams);
  }

  const updateSearchDebounce = (value: string) => {
    if (timer.current) {
      clearTimeout(timer.current);
    }

    timer.current = setTimeout(() => {
      updateSearch(value);
    }, 500);
  }

  return {
    search,
    updateSearchDebounce,
  };
}