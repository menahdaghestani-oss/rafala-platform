
const modal = document.getElementById("planningModal");
const form = document.getElementById("planningForm");
const occasionSelect = document.getElementById("formOccasion");

const BOOKING_WHATSAPP = "966548572750";

function openPlanning(occasion = "") {
  if (occasion) {
    occasionSelect.value = occasion;
  }

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}

function closePlanning() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}

document.getElementById("startPlanning")
  .addEventListener("click", () => openPlanning());

document.getElementById("heroPlanning")
  .addEventListener("click", () => openPlanning());

document.getElementById("bannerPlanning")
  .addEventListener("click", () => openPlanning());

document.getElementById("closeModal")
  .addEventListener("click", closePlanning);

modal.addEventListener("click", (event) => {
  if (event.target === modal) {
    closePlanning();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closePlanning();
  }
});

document.querySelectorAll("[data-occasion]").forEach((card) => {
  card.addEventListener("click", () => {
    document.querySelectorAll("[data-occasion]").forEach((item) => {
      item.classList.remove("selected");
    });

    card.classList.add("selected");

    openPlanning(card.dataset.occasion);
  });
});

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const data = new FormData(form);

  const message = [
    "مرحباً رافالا، أرغب بالتخطيط لمناسبة.",
    "",
    "الاسم: " + data.get("name"),
    "رقم التواصل: " + data.get("phone"),
    "نوع المناسبة: " + data.get("occasion"),
    "المدينة: " + data.get("city"),
    "التاريخ: " + (data.get("date") || "لم يحدد"),
    "عدد الضيوف: " + (data.get("guests") || "لم يحدد"),
    "الميزانية: " + (data.get("budget") || "لم تحدد"),
    "تفاصيل إضافية: " + (data.get("details") || "لا يوجد")
  ].join("\n");

  const whatsappURL =
    "https://wa.me/" + BOOKING_WHATSAPP +
    "?text=" + encodeURIComponent(message);

  window.open(whatsappURL, "_blank", "noopener");

  closePlanning();
});

document.getElementById("year").textContent =
  new Date().getFullYear();

// تسجيل خدمة التطبيق للعمل دون اتصال جزئياً
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js")
      .catch((error) => {
        console.error("Service Worker error:", error);
      });
  });
}
