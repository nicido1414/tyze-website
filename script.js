const menuToggle = document.getElementById("menuToggle");
const siteNav = document.getElementById("siteNav");
const copyEmailBtn = document.getElementById("copyEmailBtn");
const copyFeedback = document.getElementById("copyFeedback");
const quoteForm = document.getElementById("quoteForm");
const copyRequestBtn = document.getElementById("copyRequestBtn");
const requestFeedback = document.getElementById("requestFeedback");

if (menuToggle && siteNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  siteNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      siteNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

if (copyEmailBtn) {
  copyEmailBtn.addEventListener("click", async () => {
    const email = copyEmailBtn.dataset.email;

    try {
      await navigator.clipboard.writeText(email);
      copyFeedback.textContent = "Email address copied.";
    } catch (error) {
      copyFeedback.textContent = "Copy failed. Please copy: " + email;
    }

    setTimeout(() => {
      copyFeedback.textContent = "";
    }, 2500);
  });
}

function getSelectedServices() {
  return Array.from(document.querySelectorAll('input[name="services"]:checked')).map(
    (checkbox) => checkbox.value
  );
}

function buildRequestText() {
  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const email = document.getElementById("email").value.trim();
  const location = document.getElementById("location").value.trim();
  const customRequest = document.getElementById("customRequest").value.trim();
  const message = document.getElementById("message").value.trim();
  const services = getSelectedServices();

  const servicesLine = services.length ? services.join(", ") : "Not specified";
  const customLine = customRequest || "None provided";

  return [
    "Quote Request for Tyze Home Solutions",
    "",
    "Name: " + name,
    "Phone: " + (phone || "Not provided"),
    "Email: " + email,
    "Location: " + (location || "Not provided"),
    "Services Requested: " + servicesLine,
    "Custom Request: " + customLine,
    "",
    "Project Details:",
    message
  ].join("\n");
}

if (quoteForm) {
  quoteForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !message) {
      requestFeedback.textContent = "Please fill in name, email, and project details.";
      return;
    }

    const subject = encodeURIComponent("Quote Request - Tyze Home Solutions");
    const body = encodeURIComponent(buildRequestText());
    const mailtoLink = `mailto:t-queen@sbcglobal.net?subject=${subject}&body=${body}`;

    window.location.href = mailtoLink;

    requestFeedback.textContent = "Opening your email app with the request details.";
    setTimeout(() => {
      requestFeedback.textContent = "";
    }, 3000);
  });
}

if (copyRequestBtn) {
  copyRequestBtn.addEventListener("click", async () => {
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !message) {
      requestFeedback.textContent = "Please fill in name, email, and project details first.";
      return;
    }

    try {
      await navigator.clipboard.writeText(buildRequestText());
      requestFeedback.textContent = "Request details copied.";
    } catch (error) {
      requestFeedback.textContent = "Copy failed. You can still use Open Email Draft.";
    }

    setTimeout(() => {
      requestFeedback.textContent = "";
    }, 3000);
  });
}

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.14
  }
);

revealElements.forEach((element) => {
  revealObserver.observe(element);
});
