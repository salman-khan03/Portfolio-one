// Entry point: builds the shared chrome, then renders the page named in <body data-page>.
import { renderHeader, renderFooter } from "./ui/layout.js";
import { startStarfield } from "./ui/starfield.js";
import { mountChat } from "./ui/chat.js";
import { mountTerminal } from "./ui/terminal.js";
import { observeReveal } from "./ui/util.js";
import { PAGES } from "./pages.js";

const page = document.body.dataset.page || "home";
startStarfield();
renderHeader(page);
const main = document.getElementById("main");
(PAGES[page] || PAGES.home)(main);
renderFooter();
mountChat();
mountTerminal();
observeReveal();
