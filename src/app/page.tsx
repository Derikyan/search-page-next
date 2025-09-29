import SearchPage from "@/features/searchPage/Serach.page";

type Props = {
  searchParams: { [key: string]: string | string[] | undefined };
};

export default async function SearchPageWrapper({ searchParams }: Props) {

  return (
    <SearchPage searchParams={searchParams} />
  );
}
