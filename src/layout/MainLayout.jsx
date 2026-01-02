import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../features/authSlice'; // Logout action import karo
import { useNavigate } from 'react-router-dom';
import { LayoutDashboard, Folder, LogOut, Users } from 'lucide-react';

const MainLayout = ({ children }) => {
  const { user } = useSelector((state) => state.auth); // Redux se user nikalo
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-white flex flex-col flex-shrink-0">
        <div className="p-6 text-2xl font-bold text-indigo-400 border-b border-slate-800">CollabDash</div>
        <nav className="flex-1 p-4 space-y-2 text-sm font-medium">
          <div className="flex items-center gap-3 p-3 bg-indigo-600 rounded-xl text-white cursor-pointer"><LayoutDashboard size={18}/> Dashboard</div>
          <div className="flex items-center gap-3 p-3 text-slate-400 hover:bg-slate-800 rounded-xl transition cursor-pointer"><Folder size={18}/> Projects</div>
        </nav>

        {/* User & Logout Section */}
        <div className="p-4 border-t border-slate-800 space-y-4">
          <div className="flex items-center gap-3 px-2">
            <div className="w-8 h-8 bg-indigo-500 rounded-full flex items-center justify-center font-bold text-xs">NS</div>
            <div className="overflow-hidden">
              <p className="text-sm font-bold truncate">{user?.name || "User"}</p>
              <p className="text-[10px] text-slate-500 uppercase tracking-tighter">Freelancer</p>
            </div>
          </div>
          <button 
            onClick={handleLogout}
            className="w-full flex items-center gap-3 p-3 text-red-400 hover:bg-red-500/10 rounded-xl transition-all font-bold"
          >
            <LogOut size={18} /> Logout
          </button>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-white border-b flex items-center px-8 justify-between">
          <h2 className="text-xl font-bold text-slate-800">Dashboard</h2>
        </header>
        <main className="flex-1 overflow-y-auto p-8">{children}</main>
      </div>
    </div>
  );
};

export default MainLayout;