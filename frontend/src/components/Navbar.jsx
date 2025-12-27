import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import AuthContext from "../context/AuthContext";

export default function Navbar() {
  const { user, logoutUser } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logoutUser();
    navigate("/login");
  };

  return (
    <nav style={{ padding: "15px", background: "#333", color: "white", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
      <h2>MasterAuth 🚀</h2>
      <div style={{display:'flex', alignItems:'center', gap:'15px'}}>
        <Link to="/" style={{color:"white", textDecoration:"none"}}>Home</Link>
        
        {user ? (
            <>
                {/* 👇 Admin Button Logic */}
                {user.isAdmin && (
                    <Link to="/admin" style={{background:"red", padding:"5px 10px", borderRadius:"5px", color:"white", textDecoration:"none", fontWeight:"bold"}}>
                        Admin Panel
                    </Link>
                )}

                <span style={{color:"yellow"}}>Hi, {user.username}</span>
                <button onClick={handleLogout} style={{cursor:"pointer", padding:"5px 10px"}}>Logout</button>
            </>
        ) : (
            <>
                <Link to="/login" style={{color:"white", textDecoration:"none"}}>Login</Link>
                <Link to="/register" style={{color:"white", textDecoration:"none"}}>Signup</Link>
            </>
        )}
      </div>
    </nav>
  );
}