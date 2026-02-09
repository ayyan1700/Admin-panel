import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { AlertCircle, User, Mail, Lock, CheckCircle2 } from 'lucide-react';
import api from '../lib/axios';

const signupSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid business email"),
  password: z.string().min(6, "Security requires at least 6 characters"),
  confirmPassword: z.string()
}).refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
});

export default function Signup() {
  const navigate = useNavigate();
  const [error, setError] = useState('');
  
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(signupSchema),
  });

  const onSubmit = async (data) => {
    setError('');
    try {
      await api.post('/auth/signup', {
          name: data.name,
          email: data.email,
          password: data.password,
      });
      navigate('/login');
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || 'We could not create your account. Please try again.');
    }
  };

  return (
    <div className="w-full max-w-md mx-auto">
        <div className="mb-10">
            <h2 className="text-3xl font-black tracking-tight text-slate-900 mb-2">
                Join the <span className="text-indigo-600">Bazaar</span>
            </h2>
            <p className="text-slate-500 font-medium">Create your account to start collecting heritage pieces.</p>
        </div>
        
        {error && (
            <div className="flex items-center gap-3 bg-rose-50 border border-rose-100 text-rose-600 p-4 rounded-xl mb-6 text-sm animate-in fade-in slide-in-from-top-2">
                <AlertCircle size={18} />
                <p className="font-semibold">{error}</p>
            </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            {/* Full Name */}
            <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-widest text-slate-500 ml-1">Full Name</label>
                <div className="relative group">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors" size={18} />
                    <Input 
                        {...register('name')} 
                        placeholder="e.g. Zain Malik" 
                        className={`pl-10 h-12 rounded-xl bg-slate-50/50 border-slate-200 focus:bg-white transition-all ${errors.name ? "border-rose-500 focus-visible:ring-rose-500" : "focus-visible:ring-indigo-500"}`}
                    />
                </div>
                {errors.name && (
                    <p className="text-[11px] font-bold text-rose-500 flex items-center gap-1 ml-1 mt-1">
                        <AlertCircle size={12} /> {errors.name.message}
                    </p>
                )}
            </div>

            {/* Email */}
            <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-widest text-slate-500 ml-1">Email Address</label>
                <div className="relative group">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors" size={18} />
                    <Input 
                        {...register('email')} 
                        placeholder="name@company.com" 
                        className={`pl-10 h-12 rounded-xl bg-slate-50/50 border-slate-200 focus:bg-white transition-all ${errors.email ? "border-rose-500 focus-visible:ring-rose-500" : "focus-visible:ring-indigo-500"}`}
                    />
                </div>
                {errors.email && (
                    <p className="text-[11px] font-bold text-rose-500 flex items-center gap-1 ml-1 mt-1">
                        <AlertCircle size={12} /> {errors.email.message}
                    </p>
                )}
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Password */}
                <div className="space-y-1.5">
                    <label className="text-xs font-bold uppercase tracking-widest text-slate-500 ml-1">Password</label>
                    <div className="relative group">
                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors" size={18} />
                        <Input 
                            type="password" 
                            {...register('password')} 
                            placeholder="••••••••" 
                            className={`pl-10 h-12 rounded-xl bg-slate-50/50 border-slate-200 focus:bg-white transition-all ${errors.password ? "border-rose-500 focus-visible:ring-rose-500" : "focus-visible:ring-indigo-500"}`}
                        />
                    </div>
                </div>

                {/* Confirm Password */}
                <div className="space-y-1.5">
                    <label className="text-xs font-bold uppercase tracking-widest text-slate-500 ml-1">Confirm</label>
                    <div className="relative group">
                        <CheckCircle2 className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors" size={18} />
                        <Input 
                            type="password" 
                            {...register('confirmPassword')} 
                            placeholder="••••••••" 
                            className={`pl-10 h-12 rounded-xl bg-slate-50/50 border-slate-200 focus:bg-white transition-all ${errors.confirmPassword ? "border-rose-500 focus-visible:ring-rose-500" : "focus-visible:ring-indigo-500"}`}
                        />
                    </div>
                </div>
            </div>

            {/* Error messaging for passwords below the grid */}
            {(errors.password || errors.confirmPassword) && (
                <div className="space-y-1">
                    {errors.password && <p className="text-[11px] font-bold text-rose-500 flex items-center gap-1 ml-1"><AlertCircle size={12} /> {errors.password.message}</p>}
                    {errors.confirmPassword && <p className="text-[11px] font-bold text-rose-500 flex items-center gap-1 ml-1"><AlertCircle size={12} /> {errors.confirmPassword.message}</p>}
                </div>
            )}

            <div className="pt-2">
                <Button 
                    type="submit" 
                    className="w-full h-12 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold shadow-lg shadow-slate-200 transition-all active:scale-[0.98]" 
                    disabled={isSubmitting}
                >
                    {isSubmitting ? (
                        <span className="flex items-center gap-2">
                            <span className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            Establishing Secure Connection...
                        </span>
                    ) : "Create Account"}
                </Button>
            </div>
            
            <p className="text-[10px] text-center text-slate-400 mt-4 leading-relaxed px-6">
                By clicking "Create Account", you agree to our 
                <span className="text-indigo-600 cursor-pointer hover:underline mx-1">Terms of Service</span> 
                and 
                <span className="text-indigo-600 cursor-pointer hover:underline ml-1">Privacy Policy</span>.
            </p>
        </form>

        <div className="mt-8 pt-8 border-t border-slate-100 text-center">
            <span className="text-sm font-medium text-slate-500">Already a member of Bazaar? </span>
            <Link to="/login" className="text-sm font-bold text-indigo-600 hover:text-indigo-700 hover:underline transition-colors">
                Sign In
            </Link>
        </div>
    </div>
  );
}