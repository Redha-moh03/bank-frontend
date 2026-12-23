import { useEffect, useState } from "react";
import {
  sumCheckings,
  sumSavings,
  creditStats,
  getAllCards,
  updateCardStatus,
} from "../../services/adminService";

function Statistics() {
  const [error, setError] = useState("");
  const [data, setData] = useState(null);
  const [limits, setLimits] = useState({});

  async function loadData() {
    try {
      const responses = await Promise.all([
        sumCheckings(),
        sumSavings(),
        creditStats(),
        getAllCards(),
      ]);

      const checking = responses[0];
      const savings = responses[1];
      const credit = responses[2];
      const cards = responses[3];

      setData({
        checking: checking,
        savings: savings,
        credit: credit,
        cards: cards,
      });
    } catch (err) {
      setError(err?.response?.data?.message);
    }
  }

  async function handleApprove(cardId) {
    setError("");
    try {
      await updateCardStatus(cardId, {
        status: "approved",
        limit: Number(limits[cardId]),
      });
      await loadData();
    } catch (err) {
      setError(err?.response?.data?.message);
    }
  }

  function handleLimitChange(event, cardId) {
    const newLimits = { ...limits };
    newLimits[cardId] = event.target.value;
    setLimits(newLimits);
  }

  useEffect(() => {
    loadData();
  }, []);

  if (!data) {
    if (error) {
      return <p className="error">{error}</p>;
    }
    return <p className="error">Loading...</p>;
  }

  return (
    <div>
      <h1>Statistics</h1>
      <p className="error">{error}</p>

      <h2>Savings</h2>
      <p>
        {data.savings.count} accounts, {data.savings.sum} BD in total
      </p>

      <h2>Checking</h2>
      <p>
        {data.checking.count} accounts, {data.checking.sum} BD in total
      </p>

      <h2>Credit cards</h2>
      {data.credit.map((stat) => (
        <p key={stat._id}>
          {stat._id}: {stat.count} cards, total limit {stat.totalLimit} BD
        </p>
      ))}

      <h2>Waiting for approval</h2>
      {data.cards
        .filter((card) => card.status === "pending")
        .map((card) => (
          <div key={card._id}>
            <span>{card.user?.username} </span>
            <input
              type="number"
              min="1"
              placeholder="Limit in BD"
              value={limits[card._id] || ""}
              onChange={(event) => handleLimitChange(event, card._id)}
            />
            <button onClick={() => handleApprove(card._id)}>Approve</button>
          </div>
        ))}
    </div>
  );
}

export default Statistics;
