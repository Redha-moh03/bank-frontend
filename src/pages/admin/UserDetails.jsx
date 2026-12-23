import { useEffect, useState } from "react";
import { useParams } from "react-router";
import {
  getUserDetails,
  suspendUser,
  createChecking,
  deleteChecking,
  createSavings,
  deleteSavings,
  createCard,
  updateCardStatus,
} from "../../services/adminService";

function UserDetails() {
  const params = useParams();
  const userId = params.userId;

  const [error, setError] = useState("");
  const [data, setData] = useState(null);
  const [limit, setLimit] = useState("");

  async function loadData() {
    try {
      const response = await getUserDetails(userId);
      setData(response);
    } catch (err) {
      setError(err?.response?.data?.message);
    }
  }

  useEffect(() => {
    loadData();
  }, [userId]);

  async function handleSuspendUser() {
    setError("");
    try {
      await suspendUser(userId, !data.user.suspended);
      await loadData();
    } catch (err) {
      setError(err?.response?.data?.message);
    }
  }

  async function handleCreateChecking() {
    setError("");
    try {
      await createChecking(userId);
      await loadData();
    } catch (err) {
      setError(err?.response?.data?.message);
    }
  }

  async function handleDeleteChecking() {
    setError("");
    try {
      await deleteChecking(userId);
      await loadData();
    } catch (err) {
      setError(err?.response?.data?.message);
    }
  }

  async function handleCreateSavings() {
    setError("");
    try {
      await createSavings(userId);
      await loadData();
    } catch (err) {
      setError(err?.response?.data?.message);
    }
  }

  async function handleDeleteSavings() {
    setError("");
    try {
      await deleteSavings(userId);
      await loadData();
    } catch (err) {
      setError(err?.response?.data?.message);
    }
  }

  async function handleCardStatus(card) {
    setError("");
    let newStatus = "approved";
    if (card.status === "approved") {
      newStatus = "suspended";
    }
    try {
      await updateCardStatus(card._id, { status: newStatus });
      await loadData();
    } catch (err) {
      setError(err?.response?.data?.message);
    }
  }

  async function handleCreateDebit() {
    setError("");
    try {
      await createCard(userId, { type: "debit" });
      await loadData();
    } catch (err) {
      setError(err?.response?.data?.message);
    }
  }

  async function handleCreateCredit() {
    setError("");
    try {
      await createCard(userId, { type: "credit", limit: limit });
      await loadData();
    } catch (err) {
      setError(err?.response?.data?.message);
    }
  }

  function handleLimitChange(event) {
    setLimit(event.target.value);
  }

  if (!data) {
    if (error) {
      return <p className="error">{error}</p>;
    }
    return <p className="error">Loading...</p>;
  }

  const user = data.user;
  const checking = data.checking;
  const savings = data.savings;
  const cards = data.cards;
  const transfers = data.transfers;

  function has(type) {
    return cards.some((card) => card.type === type);
  }

  let statusText = "Active";
  let suspendText = "Suspend user";
  if (user.suspended) {
    statusText = "Suspended";
    suspendText = "Unsuspend user";
  }

  return (
    <div>
      <h1>{user.username}</h1>
      <p className="error">{error}</p>
      <p>
        CPR: {user.cpr} | {user.email} | {statusText}
      </p>
      <button onClick={handleSuspendUser}>{suspendText}</button>

      <h2>Accounts</h2>
      {checking ? (
        <p>
          Checking: {checking.iban} ({checking.balance} BD){" "}
          <button onClick={handleDeleteChecking}>Delete</button>
        </p>
      ) : (
        <button onClick={handleCreateChecking}>Create checking account</button>
      )}

      {savings ? (
        <p>
          Savings: {savings.iban} ({savings.balance} BD){" "}
          <button onClick={handleDeleteSavings}>Delete</button>
        </p>
      ) : (
        <button onClick={handleCreateSavings}>Create savings account</button>
      )}

      <h2>Cards</h2>
      {cards.map((card) => (
        <p key={card._id}>
          {card.type} {card.cardNumber} ({card.status}){" "}
          {card.type === "credit" ? <span>limit {card.limit} BD </span> : null}
          {card.status === "pending" ? (
            <span>approve it on the Statistics page</span>
          ) : null}
          {card.status === "approved" ? (
            <button onClick={() => handleCardStatus(card)}>Suspend</button>
          ) : null}
          {card.status === "suspended" ? (
            <button onClick={() => handleCardStatus(card)}>Reactivate</button>
          ) : null}
        </p>
      ))}

      {!has("debit") ? (
        <button onClick={handleCreateDebit}>Create debit card</button>
      ) : null}

      {!has("credit") ? (
        <div>
          <input
            type="number"
            min="1"
            placeholder="Credit limit in BD"
            value={limit}
            onChange={handleLimitChange}
          />
          <button onClick={handleCreateCredit}>Create credit card</button>
        </div>
      ) : null}

      <h2>Sent transfers</h2>
      {transfers.map((transfer) => (
        <p key={transfer._id}>
          {transfer.userIban}: {transfer.amount} BD
        </p>
      ))}
    </div>
  );
}

export default UserDetails;
