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
    <div className="w-72 border-r border-white/10 bg-[#181B20]">
      <div className="border-b border-white/10 p-6">
        <h2 className="text-xl font-black tracking-wide">
          Cadence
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
                  ? "bg-amber-500 text-black shadow-[0_0_20px_rgba(245,158,11,.25)]"
                    : "text-slate-300 hover:bg-white/5 hover:text-white"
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