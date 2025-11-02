import axios from "axios";

const saveJobs = async (jobs, refetch) => {
  const apiUrl = import.meta.env.VITE_API_URL;
  const url = `${apiUrl}/api/job`;
  return await axios
    .put(url, jobs, {
      headers: {
        "Content-Type": "application/json",
      },
    })
    .then((res) => {
      // setJob(res.data);
      refetch();
      // return res.data;
    })
    .catch((err) => {
      console.log(err.Message);
      // return null;
    });
};

export default saveJobs;