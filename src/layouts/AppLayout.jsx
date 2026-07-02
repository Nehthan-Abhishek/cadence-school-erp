import Sidebar from "../components/layout/Sidebar";
import Topbar from "../components/layout/Topbar";

function AppLayout({ children }) {
  return (
    <div className="flex h-screen overflow-hidden bg-slate-950">

      <Sidebar />

      <div className="flex flex-1 flex-col overflow-hidden">

        <Topbar />

        <main
          className="
            flex-1
            overflow-y-auto
            bg-slate-950
            p-8
          "
        >
          {children}
        </main>

      </div>

    </div>
  );
}

export default AppLayout;