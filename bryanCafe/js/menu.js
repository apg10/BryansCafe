document.addEventListener("DOMContentLoaded", () => {
  const menuContainer = document.querySelector("[data-menu-sections]");
  const statusNode = document.querySelector("[data-menu-status]");

  if (!menuContainer || !statusNode) {
    return;
  }

  loadMenu(menuContainer, statusNode);
});

async function loadMenu(menuContainer, statusNode) {
  try {
    const response = await fetch("xml/menu.xml");

    if (!response.ok) {
      throw new Error("Menu XML request failed.");
    }

    const xmlText = await response.text();
    const xmlDocument = new DOMParser().parseFromString(xmlText, "application/xml");

    if (xmlDocument.querySelector("parsererror")) {
      throw new Error("Menu XML could not be parsed.");
    }

    const menuSections = Array.from(xmlDocument.getElementsByTagName("section")).map((section) => ({
      title: getNodeText(section, "title"),
      subtitle: getOptionalNodeText(section, "subtitle"),
      items: Array.from(section.getElementsByTagName("item")).map((item) => ({
        name: getNodeText(item, "name"),
        description: getNodeText(item, "description"),
        price: getNodeText(item, "price"),
        image: getNodeText(item, "image"),
        alt: getNodeText(item, "alt")
      }))
    }));

    renderMenuSections(menuSections, menuContainer);
    statusNode.hidden = true;
  } catch (error) {
    console.error(error);
    statusNode.textContent = "Menu information could not be loaded.";
    statusNode.classList.add("data-feedback--error");
  }
}

function renderMenuSections(menuSections, menuContainer) {
  const sectionMarkup = menuSections.map((section) => {
    const cards = section.items.map((item) => `
      <article class="menu-card">
        <div class="menu-card__media">
          <img src="${item.image}" alt="${item.alt}">
        </div>
        <div class="menu-card__content">
          <div class="menu-card__title-row">
            <h4>${item.name}</h4>
            <span class="price-tag">${item.price}</span>
          </div>
          <p>${item.description}</p>
        </div>
      </article>
    `).join("");

    const subtitle = section.subtitle ? `<p>${section.subtitle}</p>` : "";

    return `
      <section class="menu-section">
        <div class="menu-section__header">
          <h3>${section.title}</h3>
          ${subtitle}
        </div>
        <div class="card-grid">
          ${cards}
        </div>
      </section>
    `;
  }).join("");

  menuContainer.innerHTML = sectionMarkup;
}

function getNodeText(parent, tagName) {
  const node = parent.getElementsByTagName(tagName)[0];

  if (!node || !node.textContent) {
    return "";
  }

  return node.textContent.trim();
}

function getOptionalNodeText(parent, tagName) {
  const node = parent.getElementsByTagName(tagName)[0];
  return node && node.textContent ? node.textContent.trim() : "";
}
