interface Props {
  sort: "newest" | "oldest";
  setSort: (value: "newest" | "oldest") => void;
}

function SortControl({ sort, setSort }: Props) {
  return (
    <select
      value={sort}
      onChange={(e) => setSort(e.target.value as "newest" | "oldest")}
    >
      <option value="newest">Newest First</option>
      <option value="oldest">Oldest First</option>
    </select>
  );
}

export default SortControl;