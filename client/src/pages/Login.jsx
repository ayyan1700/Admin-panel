import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Mail, Lock, AlertCircle, Loader2, ArrowRight } from 'lucide-react';
import api from '../lib/axios';

const loginSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
  password: z.string().min(6, "Security requires at least 6 characters"),
});

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const [error, setError] = useState('');
  
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(loginSchema),
  });

  const from = location.state?.from?.pathname || "/";

  const onSubmit = async (data) => {
    setError('');
    try {
      await api.post('/auth/login', data);
      navigate(from, { replace: true });
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || 'The credentials provided do not match our records.');
    }
  };

  return (
    <div className="w-full max-w-md mx-auto">
      {/* Header Section */}
      <div className="mb-10 text-center lg:text-left">
        <h2 className="text-4xl font-black tracking-tight text-slate-900 mb-3">
          Welcome <span className="text-indigo-600">Back.</span>
        </h2>
        <p className="text-slate-500 font-medium">
          Enter your details to access your curated collection.
        </p>
      </div>
      
      {/* Error Alert */}
      {error && (
        <div className="flex items-center gap-3 bg-rose-50 border border-rose-100 text-rose-600 p-4 rounded-2xl mb-6 text-sm animate-in fade-in slide-in-from-top-2">
          <AlertCircle size={18} className="shrink-0" />
          <p className="font-semibold">{error}</p>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Email Field */}
        <div className="space-y-2">
          <label className="text-xs font-bold uppercase tracking-[0.15em] text-slate-400 ml-1">
            Email Address
          </label>
          <div className="relative group">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors" size={18} />
            <Input 
              {...register('email')} 
              placeholder="e.g. curator@bazaar.com" 
              className={`pl-12 h-14 rounded-2xl bg-slate-50 border-slate-200 focus:bg-white transition-all duration-300 ${errors.email ? "border-rose-500 focus-visible:ring-rose-500" : "focus-visible:ring-indigo-500"}`}
            />
          </div>
          {errors.email && (
            <p className="text-[11px] font-bold text-rose-500 flex items-center gap-1 ml-1 animate-in fade-in">
              <AlertCircle size={12} /> {errors.email.message}
            </p>
          )}
        </div>
        
        {/* Password Field */}
        <div className="space-y-2">
          <div className="flex justify-between items-center px-1">
            <label className="text-xs font-bold uppercase tracking-[0.15em] text-slate-400">
              Password
            </label>
            <Link to="/forgot-password" size="sm" className="text-xs font-bold text-indigo-600 hover:text-indigo-800 transition-colors underline-offset-4 hover:underline">
              Forgot Password?
            </Link>
          </div>
          <div className="relative group">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors" size={18} />
            <Input 
              type="password" 
              {...register('password')} 
              placeholder="••••••••" 
              className={`pl-12 h-14 rounded-2xl bg-slate-50 border-slate-200 focus:bg-white transition-all duration-300 ${errors.password ? "border-rose-500 focus-visible:ring-rose-500" : "focus-visible:ring-indigo-500"}`}
            />
          </div>
          {errors.password && (
            <p className="text-[11px] font-bold text-rose-500 flex items-center gap-1 ml-1 animate-in fade-in">
              <AlertCircle size={12} /> {errors.password.message}
            </p>
          )}
        </div>

        {/* Action Button */}
        <div className="pt-2">
          <Button 
            type="submit" 
            className="w-full h-14 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-lg shadow-xl shadow-slate-200 transition-all active:scale-[0.98] group" 
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <span className="flex items-center gap-2">
                <Loader2 className="h-5 w-5 animate-spin" />
                Securing Access...
              </span>
            ) : (
              <span className="flex items-center justify-center gap-2">
                Sign In <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </span>
            )}
          </Button>
        </div>
      </form>

      {/* Footer Branding */}
      <div className="mt-10 pt-8 border-t border-slate-100 text-center">
        <span className="text-sm font-medium text-slate-500">New to the heritage collection? </span>
        <Link to="/signup" className="text-sm font-black text-indigo-600 hover:text-indigo-800 transition-colors">
          Create Account
        </Link>
      </div>
    </div>
  );
}