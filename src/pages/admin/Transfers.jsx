import { useState, useEffect } from "react";
import { getAllTransations } from "../../services/adminService";

function Transfers() {
  const [error, setError] = useState(null);
  const [transfers, setTransfers] = useState([]);

  async function loadTransfers() {
    try {
      setTransfers(await getAllTransations());
    } catch (err) {
      setError(err?.response?.data?.message);
    }
  }
  useEffect(() => {
    loadTransfers();
  }, []);
  return (
    <div>
      <h1>All transfers</h1>
      <p className="error">{error}</p>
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
    </div>
  );
}

export default Transfers;
