import React from "react";
import "./styles.css";

const Login = ({ onLogin }) => {
  return (
    <div className="login-page">

      <div className="login-header">
        <h2>WORKER LOGIN</h2>
      </div>

      <div className="login-box">
        <input placeholder="WORKER ID" />
        <input placeholder="PASSWORD" type="password" />

        <button onClick={onLogin}>LOGIN</button>
      </div>

      <div className="login-image">
        <img
          src="https://cdn-icons-png.flaticon.com/512/1532/1532876.png"
          alt="waste"
        />
      </div>

    </div>
  );
};

export default Login;