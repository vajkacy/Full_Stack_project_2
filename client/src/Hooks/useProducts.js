import { useState, useEffect } from 'react';
import fetchData from '../Api/fetchData';

const useProduct = (url, params = {}) => {
  const [data, setData] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  const { page, size } = params;

  useEffect(() => {
    setLoading(true);

    fetchData(url, { page, size })
      .then(data => setData(data))
      .catch(error => setError(error.message))
      .finally(() => setLoading(false));
  }, [url, page, size]);

  return { data, error, loading };
};

export default useProduct;
