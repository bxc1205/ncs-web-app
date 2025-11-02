import axios from "axios";

const createJob = async (job, refetch) => {
  const apiUrl = import.meta.env.VITE_API_URL;
  const url = `${apiUrl}/api/job`;
  return await axios
    .post(url, job, {
      headers: {
        "Content-Type": "application/json",
      },
    })
    .then((res) => {
      // setJob(res.data);
      refetch();
      return res.data;
    })
    .catch((err) => {
      console.log(err.Message);
      return null;
    });

  // const body = JSON.stringify(job);

  // await fetch(url, {
  //   method: "POST",
  //   headers: {
  //     "Content-Type": "application/json",
  //   },
  //   body: body,
  // })
  //   .then((res) => {
  //     // setJob(res.data);
  //     if (res.ok) {
  //       const jobId = res.text();
  //       return jobId;
  //     } else {
  //       return 0;
  //     }
  //   })
  //   .then((data) => {
  //     return data;
  //   })
  //   .catch((err) => {
  //     console.log(err.Message);
  //     return null;
  //   });
};

export default createJob;