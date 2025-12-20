  // Restore scroll position on page load
  window.onload = function () {
    const scrollPosition = localStorage.getItem("scrollPosition");
    if (scrollPosition) {
      window.scrollTo(0, scrollPosition);
    }
  };

  // Save scroll position on scroll
  window.addEventListener("scroll", function () {
    localStorage.setItem("scrollPosition", window.scrollY);
  });

const section = document.getElementById("testimonials");

  window.addEventListener("scroll", () => {
    const rect = section.getBoundingClientRect();
    const windowHeight = window.innerHeight;

    // لو السكشن دخل الشاشة
    if (rect.top < windowHeight && rect.bottom > 0) {
      const progress = Math.min(
        Math.max((windowHeight - rect.top) / (rect.height + windowHeight), 0),
        1
      );

      // تحويل تدريجي بين اللونين
      const start = 31; // #1F
      const end = 18;   // #12

      const value = Math.round(start - (start - end) * progress);
      const hex = value.toString(16).padStart(2, "0");

      section.style.backgroundColor = `#${hex}${hex}${hex}`;
    }
  });
  