function login(email, password, role, redirectPage) {
  fetch(`${API_BASE_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password })
  })
    .then(res => {
      if (!res.ok) throw new Error("Login failed");
      return res.json();
    })
    .then(data => {
      localStorage.setItem("token", data.token);
      localStorage.setItem("role", role);
      window.location.href = redirectPage;
    })
    .catch(err => alert(err.message));
}

function logout() {
  localStorage.clear();
  window.location.href = "index.html";
}

function getToken() {
  return localStorage.getItem("token");
}
