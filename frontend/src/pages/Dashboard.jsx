import { useEffect, useState } from 'react';
import axios from '../api';

const Dashboard = () => {
  const [energy, setEnergy] = useState([]);

  useEffect(() => {
    axios.get('/api/energy').then(res => setEnergy(res.data));
  }, []);

  return (
    <div className="container mx-auto p-8">
      <h1 className="text-3xl font-bold mb-6">Dashboard</h1>
      <div className="mb-4">
        <button className="bg-blue-600 text-white px-4 py-2 rounded">QR Scan</button>
      </div>
      <div className="mb-4">
        <h2>Energy Usage</h2>
        <p>Total Saved: {energy.reduce((sum, e) => sum + e.saved, 0)} kWh</p>
      </div>
      <div className="bg-yellow-200 p-4 rounded">
        {energy.length > 0 ? (energy[energy.length - 1].status === 'closed' ? 'Door closed: Power-saving mode ON' : 'Door open: Power-saving mode OFF') : 'No data'}
      </div>
    </div>
  );
};

export default Dashboard;