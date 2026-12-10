import {createContext,useContext,useEffect,useState} from 'react';
import api from '../api/axios';
const AuthContext=createContext(null);
export function AuthProvider({children}){
 const [user,setUser]=useState(null);const [loading,setLoading]=useState(true);
 function logout(){sessionStorage.removeItem('sweety_token');setUser(null);}
 useEffect(()=>{let active=true;const onLogout=()=>setUser(null);window.addEventListener('sweety:logout',onLogout);async function restore(){try{if(sessionStorage.getItem('sweety_token')){const {data}=await api.get('/auth/me');if(active)setUser(data.user);}}catch{if(active)logout();}finally{if(active)setLoading(false);}}restore();return()=>{active=false;window.removeEventListener('sweety:logout',onLogout);};},[]);
 async function login(credentials){const {data}=await api.post('/auth/login',credentials);sessionStorage.setItem('sweety_token',data.token);setUser(data.user);}
 return <AuthContext.Provider value={{user,loading,login,logout}}>{children}</AuthContext.Provider>;
}
export const useAuth=()=>useContext(AuthContext);

