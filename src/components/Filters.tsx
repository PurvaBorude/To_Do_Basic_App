interface Props {
  filter: "all" | "pending" | "completed";
  setFilter: (value: "all" | "pending" | "completed") => void;
}

function Filters({ filter, setFilter }: Props) {
  return (
    <div>
      <button
        onClick={() => setFilter("all")}
        disabled={filter === "all"}
      >
        All
      </button>

      <button
        onClick={() => setFilter("pending")}
        disabled={filter === "pending"}
      >
        Pending
      </button>

      <button
        onClick={() => setFilter("completed")}
        disabled={filter === "completed"}
      >
        Completed
      </button>
    </div>
  );
}

export default Filters;