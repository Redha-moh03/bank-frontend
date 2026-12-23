import { useState, useEffect } from "react";
import {
  getMyCards,
  requestCreditCard,
  createDebit,
  deleteCard,
} from "../../services/bankServices";

function Cards() {
  const [error, setError] = useState(null);
  const [cards, setCards] = useState([]);

  async function loadCards() {
    try {
      const response = await getMyCards();
      setCards(response);
    } catch (err) {
      setError(err?.response?.data?.message);
    }
  }
  async function handleRequest() {
    setError(null);
    try {
      await requestCreditCard();
      await loadCards();
    } catch (err) {
      setError(err?.response?.data?.message);
    }
  }
  async function handleDebit() {
    setError(null);
    try {
      await createDebit();
      await loadCards();
    } catch (err) {
      setError(err?.response?.data?.message);
    }
  }
  async function handleDelete(event) {
    setError(null);
    try {
      await deleteCard(event.target.value);
      await loadCards();
    } catch (err) {
      setError(err?.response?.data?.message);
    }
  }
  useEffect(() => {
    loadCards();
  }, []);
  return (
    <div>
      <h1>My cards</h1>
      <p className="error">{error}</p>
      {cards.map((oneCard) => (
        <div key={oneCard._id}>
          <h3>
            {oneCard.type} card ({oneCard.status})
          </h3>
          <p>
            {oneCard.cardNumber} expires {oneCard.expiry}
          </p>
          {oneCard.type === "credit" ? <p>Limit: {oneCard.limit} BD</p> : null}
          {oneCard.status !== "suspended" ? (
            <button value={oneCard._id} onClick={handleDelete}>
              Delete card
            </button>
          ) : null}
        </div>
      ))}
      {!cards.some((card) => card.type === "debit") ? (
        <button onClick={handleDebit}>Create debit card</button>
      ) : null}
      {!cards.some((card) => card.type === "credit") ? (
        <button onClick={handleRequest}>Request credit card</button>
      ) : null}
    </div>
  );
}

export default Cards;
