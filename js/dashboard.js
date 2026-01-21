function loadStudents() {
  const token = localStorage.getItem("token");

  fetch("http://localhost:8080/api/v1/students", {
    headers: {
      "Authorization": "Bearer " + token
    }
  })
    .then(res => res.json())
    .then(data => {
      list.innerHTML = "";
      data.forEach(s => {
        list.innerHTML += `
        <div class="card">
          <strong>${s.name}</strong><br>
          ${s.email}
        </div>
      `;
      });
    });
}
