const profiles = {
  massage: {
    title: "Masážní studio Relax CB",
    description: "Chatbot odpoví na cenu, dostupnost, adresu a sesbírá poptávku na masáž nebo fyzio konzultaci.",
    botName: "Recepční Relax CB",
    greeting: "Dobrý den, jsem virtuální recepční masážního studia Relax CB. Pomůžu s cenou, dostupností termínu nebo poptávkou. O jakou službu máte zájem?",
    services: "Nabízíme relaxační masáž 60 min za 890 Kč, sportovní masáž 60 min za 990 Kč a fyzio konzultaci od 1 200 Kč.",
    parking: "Zaparkovat můžete v ulici u provozovny nebo na placeném parkovišti do 3 minut pěšky. Přesnou adresu pošleme při potvrzení termínu.",
    askService: "Jaký typ masáže nebo konzultace chcete a kdy by se vám to hodilo?",
    required: ["služba", "termín", "jméno", "kontakt"],
  },
  beauty: {
    title: "Beauty studio Bella CB",
    description: "Scénář pro kosmetiku, řasy nebo nehty sbírá službu, termín, kontakt a důležité poznámky.",
    botName: "Recepční Bella CB",
    greeting: "Dobrý den, jsem virtuální recepční beauty studia Bella CB. Pomůžu s objednáním na kosmetiku, řasy nebo nehty. Jakou službu řešíte?",
    services: "Orientačně: kosmetické ošetření od 950 Kč, laminace řas od 850 Kč, gelové nehty od 790 Kč. Přesnou cenu potvrdíme podle rozsahu.",
    parking: "Parkování je možné v okolních ulicích, případně doporučíme nejbližší parkoviště po potvrzení termínu.",
    askService: "Jakou službu chcete, kdy by se vám to hodilo a máte nějaké alergie nebo citlivost pleti?",
    required: ["služba", "termín", "jméno", "kontakt"],
  },
  autoservice: {
    title: "Autoservis Motor CB",
    description: "Scénář pro autoservis zjistí typ auta, problém, termín a kontakt pro zpětné potvrzení.",
    botName: "Recepční Motor CB",
    greeting: "Dobrý den, jsem virtuální recepční autoservisu Motor CB. Pomůžu s objednáním auta do servisu. Jaký problém nebo službu potřebujete?",
    services: "Řešíme přezutí, výměnu oleje, brzdy, diagnostiku, STK přípravu a běžný servis. Cenu potvrdíme podle vozu a rozsahu práce.",
    parking: "Auto můžete přistavit přímo k provozovně. Při objednání vám pošleme instrukce k předání klíčů.",
    askService: "Napište prosím značku/model auta, problém nebo požadovanou službu a preferovaný termín.",
    required: ["služba", "termín", "kontakt"],
  },
};

const state = {
  activeProfile: "massage",
  lead: {
    name: "",
    contact: "",
    service: "",
    date: "",
    note: "",
  },
};

const chatMessages = document.querySelector("#chatMessages");
const chatForm = document.querySelector("#chatForm");
const chatInput = document.querySelector("#chatInput");
const resetChat = document.querySelector("#resetChat");
const leadPreview = document.querySelector("#leadPreview");

function normalize(text) {
  return text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function addMessage(text, author = "bot") {
  const message = document.createElement("div");
  message.className = `message message--${author}`;
  message.textContent = text;
  chatMessages.appendChild(message);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function updateLeadPreview() {
  const values = [
    state.lead.name || "—",
    state.lead.contact || "—",
    state.lead.service || "—",
    state.lead.date || "—",
    state.lead.note || "—",
  ];

  leadPreview.querySelectorAll("dd").forEach((node, index) => {
    node.textContent = values[index];
  });
}

function extractLead(message) {
  const lower = normalize(message);
  const email = message.match(/[\w.+-]+@[\w.-]+\.[a-z]{2,}/i)?.[0];
  const phone = message.match(/(?:\+420\s*)?(?:\d\s*){9}/)?.[0];
  const name = message.match(/(?:jmenuji se|jsem|jmeno je)\s+([A-ZÁ-Ž][\wÁ-ž]+(?:\s+[A-ZÁ-Ž][\wÁ-ž]+)?)/)?.[1];

  const serviceWords = ["masaz", "fyzio", "kosmet", "rasy", "neht", "servis", "olej", "brzd", "stk", "diagnost", "prezut"];
  if (serviceWords.some((word) => lower.includes(word))) {
    state.lead.service = message;
  }

  const dateWords = ["dnes", "zitra", "pondeli", "utery", "streda", "ctvrtek", "patek", "sobota", "nedele", "17", "18", "rano", "odpoledne", "vecer"];
  if (dateWords.some((word) => lower.includes(word))) {
    state.lead.date = message;
  }

  if (email || phone) state.lead.contact = email || phone;
  if (name) state.lead.name = name;
  if (!state.lead.note && message.length > 24) state.lead.note = message;

  updateLeadPreview();
}

function getMissingLeadFields() {
  const missing = [];
  if (!state.lead.service) missing.push("službu");
  if (!state.lead.date) missing.push("preferovaný termín");
  if (!state.lead.name) missing.push("jméno");
  if (!state.lead.contact) missing.push("telefon nebo e-mail");
  return missing;
}

function botReply(message) {
  const profile = profiles[state.activeProfile];
  const lower = normalize(message);

  if (lower.includes("cena") || lower.includes("kolik") || lower.includes("cenik") || lower.includes("stoj")) {
    return `${profile.services}\n\n${profile.askService}`;
  }

  if (lower.includes("park") || lower.includes("adresa") || lower.includes("kde")) {
    return `${profile.parking}\n\nChcete rovnou vytvořit poptávku? Stačí napsat službu, termín, jméno a kontakt.`;
  }

  if (lower.includes("volno") || lower.includes("termin") || lower.includes("objed") || lower.includes("rezerv")) {
    return `Ráda připravím poptávku k potvrzení. ${profile.askService} Přidejte prosím také jméno a telefon nebo e-mail.`;
  }

  const missing = getMissingLeadFields();
  if (missing.length === 0) {
    return "Děkuji, mám vše potřebné. Poptávku předávám provozovateli k potvrzení. Ozveme se vám co nejdříve.";
  }

  return `Děkuji. Abych mohla předat kompletní poptávku, doplňte prosím ještě: ${missing.join(", ")}.`;
}

function resetConversation() {
  state.lead = { name: "", contact: "", service: "", date: "", note: "" };
  chatMessages.innerHTML = "";
  updateLeadPreview();
  addMessage(profiles[state.activeProfile].greeting);
}

function setProfile(profileKey) {
  state.activeProfile = profileKey;
  const profile = profiles[profileKey];
  document.querySelector("#profileTitle").textContent = profile.title;
  document.querySelector("#profileDescription").textContent = profile.description;
  document.querySelector("#botName").textContent = profile.botName;

  document.querySelectorAll(".segment-card").forEach((card) => {
    card.classList.toggle("is-active", card.dataset.profile === profileKey);
  });

  resetConversation();
}

document.querySelectorAll(".segment-card").forEach((card) => {
  card.addEventListener("click", () => setProfile(card.dataset.profile));
});

document.querySelectorAll(".quick-prompts button").forEach((button) => {
  button.addEventListener("click", () => {
    chatInput.value = button.dataset.message;
    chatForm.requestSubmit();
  });
});

chatForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const message = chatInput.value.trim();
  if (!message) return;

  addMessage(message, "user");
  chatInput.value = "";
  extractLead(message);

  window.setTimeout(() => {
    addMessage(botReply(message));
  }, 260);
});

resetChat.addEventListener("click", resetConversation);

resetConversation();
