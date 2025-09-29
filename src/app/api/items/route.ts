import { NextResponse } from "next/server";

type Item = {
  id: number;
  title: string;
};

const mockItems: Item[] = [
  { "id": 1, "title": "Sunset Journey" },
  { "id": 2, "title": "Crystal Lake" },
  { "id": 3, "title": "Golden Horizon" },
  { "id": 4, "title": "Silent Echo" },
  { "id": 5, "title": "Hidden Path" },
  { "id": 6, "title": "Frost Valley" },
  { "id": 7, "title": "Iron Gate" },
  { "id": 8, "title": "Storm Breaker" },
  { "id": 9, "title": "Velvet Sky" },
  { "id": 10, "title": "Whispering Woods" },
  { "id": 11, "title": "Shadow Peak" },
  { "id": 12, "title": "Silver Flame" },
  { "id": 13, "title": "Ancient River" },
  { "id": 14, "title": "Emerald Dawn" },
  { "id": 15, "title": "Falling Star" },
  { "id": 16, "title": "Wild Bloom" },
  { "id": 17, "title": "Silent Harbor" },
  { "id": 18, "title": "Iron Storm" },
  { "id": 19, "title": "Crystal Tower" },
  { "id": 20, "title": "Rising Ember" },
  { "id": 21, "title": "Twilight Road" },
  { "id": 22, "title": "Frozen Peak" },
  { "id": 23, "title": "Echo Valley" },
  { "id": 24, "title": "Golden River" },
  { "id": 25, "title": "Silent Flame" }
]

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);

  const search = searchParams.get("search");

  const filtered = search
    ? mockItems.filter((item) =>
        item.title.toLowerCase().includes(search.toLowerCase())
      )
    : mockItems;

  return NextResponse.json(filtered);
}