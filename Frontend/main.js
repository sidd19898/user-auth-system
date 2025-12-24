
const modal = document.getElementById("modal");
const mainContent = document.querySelector(".parent");
const signupForm = document.getElementById("signupform");
const loginForm = document.getElementById("loginform");

const profileDiv = document.getElementById("profile");
const profileName = document.getElementById("profileName");
const profileEmail = document.getElementById("profileEmail");
const logoutBtn = document.getElementById("logoutBtn");
const authButtons = document.getElementById("authButtons");

document.getElementById("opensignup").addEventListener("click", () => {
  modal.classList.remove("hidden");
  signupForm.classList.remove("form-hidden");
  loginForm.classList.add("form-hidden");
  mainContent.classList.add("blur");
});

document.getElementById("openlogin").addEventListener("click", () => {
  modal.classList.remove("hidden");
  loginForm.classList.remove("form-hidden");
  signupForm.classList.add("form-hidden");
  mainContent.classList.add("blur");
});

modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.classList.add("hidden");
    mainContent.classList.remove("blur");
  }
});

signupForm.addEventListener("submit",(e)=>{
  e.preventDefault();
  const name = signupForm.querySelector('input[name="name"]').value.trim();
  const email = signupForm.querySelector('input[name="email"]').value.trim();
  const password = signupForm.querySelector('input[name="password"]').value;
  const confirmpassword = signupForm.querySelector('input[name="confirmpassword"]').value;

  if (!name || !email || !password || !confirmpassword){
    alert("All fields are required");
    return;
  }

  if (!email.includes("@")){
    alert("invalid email");
    return;
  }

  if (password.length < 6){
    alert("password must be at least 6 characters");
    return;
  }

  if (password !== confirmpassword){
    alert("password do not match");
    return;
  }

  console.log("signup data valid, ready for backend");
  fetch("http://localhost:3000/api/auth/signup",{
    method:"POST",
    headers:{
      "content-type":"application/json",
    },
    body: JSON.stringify({
      name,
      email,
      password,
      confirmpassword,
    }),
  })
  .then(res => res.json())
  .then(data => {
    if (!data.success){
      alert(data.message);
      return;
    }
    alert("Signup successful! Please login");
    signupForm.reset();
    signupForm.classList.add("form-hidden");
    loginForm.classList.remove("form-hidden");
  })
  .catch(()=>{
    alert("Server error");
  });
});


loginForm.addEventListener("submit",(e)=>{
  e.preventDefault();
  const email = loginForm.querySelector('input[name="email"]').value.trim();
  const password = loginForm.querySelector('input[name="password"]').value;

  if (!email || !password){
    alert("email and password are required");
    return;
  }
  
  console.log("login data valid, ready for backend");

  fetch("http://localhost:3000/api/auth/login",{
    method:"POST",
    headers:{
      "content-type":"application/json",
    },
    body:JSON.stringify({
      email,
      password,
    }),
  })
  .then(async (res) => {
    const data = await res.json().catch(()=>null);

    if (!res.ok){
      alert(data?.message || "Login failed");
      return;
    }

    console.log("JWT TOKEN", data.token);    
    localStorage.setItem("token",data.token);

    alert("Login successful");

    loadProfile();
  })
  .catch((err)=>{
    console.error("FETCH ERROR:",err);
    alert("Network error");
  });
});


function getProfile(){
  const token = localStorage.getItem("token");

  if (!token){
    alert("Not logged in");
    return;
  }
  fetch("http://localhost:3000/api/auth/profile",{
    method:"GET",
    headers:{
      "Authorization":`Bearer ${token}`,
    },
  })
  .then(async(res)=>{
    const data = await res.json();

    if (!res.ok){
      alert(data.message || "Unauthorized");
      return;
    }
    console.log("PROFILE DATA:", data.user);
    alert(`welcome ${data.user.email}`);
  })
  .catch((err)=>{
    console.error(err);
    alert("failed to load profile");
  });
}

function loadProfile() {
  const token = localStorage.getItem("token");
  if (!token) return;

  fetch("http://localhost:3000/api/auth/profile", {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })
    .then(async (res) => {
      const data = await res.json();

      if (!res.ok) {
        console.error(data.message);
        return;
      }

      // ✅ fill profile data
      profileName.textContent = data.user.name || "User";
      profileEmail.textContent = data.user.email;

      // ✅ show profile
      profileDiv.classList.remove("hidden");

      // ✅ hide ONLY the auth buttons
      authButtons.classList.add("hidden");
      authButtons.classList.remove("blur")
      // ✅ close modal + cleanup UI
      modal.classList.add("hidden");
    })
    .catch((err) => console.error(err));
}

logoutBtn.addEventListener("click",()=>{
  localStorage.removeItem("token");
  profileDiv.classList.add("hidden");
  authButtons.classList.remove("hidden");
  alert("logged out");
});

document.addEventListener("DOMContentLoaded",loadProfile);