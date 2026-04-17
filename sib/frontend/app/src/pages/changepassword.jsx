import { useState } from "react";
import { changePassword } from "../services/userService";
import { toast } from "react-toastify";
import "./ChangePassword.css";
import Navbar from "../components/Navbar"


export default function ChangePassword() {

  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleUpdatePassword = async () => {
    // validations
    if (!newPassword || !confirmPassword) {
      toast.error("All fields are required");
      return;
    }

    if (newPassword.length < 8) {
      toast.error("Password must be at least 8 characters long");
      return;
    }

    if (newPassword !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    try {
      setLoading(true);

      const token = localStorage.getItem("token");
      if (!token) {
        toast.error("Please login again");
        return;
      }

      const result = await changePassword(
        newPassword,
        confirmPassword,
        token
      );

      toast.success(result.message || "Password updated successfully");

      // clear inputs
      setNewPassword("");
      setConfirmPassword("");
    } catch (error) {
      console.error(error);
      toast.error(
        error.response?.data?.message || "Failed to update password"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
        <Navbar />

    <div className="change-password-page">
      <h2 className="cp-title">Change Password</h2>
      <p className="cp-subtitle">
        Update your account password securely
      </p>

      <div className="cp-card">
        <div className="cp-form-group">
          <label>New Password</label>
          <input
             type="password"
            className="cp-input"
            placeholder="Enter new password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
          />
        </div>

        <div className="cp-form-group">
          <label>Confirm Password</label>
          <input
            type="password"
            className="cp-input"
            placeholder="Confirm new password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
        </div>

        <div className="cp-info">
          <strong>Note:</strong> Password must be at least 8 characters long.
        </div>

        <div className="cp-actions">
          <button className="btn-cancel" 
          onClick={() => {
              setNewPassword("");
              setConfirmPassword("");
            }}>Cancel</button>
          <button className="btn-submit"
          onClick={handleUpdatePassword}
            disabled={loading}>Update Password</button>
        </div>
      </div>
    </div>

  </div>
  );
}
