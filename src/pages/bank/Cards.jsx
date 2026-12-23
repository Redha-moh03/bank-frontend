import { useState, useEffect } from "react";
import { getMyCards, requestCreditCard } from "../../services/bankServices";

function Cards() {
  const [error, setError] = useState(null);
  const [cards, setCards] = useState([]);
  async function loadCards() {
    try {
      setCards(await getMyCards());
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
  useEffect(() => {
    loadCards();
  }, []);
  return (
    <div>
      <h1>My cards</h1>
      <p className="error">{error}</p>
      {cards.map((card) => (
        <div key={card._id}>
          <h3>
            {card.type} card ({card.status})
          </h3>
          <p>
            {card.cardNumber} expires {card.expiry}
          </p>
          {card.type === "credit" ? <p>Limit: {card.limit} BD</p> : null}
        </div>
      ))}
      {!cards.some((card) => card.type === "credit") ? (
        <button onClick={handleRequest}>Request credit card</button>
      ) : null}
    </div>
  );
}

export default Cards;
