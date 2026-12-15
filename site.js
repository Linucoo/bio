for (const field of document.querySelectorAll("[data-field]")) {
  field.textContent = profile[field.dataset.field];
}

const biography = document.querySelector(".bio");
for (const text of profile.bio) {
  const paragraph = document.createElement("p");
  paragraph.textContent = text;
  biography.append(paragraph);
}

for (const card of document.querySelectorAll("[data-network]")) {
  const { subtitle, description, url } = profile.socials[card.dataset.network];
  card.querySelector(".details p").textContent = subtitle;
  const summary = document.createElement("p");
  summary.className = "summary";
  summary.textContent = description;
  card.append(summary);

  let destination;
  try {
    destination = new URL(url);
  } catch {
    // Пустой или незавершённый адрес пока не публикуем.
  }

  if (destination?.protocol === "https:" || destination?.protocol === "http:") {
    card.href = destination.href;
    card.append(document.querySelector("#visit").content.cloneNode(true));
  } else {
    card.append(document.querySelector("#pending").content.cloneNode(true));
  }
}
