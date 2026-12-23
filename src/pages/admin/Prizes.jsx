import { useEffect, useState } from "react";
import { createPrize, getPrizes, drawPrize } from "../../services/adminService";

function Prizes() {
  const [error, setError] = useState("");
  const [prizes, setPrizes] = useState([]);
  const [prize, setPrize] = useState("");

  // get all the prizes from the backend
  async function loadPrizes() {
    try {
      const response = await getPrizes();
      setPrizes(response);
    } catch (err) {
      setError(err?.response?.data?.message);
    }
  }

  useEffect(() => {
    loadPrizes();
  }, []);

  // save what the admin types
  function handleChange(event) {
    setPrize(event.target.value);
  }

  // create a new prize
  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    try {
      await createPrize({ prize: prize });
      setPrize("");
      await loadPrizes();
    } catch (err) {
      setError(err?.response?.data?.message);
    }
  }

  // draw the winner of one prize
  async function handleDraw(prizeId) {
    setError("");
    try {
      await drawPrize(prizeId);
      await loadPrizes();
    } catch (err) {
      setError(err?.response?.data?.message);
    }
  }

  return (
    <div>
      <h1>Prize draws</h1>
      <p className="error">{error}</p>

      <form onSubmit={handleSubmit}>
        <input
          type="number"
          min="100"
          placeholder="Prize in BD (min 100)"
          value={prize}
          onChange={handleChange}
          required
        />
        <button>Create prize</button>
      </form>

      {prizes.map((item) => (
        <p key={item._id}>
          {item.prize} BD:{" "}
          {item.drawnAt ? (
            <span>
              won by {item.winner?.username ?? "a removed user"} (
              {item.winnerEntries} of {item.totalEntries} entries)
            </span>
          ) : (
            <button onClick={() => handleDraw(item._id)}>Draw winner</button>
          )}
        </p>
      ))}
    </div>
  );
}

export default Prizes;
