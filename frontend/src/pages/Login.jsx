import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import AuthContext from "../context/AuthContext";

export default function Login() {
  const { register, handleSubmit } = useForm();
  const navigate = useNavigate();
  const { loginUser } = useContext(AuthContext);

  const onSubmit = async (data) => {
    // Data seedha bhej rahe hain (No event object)
    const success = await loginUser(data);
    
    if (success) {
        // Agar admin hai to Dashboard, warna Home
        if (data.email === "kinwo@gmail.com") {
            navigate("/admin");
        } else {
            navigate("/");
        }
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Login</h2>
      <form onSubmit={handleSubmit(onSubmit)} style={{ display: "flex", flexDirection: "column", maxWidth: "300px", margin: "auto", gap: "10px" }}>
        <input {...register("email", { required: true })} placeholder="Email" style={{padding: "8px"}} />
        <input {...register("password", { required: true })} placeholder="Password" type="password" style={{padding: "8px"}} />
        <button type="submit" style={{ padding: "10px", background: "green", color: "white", cursor: "pointer" }}>Login</button>
      </form>
    </div>
  );
}