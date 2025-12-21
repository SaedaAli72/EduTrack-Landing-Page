
const section = document.getElementById("testimonials");

  window.addEventListener("scroll", () => {
    const rect = section.getBoundingClientRect();
    const windowHeight = window.innerHeight;

    if (rect.top < windowHeight && rect.bottom > 0) {
      const progress = Math.min(
        Math.max((windowHeight - rect.top) / (rect.height + windowHeight), 0),
        1
      );

      const start = 31; 
      const end = 18;   

      const value = Math.round(start - (start - end) * progress);
      const hex = value.toString(16).padStart(2, "0");

      section.style.backgroundColor = `#${hex}${hex}${hex}`;
    }
  });
  