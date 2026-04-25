const servers = [
  "http://localhost:5000",
  "http://localhost:5001"
];

function getServer() {
  return servers[Math.floor(Math.random() * servers.length)];
}

// LOGIN
async function login() {
    
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  const res = await fetch(getServer() + "/login", {
    method: "POST",
    headers: {"Content-Type":"application/json"},
    body: JSON.stringify({ email, password })
  });

  const data = await res.json();

  if (!data.token) {
    alert("Login failed");
    return;
  }
   localStorage.setItem("user_id", data.id);
  localStorage.setItem("token", data.token);
  localStorage.setItem("role", data.role);

  if (data.role === "student") {
    window.location = "student.html";
  } else {
    window.location = "teacher.html";
  }
}

// LOAD ASSIGNMENTS
async function loadAssignments() {
  const token = localStorage.getItem("token");

  const res = await fetch(getServer() + "/assignments", {
    headers: { "authorization": token }
  });

  const data = await res.json();

  let html = "";
  data.forEach(a => {
    html += `<li>${a.title} - Deadline: ${a.deadline}</li>`;
  });

  document.getElementById("assignments").innerHTML = html;
}

// SUBMIT FILE
async function submitAssignment() {
  const token = localStorage.getItem("token");

  const fileInput = document.getElementById("file");
  const assignment_id = document.getElementById("assignment_id").value;

  const formData = new FormData();
  formData.append("file", fileInput.files[0]);
  formData.append("assignment_id", assignment_id);
  formData.append("student_id", localStorage.getItem("user_id")); // demo (can improve later)

  const res = await fetch(getServer() + "/submit", {
    method: "POST",
    headers: { "authorization": token },
    body: formData
  });

  const text = await res.text();
  alert(text);
}

// CREATE ASSIGNMENT (TEACHER)
async function createAssignment() {
  const token = localStorage.getItem("token");

  const title = document.getElementById("title").value;
  const description = document.getElementById("description").value;
  const deadline = document.getElementById("deadline").value;

  const res = await fetch(getServer() + "/assignment/create", {
    method: "POST",
    headers: {
      "Content-Type":"application/json",
      "authorization": token
    },
    body: JSON.stringify({ title, description, deadline, course_id: 1 })
  });

  alert(await res.text());
}

// LOAD SUBMISSIONS (TEACHER)
async function loadSubmissions() {
  const token = localStorage.getItem("token");

  const res = await fetch(getServer() + "/submissions", {
    headers: { "authorization": token }
  });

  const data = await res.json();

  let html = "";
  data.forEach(s => {
    html += `
      <li>
        ${s.student_name} submitted file: ${s.file_path}
        <button onclick="grade(${s.id})">Grade</button>
      </li>`;
  });

  document.getElementById("submissions").innerHTML = html;
}

// GRADE
async function grade(submission_id) {
  const token = localStorage.getItem("token");

  const gradeValue = prompt("Enter grade:");
  const feedback = prompt("Enter feedback:");

  const res = await fetch(getServer() + "/grade", {
    method: "POST",
    headers: {
      "Content-Type":"application/json",
      "authorization": token
    },
    body: JSON.stringify({
      submission_id,
      grade: gradeValue,
      feedback
    })
  });

  alert(await res.text());
}
async function loadGrades() {
  const token = localStorage.getItem("token");
  const student_id = localStorage.getItem("user_id");

  const res = await fetch(getServer() + "/grades/" + student_id, {
    headers: { "authorization": token }
  });

  const data = await res.json();

  let html = "";

  if (data.length === 0) {
    html = "<li>No grades yet</li>";
  } else {
    data.forEach(g => {
      html += `
        <li>
          Assignment ID: ${g.assignment_id} |
          Grade: ${g.grade} |
          Feedback: ${g.feedback}
        </li>
      `;
    });
  }

  document.getElementById("grades").innerHTML = html;
}