"use client";

import { useState } from "react";
import { useAuth } from "@/context/auth";
import { useRouter } from "next/navigation";
const Login = () => {
    const [username,setUsername]=useState<string>('');
    const [password,setPassword]=useState<string>('');
    const {login}=useAuth();
    const handlelogin = async (): Promise<void> => {

  await login(username, password);

};
const router =useRouter()

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-gray-900 to-black px-4">
      <div className="w-full max-w-md bg-white/95 backdrop-blur rounded-2xl shadow-2xl p-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Welcome Back</h1>
          <p className="text-gray-500 text-sm mt-2">Sign in to your account</p>
        </div>

        <div className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Username
            </label>
            <input
              type="text"
              placeholder="Enter your username"
              value={username}
              className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm 
                         focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                         onChange={(e:React.ChangeEvent<HTMLInputElement>)=>setUsername(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm 
                         focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                         onChange={(e:React.ChangeEvent<HTMLInputElement>)=>{setPassword(e.target.value)}}
            />
          </div>

          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2">
              <input type="checkbox" className="rounded border-gray-300" />
              <span className="text-gray-600">Remember me</span>
            </label>

            <a href="#" className="text-indigo-600 hover:underline">
              Forgot password?
            </a>
          </div>

          <button
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white 
                       font-medium py-2.5 rounded-lg transition duration-200"
           onClick={() => handlelogin()}

          >
            Sign In
          </button>
        </div>

        <p className="text-center text-sm text-gray-600 mt-6">
          Don’t have an account?
          <a
            href="#"
            className="text-indigo-600 font-medium hover:underline ml-1"
            onClick={()=>router.push('/signup')}
          >
            Sign up
          </a>
        </p>
      </div>
    </div>
  );
};

export default Login;
