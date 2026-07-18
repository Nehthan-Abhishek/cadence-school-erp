import { NavLink } from "react-router-dom";

function Sidebar() {
  const menuItems = [
    {
      name: "Dashboard",
      path: "/dashboard",
    },
    {
      name: "Teachers",
      path: "/teachers",
    },
    {
      name: "Subjects",
      path: "/subjects",
    },
    {
      name: "Classes",
      path: "/classes",
    },
    {
      name: "School Settings",
      path: "/settings",
    },
  ];

  return (
    <div className="w-72 border-r border-slate-800 bg-slate-900">
      <div className="border-b border-slate-800 p-6">
        <h2 className="text-xl font-bold">
          Smart School
        </h2>
      </div>

      <div className="p-4">
        {menuItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) =>
              `
              block
              mb-2
              rounded-xl
              px-4
              py-3
              transition-all
              ${
                isActive
                  ? "bg-blue-600 text-white"
                  : "hover:bg-slate-800"
              }
            `
            }
          >
            {item.name}
          </NavLink>
        ))}
      </div>
    </div>
  );
}

export default Sidebar;