export const Topbar = () => {
  return (
    <header className="h-16 w-full bg-white flex justify-between items-center px-6 shadow sticky top-0 z-50">
      <div className="text-lg font-semibold">Dashboard</div>
      <div className="flex items-center gap-4">
        <span className="font-medium">Admin</span>
        <button className="p-2 rounded hover:bg-gray-200">
          ⚙️
        </button>
      </div>
    </header>
  );
};
