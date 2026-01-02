import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { deleteProject } from '../features/projectSlice';
import MainLayout from '../layout/MainLayout';
import AddProjectModal from '../components/AddProjectModal';
import { Plus, Trash2, Search, Briefcase, CheckCircle, Clock } from 'lucide-react';
import toast from 'react-hot-toast'; // Import karo

// Delete button ke onClick par:
<button 
  onClick={() => {
    dispatch(deleteProject(project.id));
    toast.error('Project deleted!'); // Notification dikhao
  }}
>
  <Trash2 size={18} />
</button>

const DashboardPage = () => {
  const projects = useSelector((state) => state.projects.items);
  const dispatch = useDispatch();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  // Search Logic
  const filteredProjects = projects.filter(p => 
    p.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <MainLayout>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
        <div className="relative w-full max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
          <input 
            type="text" 
            placeholder="Search projects..." 
            className="w-full pl-12 pr-4 py-3 rounded-2xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-indigo-600 text-white px-6 py-3 rounded-2xl font-bold flex items-center gap-2 shadow-lg"
        >
          <Plus size={20} /> New Project
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProjects.map((project) => (
          <div key={project.id} className="bg-white p-6 rounded-[2.5rem] shadow-sm border border-slate-100 relative group">
            <button 
                onClick={() => dispatch(deleteProject(project.id))}
                className="absolute top-6 right-6 text-slate-300 hover:text-red-500 transition-colors"
            >
                <Trash2 size={18} />
            </button>
            <h3 className="text-xl font-bold text-slate-800 mb-1">{project.title}</h3>
            <p className="text-indigo-600 font-extrabold text-sm mb-6">{project.budget}</p>
            <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
              <div className="h-full bg-indigo-600" style={{ width: `${project.progress}%` }}></div>
            </div>
          </div>
        ))}
      </div>

      <AddProjectModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </MainLayout>
  );
};

export default DashboardPage;