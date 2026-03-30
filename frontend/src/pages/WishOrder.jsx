import { useState } from 'react';

const WishOrder = () => {
  const [form, setForm] = useState({ designName: '', description: '', length: '', breadth: '', image: null });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Submit to backend
    console.log(form);
  };

  return (
    <div className="container mx-auto p-8">
      <h1 className="text-3xl font-bold mb-6">Order of My Wish</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input name="designName" placeholder="Design Name" onChange={handleChange} className="w-full p-2 border" required />
        <textarea name="description" placeholder="Description" onChange={handleChange} className="w-full p-2 border" />
        <input name="length" type="number" placeholder="Length" onChange={handleChange} className="w-full p-2 border" required />
        <input name="breadth" type="number" placeholder="Breadth" onChange={handleChange} className="w-full p-2 border" required />
        <input name="image" type="file" onChange={(e) => setForm({ ...form, image: e.target.files[0] })} className="w-full p-2 border" />
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">Submit Order</button>
      </form>
    </div>
  );
};

export default WishOrder;