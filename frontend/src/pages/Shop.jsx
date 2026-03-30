const Shop = () => {
  const doors = [
    { name: 'Wooden Door', material: 'Oak', price: 500 },
    { name: 'Metal Door', material: 'Steel', price: 700 },
    { name: 'Glass Door', material: 'Tempered Glass', price: 600 },
  ];

  return (
    <div className="container mx-auto p-8">
      <h1 className="text-3xl font-bold mb-6">Shop Doors</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {doors.map((door, index) => (
          <div key={index} className="border p-4 rounded">
            <h2 className="text-xl font-semibold">{door.name}</h2>
            <p>Material: {door.material}</p>
            <p>Price: ${door.price}</p>
            <button className="bg-blue-600 text-white px-4 py-2 rounded mt-2">Order</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Shop;