import React, { useState, useEffect } from 'react';
import './App.css';

// Formal Mapping: 3-Letter Code to Country & Currency Name
const countryCurrencyMap = {
  "USD": "United States - Dollar",
  "EUR": "European Union - Euro",
  "GBP": "United Kingdom - Pound",
  "INR": "India - Rupee",
  "AUD": "Australia - Dollar",
  "CAD": "Canada - Dollar",
  "SGD": "Singapore - Dollar",
  "JPY": "Japan - Yen",
  "CNY": "China - Yuan",
  "AED": "United Arab Emirates - Dirham",
  "SAR": "Saudi Arabia - Riyal",
  "QAR": "Qatar - Rial",
  "KWD": "Kuwait - Dinar",
  "BHD": "Bahrain - Dinar",
  "OMR": "Oman - Rial",
  "CHF": "Switzerland - Franc",
  "NZD": "New Zealand - Dollar",
  "HKD": "Hong Kong - Dollar",
  "MYR": "Malaysia - Ringgit",
  "THB": "Thailand - Baht",
  "IDR": "Indonesia - Rupiah",
  "ZAR": "South Africa - Rand",
  "RUB": "Russia - Ruble",
  "BRL": "Brazil - Real",
  "MXN": "Mexico - Peso",
  "KRW": "South Korea - Won",
  "PKR": "Pakistan - Rupee",
  "LKR": "Sri Lanka - Rupee",
  "BDT": "Bangladesh - Taka",
  "PHP": "Philippines - Peso",
  "VND": "Vietnam - Dong"
};

function App() {
  const [amount, setAmount] = useState(1);
  const [from, setFrom] = useState("USD");
  const [to, setTo] = useState("INR");
  const [options, setOptions] = useState([]);
  const [convertedResult, setConvertedResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Replace this with your actual API key from exchange_rate-api.com
  const API_KEY = "dfc7256f2363573ddf27c23b"; 

  useEffect(() => {
    const fetchCodes = async () => {
      try {
        const res = await fetch(`https://v6.exchangerate-api.com/v6/${API_KEY}/latest/USD`);
        const data = await res.json();
        if (data.result === "success") {
          setOptions(Object.keys(data.conversion_rates));
        } else {
          setError("Invalid API Key. Update App.jsx line 48.");
        }
      } catch {
        // catch block without (error) to prevent ESLint warnings
        setError("Unable to connect to currency server.");
      }
    };
    fetchCodes();
  }, [API_KEY]);

  const handleConvert = async () => {
    if (!amount || amount <= 0) return;
    setLoading(true);
    try {
      const res = await fetch(`https://v6.exchangerate-api.com/v6/${API_KEY}/pair/${from}/${to}/${amount}`);
      const data = await res.json();
      if (data.result === "success") {
        setConvertedResult({
          total: data.conversion_result,
          rate: data.conversion_rate
        });
      }
    } catch {
      setError("Network error. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  const handleSwap = () => {
    setFrom(to);
    setTo(from);
    setConvertedResult(null);
  };

  return (
    <div className="app-wrapper">
    {/* High-density symbol background */}
    <div className="bg-perspective-grid"></div>
    <div className="symbol-rain">
      {/* 20+ Symbols for a dense, professional look */}
      <span>$</span><span>€</span><span>£</span><span>¥</span><span>₹</span>
      <span>₿</span><span>$</span><span>€</span><span>£</span><span>¥</span>
      <span>₹</span><span>₿</span><span>$</span><span>€</span><span>£</span>
      <span>¥</span><span>₹</span><span>₿</span><span>$</span><span>€</span>
    </div>
    <div className="converter-card">
      <div className="header">
        <h1 style={{
  fontSize: '1.50rem',
  color: 'darkblue',
  textAlign: 'center',
  marginTop: '8px',
  fontWeight: '500',
  letterSpacing: '1px',
  textTransform: 'uppercase',
  textShadow: '0 0 10px rgba(179, 204, 243, 0.93), 0 0 20px rgba(67, 131, 228, 0.4)'
}}>
  <b>Global Currency Exchange</b>
</h1>
        <p style={{color: "black"}}><b>Real-time market rates for global business</b></p>
      </div>

      <div className="input-section">
        <div className="field-group">
          <label style={{color: "Red"}}><b>Amount to Convert</b></label>
          <input 
            type="number" 
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="main-input"
          />
        </div>

        <div className="currency-row">
          <div className="field-group">
            <label style={{color: "Blue"}}><b>From Country</b></label>
            <select value={from} onChange={(e) => setFrom(e.target.value)}>
              {options.map(code => (
                <option key={code} value={code}>
                  {countryCurrencyMap[code] || `${code} - Local Currency`}
                </option>
              ))}
            </select>
          </div>

          <button className="swap-button" onClick={handleSwap}>⇄</button>

          <div className="field-group">
            <label style={{color: "Blue"}}><b>To Country</b></label>
            <select value={to} onChange={(e) => setTo(e.target.value)}>
              {options.map(code => (
                <option key={code} value={code}>
                  {countryCurrencyMap[code] || `${code} - Local Currency`}
                </option>
              ))}
            </select>
          </div>
        </div>

        <button 
          className="convert-button" 
          onClick={handleConvert}
          disabled={loading || options.length === 0}
        >
          {loading ? "Accessing Exchange Data..." : "Calculate Conversion"}
        </button>
      </div>

      {error && <div className="error-message">{error}</div>}

      {convertedResult && !loading && (
        <div className="result-area">
          <div className="result-value">
            {Number(convertedResult.total).toLocaleString(undefined, { minimumFractionDigits: 2 })}
            <span className="currency-code"> {to}</span>
          </div>
          <div className="result-rate" style={{color: "red"}}>
            Official Rate: 1 {from} = {convertedResult.rate.toFixed(4)} {to}
          </div>
        </div>
      )}
    </div>
    </div>
  );
}

export default App;