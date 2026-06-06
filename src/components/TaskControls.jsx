import SearchBar from "./SearchBar";
import Filters from "./Filters";
import PriorityFilter from "./PriorityFilter";
import SortTasks from "./SortTasks";

export default function TaskControls({
  searchTerm,
  setSearchTerm,
  activeFilter,
  setActiveFilter,
  priorityFilter,
  setPriorityFilter,
  sortBy,
  setSortBy,
}) {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 mb-8">

      <SearchBar value={searchTerm} onChange={setSearchTerm} />

      <Filters
        activeFilter={activeFilter}
        setActiveFilter={setActiveFilter}
      />

      <PriorityFilter
        priorityFilter={priorityFilter}
        setPriorityFilter={setPriorityFilter}
      />

      <SortTasks sortBy={sortBy} setSortBy={setSortBy} />
    </div>
  );
}