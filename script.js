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
var factButton = document.getElementById("factButton");
if (factButton) {
  factButton.onclick = function () {
    document.getElementById("fact").textContent = "I was born in Waupaca, WI.";
  };
}
var form = document.getElementById("contact");
if (form) {
  form.onsubmit = function () {
    var email = document.getElementById("email").value;
    var pattern = /.+@.+\..+/;
    var result = document.getElementById("result");
    if (pattern.test(email)) {
      result.textContent = "Your email looks good.";
    } else {
      result.textContent = "Enter an email like name@example.com.";
    }
    return false;
  };
}
