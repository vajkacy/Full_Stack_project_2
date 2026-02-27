import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingCart, Search } from 'lucide-react';

const NavBar = () => {
  return (
    <nav className="flex items-center justify-between px-20 py-5 border-b border-gray-200">
      {/* 1. Logo */}
      <div className="text-2xl font-bold">
        <Link to="/">Exclusive</Link>
      </div>

      {/* 2. Links */}
      <ul className="flex gap-10">
        <Link to="/">Home</Link>
        <Link to="Products">Product</Link>
        <Link to="Products/:">Detals</Link>

        <Link to="SignIn">SignIn</Link>
        <Link to="SignUp">SignUp</Link>
      </ul>

      {/* 3. Search & Icons Group */}
      <div className="flex items-center gap-5">
        {/* Search Bar */}
        <div className="flex items-center gap-2 bg-gray-100 p-2 rounded-md">
          <input
            type="search"
            placeholder="What are you looking for?"
            className="bg-transparent outline-none text-sm"
          />
          <Search size={20} />
        </div>

        {/* Icons */}
        <div className="flex items-center gap-4">
          <Link to="WishList">
            <Heart className="cursor-pointer hover:text-red-500" />
          </Link>
          <Link to="Cart">
            <ShoppingCart className="cursor-pointer hover:text-blue-500" />
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default NavBar;
