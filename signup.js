import { supabase } from "./supabase.js";

window.signup = async () => {
  const email = document.getElementById("signupEmail").value;
  const password = document.getElementById("signupPassword").value;
  const name = document.getElementById("name").value;

  const { error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: { name }
    }
  });

  if (error) {
    alert(error.message);
  } else {
    alert("Account created! Please login.");
    window.location.href = "login.html";
  }
};








