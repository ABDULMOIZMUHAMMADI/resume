// ---------- 1. Project filter ----------
const filterButtons = document.querySelectorAll(".filter");
const projects = document.querySelectorAll(".project");
const count = document.getElementById("count");

function showProjects(category) {
  let total = 0;

  projects.forEach(function (project) {
    const match = category === "all" || project.dataset.category === category;
    project.classList.toggle("hide", !match);
    if (match) {
      total = total + 1;
    }
  });

  count.textContent = "Showing " + total + (total === 1 ? " project" : " projects");
}

filterButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    filterButtons.forEach(function (other) {
      other.classList.remove("active");
      other.setAttribute("aria-pressed", "false");
    });
    button.classList.add("active");
    button.setAttribute("aria-pressed", "true");
    showProjects(button.dataset.filter);
  });
});

showProjects("all");

// ---------- 2. Dark mode ----------
const themeButton = document.getElementById("theme-button");

function setTheme(theme) {
  const isDark = theme === "dark";
  document.body.classList.toggle("dark", isDark);
  themeButton.textContent = isDark ? "Light mode" : "Dark mode";
}

themeButton.addEventListener("click", function () {
  const newTheme = document.body.classList.contains("dark") ? "light" : "dark";
  setTheme(newTheme);
  // Save the choice so it stays same on next visit
  try {
    localStorage.setItem("theme", newTheme);
  } catch (error) {
    // Some browsers block storage, page will still work
  }
});

try {
  setTheme(localStorage.getItem("theme") || "dark");
} catch (error) {
  setTheme("dark");
}

// ---------- 3. Mobile menu ----------
const menuButton = document.getElementById("menu-button");
const menu = document.getElementById("menu");

function setMenu(open) {
  menu.classList.toggle("open", open);
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.textContent = open ? "Close" : "Menu";
}

menuButton.addEventListener("click", function () {
  setMenu(!menu.classList.contains("open"));
});

// Close the menu after a link is pressed
menu.querySelectorAll("a").forEach(function (link) {
  link.addEventListener("click", function () {
    setMenu(false);
  });
});
