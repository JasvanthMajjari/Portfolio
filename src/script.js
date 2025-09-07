let icon = document.getElementById("icon");

icon.onclick = function() {
      document.body.classList.toggle("dark-theme");
      if(document.body.classList.contains("dark-theme")) {
            icon.classList.remove("bi-moon-fill");
            icon.classList.add("bi-brightness-low-fill");
            icon.style.color = "white";
            icon.style.fontSize= "25px";
      } else {
            icon.classList.remove("bi-brightness-low-fill");
            icon.classList.add("bi-moon-fill");
            icon.style.color = "black";
            icon.style.fontSize= "15px";
      }
}