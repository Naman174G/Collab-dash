import React from 'react';
import ReactDOM from 'react-dom';
import { useForm } from 'react-hook-form';
import { useDispatch } from 'react-redux';
import { addProject } from '../features/projectSlice';
import { X } from 'lucide-react';
import toast from 'react-hot-toast'; // Import karo

const onSubmit = (data) => {
  dispatch(addProject({ id: Date.now(), ...data, progress: 10 }));
  toast.success('Project added successfully! 🔥'); // Notification dikhao
  reset();
  onClose();
};

const AddProjectModal = ({ isOpen, onClose }) => {
  const dispatch = useDispatch();
  const { register, handleSubmit, reset } = useForm();

  if (!isOpen) return null;

  const onSubmit = (data) => {
    dispatch(addProject({ id: Date.now(), ...data, status: "In Progress" }));
    reset();
    onClose();
  };

  return ReactDOM.createPortal(
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white w-full max-w-md rounded-2xl p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold">New Project</h2>
          <button onClick={onClose}><X /></button>
        </div>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <input {...register("title")} placeholder="Title" className="w-full p-3 border rounded-xl" required />
          <input {...register("budget")} placeholder="Budget" className="w-full p-3 border rounded-xl" required />
          <button type="submit" className="w-full bg-indigo-600 text-white py-3 rounded-xl font-bold">Add</button>
        </form>
      </div>
    </div>,
    document.body
  );
};
export default AddProjectModal;