"use strict";

const tabsButtonContainer = document.getElementById("tabs-btn-container");
const tabPanels = document.querySelectorAll(".tabs");
const tabButtons = document.querySelectorAll(".tab-btn");

tabsButtonContainer?.addEventListener("click", (event) => {
  const selectedButton = event.target.closest(".tab-btn");

  if (!selectedButton) return;

  const targetIndex = selectedButton.dataset.id;

  tabButtons.forEach((button) => {
    button.classList.remove("active-tab");
  });

  selectedButton.classList.add("active-tab");
  tabPanels.forEach((panel) => panel.classList.add("hidden"));

  document.querySelector(`.tab-${targetIndex}`)?.classList.remove("hidden");
});

const questionsContainer = document.getElementById("q-global-container");
const questionTabs = document.querySelectorAll(".questions-tab");

questionsContainer?.addEventListener("click", (event) => {
  const selectedButton = event.target.closest(".questions-tab button");

  if (!selectedButton) return;

  const selectedTab = selectedButton.closest(".questions-tab");
  const selectedAnswer = selectedTab.querySelector(".q-text");
  const isOpen = selectedTab.classList.contains("opened");

  questionTabs.forEach((tab) => {
    tab.classList.remove("opened");
    tab.querySelector(".q-text")?.classList.add("hidden");
    tab.querySelector("button")?.setAttribute("aria-expanded", "false");
  });

  if (!isOpen) {
    selectedTab.classList.add("opened");
    selectedAnswer.classList.remove("hidden");
  }

  selectedButton.setAttribute("aria-expanded", String(!isOpen));
});

const mobileMenuButton = document.getElementById("mobile-menu-button");
const mobileMenu = document.getElementById("mobile-menu");
const mobileMenuLogo = document.getElementById("mobile-menu-logo");
const defaultLogo = "./images/logo-bookmark.svg";
const mobileMenuLogoSource = "./images/logo-bookmark-footer.svg";

const closeMobileMenu = () => {
  document.body.classList.remove("mobile-menu-open");
  if (mobileMenuLogo) mobileMenuLogo.src = defaultLogo;
  mobileMenuButton?.setAttribute("aria-expanded", "false");
  mobileMenuButton?.setAttribute("aria-label", "Open navigation menu");
  mobileMenu?.setAttribute("aria-hidden", "true");
};

const toggleMobileMenu = () => {
  const isOpen = document.body.classList.toggle("mobile-menu-open");
  if (mobileMenuLogo) mobileMenuLogo.src = isOpen ? mobileMenuLogoSource : defaultLogo;

  mobileMenuButton?.setAttribute("aria-expanded", String(isOpen));
  mobileMenuButton?.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
  mobileMenu?.setAttribute("aria-hidden", String(!isOpen));
};

mobileMenuButton?.addEventListener("click", toggleMobileMenu);

mobileMenu?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeMobileMenu);
});

window.addEventListener("resize", () => {
  if (window.innerWidth >= 768) closeMobileMenu();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMobileMenu();
});
