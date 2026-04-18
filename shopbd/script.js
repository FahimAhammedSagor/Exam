// ===== LIVE CLOCK (time only) =====
function updateClock() {
  var el = document.getElementById("live-clock");
  if (el) {
    el.textContent = new Date().toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
  }
}
setInterval(updateClock, 1000);
updateClock();

// ===== LOGIN FORM =====
var loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();
    var username = document.getElementById("username").value.trim();
    if (!username) { alert("ইউজারনেম দিন!"); return; }
    alert("✅ লগইন সফল হয়েছে!\nস্বাগতম, " + username);
    loginForm.reset();
  });
}

// ===== ADD TO CART =====
document.addEventListener("click", function (e) {
  var btn = e.target.classList.contains("btn-cart") ? e.target : e.target.closest(".btn-cart");
  if (!btn) return;
  var card = btn.closest(".card");
  var name = card ? (card.querySelector(".card-title") || card.querySelector("h5")) : null;
  alert('🛒 "' + (name ? name.textContent : "পণ্য") + '" কার্টে যোগ হয়েছে!');
});

// ===== THUMBNAIL SWITCHER =====
var thumbs = document.querySelectorAll(".thumb-img");
var mainImg = document.getElementById("mainProductImg");
if (thumbs.length && mainImg) {
  thumbs.forEach(function (thumb) {
    thumb.addEventListener("click", function () {
      mainImg.src = this.src;
      thumbs.forEach(function (t) { t.classList.remove("active"); });
      this.classList.add("active");
    });
  });
}
