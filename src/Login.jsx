import {React, useState} from 'react'

const Login = () => {
  const [data, setdata] = useState({
    email: "",
    password: "",
  });
  const handlesubmit = (e) => {
    e.preventDefault();
    if (!data.email || !data.password) {
      alert("no fields");
      return;
    }
    alert("login successfull");
  };
  const handleonchange = (e) => {
    setdata({ ...data, [e.target.name]: e.target.value });
  };
  console.log(data);
  return (
    <div className="mobile">
      <h4> Signin to your popX account</h4>
      <input
        type="text"
        name="email"
        placeholder="email"
        onChange={handleonchange}
      />
      <input
        type="password"
        name="password"
        placeholder="password"
        onChange={handleonchange}
      />
      <button onClick={handlesubmit}> Login </button>
    </div>
  );

}

export default Login
