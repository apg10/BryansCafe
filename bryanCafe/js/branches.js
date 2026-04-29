document.addEventListener("DOMContentLoaded", () => {
  const branchList = document.querySelector("[data-branch-list]");
  const statusNode = document.querySelector("[data-branches-status]");

  if (!branchList || !statusNode) {
    return;
  }

  loadBranches(branchList, statusNode);
});

async function loadBranches(branchList, statusNode) {
  try {
    const response = await fetch("xml/branches.xml");

    if (!response.ok) {
      throw new Error("Branches XML request failed.");
    }

    const xmlText = await response.text();
    const xmlDocument = new DOMParser().parseFromString(xmlText, "application/xml");

    if (xmlDocument.querySelector("parsererror")) {
      throw new Error("Branches XML could not be parsed.");
    }

    const branches = Array.from(xmlDocument.getElementsByTagName("branch")).map((branch) => ({
      name: getBranchNodeText(branch, "name"),
      address: getBranchNodeText(branch, "address"),
      phone: getBranchNodeText(branch, "phone"),
      hours: getBranchNodeText(branch, "hours"),
      mapLink: getBranchNodeText(branch, "map_link")
    }));

    renderBranches(branches, branchList);
    statusNode.hidden = true;
  } catch (error) {
    console.error(error);
    statusNode.textContent = "Branch information could not be loaded.";
    statusNode.classList.add("data-feedback--error");
  }
}

function renderBranches(branches, branchList) {
  branchList.innerHTML = branches.map((branch) => `
    <article class="branch-card">
      <h3>${branch.name}</h3>
      <div class="branch-meta">
        <p><span>Address</span>${branch.address}</p>
        <p><span>Contact number</span>${branch.phone}</p>
        <p><span>Opening hours</span>${branch.hours}</p>
        <p><a href="${branch.mapLink}" target="_blank" rel="noopener noreferrer">Open in Google Maps</a></p>
      </div>
    </article>
  `).join("");
}

function getBranchNodeText(parent, tagName) {
  const node = parent.getElementsByTagName(tagName)[0];

  if (!node || !node.textContent) {
    return "";
  }

  return node.textContent.trim();
}
