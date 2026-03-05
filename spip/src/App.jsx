// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
      
//       <h1>Shankar React App</h1>
//       <h2>Realestate project</h2>
      
//     </>
//   )
// }

// export default App































import React, { useState, useEffect } from 'react';
import axios from 'axios';

function App() {
  // 1. State for the list of investments
  const [investments, setInvestments] = useState([]);
  const [totalValue, setTotalValue] = useState(0);

  const fetchInvestments = () => {
    axios.get("http://localhost:8085/api/investments")
      .then(res => {
        setInvestments(res.data);
      })
      .catch(err => console.error("Fetch error:", err));
  };

  const fetchSummary = () => {
  axios.get("http://localhost:8085/api/investments/total-value")
    .then(res => setTotalValue(res.data))
    .catch(err => console.error(err));
};

  // 2. State for the form inputs
  const [formData, setFormData] = useState({
    schemeName: '',
    isin: '',
    units: '',
    amountInvested: ''
  });

  // 3. Fetch data on load
  useEffect(() => {
    fetchInvestments();
    fetchSummary();
  }, []);

  

  // 4. Handle Form Submission
const handleSubmit = (e) => {
  e.preventDefault();

  const dataToSend = {
    schemeName: formData.schemeName,
    isin: formData.isin,
    units: parseFloat(formData.units),
    amountInvested: parseFloat(formData.amountInvested)
  };

  axios.post("http://localhost:8085/api/investments", dataToSend)
    .then((response) => {
      console.log("Saved Successfully:", response.data);
      alert("Investment Added!");
      
      // CRITICAL STEP: Call your fetch function here!
      fetchInvestments(); 
      
      // Optional: Clear the form so you can add another one
      setFormData({ schemeName: '', isin: '', units: '', amountInvested: '' });
    })
    .catch(err => {
      console.error("Error adding data:", err);
      alert("Failed to add investment. Check console.");
    });
};

  // 5. The Visual Interface (The Return)
  return (
    <div style={{ padding: '40px', fontFamily: 'Segoe UI, Arial', backgroundColor: '#f8f9fa', minHeight: '100vh' }}>
      <h1 style={{ color: '#2c3e50' }}>WealthWise Dashboard</h1>
      

      <div style={{ display: 'flex', gap: '20px', marginBottom: '30px' }}>
  <div style={{ 
    flex: 1, 
    background: 'linear-gradient(135deg, #2ecc71, #27ae60)', 
    color: 'white', 
    padding: '25px', 
    borderRadius: '12px', 
    boxShadow: '0 4px 15px rgba(46, 204, 113, 0.3)' 
  }}>
    <p style={{ margin: 0, fontSize: '14px', opacity: 0.9 }}>Total Portfolio Value</p>
    <h2 style={{ margin: '10px 0 0 0', fontSize: '32px' }}>₹ {totalValue.toLocaleString('en-IN')}</h2>
  </div>
  
  <div style={{ 
    flex: 1, 
    backgroundColor: 'white', 
    padding: '25px', 
    borderRadius: '12px', 
    border: '1px solid #e1e8ed' 
  }}>
    <p style={{ margin: 0, fontSize: '14px', color: '#7f8c8d' }}>Active Schemes</p>
    <h2 style={{ margin: '10px 0 0 0', color: '#2c3e50', fontSize: '32px' }}>{investments.length}</h2>
  </div>
</div> 


      {/* Input Form */}
      <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '8px', marginBottom: '30px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
        <h3>Add New Investment</h3>
        <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <input 
            style={{ padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
            placeholder="Scheme Name" 
            value={formData.schemeName}
            onChange={e => setFormData({...formData, schemeName: e.target.value})} 
            required 
          />
          <input 
            style={{ padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
            placeholder="ISIN" 
            value={formData.isin}
            onChange={e => setFormData({...formData, isin: e.target.value})} 
          />
          <input 
            style={{ padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
            placeholder="Units" 
            type="number" 
            value={formData.units}
            onChange={e => setFormData({...formData, units: e.target.value})} 
            required 
          />
          <input 
            style={{ padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
            placeholder="Amount" 
            type="number" 
            value={formData.amountInvested}
            onChange={e => setFormData({...formData, amountInvested: e.target.value})} 
            required 
          />
          <button type="submit" style={{ padding: '8px 20px', backgroundColor: '#27ae60', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
            Add Fund
          </button>
        </form>
      </div>

      {/* Data Table */}
      <div style={{ backgroundColor: 'white', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: '#34495e', color: 'white', textAlign: 'left' }}>
              <th style={{ padding: '15px' }}>Scheme Name</th>
              <th style={{ padding: '15px' }}>ISIN</th>
              <th style={{ padding: '15px' }}>Units</th>
              <th style={{ padding: '15px' }}>Invested Amount (₹)</th>
            </tr>
          </thead>
          <tbody>
  {investments.length > 0 ? (
    investments.map(inv => (
      <tr key={inv.id} style={{ borderBottom: '1px solid #eee', color: '#2c3e50' }}> {/* Dark text color added */}
        <td style={{ padding: '15px', color: '#2c3e50' }}>{inv.schemeName}</td>
        <td style={{ padding: '15px', color: '#2c3e50' }}>{inv.isin}</td>
        <td style={{ padding: '15px', color: '#2c3e50' }}>{inv.units}</td>
        <td style={{ padding: '15px', color: '#2c3e50' }}>{inv.amountInvested}</td>
      </tr>
    ))
  ) : (
    <tr>
      <td colSpan="4" style={{ padding: '20px', textAlign: 'center', color: '#e74c3c', fontWeight: 'bold' }}>
        No data found in state. Check console for "Setting state with:".
      </td>
    </tr>
  )}
</tbody>
        </table>
      </div>
    </div>
  );
}

export default App;