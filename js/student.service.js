function loadProfile() {
  fetch(`${API_BASE_URL}/students/me`, {
    headers: {
      "Authorization": "Bearer " + getToken()
    }
  })
    .then(res => res.json())
    .then(student => {
      document.getElementById("profileContent").innerHTML = `
      <div class="table-row"><strong>Name:</strong> ${student.name}</div>
      <div class="table-row"><strong>Email:</strong> ${student.email}</div>
      <div class="table-row"><strong>Date of Birth:</strong> ${student.dateOfBirth}</div>
    `;
    })
    .catch(() => {
      document.getElementById("profileContent").innerHTML =
        "<p class='placeholder'>Failed to load profile</p>";
    });
}
