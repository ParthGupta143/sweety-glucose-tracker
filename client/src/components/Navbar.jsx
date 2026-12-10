import {NavLink} from 'react-router-dom';
import {useAuth} from '../context/AuthContext';
export default function Navbar(){const {user,logout}=useAuth();return <header className="nav"><NavLink className="brand" to="/">Sweety<span> / glucose journal</span></NavLink><nav><NavLink end to="/">Readings</NavLink><NavLink to="/reports">Reports</NavLink><button className="secondary" onClick={logout}>Log out</button></nav><small className="nav-user">{user?.name}</small></header>;}

