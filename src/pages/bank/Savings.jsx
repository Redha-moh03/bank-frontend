import { useState, useEffect } from "react";
import {
  getSavingsAccount,
  createSavingsAccount,
  sendSavingsMoney,
  getMyTransfers,
  deleteSavingsaccount,
} from "../../services/bankServices";

function Savings() {
  const [error, setError] = useState(null);
  const [account, setAccount] = useState(null);
  const [loaded, setLoaded] = useState(false);
  const [transfers, setTransfers] = useState([]);
  const [formData, setFormData] = useState({
    userIban: "",
    amount: "",
  });
  async function loadAccount() {
    try {
      const response = await getSavingsAccount();
      setAccount(response);
      setLoaded(true);
      if (response) setTransfers(await getMyTransfers());
    } catch (err) {
      setError(err?.response?.data?.message);
    }
  }
  async function handleSend(event) {
    event.preventDefault();
    setError(null);
    try {
      await sendSavingsMoney(formData);
      setFormData({
        userIban: "",
        amount: "",
      });
      await loadAccount();
    } catch (err) {
      setError(err?.response?.data?.message);
    }
  }
  async function handleOpen(event) {
    setError(null);
    event.preventDefault();
    try {
      await createSavingsAccount();
      await loadAccount();
    } catch (err) {
      setError(err?.response?.data?.message);
    }
  }
  useEffect(() => {
    loadAccount();
  }, []);
  function handleChange(event) {
    setFormData({ ...formData, [event.target.name]: event.target.value });
  }
  async function deleteChecking() {
    try {
      await deleteSavingsaccount();
      loadAccount();
    } catch (err) {
      setError(err?.response?.data?.message);
    }
  }
  return (
    <div>
      <div>
        <h1>Checking account</h1>
      </div>
      {loaded && !account ? (
        <div>
          <h3>You don't have a checking account yet</h3>
          <p>Open one to hold your money, get cards and start saving.</p>
          <button onClick={handleOpen}>Open checking account</button>
        </div>
      ) : null}
      {account ? (
        <div>
          <div>Available balance</div>
          <div>
            {account.balance}
            <small>BD</small>
          </div>
          <div>
            <div>IBAN</div>
            <span>{account.iban}</span>
          </div>
          <button onClick={deleteChecking}>Delete your Account</button>
        </div>
      ) : null}
      {account ? (
        <>
          <div>
            <h3>Send money</h3>
            <p>Transfer to any bank checking account using its IBAN.</p>
            <form onSubmit={handleSend}>
              <div>
                <label htmlFor="userIban">Recipient IBAN</label>
                <input
                  type="string"
                  id="userIban"
                  name="userIban"
                  value={formData.userIban}
                  onChange={handleChange}
                  placeholder="BH00 REDH ..."
                  autoComplete="off"
                  required
                />
              </div>
              <div>
                <label htmlFor="amount">amount</label>
                <input
                  id="amount"
                  name="amount"
                  type="number"
                  min="0"
                  placeholder="Amount in BD"
                  value={formData.amount}
                  onChange={handleChange}
                  required
                />
                <button>Send money</button>
              </div>
            </form>
          </div>

          <h2>Sent transfers</h2>
          {transfers.length === 0 ? (
            <p>No transfers yet.</p>
          ) : (
            <ul>
              {transfers.map((oneTransaction) => (
                <div key={oneTransaction._id}>
                  <span>{oneTransaction.userIban}</span>
                  <br />
                  <span>{oneTransaction.amount} BD</span>
                </div>
              ))}
            </ul>
          )}
        </>
      ) : null}
      {error ? <p>{error}</p> : null}
      {!loaded && !error ? <p>Scanning</p> : null}
    </div>
  );
}

export default Savings;
