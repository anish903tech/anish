import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="bg-blue-600 p-4 text-white">
      <div className="container mx-auto flex justify-between">
        <Link to="/" className="text-xl font-bold">Smart Energy Door</Link>
        <div className="space-x-4">
          <Link to="/shop">Shop</Link>
          <Link to="/wish-order">Order of My Wish</Link>
          <Link to="/electricians">Electricians</Link>
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/login">Login</Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;