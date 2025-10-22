import React, { createContext, useContext, useState, useEffect } from 'react';
import { refresh } from '../utils/user';
import { useUserStore } from '../store/globaleState';


const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }) => {
    const[Loading , setLoading] = useState(true)
  const {  setAuth} = useUserStore()

  useEffect(() => {
    // On mount, check token validity with server
    async function checkAuth() {
      try {

        const res = await validate()
        setAuth()
      } catch {
        console.log('err in lojd')
      } finally {
        setLoading(false);
      }
    }
    checkAuth();
  }, []);

  return (
    <AuthContext.Provider value={{ isAuthenticated, isLoading, userRole, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};