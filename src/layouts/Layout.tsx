import { useState } from "react";
import { Outlet } from "react-router-dom";
import Header from "./Header";
import Sidebar from "./Sidebar";

export interface LayoutContextType {
    filterType: string;
    setFilterType: (value: string) => void;
}

export default function Layout() {  

  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [filterType, setFilterType] = useState("0");

  const toggleSidebar = () => {
        setSidebarOpen(prev => !prev);
    };

  return (
    <div className="h-screen flex flex-col bg-gray-100">

      <Header
          tcaType={filterType}
          onFilterTypeChange={setFilterType}
      />

      <div className="flex flex-1 overflow-hidden">

         <Sidebar
                isOpen={sidebarOpen}
                onToggle={toggleSidebar}
            />
            
        <main className="flex-1 p-6 overflow-auto">          
          <Outlet context={{
                        filterType,
                        setFilterType
                    }} />
        </main>

      </div>
    </div>
  );
}