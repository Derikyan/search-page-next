import { useState, type FC } from 'react';
import Input from '@/shared/ui/Input';

type SearchBarProps = {
  search: string;
  updateSearchDebounce: (value: string) => void;
}

const SearchBar: FC<SearchBarProps> = ({ search, updateSearchDebounce }) => {
  const [localSearch, setLocalSearch] = useState(search);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value } = e.target;

    setLocalSearch(value);
    updateSearchDebounce(value);
  }

  return (
    <Input
      type="text"
      placeholder="Search..."
      value={ localSearch }
      onChange={ handleChange }
    />
  )
}

export default SearchBar