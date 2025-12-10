document.addEventListener("DOMContentLoaded", function () {
  const uploadForm = document.getElementById("uploadForm");
  const confirmationMessage = document.getElementById("confirmationMessage");

  // ✅ دالة رفع الملفات
  if (uploadForm) {
    uploadForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const fileInput = document.getElementById("fileInput");
      const filenameInput = document.getElementById("filenameInput");
      const semesterSelect = document.getElementById("semesterSelect");
      const publicationSelect = document.getElementById("lessonsSelect");

      if (!fileInput?.files?.length) return alert("❌ يرجى اختيار ملف للرفع.");
      if (!semesterSelect?.value) return alert("❌ يرجى اختيار الفصل.");
      if (!filenameInput?.value.trim())
        return alert("❌ يرجى إدخال عنوان الملف.");
      if (!publicationSelect?.value) return alert("❌ يرجى اختيار نوع النشر.");

      const formData = new FormData();
      formData.append("file", fileInput.files[0]);
      formData.append("filename", filenameInput.value.trim());
      formData.append("semester", semesterSelect.value);
      formData.append("publication_type", publicationSelect.value);

      fetch("/upload_file", { method: "POST", body: formData })
        .then((res) => res.json())
        .then((data) => {
          if (data.success) {
            confirmationMessage.style.display = "block";
            confirmationMessage.querySelector("p").innerText = data.message;
            uploadForm.reset();
            setTimeout(() => {
              confirmationMessage.style.display = "none";
              document.getElementById("fileUploadModal").style.display = "none";
            }, 3000);
          } else {
            alert(`❌ ${data.message}`);
          }
        })
        .catch((err) => {
          console.error("Upload error:", err);
          alert("❌ حدث خطأ أثناء رفع الملف.");
        });
    });
  }

  // ✅ فتح نافذة الملفات
  document
    .getElementById("viewFilesButton")
    ?.addEventListener("click", () => fetchFolders(true));

  // ✅ فتح نافذة الرفع
  document.getElementById("uploadButton")?.addEventListener("click", (e) => {
    e.preventDefault();
    document.getElementById("fileUploadModal").style.display = "block";
  });

  // ✅ إغلاق نافذة الرفع
  document.getElementById("closeModalButton")?.addEventListener("click", () => {
    document.getElementById("fileUploadModal").style.display = "none";
  });

  // ✅ تغيير صورة البروفايل من الاختيارات
  window.selectSuggestedImage = function (src) {
    document.getElementById("profile-image").src = src;
    document.getElementById("profile-image-header").src = src;

    fetch("/update_profile_image", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ image_url: src }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.success) alert("✅ تم تحديث الصورة بنجاح");
        else alert("❌ حدث خطأ أثناء التحديث: " + data.message);
      })
      .catch((err) => {
        console.error("❌ فشل:", err);
        alert("❌ فشل الاتصال بالخادم.");
      });
  };

  // ✅ تحميل صورة جديدة من الجهاز
  document
    .getElementById("file-input")
    ?.addEventListener("change", function () {
      const file = this.files[0];
      if (!file) return;

      const formData = new FormData();
      formData.append("image", file);

      fetch("/upload_profile_image", {
        method: "POST",
        body: formData,
      })
        .then((res) => res.json())
        .then((data) => {
          if (data.success && data.image_url) {
            document.getElementById("profile-image").src = data.image_url;
            document.getElementById("profile-image-header").src =
              data.image_url;
            alert("✅ تم رفع الصورة وتحديث الحساب.");
          } else {
            alert("❌ فشل: " + data.message);
          }
        })
        .catch((err) => {
          console.error("❌ رفع الصورة:", err);
          alert("❌ حدث خطأ أثناء رفع الصورة.");
        });
    });

  // ✅ دالة عرض الملف بعد التأكد من البريد
  // في file-management.js
  window.viewFile = function (teacherEmail, semester, category, fileName) {
    console.log("فتح الملف:", teacherEmail, semester, category, fileName);
    const fileUrl = `/media/uploads/files/${encodeURIComponent(
      teacherEmail
    )}/${encodeURIComponent(semester)}/${encodeURIComponent(
      category
    )}/${encodeURIComponent(fileName)}`;
    window.open(fileUrl, "_blank");
  };
});

// ✅ باقي الدوال بدون تعديل هيكلي لأن استعمالها جيد
function fetchFolders(showModal = true) {
  fetch(`/retrieve_files`)
    .then((res) => res.json())
    .then((data) => {
      if (data.success && data.type === "semesters") {
        let semesterList =
          "<div class='d-flex flex-wrap justify-content-center'>";
        data.items.forEach((semester) => {
          semesterList += `
            <div class="folder-item" onclick="fetchFiles('${semester}')">
              <div class="file-icon folder"><i class="fas fa-folder"></i></div>
              <div class="file-name">${semester}</div>
            </div>
          `;
        });
        semesterList += "</div>";
        document.getElementById("subjectList").innerHTML = semesterList;
        if (showModal)
          document.getElementById("subjectModal").style.display = "block";
      } else {
        alert(`❌ ${data.message}`);
      }
    })
    .catch((err) => console.error("❌ فشل في جلب الفصول:", err));
}

function fetchFiles(semester) {
  document.getElementById("subjectModal").style.display = "none";
  fetch(`/retrieve_files_detail?semester=${encodeURIComponent(semester)}`)
    .then((res) => res.json())
    .then((data) => {
      if (data.success && data.type === "files") {
        const types = Object.keys(data.items);
        if (types.length === 0) return alert("❌ لا توجد ملفات في هذا الفصل.");

        let html = "";
        types.forEach((type) => {
          html += `
            <div class="folder-item" onclick="showFilesByType('${semester}', '${type}')">
              <div class="file-icon folder"><i class="fas fa-folder-open"></i></div>
              <div class="file-name">${type}</div>
            </div>
          `;
        });
        document.getElementById("publicationTypeList").innerHTML = html;
        document.getElementById("publicationTypeModal").style.display = "block";
      } else {
        alert(`❌ ${data.message}`);
      }
    })
    .catch((err) => console.error("❌ فشل في جلب الملفات:", err));
}

function showFilesByType(semester, type) {
  document.getElementById("publicationTypeModal").style.display = "none";
  fetch(`/retrieve_files_detail?semester=${encodeURIComponent(semester)}`)
    .then((res) => res.json())
    .then((data) => {
      const files = data.items?.[type] || [];
      if (files.length === 0) return alert(`❌ لا توجد ملفات في ${type}`);

      let html = `<h3>📄 الملفات داخل ${type} - ${semester}</h3><div class='d-flex flex-wrap justify-content-center'>`;
      files.forEach((file) => {
        html += `
          <div class="file-item me-3 mb-3">
            <div class="file-icon pdf"><i class="fas fa-file"></i></div>
            <div class="file-name" style="cursor:pointer; color:blue; text-decoration:underline;" onclick="viewFile('${semester}', '${type}', '${file}')">${file}</div>
            <div class="file-actions">
              <button onclick="viewFile('${semester}', '${type}', '${file}')"><i class="fas fa-eye"></i></button>
            </div>
          </div>
        `;
      });
      html += "</div>";
      document.getElementById("fileList").innerHTML = html;
      document.getElementById("fileModal").style.display = "block";
    })
    .catch((err) => console.error("❌ فشل في عرض ملفات النوع:", err));
}

function deleteFile(teacherEmail, folderName, fileName, buttonElement) {
  if (!confirm(`❓ هل تريد حذف الملف "${fileName}"؟`)) return;

  fetch("/delete_files", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      teacher_email: teacherEmail,
      subject: folderName,
      file_name: fileName,
    }),
  })
    .then((res) => res.json())
    .then((data) => {
      if (data.success) {
        alert(`✅ ${data.message}`);
        buttonElement.closest(".file-item")?.remove();
      } else {
        alert(`❌ ${data.message}`);
      }
    })
    .catch((err) => {
      console.error("❌ فشل في حذف الملف:", err);
      alert("❌ حدث خطأ أثناء حذف الملف.");
    });
}
