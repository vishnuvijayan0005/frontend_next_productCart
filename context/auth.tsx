"use client";

import api from "@/app/utils/baseUrl";
import { createContext, useState, ReactNode, useContext } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

type AuthContextType = {
  login: (username: string, password: string) => void;
  user: string | null;
  logout:()=>void;
};

const AuthContext = createContext<AuthContextType | null>(null);

type AuthProviderProps = {
  children: ReactNode;
};


const AuthProvider = ({ children }: AuthProviderProps) => {
    const router =useRouter();
  const [user, setUser] = useState<string | null>(null);

  const login = async (username: string, password: string): Promise<void> => {
    const result = await api.post("/login", { email: username, password });
    const userrole = result.data.user.role;
    const usertoken = result.data.token;

    if (usertoken) {
      localStorage.setItem("usertoken", usertoken);
      localStorage.setItem("userrole", userrole);
      setUser(username);
      toast.success(result.data.message,{position: "top-right",});
      router.push("/home")
    } else {
      console.log(result.data.message);
    }
  };
 const logout = async () => {
  try {
    setUser(null);
    localStorage.removeItem("usertoken");
    localStorage.removeItem("userrole");

    toast.success("Logout Successfully", {
      position: "top-right",
    });

    router.push("/login");
  } catch (error) {
    toast.error("Something went wrong", {
      position: "top-right",
    });
  }
};


  return (
    <AuthContext.Provider value={{ user, login ,logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
};


export default AuthProvider;
