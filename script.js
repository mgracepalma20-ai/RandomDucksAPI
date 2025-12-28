const btn = document.getElementById("btn");
const duckImg = document.getElementById("duckImg");
const statusText = document.getElementById("status");

const API_URL = "https://random-d.uk/api/v2/random";

btn.addEventListener("click", () => {
  statusText.textContent = "Loading duck...";
  duckImg.style.display = "block";
  duckImg.src = "https://random-d.uk/api/v2/randomimg?" + Date.now();
});


async function fetchDuck() {
  statusText.textContent = "Loading duck...";
  duckImg.style.display = "none";
  btn.disabled = true;

  try {
    const response = await fetch(API_URL, {
      cache: "no-store"
    });

    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }

    const data = await response.json();
    console.log("API response:", data); // 👈 IMPORTANT

    if (!data.url) {
      throw new Error("No image URL returned");
    }

    duckImg.src = data.url;
    duckImg.onload = () => {
      duckImg.style.display = "block";
      statusText.textContent = "Quack! Duck loaded successfully 🦆";
    };

    duckImg.onerror = () => {
      statusText.textContent = "Duck image failed to load 😬";
    };

  } catch (error) {
    console.error("Fetch error:", error);
    statusText.textContent = "Error fetching duck 😵 (check console)";
  } finally {
    btn.disabled = false;
  }
}
