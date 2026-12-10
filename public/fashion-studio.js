"use strict";

(() => {
  const buttons = [...document.querySelectorAll("[data-mood]")];
  const result = document.querySelector("#mood-result");
  if (!result || !buttons.length) return;

  const looks = [
    "City minimalist: a blazer, denim and a structured bag.",
    "Streetwear rebel: olive trousers, a cap and statement sneakers.",
    "Parisian chic: a pleated skirt, sunglasses and gold accessories.",
    "Weekend creative: an open overshirt, jeans and relaxed shoes.",
  ];

  const select = (index) => {
    buttons.forEach((button, i) => {
      button.setAttribute("aria-pressed", String(i === index));
    });
    result.textContent = looks[index];
  };

  buttons.forEach((button, index) => {
    button.addEventListener("click", () => select(index));
  });
  document.querySelector("#surprise-look").addEventListener("click", () => {
    select(Math.floor(Math.random() * looks.length));
  });
})();

(() => {
  const buttons = [...document.querySelectorAll("[data-destination]")];
  const image = document.querySelector("#destination-image");
  const caption = document.querySelector("#destination-caption");
  const style = document.querySelector("#destination-style");
  if (!image || !caption || !style) return;

  const destinations = [
    ["paris", "Paris: Trench coat, pleated skirt, beret and gold jewelry."],
    ["alps", "Swiss Alps: White tee, hiking trousers, boots and backpack."],
    ["new-york", "New York: Oversized blazer, jeans and sunglasses."],
    ["amalfi", "Amalfi Coast: Linen trousers, sandals and woven tote."],
    ["tokyo", "Tokyo: Layered jacket, cargo trousers and sneakers."],
    [
      "california",
      "California: Denim shorts, open shirt and beach accessories.",
    ],
  ];

  const styles = [
    "photo-1529139574466-a303027c1d8b",
    "photo-1503341504253-dff4815485f1",
    "photo-1525507119028-ed4c629a60a3",
    "photo-1521572163474-6864f9cf17ab",
    "photo-1583743814966-8936f5b7be1a",
    "photo-1523398002811-999ca8dec234",
  ];

  const photos = {
    paris: "photo-1502602898657-3e91760cbb34",
    alps: "photo-1464822759023-fed622ff2c3b",
    "new-york": "photo-1518391846015-55a9cc003b25",
    amalfi: "photo-1533105079780-92b9be482077",
    tokyo: "photo-1540959733332-eab4deabeeaf",
    california: "photo-1500530855697-b586d89ba3ee",
  };

  buttons.forEach((button, index) => {
    button.addEventListener("click", () => {
      const [file, description] = destinations[index];
      image.src = `https://images.unsplash.com/${photos[file]}?w=1200&q=85`;
      image.alt = button.textContent.trim() + " destination scenery";
      style.src = `https://images.unsplash.com/${styles[index]}?w=600&q=80`;
      style.alt = button.textContent.trim() + " fashion inspiration";
      caption.textContent = description;
      buttons.forEach((item, i) => {
        item.setAttribute("aria-pressed", String(i === index));
      });
    });
  });
})();
