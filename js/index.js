const today = new Date();
const thisYear = today.getFullYear();
const footer = document.createElement("footer");
const copyright = document.createElement("p");

copyright.innerHTML = `&copy; ${thisYear} Natalia López Salamanca`;
footer.appendChild(copyright);
document.body.appendChild(footer);

const skills = ["HTML", "CSS", "JavaScript", "Git", "GitHub", "React", "Node.js"];
const skillsSection = document.getElementById("skills");
const skillsList = skillsSection.querySelector("ul");

for (let i = 0; i < skills.length; i++) {
  const skill = document.createElement("li");
  skill.textContent = skills[i];
  skillsList.appendChild(skill);
}

const messageForm = document.querySelector('form[name="leave_message"]');
const messageSection = document.getElementById("messages");
const messageList = messageSection.querySelector("ul");

function updateMessageSectionVisibility() {
  messageSection.style.display = messageList.children.length === 0 ? "none" : "block";
}

updateMessageSectionVisibility();

messageForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const usersName = event.target.usersName.value;
  const usersEmail = event.target.usersEmail.value;
  const usersMessage = event.target.usersMessage.value;

  console.log(usersName, usersEmail, usersMessage);

  const newMessage = document.createElement("li");
  newMessage.innerHTML = `<a href="mailto:${usersEmail}">${usersName}</a>: <span>${usersMessage}</span>`;

  const editButton = document.createElement("button");
  editButton.innerText = "edit";
  editButton.type = "button";

  editButton.addEventListener("click", function () {
    const entry = editButton.parentNode;
    const messageSpan = entry.querySelector("span");
    const updatedMessage = window.prompt("Edit your message:", messageSpan.textContent);

    if (updatedMessage !== null && updatedMessage.trim() !== "") {
      messageSpan.textContent = updatedMessage.trim();
    }
  });

  const removeButton = document.createElement("button");
  removeButton.innerText = "remove";
  removeButton.type = "button";

  removeButton.addEventListener("click", function () {
    const entry = removeButton.parentNode;
    entry.remove();
    updateMessageSectionVisibility();
  });

  newMessage.appendChild(editButton);
  newMessage.appendChild(removeButton);
  messageList.appendChild(newMessage);

  updateMessageSectionVisibility();
  messageForm.reset();
});

const footer = document.createElement("footer");
footer.className = "site-footer";
// ... append copyright / links ...
document.body.appendChild(footer);

//Fetching recent GitHub repositories and displaying them in the projects section
fetch("https://api.github.com/users/natalialopezsalamanca/repos?sort=updated&per_page=10")
  .then((response) => {
    if (!response.ok) {
      throw new Error(`GitHub API error: ${response.status}`);
    }
    return response.json();
  })
  .then((repositories) => {
    console.log(repositories);

    const projectSection = document.getElementById("projects");
    const projectList = projectSection?.querySelector("ul");

    if (!projectList) {
      console.warn("Could not find a <ul> inside #projects.");
      return;
    }

    projectList.replaceChildren();

    for (let i = 0; i < repositories.length; i++) {
      const repo = repositories[i];
      const project = document.createElement("li");
      const projectLink = document.createElement("a");

      projectLink.href = repo.html_url;
      projectLink.textContent = repo.name;
      projectLink.target = "_blank";
      projectLink.rel = "noopener noreferrer";

      project.appendChild(projectLink);
      projectList.appendChild(project);
    }

    console.log("Repos fetched successfully!");
  })
  .catch((error) => {
    console.error("Error fetching repositories:", error);
  });