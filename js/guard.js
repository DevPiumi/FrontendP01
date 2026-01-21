function requireAuth(requiredRole) {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  if (!token || (requiredRole && role !== requiredRole)) {
    window.location.href = "index.html";
  }
}
