// == المتغيرات الأساسية ==
const tabs = document.querySelector(".tabs");
const buttons = tabs.querySelectorAll("button");
const studentTable = document.getElementById("studentTable");
const line = document.querySelector(".line");
const studentBtn = document.getElementById("studentTab");
const sideBarSelector = document.querySelector(".selectorsCombined");
const allSelectors = document.querySelectorAll(".selectors");

// إخفاء جميع الجداول (حالياً جدول الطلاب فقط)
function removeAllTables() {
  studentTable.classList.add("hidden");
}

// إزالة حالة التمييز من كل السلكترات
function removeActiveBar() {
  allSelectors.forEach((selector) => selector.classList.remove("activeBar"));
}

// إزالة التمييز من أزرار التابس
function removeActive() {
  buttons.forEach((btn) => btn.classList.remove("active"));
}

// تهيئة العرض الأولي
removeAllTables();
studentTable.classList.remove("hidden"); // عرض جدول الطلاب فقط
line.style.left = studentBtn.offsetLeft + "px";
line.style.width = studentBtn.offsetWidth + "px";

// حدث النقر على قائمة السلكترات الجانبية (الجانب الأيمن مثلاً)
sideBarSelector.addEventListener("click", function (event) {
  const clickedSelector = event.target;
  if (
    clickedSelector.classList.contains("selectors") &&
    clickedSelector.classList.contains("default")
  ) {
    removeActiveBar();
    clickedSelector.classList.add("activeBar");
  }
});

// حدث النقر على التابات العلوية
tabs.addEventListener("click", function (event) {
  const clickedButton = event.target;
  if (clickedButton.tagName === "BUTTON") {
    removeActive();
    removeAllTables(); // إخفاء جدول الطلاب حالياً
    clickedButton.classList.add("active");

    if (clickedButton.id === "studentTab") {
      studentTable.classList.remove("hidden"); // عرض جدول الطلاب فقط
    }

    // تحريك الشريط السفلي للتاب المحدد
    line.style.width = clickedButton.offsetWidth + "px";
    line.style.left = clickedButton.offsetLeft + "px";
  }
});

// =========== amCharts (الرسم البياني) ===========
var root = am5.Root.new("chartdiv1");
root.setThemes([am5themes_Animated.new(root)]);
var chart = root.container.children.push(
  am5xy.XYChart.new(root, {
    panX: true,
    panY: true,
    wheelX: "panX",
    wheelY: "zoomX",
    pinchZoomX: true,
    paddingLeft: 0,
    paddingRight: 1,
  })
);
var cursor = chart.set("cursor", am5xy.XYCursor.new(root, {}));
cursor.lineY.set("visible", false);
var xRenderer = am5xy.AxisRendererX.new(root, {
  minGridDistance: 0,
  minorGridEnabled: false,
});
xRenderer.labels.template.setAll({
  rotation: -90,
  centerY: am5.p50,
  centerX: am5.p100,
  paddingRight: 15,
});
xRenderer.grid.template.setAll({ location: 1 });
var xAxis = chart.xAxes.push(
  am5xy.CategoryAxis.new(root, {
    maxDeviation: 0.3,
    categoryField: "year",
    renderer: xRenderer,
    tooltip: am5.Tooltip.new(root, {}),
  })
);
var yRenderer = am5xy.AxisRendererY.new(root, { strokeOpacity: 0 });
var yAxis = chart.yAxes.push(
  am5xy.ValueAxis.new(root, { maxDeviation: 0.3, renderer: yRenderer })
);
yAxis.get("renderer").grid.template.set("forceHidden", true);
xAxis.get("renderer").grid.template.set("forceHidden", true);
var series = chart.series.push(
  am5xy.ColumnSeries.new(root, {
    name: "Series 1",
    xAxis: xAxis,
    yAxis: yAxis,
    valueYField: "value",
    sequencedInterpolation: true,
    categoryXField: "year",
    tooltip: am5.Tooltip.new(root, { labelText: "{valueY}" }),
  })
);
series.columns.template.setAll({
  cornerRadiusTL: 5,
  cornerRadiusTR: 5,
  strokeOpacity: 0,
});
series.columns.template.adapters.add("fill", (fill, target) =>
  chart.get("colors").getIndex(series.columns.indexOf(target))
);
series.columns.template.adapters.add("stroke", (stroke, target) =>
  chart.get("colors").getIndex(series.columns.indexOf(target))
);
var data = [
  { year: "2017", value: 650 },
  { year: "2018", value: 550 },
  { year: "2019", value: 700 },
  { year: "2020", value: 400 },
  { year: "2021", value: 800 },
  { year: "2022", value: 450 },
  { year: "2023", value: 750 },
  { year: "2024", value: 600 },
];
xAxis.data.setAll(data);
series.data.setAll(data);
series.appear(1000);
chart.appear(1000, 100);

// دالة إظهار أو إخفاء الشريط الجانبي الأيمن
function toggleRightBar() {
  const rightBar = document.querySelector(".rightBar");
  if (rightBar) {
    rightBar.classList.toggle("visible");
  }
}

// ================== عند تحميل الصفحة ===================
document.addEventListener("DOMContentLoaded", function () {
  // تعريف عناصر صفحة الطلاب والأساتذة
  const studentButton = document.getElementById("studentButton");
  const studentSection = document.getElementById("studentSection");
  const teacherButton = document.getElementById("teacherButton");
  const teacherSection = document.getElementById("teacherSection");

  let filteredTeachers = [];

  // فلترة الطلاب حسب البحث
  document
    .getElementById("search-box-students")
    .addEventListener("input", function () {
      const query = this.value.toLowerCase();
      filteredStudents = students.filter(
        (s) =>
          s.name.toLowerCase().includes(query) ||
          s.department.toLowerCase().includes(query) ||
          s.major.toLowerCase().includes(query)
      );
      renderStudentTable();
    });

  // دالة عرض جدول الطلاب
  function renderStudentTable() {
    const tableBody = document.getElementById("studentTableBody");
    tableBody.innerHTML = "";
    filteredStudents.forEach((student) => {
      let statusColor = "black";
      switch (student.status.toLowerCase()) {
        case "active":
          statusColor = "green";
          break;
        case "inactive":
          statusColor = "red";
          break;
        case "onleave":
          statusColor = "orange";
          break;
      }

      const row = document.createElement("tr");
      row.innerHTML = `
        <td style="display: flex; align-items: center; gap: 0.5rem;">
          <img src="${student.avatar}" alt="Avatar" style="width:40px; height:40px; border-radius:50%;">
          <div>
            <b>${student.name}</b><br>
            <small style="color: var(--color-info);">${student.email}</small>
          </div>
        </td>
        <td>${student.department}</td>
        <td>${student.major}</td>
        <td>${student.location}</td>
        <td>${student.dateOfEnrollment}</td>
        <td style="color: ${statusColor}; font-weight: bold;">${student.status}</td>
      `;
      tableBody.appendChild(row);
    });
  }

  // فلترة الأساتذة حسب البحث
  document
    .getElementById("search-box-teachers")
    .addEventListener("input", function () {
      const query = this.value.toLowerCase();
      filteredTeachers = filteredTeachers.filter(
        (t) =>
          (t.name && t.name.toLowerCase().includes(query)) ||
          (t.specialty && t.specialty.toLowerCase().includes(query)) ||
          (t.classes && t.classes.toLowerCase().includes(query))
      );
      renderTeacherTable();
    });

  // دالة عرض جدول الأساتذة
  function renderTeacherTable() {
    const tbody = document.getElementById("employee-body");
    tbody.innerHTML = "";
    filteredTeachers.forEach((teacher) => {
      let statusColor = "black";
      if (teacher.status) {
        switch (teacher.status.toLowerCase()) {
          case "active":
            statusColor = "green";
            break;
          case "inactive":
            statusColor = "red";
            break;
          case "onleave":
            statusColor = "orange";
            break;
        }
      }

      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${teacher.name || ""}</td>
        <td>${teacher.specialty || ""}</td>
        <td>${teacher.classes || ""}</td>
        <td>${teacher.date_of_hire || ""}</td>
        <td>${teacher.location || ""}</td>
        <td style="color: ${statusColor}; font-weight: bold;">${
        teacher.status || ""
      }</td>
      `;
      tbody.appendChild(row);
    });
  }

  // جلب بيانات الأساتذة من السيرفر
  async function fetchTeachers() {
    try {
      const semester = "s1"; // غيّر الفصل حسب الحاجة أو اجلبه من مكان آخر
      const res = await fetch(`/api/teachers?semester=${semester}`);
      if (!res.ok) throw new Error("فشل جلب بيانات الأساتذة");
      const data = await res.json();
      filteredTeachers = data;
      renderTeacherTable();
    } catch (err) {
      console.error(err);
      const tbody = document.getElementById("employee-body");
      tbody.innerHTML = `<tr><td colspan="6" style="color:red; text-align:center;">خطأ في تحميل بيانات الأساتذة</td></tr>`;
    }
  }

  // التنقل بين الأقسام الطلاب والأساتذة
  function toggleSections(showSection) {
    [studentSection, teacherSection].forEach((sec) => {
      sec.style.display = "none";
    });
    showSection.style.display = "block";
  }

  // أحداث الأزرار
  studentButton.addEventListener("click", () => {
    toggleSections(studentSection);
    loadStudentData(currentPage);
  });

  teacherButton.addEventListener("click", () => {
    toggleSections(teacherSection);
    fetchTeachers();
  });

  // عرض الطلاب بشكل افتراضي عند تحميل الصفحة
  toggleSections(studentSection);
  renderStudentTable();
});

// دور المستخدم من الجلسة (تستخدم داخل HTML في سكربت منفصل)
const userRole = "{{ session['role'] }}";

// دالة لجلب الإعلانات وعرضها
function fetchAnnouncements() {
  fetch("/get_announcements")
    .then((response) => response.json())
    .then((data) => {
      const container = document.getElementById("announcements-container");
      container.innerHTML = "";

      if (data.length > 0) {
        data.forEach((announcement) => {
          const announcementDiv = document.createElement("div");
          announcementDiv.classList.add("announcement");
          announcementDiv.innerHTML = `
            <h4>${announcement.type}</h4>
            <p>${announcement.content}</p>
            <p><strong>الأستاذ:</strong> ${
              announcement.teacher_name
                ? announcement.teacher_name
                : "غير متوفر"
            }</p>
            <p class="text-muted">نُشر في: ${
              announcement.timestamp || "غير متوفر"
            }</p>
          `;
          container.appendChild(announcementDiv);
        });
      } else {
        container.innerHTML =
          "<p class='text-muted'>لا توجد إعلانات متاحة حاليًا.</p>";
      }
    })
    .catch((error) => {
      console.error("Error fetching announcements:", error);
    });
}

// استدعاء دالة الإعلانات عند تحميل الصفحة (يمكن استدعاؤها حسب الحاجة)
window.onload = function () {
  fetchAnnouncements();
};

// رسم بياني دائري لنسبة الطلاب حسب النوع (ذكور / إناث)
var root2 = am5.Root.new("chartdiv2");

root2.setThemes([am5themes_Animated.new(root2)]);

var chart2 = root2.container.children.push(
  am5percent.PieChart.new(root2, {
    layout: root2.verticalLayout,
  })
);

var series2 = chart2.series.push(
  am5percent.PieSeries.new(root2, {
    name: "نسبة النوع",
    valueField: "value",
    categoryField: "category",
  })
);

// تخصيص الألوان: أزرق للذكور، وردي للإناث
series2.get("colors").set("colors", [
  am5.color(0x007bff), // أزرق: ذكر
  am5.color(0xff69b4), // وردي: أنثى
]);

series2.slices.template.setAll({
  stroke: am5.color(0xffffff),
  strokeWidth: 2,
});

// بيانات النوع: ذكر وإناث
var genderRatioData = [
  { category: "ذكر", value: 720 },
  { category: "أنثى", value: 500 },
];

series2.data.setAll(genderRatioData);

series2.appear(1000, 100);
chart2.appear(1000, 100);

// رسم بياني دائري صغير داخل "ملخص الأداء العام"
var rootSmall = am5.Root.new("smallChart");

rootSmall.setThemes([am5themes_Animated.new(rootSmall)]);

var chartSmall = rootSmall.container.children.push(
  am5percent.PieChart.new(rootSmall, {
    layout: rootSmall.verticalLayout,
    innerRadius: am5.percent(40), // لجعل الرسم حلقي
  })
);

var seriesSmall = chartSmall.series.push(
  am5percent.PieSeries.new(rootSmall, {
    name: "نسبة الأداء",
    categoryField: "category",
    valueField: "value",
  })
);

seriesSmall.get("colors").set("colors", [
  am5.color(0x28a745), // ناجح - أخضر
  am5.color(0xdc3545), // راسب - أحمر
]);

seriesSmall.data.setAll([
  { category: "ناجحين", value: 1037 },
  { category: "راسبين", value: 183 },
]);

seriesSmall.appear(1000, 100);
chartSmall.appear(1000, 100);
