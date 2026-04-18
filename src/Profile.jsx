import React from 'react'
import { useNavigate } from 'react-router-dom';

const Profile = () => {
  const navigate = useNavigate();
  return (
    <div className="mobile">
      <div>
        <button className="backnavigate" onClick={() => navigate("/")}>
          back
        </button>
      </div>
      <h2>Account Settings</h2>

      <div className="profile-card">
        <img
          className="avatar"
          src="https://randomuser.me/api/portraits/women/44.jpg"
          alt="profile"
        />

        <div>
          <h4>Marry Doe</h4>
          <p>Marry@gmail.com</p>
        </div>
      </div>

      <p style={{ marginTop: "20px" }}>
        Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy
        Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat.
      </p>
    </div>
  );

}

export default Profile
