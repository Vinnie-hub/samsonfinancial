(() => {
  const WHATSAPP_NUMBER = "254101001302";

  const header = document.getElementById("siteHeader");
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  /* ---------- Mobile menu ---------- */
  const setMenu = (open) => {
    navLinks.classList.toggle("open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  };

  menuToggle.addEventListener("click", () => setMenu(!navLinks.classList.contains("open")));
  navLinks.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });
  document.addEventListener("click", (e) => {
    if (!header.contains(e.target)) setMenu(false);
  });

  /* ---------- Header shadow on scroll ---------- */
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- Highlight current section in the nav ---------- */
  const navAnchors = [...navLinks.querySelectorAll('a[href^="#"]:not(.btn)')];
  const sections = navAnchors
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          navAnchors.forEach((a) =>
            a.classList.toggle("is-current", a.getAttribute("href") === `#${entry.target.id}`)
          );
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => spy.observe(s));
  }

  /* ---------- Product filter ---------- */
  const filterButtons = document.querySelectorAll(".filter");
  const products = document.querySelectorAll(".product");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const value = btn.dataset.filter;
      filterButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      products.forEach((card) => {
        card.hidden = !(value === "all" || card.dataset.category === value);
      });
    });
  });

  /* ---------- Pre-select the product in the form ---------- */
  const serviceSelect = document.getElementById("service");
  document.querySelectorAll("[data-service]").forEach((link) => {
    link.addEventListener("click", () => { serviceSelect.value = link.dataset.service; });
  });

  /* ---------- Enquiry form -> WhatsApp ---------- */
  const form = document.getElementById("enquiryForm");
  const errorBox = document.getElementById("formError");

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const fields = {
      name: form.elements.name,
      service: form.elements.service,
      message: form.elements.message,
    };
    const values = {
      name: fields.name.value.trim(),
      service: fields.service.value.trim(),
      message: fields.message.value.trim(),
    };

    let firstInvalid = null;
    Object.keys(fields).forEach((key) => {
      const invalid = !values[key];
      fields[key].classList.toggle("is-invalid", invalid);
      fields[key].setAttribute("aria-invalid", String(invalid));
      if (invalid && !firstInvalid) firstInvalid = fields[key];
    });

    if (firstInvalid) {
      errorBox.textContent = "Please fill in your name, choose a product and add a short message.";
      errorBox.hidden = false;
      firstInvalid.focus();
      return;
    }

    errorBox.hidden = true;
    const text =
      `Hello Samson, my name is ${values.name}. I would like to enquire about ${values.service}.\n\n${values.message}`;
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer"
    );
  });

  form.addEventListener("input", (e) => {
    if (e.target.classList.contains("is-invalid") && e.target.value.trim()) {
      e.target.classList.remove("is-invalid");
      e.target.setAttribute("aria-invalid", "false");
    }
  });

  /* ---------- Footer year ---------- */
  document.getElementById("year").textContent = new Date().getFullYear();
})();
