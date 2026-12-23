import { useState } from "react";
import { changePassword, changeEmail } from "../../services/authService";

function AccountPage() {
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [formData, setFormData] = useState({
    currentPassword: "",
    newPassword: "",
  });
  const [emailData, setEmailData] = useState({
    currentPassword: "",
    email: "",
  });

  function handleChange(event) {
    setFormData({ ...formData, [event.target.name]: event.target.value });
  }

  function handleEmailChange(event) {
    setEmailData({ ...emailData, [event.target.name]: event.target.value });
  }

  async function handlePasswordSubmit(event) {
    event.preventDefault();
    setError("");
    setMessage("");
    try {
      const response = await changePassword(formData);
      setMessage(response.message);
      setFormData({ currentPassword: "", newPassword: "" });
    } catch (err) {
      setError(err?.response?.data?.message);
    }
  }

  async function handleEmailSubmit(event) {
    event.preventDefault();
    setError("");
    setMessage("");
    try {
      const response = await changeEmail(emailData);
      setMessage(response.message);
      setEmailData({ currentPassword: "", email: "" });
    } catch (err) {
      setError(err?.response?.data?.message);
    }
  }

  return (
    <main>
      <h1>My account</h1>
      <p className="error">{error}</p>
      <p>{message}</p>

      <h2>Change password</h2>
      <form onSubmit={handlePasswordSubmit}>
        <input
          type="password"
          name="currentPassword"
          placeholder="Current password"
          value={formData.currentPassword}
          onChange={handleChange}
          required
        />
        <input
          type="password"
          name="newPassword"
          placeholder="New password"
          minLength="6"
          value={formData.newPassword}
          onChange={handleChange}
          required
        />
        <button>Change password</button>
      </form>

      <h2>Change email</h2>
      <form onSubmit={handleEmailSubmit}>
        <input
          type="password"
          name="currentPassword"
          placeholder="Current password"
          value={emailData.currentPassword}
          onChange={handleEmailChange}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="New email"
          value={emailData.email}
          onChange={handleEmailChange}
          required
        />
        <button>Change email</button>
      </form>
    </main>
  );
}

export default AccountPage;
