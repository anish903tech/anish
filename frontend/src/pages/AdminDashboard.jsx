import { useEffect, useState } from 'react';
import axios from '../api';

const AdminDashboard = () => {
  const [orders, setOrders] = useState([]);
  const [electricians, setElectricians] = useState([]);

  useEffect(() => {
    axios.get('/api/orders').then(res => setOrders(res.data));
    axios.get('/api/electricians').then(res => setElectricians(res.data.filter(e => !e.verified)));
  }, []);

  const verifyElectrician = (id) => {
    axios.put(`/api/electricians/${id}/verify`).then(() => {
      setElectricians(electricians.filter(e => e._id !== id));
    });
  };

  return (
    <div className="container mx-auto p-8">
      <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>
      <div className="mb-8">
        <h2 className="text-2xl mb-4">Approve Electricians</h2>
        {electricians.map((e) => (
          <div key={e._id} className="border p-4 rounded mb-2 flex justify-between">
            <span>{e.name}</span>
            <button onClick={() => verifyElectrician(e._id)} className="bg-green-600 text-white px-4 py-2 rounded">Approve</button>
          </div>
        ))}
      </div>
      <div>
        <h2 className="text-2xl mb-4">Orders</h2>
        {orders.map((o) => (
          <div key={o._id} className="border p-4 rounded mb-2">
            <p>Customer: {o.customer.name}</p>
            <p>Design: {o.designName}</p>
            <p>Status: {o.status}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminDashboard;