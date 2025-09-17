import { NavLink } from 'react-router-dom';

export const Sidebar = () => {
  const links = [
    { name: 'Dashboard', path: '/' },
    { name: 'Inventory', path: '/inventory' },
    { name: 'Orders', path: '/orders' },
    { name: 'Billing', path: '/billing' },
    { name: 'HR', path: '/hr' },
    { name: 'Reports', path: '/reports' },
  ];

  return (
    <aside className="w-56 h-screen bg-gray-800 text-white flex flex-col p-4">
      <div className="text-2xl font-bold mb-8">POS System</div>
      <nav className="flex flex-col gap-2">
        {links.map((link) => (
          <NavLink
            key={link.name}
            to={link.path}
            className={({ isActive }) =>
              `px-4 py-2 rounded transition-colors duration-200 ${
                isActive 
                  ? 'bg-gray-700 text-gray-100 border-l-4 border-cyan-400' 
                  : 'text-gray-300 hover:bg-gray-700 hover:text-white'
              }`
            }
          >
            {link.name}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};
