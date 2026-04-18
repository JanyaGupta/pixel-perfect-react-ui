import {React , useState} from 'react'
import { useNavigate } from 'react-router-dom';

const Signup = () => {
   const navigate = useNavigate();
  const [data, setData] = useState({
    name: "",
    phone: "",
    email: "",
    password: "",
    company: "",
    agency: "yes",
  });
  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };
  console.log(data);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!data.name || !data.email) {
      alert("required missing fields");
      return;
    }
    navigate("/Profile");
  };

  return (
    <>
      <div className="mobile">
        <h2>Create your PopX account</h2>

        <input name="name" placeholder="Full Name" onChange={handleChange} />

        <input
          name="phone"
          placeholder="Phone number"
          onChange={handleChange}
        />

        <input
          name="email"
          placeholder="Email address"
          onChange={handleChange}
        />

        <input
          name="password"
          type="password"
          placeholder="Password"
          onChange={handleChange}
        />

        <input
          name="company"
          placeholder="Company name"
          onChange={handleChange}
        />

        <p>Are you an Agency?</p>

        <label>
          <input
            type="radio"
            name="agency"
            value="yes"
            onChange={handleChange}
            defaultChecked
          />
          Yes
        </label>

        <label>
          <input
            type="radio"
            name="agency"
            value="no"
            onChange={handleChange}
          />
          No
        </label>

        <button className="primary" onClick={handleSubmit}>
          Create Account
        </button>
      </div>
    </>
  );

}

export default Signup
