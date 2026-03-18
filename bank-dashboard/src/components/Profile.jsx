import React from 'react';

const Profile = () => {
  const user = {
    name: 'John Doe',
    email: 'john@example.com',
    role: 'Admin',
    image:
      'https://ui-avatars.com/api/?name=John+Doe&background=0D8ABC&color=fff'
  };

  const handleLogout = () => {
    alert('Logged out (demo)');
  };

  return (
    <div className="profile-page">
      <div className="profile-card">
        <img src={user.image} alt={user.name} className="profile-avatar" />
        <h2>{user.name}</h2>
        <p>
          <strong>Name:</strong> {user.name}
        </p>
        <p>
          <strong>Email:</strong> {user.email}
        </p>
        <p>
          <strong>Role:</strong> {user.role}
        </p>
        <button className="btn danger wide" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </div>
  );
};

export default Profile;
