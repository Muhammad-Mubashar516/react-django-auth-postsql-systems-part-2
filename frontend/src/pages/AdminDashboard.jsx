import { useEffect, useState, useContext } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import AuthContext from "../context/AuthContext";

const AdminDashboard = () => {
  const { user, authTokens } = useContext(AuthContext);
  const [usersList, setUsersList] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    // 1. Security Check
    if (!user || !user.isAdmin) {
      alert("⛔ Access Denied! Admins Only.");
      navigate("/");
      return;
    }

    // 2. Fetch Data
    const fetchData = async () => {
      try {
        const res = await axios.get("http://127.0.0.1:8000/api/admin/users/", {
          headers: { Authorization: `JWT ${authTokens.access}` }
        });
        setUsersList(res.data);
      } catch (err) {
        alert("Error fetching data");
      }
    };
    fetchData();

  }, [user, authTokens, navigate]);

  return (
    <div style={{ padding: "40px" }}>
      <h1 style={{ color: "red", textAlign: "center" }}>🛡️ Super Admin Dashboard</h1>
      
      <table border="1" style={{ width: "100%", marginTop: "20px", borderCollapse: "collapse", textAlign: "center" }}>
        <thead style={{ background: "#333", color: "white" }}>
          <tr>
            <th style={{padding:"10px"}}>ID</th>
            <th style={{padding:"10px"}}>Username</th>
            <th style={{padding:"10px"}}>Email</th>
            <th style={{padding:"10px"}}>Age</th>
            <th style={{padding:"10px"}}>Gender</th>
            <th style={{padding:"10px"}}>Role</th>
          </tr>
        </thead>
        <tbody>
          {usersList.map((u) => (
            <tr key={u.id} style={{ borderBottom: "1px solid #ddd" }}>
              <td style={{padding:"10px"}}>{u.id}</td>
              <td style={{padding:"10px", fontWeight:"bold"}}>{u.username}</td>
              <td style={{padding:"10px", color:"blue"}}>{u.email}</td>
              <td style={{padding:"10px"}}>{u.age || "-"}</td>
              <td style={{padding:"10px"}}>{u.gender || "-"}</td>
              <td style={{padding:"10px"}}>
                {u.is_superuser ? "👑 Admin" : "User"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminDashboard;