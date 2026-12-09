"use strict";

(() => {
  const buttons = [...document.querySelectorAll("[data-mood]")];
  const tiles = [...document.querySelectorAll(".outfit-card")];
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
    tiles.forEach((tile, i) => {
      tile.classList.toggle("is-selected", i === index);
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
