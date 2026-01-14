import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from './sidebar';
import Header from './Header';

const MainLayout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-content_bg dark:bg-bg_dark_1">
      {/* Sidebar - flush left, full height */}
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Header - positioned after sidebar */}
      <Header onMenuClick={() => setSidebarOpen(true)} />

      {/* Main content - gray bg area with individual cards */}
      <main className="lg:ml-[200px] pt-16 h-screen overflow-hidden">
        <div className="h-full overflow-y-auto custom-scrollbar w-full">
          {children || <Outlet />}
        </div>
      </main>
    </div>
  );
};

export default MainLayout;
