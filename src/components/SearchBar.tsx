
interface Props {
  search: string;
  setSearch: (s: string) => void;
}

export default function SearchBar({ search, setSearch }: Props) {
  return (
    <input
      type="text"
      className="search-input"
      placeholder="Search by name or specialization..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
    />
  );
}

