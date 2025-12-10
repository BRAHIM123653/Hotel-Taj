// التعامل مع زر المشاركة
document.querySelectorAll(".btn-share").forEach((button) => {
  button.addEventListener("click", async (e) => {
    const footer = e.target.closest("footer");
    const card = footer.closest(".announcement-card");
    const modal = document.getElementById("shareModal");
    const modalImageContainer = document.getElementById("modalImageContainer");

    modalImageContainer.innerHTML = "<p>جارٍ تجهيز لقطة الإعلان...</p>";
    modal.style.display = "flex";

    try {
      const canvas = await html2canvas(card);
      const img = document.createElement("img");
      img.src = canvas.toDataURL("image/png");
      img.style.maxWidth = "100%";
      img.style.borderRadius = "8px";

      modalImageContainer.innerHTML = ""; // نظف المحتوى
      modalImageContainer.appendChild(img);

      // زر الحفظ
      document.getElementById("saveBtn").onclick = () => {
        const link = document.createElement("a");
        link.href = img.src;
        link.download = "announcement.png";
        link.click();
      };

      // زر الإلغاء
      document.getElementById("cancelBtn").onclick = () => {
        modal.style.display = "none";
        modalImageContainer.innerHTML = "";
      };
    } catch (error) {
      modalImageContainer.innerHTML =
        "<p>حدث خطأ أثناء التقاط لقطة الشاشة.</p>";
      console.error(error);
    }
  });
});
