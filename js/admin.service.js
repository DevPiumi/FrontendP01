function loadStudents() {
  fetch(`${API_BASE_URL}/students`, {
    headers: {
      "Authorization": "Bearer " + getToken()
    }
  })
    .then(res => res.json())
    .then(data => {
      document.getElementById("content").innerHTML =
        data.map(s => `<div>${s.name} - ${s.email}</div>`).join("");
    });
}
