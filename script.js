// Dark mode button
var themeButton = document.getElementById("theme");
themeButton.onclick = function () {
  if (themeButton.textContent == "Dark mode") {
    document.documentElement.setAttribute("data-bs-theme", "dark");
    themeButton.textContent = "Light mode";
  } else {
    document.documentElement.setAttribute("data-bs-theme", "light");
    themeButton.textContent = "Dark mode";
  }
};

// Fact button (home page only)
var factButton = document.getElementById("factButton");
if (factButton) {
  factButton.onclick = function () {
    document.getElementById("fact").textContent = "I was born in Waupaca, WI.";
  };
}

// Form check (About page only)
var form = document.getElementById("contact");
if (form) {
  form.onsubmit = function () {
    var email = document.getElementById("email").value;
    var pattern = /.+@.+\..+/; // text, @, text, a dot, text
    var result = document.getElementById("result");
    if (pattern.test(email)) {
      result.textContent = "Your email looks good.";
    } else {
      result.textContent = "Enter an email like name@example.com.";
    }
    return false; // stops the page from reloading
  };
}
