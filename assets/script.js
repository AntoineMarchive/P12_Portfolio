async function loadData() {
  const response = await fetch("./assets/data.json");
  const data = await response.json();
  const { skills, projects } = data;

  const skillsContainer = document.getElementById("skills-container");
  const projectContainer = document.querySelector(".projects");

  // Affichage des compétences avec délai pour effet progressif
  skills.forEach((skill, index) => {
    setTimeout(() => {
      const article = document.createElement("article");
      const image = document.createElement("img");
      const h3 = document.createElement("h3");

      image.src = skill.logo;
      image.alt = skill.label;
      h3.innerText = skill.label;

      article.append(image, h3);
      skillsContainer.appendChild(article);
    }, index * 200);
  });

  // Affichage des projets en cartes
  projects.forEach((project) => {
    const article = document.createElement("article");
    article.classList.add("project-card");

    const img = document.createElement("img");
    img.src = project.images;
    img.alt = project.title;
    img.addEventListener("click", () => {
      window.open(project.demo, "_blank");
    });

    const h3 = document.createElement("h3");
    h3.innerText = project.title;

    const p = document.createElement("p");
    p.innerText = project.description;

    const labels = document.createElement("div");
    labels.classList.add("label-projects");
    project.skills?.forEach((skill) => {
      const span = document.createElement("span");
      span.innerText = skill.label.trim();
      labels.appendChild(span);
    });

    article.append(img, h3, p, labels);
    projectContainer.appendChild(article);
  });
}

loadData();
