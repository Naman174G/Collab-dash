import React from 'react';
import { useDispatch } from 'react-redux';
import { login } from '../features/authSlice';
import { useNavigate } from 'react-router-dom';

const LoginPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogin = () => {
    dispatch(login());
    navigate('/'); // Login hote hi dashboard pe bhejo
  };

  return (
    <div className="h-screen flex items-center justify-center bg-slate-900 px-4">
      <div className="bg-white p-10 rounded-[2.5rem] shadow-2xl w-full max-w-md text-center">
        <div className="w-16 h-16 bg-indigo-600 rounded-2xl mx-auto mb-6 flex items-center justify-center text-white text-3xl font-black shadow-lg shadow-indigo-200">
          C
        </div>
        <h1 className="text-4xl font-black text-slate-900 mb-2">CollabDash</h1>
        <p className="text-slate-500 mb-8 font-medium">Freelance Management Made Easy</p>
        
        <div className="space-y-4">
            <button 
              onClick={handleLogin}
              className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-bold text-lg hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100 transform active:scale-95"
            >
              Sign In to Dashboard
            </button>
            <p className="text-xs text-slate-400">Click to enter as a Demo User</p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;