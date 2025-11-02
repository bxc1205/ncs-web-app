import { useNavigate } from "react-router";

const signin = async (user, password, setUser, setLoginError) => {
  const apiUrl = import.meta.env.VITE_API_URL;
  const params = new URLSearchParams({
    userName: user,
    password: password,
  });
  const url = `${apiUrl}/api/user?${params}`;

  localStorage.clear();

  await fetch(url, { method: "GET" })
    .then((res) => {
      // res.json is an async call.
      if(res.ok){
        const user = res.text();
        console.log(user);
        return user;
        }
        else{
          throw "User name or password is invalid";
        }

    })
    .then((user) => {
      if (user) {
        setUser(user);
      } else {
        setLoginError("User name or password is invalid");
      }

      // setLoginError("");
    })
    .catch((err) => {
      console.log(err.Message);
      setLoginError("User name or password is invalid");
      return null;
    });

  // const response = await fetch("http://localhost:3001/users");
  // if (!response.ok) {
  //   throw new Error(`HTTP error! status: ${response.status}`);
  // }

  // const json = await response.json();
  // setUsers(json);

  // const user = users.find((u) => {
  //   console.log(u);
  //   return u.login == userName && u.password == password;
  // });
  // if (user) {
  //   console.log(user);
  // } else {
  //   console.log("Invalid user or password");
  // }
};

export default signin;

