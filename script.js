let menu = document.querySelector(".hamburger");
      let hiddenmenu = document.querySelector(".hiddenmenu");

      menu.addEventListener("click", function () {
        hiddenmenu.classList.toggle("hidden");

        if (
          hamburger.getAttribute("src") ===
          "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b2/Hamburger_icon.svg/250px-Hamburger_icon.svg.png"
        ) {
          hamburger.setAttribute(
            "src",
            "https://cdn-icons-png.flaticon.com/512/657/657059.png"
          );
        } else {
          hamburger.setAttribute(
            "src",
            "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b2/Hamburger_icon.svg/250px-Hamburger_icon.svg.png"
          );
        }
      });