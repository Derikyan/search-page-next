import { type FC } from 'react';
import Item from './Item';
import { ItemData } from '../utils/types';

type ItemsListProps = {
  items: ItemData[];
  loading: boolean;
  isEmpty: boolean;
  error: string | null;
};

const ItemsList: FC<ItemsListProps> = ({ items, loading, isEmpty, error }) => {
  if (loading) {
    return (
      <div className="fixed inset-0 flex items-center justify-center z-50">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-white border-t-transparent"></div>
      </div>
    );
  }

  if (error) {
    return <p className="text-red-500 font-bold">Error: {error}</p>;
  }

  if (isEmpty) {
    return <p>No items found</p>;
  }

  return (
    <div>
      {items.map((item) => (
        <Item key={item.id} title={item.title} />
      ))}
    </div>
  );
};

export default ItemsList;
