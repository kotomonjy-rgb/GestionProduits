import { useState } from "react";
import { Outlet } from "react-router-dom";
import Header from "../components/Header";
import Sidebar from "../components/Sidebar";

interface LayoutProps {
    onLogout: () => void;
}
export default function Layout({ onLogout }: LayoutProps) {
  
  const [isOpen, setIsOpen] = useState(true);
  
  return (
    <div className="h-screen flex flex-col bg-gray-100">

      <Header 
        onMenuClick={() => setIsOpen(!isOpen)}
        onLogout={onLogout}
      />

      <div className="flex flex-1 overflow-hidden">

        <Sidebar isOpen={isOpen} />

        <main className="flex-1 p-6 overflow-auto">
          <Outlet />
        </main>

      </div>
    </div>
  );
}