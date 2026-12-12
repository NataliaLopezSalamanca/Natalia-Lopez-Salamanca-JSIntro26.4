const starshipsNavBtn = document.getElementById("nav-starships-btn");
const charactersNavBtn = document.getElementById("nav-characters-btn");
const resultsHeading = document.getElementById("results-heading");
const resultsList = document.getElementById("results-list");

function setStatusMessage(message) {
  if (!resultsList) return;
  resultsList.replaceChildren();

  const statusItem = document.createElement("li");
  statusItem.textContent = message;
  resultsList.appendChild(statusItem);
}

// Separate GET request for the Starships navigation option only
function loadStarships() {
  if (!resultsList) return;

  if (resultsHeading) {
    resultsHeading.textContent = "Star Wars Starships";
  }
  setStatusMessage("Loading starships...");

  fetch("https://www.swapi.tech/api/starships/?expanded=true")
    .then((response) => {
      if (!response.ok) {
        throw new Error(`Starships request failed: ${response.status}`);
      }
      return response.json();
    })
    .then((data) => {
      console.log(data);
      resultsList.replaceChildren();

      const starships = data.results || [];
      if (starships.length === 0) {
        setStatusMessage("No starships found.");
        return;
      }

      for (let i = 0; i < starships.length; i++) {
        const props = starships[i].properties || {};
        const item = document.createElement("li");
        item.className = "api-card";

        const title = document.createElement("h3");
        title.textContent = props.name || starships[i].name || "Unknown Starship";

        const details = document.createElement("p");
        details.textContent =
          `Model: ${props.model || "N/A"} | ` +
          `Class: ${props.starship_class || "N/A"} | ` +
          `Manufacturer: ${props.manufacturer || "N/A"} | ` +
          `Hyperdrive: ${props.hyperdrive_rating || "N/A"}`;

        item.appendChild(title);
        item.appendChild(details);
        resultsList.appendChild(item);
      }
    })
    .catch((error) => {
      console.error("Error fetching starships:", error);
      setStatusMessage("Unable to load starships.");
    });
}

// Separate GET request for the Characters navigation option only
function loadCharacters() {
  if (!resultsList) return;

  if (resultsHeading) {
    resultsHeading.textContent = "Star Wars Characters";
  }
  setStatusMessage("Loading characters...");

  fetch("https://www.swapi.tech/api/people/?expanded=true")
    .then((response) => {
      if (!response.ok) {
        throw new Error(`Characters request failed: ${response.status}`);
      }
      return response.json();
    })
    .then((data) => {
      console.log(data);
      resultsList.replaceChildren();

      const characters = data.results || [];
      if (characters.length === 0) {
        setStatusMessage("No characters found.");
        return;
      }

      for (let i = 0; i < characters.length; i++) {
        const props = characters[i].properties || {};
        const item = document.createElement("li");
        item.className = "api-card";

        const title = document.createElement("h3");
        title.textContent = props.name || characters[i].name || "Unknown Character";

        const details = document.createElement("p");
        details.textContent =
          `Gender: ${props.gender || "N/A"} | ` +
          `Birth Year: ${props.birth_year || "N/A"} | ` +
          `Height: ${props.height || "N/A"} cm | ` +
          `Eye Color: ${props.eye_color || "N/A"}`;

        item.appendChild(title);
        item.appendChild(details);
        resultsList.appendChild(item);
      }
    })
    .catch((error) => {
      console.error("Error fetching characters:", error);
      setStatusMessage("Unable to load characters.");
    });
}

if (starshipsNavBtn) {
  starshipsNavBtn.addEventListener("click", loadStarships);
}

if (charactersNavBtn) {
  charactersNavBtn.addEventListener("click", loadCharacters);
}