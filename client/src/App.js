import { Route, Routes } from 'react-router-dom';
import './App.css';
import Home from './Pages/Home';
import ProductList from './Pages/ProductList';
import ProductDetails from './Pages/ProductDetails';
import NavBar from './Components/NavBar';
import SignIn from './Pages/SignIn';
import SignUp from './Pages/SignUp';

import Error from './Pages/Error';
import Cart from './Pages/Cart';
import WishList from './Pages/WishList';
import SideBar from './Components/SideBar';

function App() {
  return (
    <div className="App">
      <NavBar />
      <SideBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="Products" element={<ProductList />} />
        <Route path="Products/:id" element={<ProductDetails />} />
        <Route path="Cart" element={<Cart />} />
        <Route path="WishList" element={<WishList />} />
        <Route path="SignIn" element={<SignIn />} />
        <Route path="SignUp" element={<SignUp />} />
        <Route path="*" element={<Error />} />
      </Routes>
    </div>
  );
}

export default App;
