import React, { useState } from 'react';
import useProduct from '../Hooks/useProducts';
import ProductCard from '../Components/ProductCard';
import Loader from '../Components/Loader';
const ProductList = () => {
  const [page, setPage] = useState(1);
  const [size, setSize] = useState(10);
  const { data, error, loading } = useProduct('/product', { page, size });

  return (
    <div>{loading ? <Loader /> : <ProductCard products={data.products} />}</div>
  );
};

export default ProductList;
