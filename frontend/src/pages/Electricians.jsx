import { useEffect, useState } from 'react';
import axios from '../api';

const Electricians = () => {
  const [electricians, setElectricians] = useState([]);

  useEffect(() => {
    axios.get('/api/electricians').then(res => setElectricians(res.data));
  }, []);

  return (
    <div className="container mx-auto p-8">
      <h1 className="text-3xl font-bold mb-6">Verified Electricians</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {electricians.map((e) => (
          <div key={e._id} className="border p-4 rounded">
            <h2 className="text-xl font-semibold">{e.name}</h2>
            <p>Rating: {e.rating}</p>
            <p>Contact: {e.contact}</p>
            <button className="bg-blue-600 text-white px-4 py-2 rounded mt-2">Book</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Electricians;