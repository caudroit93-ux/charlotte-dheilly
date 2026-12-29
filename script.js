/* Contenus éditoriaux des fiches clients : modifier cet objet pour enrichir les références. */
const clients = [
  {id:"danone",name:"Danone",subtitle:"Run des plans d'activation CRM / PRM",context:"Pilotage d'actions marketing omnicanales, de la conception au suivi, dans le cadre des plans d'activation CRM et PRM.",actions:["Coordination des équipes création.","Coordination des équipes data management et data science.","Coordination de la production digitale et print.","Restitution des bilans KPIs."],skills:"CRM / PRM · Coordination transverse · Marketing omnicanal · Analyse de la performance",footnote:"Les résultats chiffrés ne sont pas détaillés dans le CV source."},
  {id:"engie",name:"ENGIE",subtitle:"Programme d'engagement anti-churn",context:"Pilotage d'une mission de conseil et du travail collaboratif avec les équipes transverses du client autour des enjeux de fidélisation et de rétention.",actions:["Préparation des instances de pilotage.","Animation du travail collaboratif.","Préparation des supports de restitution.","Accompagnement des enjeux de fidélisation et de rétention."],skills:"Conseil CRM · Engagement client · Fidélisation · Animation transverse",footnote:"Les résultats chiffrés ne sont pas détaillés dans le CV source."},
  {id:"vacalians",name:"Vacalians",subtitle:"Expertise CRM & parcours client",context:"Audit des parcours clients omnicanaux et de la base de données afin d'identifier les leviers d'amélioration de la relation client.",actions:["Analyse des parcours clients.","Travail conjoint avec les data scientists.","Segmentation de la base de données.","Construction de nouveaux parcours relationnels."],skills:"Audit CRM · Customer journeys · Data & segmentation · Marketing relationnel",footnote:"Les résultats chiffrés ne sont pas détaillés dans le CV source."},
  {id:"renault",name:"Renault",subtitle:"Référence grand compte",context:"Renault figure parmi les grands comptes accompagnés au cours du parcours de Charlotte.",actions:["Le CV source ne détaille pas le contexte précis de la mission ni les réalisations associées."],skills:"Expérience grand compte — détails à compléter",footnote:"Cette fiche pourra être enrichie à partir d'informations complémentaires validées par Charlotte."},
  {id:"societe-generale",name:"Société Générale",subtitle:"Référence grand compte",context:"Société Générale figure parmi les grands comptes accompagnés au cours du parcours de Charlotte.",actions:["Le CV source ne détaille pas le contexte précis de la mission ni les réalisations associées."],skills:"Expérience grand compte — détails à compléter",footnote:"Cette fiche pourra être enrichie à partir d'informations complémentaires validées par Charlotte."},
  {id:"oney",name:"ONEY",subtitle:"Plans d'animation relationnels",context:"Conception et déploiement des plans d'animation relationnels et transactionnels.",actions:["Structuration des processus de pilotage.","Suivi des KPIs.","Coordination des parties prenantes.","Pilotage opérationnel des plans d'animation."],skills:"Animation relationnelle · CRM transactionnel · Pilotage opérationnel · Coordination",footnote:"Les résultats chiffrés ne sont pas détaillés dans le CV source."}
];

const dialog = document.querySelector("#client-dialog");
const dialogTitle = document.querySelector("#dialog-title");
const dialogSubtitle = document.querySelector("#dialog-subtitle");
const dialogContext = document.querySelector("#dialog-context");
const dialogActions = document.querySelector("#dialog-actions");
const dialogSkills = document.querySelector("#dialog-skills");
const dialogFootnote = document.querySelector("#dialog-footnote");
const dialogCounter = document.querySelector("#dialog-counter");
const prevButton = document.querySelector("#dialog-prev");
const nextButton = document.querySelector("#dialog-next");
let activeClient = 0;
let returnFocus = null;

function renderClient(index) {
  activeClient = (index + clients.length) % clients.length;
  const client = clients[activeClient];
  dialogTitle.textContent = client.name;
  dialogSubtitle.textContent = client.subtitle;
  dialogContext.textContent = client.context;
  dialogActions.replaceChildren(...client.actions.map(action => {
    const li = document.createElement("li");
    li.textContent = action;
    return li;
  }));
  dialogSkills.textContent = client.skills;
  dialogFootnote.textContent = client.footnote;
  dialogCounter.textContent = String(activeClient + 1).padStart(2,"0") + " / " + String(clients.length).padStart(2,"0");
  prevButton.disabled = activeClient === 0;
  nextButton.disabled = activeClient === clients.length - 1;
}

document.querySelectorAll("[data-client]").forEach(button => {
  button.addEventListener("click", () => {
    returnFocus = button;
    renderClient(clients.findIndex(client => client.id === button.dataset.client));
    dialog.showModal();
  });
});
document.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", event => { if (event.target === dialog) dialog.close(); });
dialog.addEventListener("close", () => returnFocus?.focus());
prevButton.addEventListener("click", () => renderClient(activeClient - 1));
nextButton.addEventListener("click", () => renderClient(activeClient + 1));
dialog.addEventListener("keydown", event => {
  if (event.key === "ArrowLeft" && activeClient > 0) renderClient(activeClient - 1);
  if (event.key === "ArrowRight" && activeClient < clients.length - 1) renderClient(activeClient + 1);
});

const menuButton = document.querySelector(".menu-toggle");
const mobileNav = document.querySelector("#mobile-nav");
menuButton.addEventListener("click", () => {
  const expanded = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!expanded));
  mobileNav.hidden = expanded;
});
mobileNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  mobileNav.hidden = true;
  menuButton.setAttribute("aria-expanded","false");
}));

const backToTop = document.querySelector(".back-to-top");
window.addEventListener("scroll", () => backToTop.classList.toggle("visible", window.scrollY > 500), {passive:true});
backToTop.addEventListener("click", () => window.scrollTo({top:0,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"}));
document.querySelector("#year").textContent = new Date().getFullYear();

if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add("is-visible"); observer.unobserve(entry.target); }
  }), {threshold:.12});
  document.querySelectorAll(".section-heading,.timeline-item,.client-tile,.expertise-row,.education-item").forEach(element => {
    element.classList.add("reveal");
    observer.observe(element);
  });
}
