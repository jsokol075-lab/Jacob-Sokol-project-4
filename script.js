// Dark mode: changes the page's appearance and remembers the choice
const themeButton = document.getElementById("theme");
function setTheme(dark) {
  document.documentElement.setAttribute("data-bs-theme", dark ? "dark" : "light");
  themeButton.setAttribute("aria-pressed", dark);
}
setTheme(localStorage.getItem("theme") === "dark");
themeButton.addEventListener("click", () => {
  const dark = themeButton.getAttribute("aria-pressed") !== "true";
  setTheme(dark);
  localStorage.setItem("theme", dark ? "dark" : "light");
});

// Home page: read JSON and put a fact on the page
const factButton = document.getElementById("factButton");
if (factButton) {
  const facts = JSON.parse(document.getElementById("facts").textContent);
  let next = 0;
  factButton.addEventListener("click", () => {
    document.getElementById("fact").textContent = facts[next];
    next = (next + 1) % facts.length;
  });
}

// About page: check the form with a regular expression
const form = document.getElementById("contact");
if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const result = document.getElementById("result");
    if (!name) result.textContent = "Enter your name.";
    else if (!emailPattern.test(email)) result.textContent = "Enter an email like name@example.com.";
    else result.textContent = "Thanks, " + name + ". Your entries look good.";
  });
}
