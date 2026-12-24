const burger = document.querySelector(".burger");
const nav = document.querySelector(".nav");
const languageButtons = document.querySelectorAll("[data-language]");

const setMenuOpen = (isOpen) => {
  if (!burger || !nav) return;
  nav.classList.toggle("open", isOpen);
  burger.setAttribute("aria-expanded", String(isOpen));
  const language = document.documentElement.lang;
  burger.setAttribute("aria-label", burger.dataset[`${language}${isOpen ? "Close" : "Open"}Label`]);
};

const setLanguage = (language) => {
  if (language !== "de" && language !== "en") return;

  document.documentElement.lang = language;

  document.querySelectorAll("[data-de][data-en]").forEach((element) => {
    element.textContent = element.dataset[language];
  });

  document.querySelectorAll("[data-de-content][data-en-content]").forEach((element) => {
    element.setAttribute("content", element.dataset[`${language}Content`]);
  });

  document.querySelectorAll("[data-de-alt][data-en-alt]").forEach((element) => {
    element.setAttribute("alt", element.dataset[`${language}Alt`]);
  });

  document.querySelectorAll("[data-de-aria-label][data-en-aria-label]").forEach((element) => {
    element.setAttribute("aria-label", element.dataset[`${language}AriaLabel`]);
  });

  document.querySelectorAll("[data-de-href][data-en-href]").forEach((element) => {
    element.setAttribute("href", element.dataset[`${language}Href`]);
  });

  languageButtons.forEach((button) => {
    const isActive = button.dataset.language === language;
    button.setAttribute("aria-pressed", String(isActive));
    button.classList.toggle("active", isActive);
  });

  if (burger) {
    const isOpen = burger.getAttribute("aria-expanded") === "true";
    burger.setAttribute("aria-label", burger.dataset[`${language}${isOpen ? "Close" : "Open"}Label`]);
  }
};

if (burger && nav) {
  burger.addEventListener("click", () => {
    setMenuOpen(burger.getAttribute("aria-expanded") !== "true");
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenuOpen(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setMenuOpen(false);
  });
}

languageButtons.forEach((button) => {
  button.addEventListener("click", () => setLanguage(button.dataset.language));
});

setLanguage(document.documentElement.lang);
