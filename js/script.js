document.addEventListener("DOMContentLoaded", function () {

  // Highlight active page in navigation
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a").forEach(link => {
    const href = link.getAttribute("href");
    if (href === currentPage || (currentPage === "" && href === "index.html")) {
      link.classList.add("active");
    }
  });

  // Toggle hamburger menu on mobile
  const toggle = document.querySelector(".nav-toggle");
  const navLinks = document.querySelector(".nav-links");
  if (toggle && navLinks) {
    toggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      toggle.classList.toggle("open", isOpen);
      toggle.setAttribute("aria-expanded", isOpen);
    });
    navLinks.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        toggle.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Form validation for contact page
  const form = document.getElementById("contactForm");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      let valid = true;

      ["name", "email", "message"].forEach(id => {
        const field = document.getElementById(id);
        if (!field) return;
        if (!field.value.trim()) {
          field.classList.add("error");
          valid = false;
        } else {
          field.classList.remove("error");
        }
      });

      const emailField = document.getElementById("email");
      if (emailField && emailField.value && !emailField.value.includes("@")) {
        emailField.classList.add("error");
        valid = false;
      }

      if (!valid) return;

      const successMsg = document.getElementById("form-success");
      if (successMsg) successMsg.style.display = "block";

      const submitBtn = form.querySelector(".form-submit");
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Message Sent ✓";
        setTimeout(() => {
          submitBtn.disabled = false;
          submitBtn.textContent = "Send Message";
          if (successMsg) successMsg.style.display = "none";
          form.reset();
        }, 5000);
      }
    });

    // Reset errors when user starts typing
    form.querySelectorAll("input, textarea").forEach(field => {
      field.addEventListener("input", () => field.classList.remove("error"));
    });
  }

  // Filter menu items by category
  const filterBtns = document.querySelectorAll(".filter-btn");
  const menuCards = document.querySelectorAll(".coffee-card[data-category]");
  const menuEmpty = document.querySelector(".menu-empty");

  if (filterBtns.length && menuCards.length) {
    filterBtns.forEach(btn => {
      btn.addEventListener("click", () => {
        filterBtns.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");

        const filter = btn.dataset.filter;
        let visible = 0;
        menuCards.forEach(card => {
          const match = filter === "all" || card.dataset.category === filter;
          card.style.display = match ? "" : "none";
          if (match) visible++;
        });
        if (menuEmpty) menuEmpty.style.display = visible === 0 ? "block" : "none";
      });
    });
  }

});