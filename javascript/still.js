function saveData(){

let username =
document.getElementById("username").value;

let password =
document.getElementById("password").value;

if(username == "" || password == ""){
  alert("Fill all fields");
  return;
}

let accounts =
JSON.parse(localStorage.getItem("accounts"))
|| [];

accounts.push({
  username:username,
  password:password
});

localStorage.setItem(
  "accounts",
  JSON.stringify(accounts)
);

alert("Login Success");

document.getElementById("username").value = "";
document.getElementById("password").value = "";

}