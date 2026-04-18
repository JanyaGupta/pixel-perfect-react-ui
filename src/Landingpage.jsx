import React from 'react'
import { useNavigate } from 'react-router-dom';

const Landingpage = () => {
    const navigate = useNavigate();
  return (
    <div className="mobile">
      <h2>Welcome to PopX</h2>

      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>

      <button className="primary" onClick={() => navigate("/Signup")}>
        Create Account
      </button>

      <button className="secondary" onClick={() => navigate("/Login")}>
        Already Registered? Login
      </button>
    </div>
  );
  
}

export default Landingpage
