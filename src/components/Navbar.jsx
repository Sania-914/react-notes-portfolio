
function Navbar({ search, setSearch, darkMode, setDarkMode }) {
  return (
    <div className="bg-yellow-400 dark:bg-gray-800 p-4 shadow-md flex justify-between items-center">
      <h1 className="text-2xl font-bold dark:text-white">Notes App</h1>

      <div className="flex items-center gap-4">
        <input
          type="text"
          placeholder="Search notes..."
          className="p-2 rounded-md outline-none w-64"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="px-3 py-1 rounded-md bg-gray-700 text-white dark:bg-yellow-400 dark:text-black"
        >
          {darkMode ? "Light" : "Dark"}
        </button>
      </div>
    </div>
  );
}

export default Navbar;