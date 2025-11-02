const checkLogin = navigate => {
  const user = localStorage.getItem("user");

  if(user == null){
    navigate("/login", { replace: true });
    // window.location.pathname = "/login";
  }

}

export default checkLogin;