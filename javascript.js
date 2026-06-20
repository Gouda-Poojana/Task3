document.addEventListener("DOMContentLoaded", () => {

  const input = document.getElementById("searchInput");
  const searchBtn = document.getElementById("searchBtn");
  const luckyBtn = document.getElementById("luckyBtn");
  const suggestionsBox = document.getElementById("suggestions");
  const micBtn = document.getElementById("micBtn");

  const sites = ["google", "youtube", "netflix", "github", "instagram", "facebook", "chatgpt"];

  /* =========================
     SEARCH FUNCTION
  ========================= */
  function searchAction(value) {
    value = value.trim().toLowerCase();

    if (value === "") {
      alert("Please type something");
      return;
    }

    // Direct redirects
    if (value === "netflix") {
      window.location.href = "https://www.netflix.com";
    }
    else if (value === "youtube") {
      window.location.href = "https://www.youtube.com";
    }
    else if (value === "github") {
      window.location.href = "https://github.com";
    }
    else {
      window.location.href = "https://www.google.com/search?q=" + value;
    }

    input.value = "";
  }

  /* =========================
     SEARCH BUTTON
  ========================= */
  searchBtn.addEventListener("click", () => {
    searchAction(input.value);
  });

  /* =========================
     ENTER KEY
  ========================= */
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      searchAction(input.value);
    }
  });

  /* =========================
     SUGGESTIONS
  ========================= */
  input.addEventListener("input", () => {
    let value = input.value.toLowerCase();
    suggestionsBox.innerHTML = "";

    if (value === "") {
      suggestionsBox.style.display = "none";
      return;
    }

    let filtered = sites.filter(site => site.startsWith(value));

    filtered.forEach(item => {
      let div = document.createElement("div");
      div.innerText = item;

      div.onclick = () => {
        input.value = item;
        suggestionsBox.style.display = "none";
      };

      suggestionsBox.appendChild(div);
    });

    suggestionsBox.style.display = "block";
  });

  /* =========================
     VOICE SEARCH
  ========================= */
  micBtn.addEventListener("click", () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Voice search not supported");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";

    recognition.onresult = (event) => {
      input.value = event.results[0][0].transcript;
    };

    recognition.start();
  });

  /* =========================
     I'M FEELING LUCKY
  ========================= */
  luckyBtn.addEventListener("click", () => {
    window.location.href = "https://www.google.com/doodles";
  });

  /* =========================
     DARK MODE (BONUS FEATURE)
  ========================= */
  document.addEventListener("keydown", (e) => {
    if (e.key === "d") {
      document.body.classList.toggle("dark-mode");
    }
  });

});