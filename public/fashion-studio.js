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
  if (!image || !caption) return;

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
      image.alt = description;
      caption.textContent = description;
      buttons.forEach((item, i) => {
        item.setAttribute("aria-pressed", String(i === index));
      });
    });
  });
})();
