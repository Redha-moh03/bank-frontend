import { useState, useEffect } from "react";
import {
  getCheckingAccount,
  createCheckingAccount,
} from "../../services/bankServices";

function checking() {
  const [error, setError] = useState(null);
  const [account, setAccount] = useState(null);
  async function loadAccount() {
    try {
      const response = await getCheckingAccount();
      setAccount(response);
    } catch (err) {
      setError(err.response.data.message);
    }
  }
  useEffect(() => {
    loadAccount();
  }, []);
  return (
    <div>
      <h1>Checking account</h1>
      {account ? (
        <>
          <p>{account.iban}</p>
          <p>{account.balance}</p>
        </>
      ) : null}
      <p>{error}</p>
    </div>
  );
}

export default checking;
