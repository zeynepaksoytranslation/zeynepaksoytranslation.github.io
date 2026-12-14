// Dil değiştirme (TR / EN) – seçim tarayıcıda hatırlanır
(function () {
  var root = document.documentElement;
  var saved = localStorage.getItem("lang");
  if (saved === "en" || saved === "tr") setLang(saved);

  function setLang(l) {
    root.setAttribute("data-lang", l);
    root.setAttribute("lang", l);
    localStorage.setItem("lang", l);
  }

  document.querySelector(".lang-btn").addEventListener("click", function () {
    setLang(root.getAttribute("data-lang") === "tr" ? "en" : "tr");
  });

  // Mobil menü
  var nav = document.querySelector(".nav");
  var menuBtn = document.querySelector(".menu-btn");
  menuBtn.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", open);
  });
  nav.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", function () { nav.classList.remove("open"); });
  });

  // İletişim formu: e-posta uygulamasını hazır mesajla açar (sunucu gerektirmez)
  document.getElementById("contact-form").addEventListener("submit", function (e) {
    e.preventDefault();
    var f = e.target;
    var subject = "Web sitesi talebi: " + f.service.value + " (" + f.pair.value + ")";
    var body =
      "Ad Soyad / Name: " + f.name.value + "\n" +
      "E-posta / Email: " + f.email.value + "\n" +
      "Hizmet / Service: " + f.service.value + "\n" +
      "Dil çifti / Language pair: " + f.pair.value + "\n\n" +
      f.message.value;
    window.location.href = "mailto:zeynepaky3506@gmail.com?subject=" +
      encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
  });
})();
