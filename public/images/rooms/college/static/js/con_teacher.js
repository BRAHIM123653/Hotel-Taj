// == Elements ==
const dashboardElements = document.querySelectorAll(
  ".topBar, .cardsContainer, .secondRow, .database"
);
const overviewButton = document.getElementById("overviewButton");
const teacherButton = document.getElementById("teacherButton");
const studentButton = document.getElementById("studentButton");
const resultsButton = document.getElementById("resultsButton");
const announcementsButton = document.getElementById("announcementsButton");
const dashboardButton = document.getElementById("dashboardButton");

const overviewSection = document.getElementById("overviewSection");
const teacherSection = document.getElementById("teacherSection");
const studentSection = document.getElementById("studentSection");
const resultsSection = document.getElementById("resultsSection");
const announcementsSection = document.getElementById("announcements-section");

// == Semesters ==
const semesters = ["S1", "S2", "S3", "S4", "SB5", "SB6", "ST5", "ST6"];

let currentPage = 1;
const totalPages = semesters.length;

// == Utility: Toggle Sections ==
function toggleSections(showSection) {
  document
    .querySelectorAll(
      ".body > div, .topBar, .cardsContainer, .secondRow, .database"
    )
    .forEach((section) => (section.style.display = "none"));

  if (
    NodeList.prototype.isPrototypeOf(showSection) ||
    Array.isArray(showSection)
  ) {
    showSection.forEach((el) => (el.style.display = "block"));
  } else {
    showSection.style.display = "block";
  }
}

// == Update Page UI ==
function updatePaginationControls(page) {
  document.getElementById(
    "currentPageDisplay"
  ).textContent = `صفحة ${page} من ${totalPages}`;
  document.getElementById("semesterTitle").textContent = semesters[page - 1];
  document.getElementById("prevPageBtn").disabled = page === 1;
  document.getElementById("nextPageBtn").disabled = page === totalPages;
}
function updateStudentPaginationUI(page) {
  document.getElementById("studentSemesterTitle").textContent =
    semesters[page - 1];
  document.getElementById(
    "studentCurrentPageDisplay"
  ).textContent = `صفحة ${page} من ${studentTotalPages}`;
  document.getElementById("studentPrevPageBtn").disabled = page === 1;
  document.getElementById("studentNextPageBtn").disabled =
    page === studentTotalPages;
}

// == Load Teachers ==
async function loadTeacherData(page = 1) {
  try {
    const semester = semesters[page - 1];
    let teachers = [];

    if (["SB5", "ST5", "SB6", "ST6"].includes(semester)) {
      const res = await fetch(`/api/teachers-by-track?track=${semester}`);
      const data = await res.json();
      if (!data || !data.success || !Array.isArray(data.teachers)) {
        throw new Error(data?.error || "فشل تحميل البيانات");
      }

      teachers = data.teachers.map((t) => ({
        name: t.name,
        second_name: "", // إذا لم تكن موجودة من الـ API
        specialization: "",
        hire_date: "",
        branch: "",
        status: "",
        photo: "",
        subjects: "",
      }));
    } else {
      const res = await fetch(`/api/teachers?semester=${semester}`);
      if (!res.ok) throw new Error("فشل تحميل الأساتذة");
      const data = await res.json();
      if (!data || !data.success || !Array.isArray(data.teachers)) {
        throw new Error(data?.error || "فشل تحميل البيانات");
      }
      teachers = data.teachers;
    }

    const tbody = document.querySelector("#employee-body");
    tbody.innerHTML = "";

    if (!teachers.length) {
      tbody.innerHTML = `<tr><td colspan="6" style="text-align:center; color:gray;">لا يوجد أساتذة حاليا</td></tr>`;
      updatePaginationControls(page);
      return;
    }

    teachers.forEach((t) => {
      const statusColor =
        {
          active: "green",
          inactive: "red",
          onleave: "orange",
        }[t.status?.toLowerCase()] || "black";

      const profile = t.photo
        ? `<img src="${t.photo}" style="width:50px;height:50px;border-radius:50%;object-fit:cover;margin-inline-end:10px;" />`
        : `<div style="width:50px;height:50px;border-radius:50%;background:#ccc;display:inline-block;margin-inline-end:10px;"></div>`;

      const row = `
        <tr>
          <td>
            <div style="display:flex;align-items:center">
              ${profile}
              <div style="display:flex;flex-direction:column">
                <span style="font-weight:bold;">${t.name || ""} ${
        t.second_name || ""
      }</span>
                <span style="color:gray;font-size:12px;">${
                  t.specialization || ""
                }</span>
              </div>
            </div>
          </td>
          <td>${t.subjects || ""}</td>
          <td>${t.hire_date || ""}</td>
          <td>${t.branch || ""}</td>
          <td style="color:${statusColor};font-weight:bold;">${
        t.status || ""
      }</td>
        </tr>
      `;
      tbody.insertAdjacentHTML("beforeend", row);
    });

    updatePaginationControls(page);
  } catch (err) {
    console.error(err);
    document.querySelector(
      "#employee-body"
    ).innerHTML = `<tr><td colspan="6" style="text-align:center; color:red;">حدث خطأ أثناء تحميل البيانات</td></tr>`;
  }
}

// == Load Students ==
let filteredStudents = [];

let studentCurrentPage = 1;
const studentTotalPages = semesters.length;

async function loadStudentData(page = 1) {
  try {
    const semester = semesters[page - 1].replace("الفصل ", "").toLowerCase();
    const res = await fetch(`/api/students?semester=${semester}`);

    if (!res.ok) throw new Error("فشل تحميل الطلاب");
    const students = await res.json();

    filteredStudents = students;
    renderStudentTable(students);
    updateStudentPaginationUI(page);
  } catch (err) {
    console.error(err);
    document.querySelector(
      "#studentTableBody"
    ).innerHTML = `<tr><td colspan="6" style="text-align:center; color:red;">حدث خطأ أثناء تحميل الطلاب</td></tr>`;
  }
}

// == Render Student Table ==
function renderStudentTable(students) {
  const tbody = document.querySelector("#studentTableBody");
  tbody.innerHTML = "";

  if (students.length === 0) {
    tbody.innerHTML = `<tr><td colspan="6" style="text-align:center; color:gray;">لا يوجد نتائج</td></tr>`;
    return;
  }
  students.forEach((s) => {
    const profile = s.profile_image
      ? `<img src="${s.profile_image}" style="width:50px;height:50px;border-radius:50%;object-fit:cover;margin-inline-end:10px;" />`
      : `<div style="width:50px;height:50px;border-radius:50%;background:#ccc;display:inline-block;margin-inline-end:10px;"></div>`;

    const email = s.email
      ? `<a href="mailto:${s.email}" style="color:#007bff;font-size:13px">${s.email}</a>`
      : `<span style="font-size:12px;color:gray;">غير متوفر</span>`;

    const name = `${s.name || ""} ${s.second_name || ""}`;

    const row = `
      <tr>
        <td>
          <div style="display:flex;align-items:center">
            ${profile}
            <div style="display:flex;flex-direction:column">
              <span style="font-weight:bold;">${name}</span>
              ${email}
            </div>
          </div>
        </td>
        <td>${s.semester || ""}</td>
        <td>${s.specialization || ""}</td>
        <td>${s.address || ""}</td>
        <td>${s.enrollment_date || ""}</td>
        <td><span style="color:green;font-weight:bold;">${
          s.status || ""
        }</span></td>
      </tr>
    `;
    tbody.insertAdjacentHTML("beforeend", row);
  });
}

// == Search Students ==
document
  .getElementById("search-box-students")
  .addEventListener("input", function () {
    const query = this.value.toLowerCase();
    const filtered = filteredStudents.filter(
      (s) =>
        `${s.name || ""} ${s.second_name || ""}`
          .toLowerCase()
          .includes(query) ||
        (s.specialization || "").toLowerCase().includes(query) ||
        (s.subject || "").toLowerCase().includes(query)
    );
    renderStudentTable(filtered);
  });

// == Event Listeners ==
overviewButton.addEventListener("click", () => {
  toggleSections(overviewSection);
  setTimeout(drawSmallChart, 100);
});

teacherButton.addEventListener("click", () => {
  toggleSections(teacherSection);
  loadTeacherData(currentPage);
});

studentButton.addEventListener("click", () => {
  toggleSections(studentSection);
  loadStudentData(currentPage);
});

resultsButton.addEventListener("click", () => {
  toggleSections(resultsSection);
  document.getElementById("studentFormContainer").style.display = "block";
  setTimeout(loadResultsData, 100);
});

announcementsButton.addEventListener("click", () => {
  toggleSections(announcementsSection);
});

dashboardButton.addEventListener("click", () => {
  toggleSections(dashboardElements);
});

document.getElementById("prevPageBtn").addEventListener("click", () => {
  if (currentPage > 1) {
    currentPage--;
    loadTeacherData(currentPage);
  }
});

document.getElementById("nextPageBtn").addEventListener("click", () => {
  if (currentPage < totalPages) {
    currentPage++;
    loadTeacherData(currentPage);
  }
});

document.getElementById("studentPrevPageBtn").addEventListener("click", () => {
  if (studentCurrentPage > 1) {
    studentCurrentPage--;
    loadStudentData(studentCurrentPage);
  }
});

document.getElementById("studentNextPageBtn").addEventListener("click", () => {
  if (studentCurrentPage < studentTotalPages) {
    studentCurrentPage++;
    loadStudentData(studentCurrentPage);
  }
});

studentButton.addEventListener("click", () => {
  toggleSections(studentSection);
  studentCurrentPage = 1;
  loadStudentData(studentCurrentPage);
});

// == Initial Load ==
loadTeacherData(currentPage);
