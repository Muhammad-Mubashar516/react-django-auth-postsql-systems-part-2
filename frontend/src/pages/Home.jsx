import { useContext } from "react";
import AuthContext from "../context/AuthContext";

export default function Home() {
  const { user } = useContext(AuthContext);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Welcome to React + Django Auth</h1>
      {user ? (
          <h3 style={{color: "green"}}>You are Logged In! 🎉</h3>
      ) : (
          <h3 style={{color: "red"}}>Please Login to Continue.</h3>
      )}
    </div>
  );
}