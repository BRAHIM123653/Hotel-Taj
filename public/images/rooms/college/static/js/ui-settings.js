document.addEventListener("DOMContentLoaded", function () {
  // القائمة الجانبية
  document.getElementById("menu-btn")?.addEventListener("click", () => {
    document.getElementById("sidebar")?.classList.add("active");
  });

  document.getElementById("close-btn")?.addEventListener("click", () => {
    document.getElementById("sidebar")?.classList.remove("active");
  });

  // الانتقال إلى إعدادات الخلفية
  document.getElementById("background-btn")?.addEventListener("click", () => {
    document.getElementById("settings-menu")?.classList.remove("active");
    document.getElementById("background-settings")?.classList.add("active");
  });

  document
    .getElementById("close-background-popup")
    ?.addEventListener("click", () => {
      document
        .getElementById("background-settings")
        ?.classList.remove("active");
    });

  // إعدادات اللغة
  document.getElementById("language-btn")?.addEventListener("click", () => {
    document.getElementById("settings-menu")?.classList.remove("active");
    document.getElementById("language-settings")?.classList.add("active");
  });

  document
    .getElementById("close-language-popup")
    ?.addEventListener("click", () => {
      document.getElementById("language-settings")?.classList.remove("active");
    });

  // تغيير اللغة
  const pageGroup = document.body.getAttribute("data-page-group");
  const savedLang = localStorage.getItem(`language_${pageGroup}`) || "ar";

  fetch(`/set_language/${savedLang}`, { method: "POST" }).then(() =>
    loadTranslations(savedLang)
  );

  window.changeLanguage = function (lang) {
    localStorage.setItem(`language_${pageGroup}`, lang);

    fetch(`/change_language/${lang}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.success) updateTranslations(data.translations);
      });

    fetch(`/set_language/${lang}`, { method: "POST" });

    localStorage.setItem(
      "language_update",
      JSON.stringify({ group: pageGroup, lang })
    );
  };

  function loadTranslations(lang) {
    fetch(`/get_translations/${lang}`)
      .then((res) => res.json())
      .then((data) => updateTranslations(data.translations));
  }

  function updateTranslations(translations) {
    document.querySelectorAll("[data-translate]").forEach((el) => {
      const key = el.getAttribute("data-translate");
      if (translations[key]) {
        if (["INPUT", "TEXTAREA"].includes(el.tagName)) {
          el.setAttribute("placeholder", translations[key]);
        } else {
          el.textContent = translations[key];
        }
      }
    });
  }

  window.addEventListener("storage", function (event) {
    if (event.key === "language_update") {
      const data = JSON.parse(event.newValue);
      if (data.group === pageGroup) loadTranslations(data.lang);
    }
  });

  // إعدادات حجم الخط
  document.getElementById("font-size-btn")?.addEventListener("click", () => {
    document.getElementById("settings-menu")?.classList.remove("active");
    document.getElementById("font-size-settings")?.classList.add("active");
  });

  document.getElementById("close-size-popup")?.addEventListener("click", () => {
    document.getElementById("font-size-settings")?.classList.remove("active");
  });

  window.changeFontSize = function (size) {
    const sizeMap = { small: "12px", medium: "16px", large: "20px" };
    document.body.style.fontSize = sizeMap[size] || "16px";
  };

  // إعدادات نوع الخط
  document.getElementById("font-style-btn")?.addEventListener("click", () => {
    document.getElementById("settings-menu")?.classList.remove("active");
    document.getElementById("font-style-settings")?.classList.add("active");
  });

  document
    .getElementById("close-style-popup")
    ?.addEventListener("click", () => {
      document
        .getElementById("font-style-settings")
        ?.classList.remove("active");
    });

  window.changeFontStyle = function (style) {
    document.body.style.fontFamily = style;
  };

  // إعدادات الخلفية
  window.changeMainBackground = function (color) {
    document.body.style.backgroundColor = color;
  };

  window.changeSecondaryBackground = function (newColor) {
    const elements = document.querySelectorAll(".secondary");
    const colorsToReplace = [
      "rgb(255, 39, 112)",
      "rgb(173, 216, 230)",
      "rgb(144, 238, 144)",
    ];

    elements.forEach((el) => {
      const current = getComputedStyle(el).backgroundColor;
      if (colorsToReplace.includes(current)) {
        el.style.backgroundColor = newColor;
      }
    });
  };

  // النوافذ: عن الموقع - الإبلاغ عن مشكلة
  document.getElementById("about-btn")?.addEventListener("click", () => {
    document.getElementById("about-popup")?.classList.add("active");
  });

  document
    .getElementById("close-about-popup")
    ?.addEventListener("click", () => {
      document.getElementById("about-popup")?.classList.remove("active");
    });

  document.getElementById("report-issue-btn")?.addEventListener("click", () => {
    document.getElementById("report-popup")?.classList.add("active");
  });

  document
    .getElementById("close-report-popup")
    ?.addEventListener("click", () => {
      document.getElementById("report-popup")?.classList.remove("active");
    });

  document.getElementById("send-issue-btn")?.addEventListener("click", () => {
    const issueText = document.querySelector("#report-popup textarea").value;
    if (issueText.trim() !== "") {
      console.log("🚨 تم الإبلاغ عن مشكلة:", issueText);
      document.getElementById("report-popup").classList.remove("active");
      document.getElementById("contact-popup").classList.add("active");
    } else {
      alert("❌ يرجى كتابة المشكلة قبل الإرسال.");
    }
  });

  document
    .getElementById("close-contact-popup")
    ?.addEventListener("click", () => {
      document.getElementById("contact-popup").classList.remove("active");
    });
});
