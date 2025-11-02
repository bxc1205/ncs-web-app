import axios from "axios";

const getProduct = async (jobId, setTableRows) => {
  const apiUrl = import.meta.env.VITE_API_URL;
  const url = `${apiUrl}/api/product/${jobId}`;
  return await axios
    .get(url)
    .then((res) => {
      setTableRows(res.data);
      return res.data;
    })
    .catch((err) => {
      console.log(err.Message);
      return null;
    });
};

export default getProduct;
