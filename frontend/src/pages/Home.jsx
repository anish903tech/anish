const Home = () => {
  return (
    <div className="container mx-auto p-8">
      <h1 className="text-4xl font-bold mb-4">Smart Energy Door</h1>
      <p className="text-xl mb-6">Lock. Save. Monitor.</p>
      <div className="space-x-4">
        <button className="bg-blue-600 text-white px-4 py-2 rounded">Order</button>
        <button className="bg-green-600 text-white px-4 py-2 rounded">Login</button>
        <button className="bg-purple-600 text-white px-4 py-2 rounded">View Electricians</button>
      </div>
    </div>
  );
};

export default Home;