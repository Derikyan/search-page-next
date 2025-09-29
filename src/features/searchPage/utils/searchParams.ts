

export const getSearchParamValue = (search: string) => {
  const params = new URLSearchParams(window.location.search);

  if (search) {
    params.set("search", search);
  } else {
    params.delete("search");
  }

  const qs = params.toString();
  const newUrl = window.location.pathname + (qs ? `?${qs}` : "");

  return newUrl;
}