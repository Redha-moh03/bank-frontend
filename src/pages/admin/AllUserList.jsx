import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import { getAllUsers, signUp, addMoney } from "../../services/adminService";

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

  const [money, setMoney] = useState({ userIban: "", amount: "" });
  const [message, setMessage] = useState("");

  async function handleTransfer(event) {
    event.preventDefault();
    setError("");
    setMessage("");
    try {
      await addMoney(money);
      setMoney({ userIban: "", amount: "" });
      setMessage("Money sent");
    } catch (err) {
      setError(err?.response?.data?.message);
    }
  }

  const { username, password, passwordConf, email, cpr } = formData;

  function handleChange(event) {
    setError("");
    setFormData({ ...formData, [event.target.name]: event.target.value });
  }

  function handleChangeMoney(event) {
    setError("");
    setMoney({ ...money, [event.target.name]: event.target.value });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    try {
      setSubmitting(true);
      await signUp(formData);
      setFormData({
        username: "",
        cpr: "",
        email: "",
        password: "",
        passwordConf: "",
      });
      setSubmitting(false);
      await loadData();
    } catch (err) {
      setError(err.response.data.message);
      setSubmitting(false);
    }
  }

  const loadData = async () => {
    try {
      const response = await getAllUsers();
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

      <h2>Transfer money</h2>
      <p>{message}</p>
      <form onSubmit={handleTransfer}>
        <input
          placeholder="Recipient IBAN"
          value={money.userIban}
          name="userIban"
          id="userIban"
          onChange={handleChangeMoney}
          required
        />
        <input
          type="number"
          min="0.1"
          step="any"
          placeholder="Amount in BD"
          value={money.amount}
          onChange={handleChangeMoney}
          name="amount"
          id="amount"
          required
        />
        <button>Send money</button>
      </form>

      <h2>Users List</h2>
      {users.length > 0
        ? users.map((Oneuser) => (
            <div key={Oneuser._id}>
              <p>Name: {Oneuser.username}</p>
              <Link to={`/admins/${Oneuser._id}`}>User Details</Link>
            </div>
          ))
        : null}
    </div>
  );
};

export default AllUserList;
