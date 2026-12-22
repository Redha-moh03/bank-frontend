import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import { getAllUsers, signUp } from "../../services/adminService";

const AllUserList = () => {
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({
    username: "",
    cpr: "",
    email: "",
    password: "",
    passwordConf: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [users, setUsers] = useState([]);

  const { username, password, passwordConf, email, cpr } = formData;

  function handleChange(event) {
    setError("");
    setFormData({ ...formData, [event.target.name]: event.target.value });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    try {
      setSubmitting(true);
      await signUp(formData);
      navigate("/admins");
    } catch (err) {
      setError(err.response.data.message);
      setSubmitting(false);
    }
  }

  const loadData = async () => {
    try {
      const response = await getAllUsers();
      console.log(response);

      setUsers(response);
    } catch (err) {
      setError(err.response.data.message);
    }
  };

  function isFormInvalid() {
    return !(username && cpr && email && password && password === passwordConf);
  }

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div>
      <h1>Create Users</h1>
      <p className="error">{error}</p>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="username">Username:</label>
          <input
            type="text"
            id="username"
            value={username}
            name="username"
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label htmlFor="cpr">CPR:</label>
          <input
            type="text"
            id="cpr"
            value={cpr}
            name="cpr"
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label htmlFor="email">email:</label>
          <input
            type="text"
            id="email"
            value={email}
            name="email"
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label htmlFor="password">Password:</label>
          <input
            type="password"
            id="password"
            value={password}
            name="password"
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label htmlFor="confirm">Confirm Password:</label>
          <input
            type="password"
            id="confirm"
            value={passwordConf}
            name="passwordConf"
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <button disabled={isFormInvalid() || submitting}>
            {submitting ? "Signing up..." : "Sign Up"}
          </button>
          <button onClick={() => navigate("/")}>Cancel</button>
        </div>
      </form>

      <h2>Users List</h2>
      {users.length > 0
        ? users.map((user) => (
            <div key={user._id}>
              <p>Name: {user.username}</p>
              <Link to={`/admins/${user._id}`}>User Details</Link>
            </div>
          ))
        : null}
    </div>
  );
};

export default AllUserList;
