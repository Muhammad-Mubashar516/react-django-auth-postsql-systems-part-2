import { useForm } from "react-hook-form";
import api from "../api";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const navigate = useNavigate();

  const onSubmit = async (data) => {
    try {
      // Djoser URL: users/
      await api.post("users/", data);
      alert("Account Created! Please Login.");
      navigate("/login");
    } catch (error) {
      alert("Error: " + JSON.stringify(error.response?.data));
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Signup</h2>
      <form onSubmit={handleSubmit(onSubmit)} style={{ display: "flex", flexDirection: "column", maxWidth: "300px", margin: "auto", gap: "10px" }}>
        
        <input {...register("username", { required: true })} placeholder="Username" />
        <input {...register("email", { required: true })} placeholder="Email" type="email" />
        
        <input {...register("age", { required: true, valueAsNumber: true })} type="number" placeholder="Age" />
        
        <select {...register("gender")}>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
        </select>

        <input {...register("password", { required: true, minLength: 8 })} placeholder="Password" type="password" />
        {errors.password && <span style={{color:"red"}}>Password too short</span>}
        
        <input {...register("re_password", { required: true })} placeholder="Confirm Password" type="password" />

        <button type="submit" style={{ padding: "10px", background: "blue", color: "white" }}>Register</button>
      </form>
    </div>
  );
}