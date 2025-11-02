import axios from "axios";

const deleteJob = async (jobId, refetch) => {
  const apiUrl = import.meta.env.VITE_API_URL;
  const url = `${apiUrl}/api/job/${jobId}`;
  return await axios
    .delete(url)
    .then((res) => {
      refetch();
      return res.data;
    })
    .catch((err) => {
      console.log(err.Message);
      return null;
    });
};

export default deleteJob;
