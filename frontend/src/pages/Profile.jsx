
import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  User,
  Mail,
  Shield,
  ArrowLeft,
  Edit,
  Save,
  X,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import "./Profile.css";

function Profile() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await axios.get(
          "http://localhost:5000/api/dashboard",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setUser(response.data.user);
        setName(response.data.user.name);
        setEmail(response.data.user.email);
      } catch (error) {
        console.error("Profile error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const handleUpdate = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage("");

    try {
      const token = localStorage.getItem("token");

      const response = await axios.put(
        "http://localhost:5000/api/dashboard/profile",
        { name, email },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      setUser(response.data.user);
      setName(response.data.user.name);
      setEmail(response.data.user.email);
      setIsEditing(false);
      setMessage("Profile updated successfully!");
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Profile update failed."
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <h2>Loading profile...</h2>;

  if (!user) return <h2>Unable to load profile.</h2>;

  return (
    <div className="profile-page">
      <button
        className="profile-back-btn"
        onClick={() => navigate("/dashboard")}
      >
        <ArrowLeft size={17} /> Back to Dashboard
      </button>

      <div className="profile-card">
        <div className="profile-avatar">
          <User size={40} />
        </div>

        <h1>My Profile</h1>
        <p className="profile-subtitle">
          Manage your account information.
        </p>

        {message && <p>{message}</p>}

        {isEditing ? (
          <form onSubmit={handleUpdate}>
            <div className="profile-detail">
              <User size={20} />
              <div>
                <small>Full Name</small>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="profile-detail">
              <Mail size={20} />
              <div>
                <small>Email Address</small>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <button type="submit" disabled={saving}>
              <Save size={17} />
              {saving ? "Saving..." : "Save Changes"}
            </button>

            <button
              type="button"
              onClick={() => {
                setName(user.name);
                setEmail(user.email);
                setIsEditing(false);
                setMessage("");
              }}
            >
              <X size={17} /> Cancel
            </button>
          </form>
        ) : (
          <>
            <div className="profile-detail">
              <User size={20} />
              <div>
                <small>Full Name</small>
                <h3>{user.name}</h3>
              </div>
            </div>

            <div className="profile-detail">
              <Mail size={20} />
              <div>
                <small>Email Address</small>
                <h3>{user.email}</h3>
              </div>
            </div>

            <div className="profile-detail">
              <Shield size={20} />
              <div>
                <small>Account Role</small>
                <h3>{user.role}</h3>
              </div>
            </div>

            <button
              className="profile-edit-btn"
              onClick={() => {
                setMessage("");
                setIsEditing(true);
              }}
            >
              <Edit size={17} /> Edit Profile
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default Profile;
