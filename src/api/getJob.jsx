import axios from "axios";

const getJob = async (jobId, setJob) => {
  const apiUrl = import.meta.env.VITE_API_URL;
  const url = `${apiUrl}/api/job/${jobId}`;
  return await axios
    .get(url)
    .then((res) => {
      setJob(res.data);
      return res.data;
    })
    .catch((err) => {
      console.log(err.Message);
      return null;
    });
};

export default getJob;
