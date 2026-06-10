const STORAGE_KEYS = {
  helpRequests: "helperhub-help-requests",
  experts: "helperhub-experts",
  expertFeedback: "helperhub-expert-feedback",
  aiCards: "helperhub-ai-cards",
  activity: "helperhub-activity",
};

const searchInput = document.querySelector("#page-search");
const clearSearchButton = document.querySelector(".clear-search");

const helpRequestForm = document.querySelector("#help-request-form");
const helpRequestFeedback = document.querySelector("#help-request-feedback");
const helpRequestFormShell = document.querySelector("#help-request-form-shell");
const helpRequestFormToggle = document.querySelector("#toggle-help-request-form");
const helpRequestList = document.querySelector("#help-request-list");
const helpRequestTabButtons = [...document.querySelectorAll(".js-help-request-tab")];

const expertForm = document.querySelector("#expert-profile-form");
const expertFormFeedback = document.querySelector("#expert-form-feedback");
const expertsList = document.querySelector("#experts-list");
const skillFilter = document.querySelector("#skill-filter");
const availabilityFilter = document.querySelector("#availability-filter");
const expertFeedbackForm = document.querySelector("#expert-feedback-form");
const expertFeedbackStatus = document.querySelector("#expert-feedback-status");
const expertFeedbackList = document.querySelector("#expert-feedback-list");

const aiCardForm = document.querySelector("#ai-card-form");
const aiCardFeedback = document.querySelector("#ai-card-feedback");
const aiCardList = document.querySelector("#ai-card-list");

const patternForm = document.querySelector("#pattern-form");
const patternFormFeedback = document.querySelector("#pattern-form-feedback");
const patternsList = document.querySelector("#patterns-list");
const patternsEmptyState = document.querySelector("#patterns-empty-state");

const leaderboardList = document.querySelector("#leaderboard-list");
const activityList = document.querySelector("#activity-list");

const metricHelpCount = document.querySelector("#metric-help-count");
const metricExpertCount = document.querySelector("#metric-expert-count");
const metricPatternCount = document.querySelector("#metric-pattern-count");
const metricAiCount = document.querySelector("#metric-ai-count");

const defaultHelpRequests = [
  {
    id: "request-1",
    requesterName: "Annika R",
    requesterContact: "annika.r@example.com",
    title: "Need help with group-based licensing collisions",
    category: "Entra ID",
    description:
      "Two groups assign overlapping Microsoft 365 licenses and we need a safe remediation plan before rollout.",
    openToChat: true,
    openToCall: true,
    needsSuggestions: false,
    status: "open",
    acceptedResponseId: null,
    createdAt: "2026-06-10T08:00:00Z",
    responses: [
      {
        id: "request-1-response-1",
        helperName: "Mikael H",
        message:
          "I can help review the assignment logic and join a short call this afternoon.",
        nextSteps: "Map each license source group and test the winning assignment path first.",
        openToCall: true,
        helpfulVotes: 2,
        createdAt: "2026-06-10T08:20:00Z",
      },
    ],
  },
  {
    id: "request-2",
    requesterName: "Kristians Voronics",
    requesterContact: "Kristians.Voronics@if.lv",
    title: "Looking for review of SQL failover test plan",
    category: "SQL",
    description:
      "Need a second opinion before we test Always On failover in staging next week.",
    openToChat: true,
    openToCall: false,
    needsSuggestions: true,
    status: "open",
    acceptedResponseId: null,
    createdAt: "2026-06-10T07:10:00Z",
    responses: [],
  },
];

const defaultExperts = [
  {
    id: "expert-1",
    name: "Sara J",
    role: "Senior frontend engineer",
    skills: "React, TypeScript, MSAL, Fluent UI, Teams integration",
    availability: "Weekdays after 10:00 CET",
    contact: "sara.j@example.com",
    stars: 37,
    acceptedHelps: 12,
  },
  {
    id: "expert-2",
    name: "Oskar H",
    role: "Principal platform engineer",
    skills: "ASP.NET Core, Entra ID, Microsoft Graph, Azure App Service",
    availability: "Most afternoons CET",
    contact: "oskar.h@example.com",
    stars: 29,
    acceptedHelps: 8,
  },
  {
    id: "expert-3",
    name: "Nora N",
    role: "AI engineer",
    skills: "Python, search ranking, retrieval, matching models, Azure AI",
    availability: "Office hours on Thursdays",
    contact: "nora.n@example.com",
    stars: 22,
    acceptedHelps: 6,
  },
];

const defaultAiCards = [
  {
    id: "ai-1",
    name: "Elin R",
    role: "Network specialist",
    primarySkill: "F5 troubleshooting and network resilience reviews",
    additionalExpertise: "On-prem network operations and migration runbooks",
    contact: "Teams chat weekdays 08:00-12:00 CET",
  },
  {
    id: "ai-2",
    name: "Daniel L",
    role: "Cloud platform architect",
    primarySkill: "Azure landing zones and platform governance",
    additionalExpertise: "Terraform, Bicep, and policy-as-code",
    contact: "Preferred contact via Teams; office hours Wednesday afternoons",
  },
];

const defaultExpertFeedback = [
  {
    id: "feedback-1",
    name: "Maja T",
    topic: "Expert directory",
    message: "I found the right Azure teammate quickly. The availability filter helped a lot.",
    createdAt: "2026-06-10T09:15:00Z",
  },
];

const defaultActivity = [
  {
    id: "activity-1",
    text: "Teams-first contact pattern was reviewed in the design patterns section.",
    createdAt: "2026-06-10T08:10:00Z",
  },
  {
    id: "activity-2",
    text: "Annika R posted a help request about Entra group-based licensing.",
    createdAt: "2026-06-10T08:00:00Z",
  },
];

const DEFAULT_PROFILE = {
  oldContact: "laura.ozola@example.com",
  contact: "Kristians.Voronics@if.lv",
  name: "Kristians Voronics",
  role: "Seniour Cloud Engineer",
};

let helpRequests = normalizeHelpRequests(loadStoredCollection(STORAGE_KEYS.helpRequests, defaultHelpRequests));
let expertProfiles = loadStoredCollection(STORAGE_KEYS.experts, defaultExperts);
let expertFeedbackEntries = loadStoredCollection(STORAGE_KEYS.expertFeedback, defaultExpertFeedback);
let aiCards = loadStoredCollection(STORAGE_KEYS.aiCards, defaultAiCards);
let recentActivity = loadStoredCollection(STORAGE_KEYS.activity, defaultActivity);
let patternCount = 0;
let openHelpOfferId = null;
let activeHelpRequestTab = "open";
let isHelpRequestComposerOpen = false;

function loadStoredCollection(key, fallback) {
  try {
    const stored = window.localStorage.getItem(key);
    if (!stored) {
      return structuredClone(fallback);
    }

    const parsed = JSON.parse(stored);
    return Array.isArray(parsed) ? parsed : structuredClone(fallback);
  } catch {
    return structuredClone(fallback);
  }
}

function saveCollection(key, data) {
  window.localStorage.setItem(key, JSON.stringify(data));
}

function syncDefaultProfile() {
  const existing = expertProfiles.find(
    (expert) => expert.contact === DEFAULT_PROFILE.contact || expert.contact === DEFAULT_PROFILE.oldContact,
  );

  if (!existing) {
    return;
  }

  existing.name = DEFAULT_PROFILE.name;
  existing.role = DEFAULT_PROFILE.role;
  existing.contact = DEFAULT_PROFILE.contact;
  saveCollection(STORAGE_KEYS.experts, expertProfiles);
}

function normalizeHelpRequests(items) {
  return items.map((request, requestIndex) => {
    const requestId = request.id || `request-${requestIndex + 1}`;
    const responses = Array.isArray(request.responses)
      ? request.responses.map((response, responseIndex) => ({
          id: response.id || `${requestId}-response-${responseIndex + 1}`,
          helperName: response.helperName || "Helpful colleague",
          message: response.message || "",
          nextSteps: response.nextSteps || "",
          openToCall: Boolean(response.openToCall),
          helpfulVotes: Number(response.helpfulVotes || 0),
          createdAt: response.createdAt || request.createdAt || new Date().toISOString(),
        }))
      : [];

    const acceptedResponseId =
      request.acceptedResponseId && responses.some((response) => response.id === request.acceptedResponseId)
        ? request.acceptedResponseId
        : null;

    return {
      ...request,
      id: requestId,
      requesterName: request.requesterName || "You",
      requesterContact: request.requesterContact || "",
      status: request.status === "closed" || acceptedResponseId ? "closed" : "open",
      acceptedResponseId,
      responses,
    };
  });
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (character) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[character];
  });
}

function iconMarkup(name, extraClass = "icon-mask") {
  return `<span class="${extraClass} icon-${name}" aria-hidden="true"></span>`;
}

function formatDate(value) {
  if (!value) {
    return "Just now";
  }

  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) {
    return "Just now";
  }

  return parsed.toLocaleString([], {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

function setStatusMessage(element, message, tone = "neutral") {
  if (!element) {
    return;
  }

  element.textContent = message;
  element.dataset.tone = tone;
  element.classList.toggle("is-hidden", !message);
}

function addActivityEntry(text) {
  recentActivity = [
    {
      id: `activity-${Date.now()}`,
      text,
      createdAt: new Date().toISOString(),
    },
    ...recentActivity,
  ].slice(0, 8);

  saveCollection(STORAGE_KEYS.activity, recentActivity);
}

function buildTeamsLink(contact) {
  if (!contact) {
    return "https://teams.microsoft.com/";
  }

  syncDefaultProfile();

  return `https://teams.microsoft.com/l/chat/0/0?users=${encodeURIComponent(contact)}`;
}

function getInitials(name) {
  return (name || "HH")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || "")
    .join("");
}

function normalizeSkillTags(skills) {
  return String(skills || "")
    .split(",")
    .map((skill) => skill.trim())
    .filter(Boolean);
}

function formatAvailability(expert) {
  const days = Array.isArray(expert.availabilityDays) ? expert.availabilityDays.filter(Boolean) : [];
  const start = String(expert.availabilityStart || "").trim();
  const end = String(expert.availabilityEnd || "").trim();

  if (!days.length && !start && !end) {
    return expert.availability || "";
  }

  const dayLabel = days.length ? days.join(", ") : "Weekdays";
  const timeLabel = start && end ? `${start}-${end}` : start || end || "";
  return [dayLabel, timeLabel].filter(Boolean).join(" · ");
}

function getAvailabilityBucket(availability) {
  const normalized = String(availability || "").trim().toLowerCase();
  if (!normalized) {
    return "";
  }
  if (normalized.includes("office")) {
    return "office-hours";
  }
  if (normalized.includes("morning")) {
    return "mornings";
  }
  if (normalized.includes("afternoon")) {
    return "afternoons";
  }
  if (normalized.includes("weekday")) {
    return "weekdays";
  }
  return "";
}

function getRequestStatus(request) {
  return request.status === "closed" || request.acceptedResponseId ? "closed" : "open";
}

function isCurrentUserRequest(request) {
  syncDefaultProfile();
  return String(request.requesterContact || "").trim().toLowerCase() === DEFAULT_PROFILE.contact.toLowerCase();
}

function getAcceptedResponse(request) {
  return request.responses.find((response) => response.id === request.acceptedResponseId) || null;
}

function getHelpRequestSearchableText(request) {
  return [
    request.title,
    request.category,
    request.description,
    request.requesterName,
    getRequestStatus(request),
    ...request.responses.map((response) => `${response.helperName} ${response.message} ${response.nextSteps}`),
  ]
    .join(" ")
    .toLowerCase();
}

function prefillHelpRequestForm() {
  if (!helpRequestForm) {
    return;
  }

  const requesterNameInput = helpRequestForm.querySelector("#requester-name");
  const requesterContactInput = helpRequestForm.querySelector("#request-contact");

  if (requesterNameInput && !requesterNameInput.value.trim()) {
    requesterNameInput.value = DEFAULT_PROFILE.name;
  }

  if (requesterContactInput && !requesterContactInput.value.trim()) {
    requesterContactInput.value = DEFAULT_PROFILE.contact;
  }
}

function renderSkillFilterOptions() {
  if (!skillFilter) {
    return;
  }

  const currentValue = skillFilter.value;
  const skills = [...new Set(expertProfiles.flatMap((expert) => normalizeSkillTags(expert.skills)))].sort(
    (left, right) => left.localeCompare(right),
  );

  skillFilter.innerHTML = `
    <option value="">All skills</option>
    ${skills.map((skill) => `<option value="${escapeHtml(skill)}">${escapeHtml(skill)}</option>`).join("")}
  `;
  skillFilter.value = skills.includes(currentValue) ? currentValue : "";
}

function applySearchFilter(query) {
  const normalized = query.trim().toLowerCase();
  const searchableCards = [...document.querySelectorAll("[data-searchable]")];

  searchableCards.forEach((card) => {
    const haystack = (card.dataset.searchable || "").toLowerCase();
    const matches = !normalized || haystack.includes(normalized);
    card.classList.toggle("is-hidden", !matches);
  });

  if (clearSearchButton) {
    clearSearchButton.classList.toggle("is-hidden", normalized.length === 0);
  }
}

function renderOverview() {
  if (metricHelpCount) {
    metricHelpCount.textContent = String(helpRequests.length);
  }
  if (metricExpertCount) {
    metricExpertCount.textContent = String(expertProfiles.length);
  }
  if (metricPatternCount) {
    metricPatternCount.textContent = String(patternCount);
  }
  if (metricAiCount) {
    metricAiCount.textContent = String(aiCards.length);
  }

  if (leaderboardList) {
    const rankedExperts = [...expertProfiles].sort((left, right) => right.stars - left.stars);
    leaderboardList.innerHTML = rankedExperts
      .slice(0, 3)
      .map(
        (expert) => `
          <li>
            <div class="profile-inline">
              <span class="avatar avatar-small" aria-hidden="true">${escapeHtml(getInitials(expert.name))}</span>
              <div>
                <p class="profile-name">${escapeHtml(expert.name)}</p>
                <p class="meta-copy">${escapeHtml(expert.skills)}</p>
              </div>
            </div>
            <strong class="leaderboard-score">${iconMarkup("star-filled", "button__icon")}<span>${expert.stars}</span></strong>
          </li>
        `,
      )
      .join("");
  }

  if (activityList) {
    activityList.innerHTML = recentActivity
      .slice(0, 5)
      .map(
        (entry) => `
          <li>
            <strong>${escapeHtml(formatDate(entry.createdAt))}:</strong> ${escapeHtml(entry.text)}
          </li>
        `,
      )
      .join("");
  }
}

function renderHelpRequests() {
  if (!helpRequestList) {
    return;
  }

  helpRequestFormShell?.classList.toggle("is-hidden", !isHelpRequestComposerOpen);
  helpRequestFormToggle?.setAttribute("aria-expanded", String(isHelpRequestComposerOpen));
  if (helpRequestFormToggle) {
    helpRequestFormToggle.textContent = isHelpRequestComposerOpen ? "Hide request form" : "Create help request";
  }

  helpRequestTabButtons.forEach((button) => {
    const isActive = button.dataset.helpRequestTab === activeHelpRequestTab;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-selected", String(isActive));
    button.setAttribute("tabindex", isActive ? "0" : "-1");
  });

  const items = [...helpRequests]
    .filter((request) => getRequestStatus(request) === activeHelpRequestTab)
    .sort((left, right) => new Date(right.createdAt) - new Date(left.createdAt));

  if (!items.length) {
    helpRequestList.innerHTML = `
      <article class="card empty-state" data-searchable="${escapeHtml(`${activeHelpRequestTab} help requests`)}">
        <h3>${activeHelpRequestTab === "open" ? "No open questions" : "No closed questions yet"}</h3>
        <p class="meta-copy">
          ${activeHelpRequestTab === "open"
            ? "Post a request to start a new thread."
            : "Questions move here after the requester closes them or accepts a best answer."}
        </p>
      </article>
    `;
    return;
  }

  helpRequestList.innerHTML = items
    .map((request) => {
      const requestStatus = getRequestStatus(request);
      const isOwner = isCurrentUserRequest(request);
      const acceptedResponse = getAcceptedResponse(request);
      const responses = [...request.responses].sort((left, right) => {
        if (left.id === request.acceptedResponseId) {
          return -1;
        }
        if (right.id === request.acceptedResponseId) {
          return 1;
        }
        return (right.helpfulVotes || 0) - (left.helpfulVotes || 0);
      });

      const responsesMarkup = responses.length
        ? responses
            .map((response) => {
              const isAccepted = response.id === request.acceptedResponseId;
              const responseActions = isOwner && requestStatus === "open"
                ? `
                  <button class="button button-secondary js-accept-help-answer" type="button" data-request-id="${request.id}" data-response-id="${response.id}">
                    ${iconMarkup("star-filled", "button__icon")}
                    <span>Mark as best answer</span>
                  </button>
                `
                : "";

              return `
                <div class="helper-response${isAccepted ? " is-accepted" : ""}">
                  <div class="response-topline">
                    <div class="profile-inline">
                      <span class="avatar avatar-small" aria-hidden="true">${escapeHtml(getInitials(response.helperName))}</span>
                      <div>
                        <p class="profile-name">${escapeHtml(response.helperName)}</p>
                        <p class="profile-role">${response.openToCall ? "Open to a call" : "Async guidance"}</p>
                      </div>
                    </div>
                    <div class="response-meta">
                      ${isAccepted ? `<span class="status-pill status-accepted">Best answer</span>` : ""}
                      <span class="meta-copy">${escapeHtml(formatDate(response.createdAt))}</span>
                    </div>
                  </div>
                  <p>${escapeHtml(response.message)}</p>
                  ${
                    response.nextSteps
                      ? `<p class="meta-copy"><strong>Next steps:</strong> ${escapeHtml(response.nextSteps)}</p>`
                      : ""
                  }
                  <div class="button-row">
                    <button class="button button-secondary js-vote-help-answer" type="button" data-request-id="${request.id}" data-response-id="${response.id}">
                      ${iconMarkup("star-filled", "button__icon")}
                      <span>Helpful (${response.helpfulVotes || 0})</span>
                    </button>
                    ${responseActions}
                  </div>
                </div>
              `;
            })
            .join("")
        : `<p class="meta-copy">No answers yet. Be the first helper to respond.</p>`;

      const teamsLink = request.requesterContact
        ? `<a class="button button-secondary teams-link" href="${escapeHtml(buildTeamsLink(request.requesterContact))}" target="_blank" rel="noreferrer">${iconMarkup("mobile-chat", "button__icon")}<span>Chat requester</span></a>`
        : `<span class="button button-secondary" aria-disabled="true">${iconMarkup("mobile-chat", "button__icon")}<span>No Teams contact</span></span>`;

      const offerFormMarkup =
        openHelpOfferId === request.id && requestStatus === "open"
          ? `
            <form class="stack js-help-offer-form" data-request-id="${request.id}" novalidate>
              <div class="field">
                <label for="helper-name-${request.id}">Your name</label>
                <input id="helper-name-${request.id}" name="helperName" type="text" value="${escapeHtml(DEFAULT_PROFILE.name)}" readonly class="is-auto-filled" aria-readonly="true" />
              </div>
              <div class="field">
                <label for="helper-message-${request.id}">Your answer</label>
                <textarea id="helper-message-${request.id}" name="message" rows="3" placeholder="Explain the fix, guidance, or review you can offer." required></textarea>
              </div>
              <div class="field">
                <label for="helper-next-steps-${request.id}">Next-step suggestions</label>
                <textarea id="helper-next-steps-${request.id}" name="nextSteps" rows="2" placeholder="Optional practical next steps."></textarea>
              </div>
              <label><input type="checkbox" name="openToCall" /> I am open to a call</label>
              <p class="field-status is-hidden" role="status" aria-live="polite"></p>
              <div class="button-row">
                <button class="button button-primary" type="submit">Post answer</button>
              </div>
            </form>
          `
          : "";

      const ownerActions = isOwner
        ? `
          <div class="request-owner-actions">
            ${requestStatus === "open"
              ? `<button class="button button-secondary js-close-help-request" type="button" data-request-id="${request.id}">Close question</button>`
              : `<span class="meta-copy">You closed this question.</span>`}
          </div>
        `
        : "";

      return `
        <details class="card request-card" data-searchable="${escapeHtml(getHelpRequestSearchableText(request))}" ${openHelpOfferId === request.id ? "open" : ""}>
          <summary class="request-summary">
            <div class="request-summary__main">
              <div class="badge-row">
                <span class="badge">${escapeHtml(request.category)}</span>
                <span class="status-pill ${requestStatus === "open" ? "status-open" : "status-closed"}">
                  ${requestStatus === "open" ? "Open" : "Closed"}
                </span>
                ${acceptedResponse ? `<span class="status-pill status-accepted">Accepted answer</span>` : ""}
              </div>
              <h3 class="request-summary__title">${escapeHtml(request.title)}</h3>
            </div>
            <div class="request-summary__meta">
              <span class="meta-copy">Opened ${escapeHtml(formatDate(request.createdAt))}</span>
              <span class="meta-copy">${request.responses.length} ${request.responses.length === 1 ? "answer" : "answers"}</span>
            </div>
          </summary>
          <div class="request-card__body">
            <p>${escapeHtml(request.description)}</p>
            <div class="meta-row">
              <div class="profile-inline">
                <span class="avatar avatar-small" aria-hidden="true">${escapeHtml(getInitials(request.requesterName))}</span>
                <div>
                  <p class="profile-name">${escapeHtml(request.requesterName || "Anonymous requester")}</p>
                  <p class="profile-role">${escapeHtml(formatDate(request.createdAt))}</p>
                </div>
              </div>
            </div>
            <div class="stack">${responsesMarkup}</div>
            <div class="button-row">
              ${requestStatus === "open"
                ? `<button class="button button-primary js-toggle-help-offer" type="button" data-request-id="${request.id}">
                    ${openHelpOfferId === request.id ? "Hide answer form" : "Answer question"}
                  </button>`
                : ""}
              ${teamsLink}
            </div>
            ${ownerActions}
            ${offerFormMarkup}
          </div>
        </details>
      `;
    })
    .join("");
}

function renderExpertFeedback() {
  if (!expertFeedbackList) {
    return;
  }

  if (!expertFeedbackEntries.length) {
    expertFeedbackList.innerHTML = `
      <div class="empty-state" data-searchable="no feedback yet">
        <p class="meta-copy">No feedback yet. Be the first to share what worked.</p>
      </div>
    `;
    return;
  }

  expertFeedbackList.innerHTML = expertFeedbackEntries
    .slice(0, 4)
    .map(
      (entry) => `
        <article class="card support-card" data-searchable="${escapeHtml([entry.name, entry.topic, entry.message].join(" ").toLowerCase())}">
          <div class="meta-row">
            <strong>${escapeHtml(entry.name || "Anonymous")}</strong>
            <span class="meta-copy">${escapeHtml(entry.topic)}</span>
          </div>
          <p>${escapeHtml(entry.message)}</p>
          <p class="meta-copy">${escapeHtml(formatDate(entry.createdAt))}</p>
        </article>
      `,
    )
    .join("");
}

function prefillExpertForm() {
  if (!expertForm) {
    return;
  }

  const defaultContact = expertForm.dataset.defaultContact || "";
  const defaultName = expertForm.dataset.defaultName || "";
  const defaultRole = expertForm.dataset.defaultRole || "";
  const existing = defaultContact ? expertProfiles.find((expert) => expert.contact === defaultContact) : undefined;

  const nameInput = expertForm.querySelector("#expert-name");
  const roleInput = expertForm.querySelector("#expert-role");
  const skillsInput = expertForm.querySelector("#expert-skills");
  const availabilityStartInput = expertForm.querySelector("#expert-availability-start");
  const availabilityEndInput = expertForm.querySelector("#expert-availability-end");
  const contactInput = expertForm.querySelector("#expert-contact");
  const availabilityDayInputs = [...expertForm.querySelectorAll("input[name='availabilityDays']")];

  if (nameInput) {
    nameInput.value = existing?.name || defaultName;
  }

  if (roleInput) {
    roleInput.value = existing?.role || defaultRole;
  }

  if (skillsInput) {
    skillsInput.value = existing?.skills || "";
  }

  availabilityDayInputs.forEach((input) => {
    input.checked = Boolean(existing?.availabilityDays?.includes(input.value));
  });

  if (availabilityStartInput) {
    availabilityStartInput.value = existing?.availabilityStart || "";
  }

  if (availabilityEndInput) {
    availabilityEndInput.value = existing?.availabilityEnd || "";
  }

  if (contactInput) {
    contactInput.value = existing?.contact || defaultContact;
  }
}

function renderExperts() {
  if (!expertsList) {
    return;
  }

  renderSkillFilterOptions();

  const selectedSkill = (skillFilter?.value || "").trim().toLowerCase();
  const selectedAvailability = (availabilityFilter?.value || "").trim().toLowerCase();
  const items = [...expertProfiles]
    .filter((expert) => {
      const skillTags = normalizeSkillTags(expert.skills).map((skill) => skill.toLowerCase());
      const availabilityBucket = getAvailabilityBucket(expert.availability);
      const matchesSkill = !selectedSkill || skillTags.includes(selectedSkill);
      const matchesAvailability = !selectedAvailability || availabilityBucket === selectedAvailability;
      return matchesSkill && matchesAvailability;
    })
    .sort((left, right) => right.stars - left.stars);

  if (!items.length) {
    expertsList.innerHTML = `
      <article class="card empty-state" data-searchable="no experts match current filters">
        <h3>No experts match the current filters</h3>
        <p>Clear one or both filters, or add a new profile with the expertise you need.</p>
      </article>
    `;
    return;
  }

  expertsList.innerHTML = items
    .map((expert) => {
      const skillTags = normalizeSkillTags(expert.skills);
      const searchable = [expert.name, expert.role, expert.skills, expert.availability]
        .join(" ")
        .toLowerCase();

      return `
        <article class="card expert-card" data-searchable="${escapeHtml(searchable)}">
          <div class="profile-inline">
            <span class="avatar avatar-medium" aria-hidden="true">${escapeHtml(getInitials(expert.name))}</span>
            <div>
              <h3>${escapeHtml(expert.name)}</h3>
              <p class="profile-role">${escapeHtml(expert.role || "Knowledge contributor")}</p>
            </div>
          </div>
          <div class="chip-list" aria-label="Skills and tools">
            ${skillTags.map((skill) => `<span class="chip">${escapeHtml(skill)}</span>`).join("")}
          </div>
          <p class="meta-copy">Availability: ${escapeHtml(formatAvailability(expert) || "Teams chat on request")}</p>
          <div class="meta-row">
            <span class="rating">${iconMarkup("star-filled", "button__icon")} <span class="meta-copy">${expert.stars} stars</span></span>
            <span class="meta-copy">${expert.acceptedHelps} accepted helps</span>
          </div>
          <div class="button-row">
            <a class="button button-primary teams-link" href="${escapeHtml(buildTeamsLink(expert.contact))}" target="_blank" rel="noreferrer">
              ${iconMarkup("mobile-chat", "button__icon")}
              <span>Open Teams chat</span>
            </a>
            <button class="button button-secondary js-star-button" type="button" data-expert-id="${expert.id}">
              ${iconMarkup("star-filled", "button__icon")}
              <span>Give a star</span>
            </button>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderAiCards() {
  if (!aiCardList) {
    return;
  }

  const items = [...aiCards].sort((left, right) => left.name.localeCompare(right.name));
  aiCardList.innerHTML = items
    .map((card) => {
      const searchable = [card.name, card.role, card.primarySkill, card.additionalExpertise, card.contact]
        .join(" ")
        .toLowerCase();

      return `
        <article class="card ai-card" data-searchable="${escapeHtml(searchable)}">
          <div class="profile-inline">
            <span class="avatar avatar-medium" aria-hidden="true">${escapeHtml(getInitials(card.name))}</span>
            <div>
              <h3>${escapeHtml(card.name)}</h3>
              <p class="profile-role">${escapeHtml(card.role || "Role not provided")}</p>
            </div>
          </div>
          <p><strong>Primary share area:</strong> ${escapeHtml(card.primarySkill)}</p>
          <p><strong>Additional expertise:</strong> ${escapeHtml(card.additionalExpertise || "Not specified")}</p>
          <p><strong>Availability:</strong> ${escapeHtml(card.contact || "Not specified")}</p>
        </article>
      `;
    })
    .join("");
}

function renderPatterns(patterns) {
  patternCount = patterns.length;
  renderOverview();

  if (!patternsList || !patternsEmptyState) {
    return;
  }

  if (!patterns.length) {
    patternsList.innerHTML = "";
    patternsEmptyState.classList.remove("is-hidden");
    return;
  }

  patternsEmptyState.classList.add("is-hidden");
  patternsList.innerHTML = patterns
    .map((pattern) => {
      const searchable = [
        pattern.title,
        pattern.summary,
        pattern.author_name,
        pattern.tag,
        ...pattern.comments.map((comment) => comment.body),
      ]
        .join(" ")
        .toLowerCase();

      const commentsMarkup = pattern.comments.length
        ? `<div class="comment-list" aria-label="Comments for ${escapeHtml(pattern.title)}">
            ${pattern.comments
              .map(
                (comment) => `
                  <article class="comment-item">
                    <div class="comment-meta">
                      <strong>${escapeHtml(comment.author_name)}</strong>
                      <span>${escapeHtml(formatDate(comment.created_at))}</span>
                    </div>
                    <p>${escapeHtml(comment.body)}</p>
                  </article>
                `,
              )
              .join("")}
          </div>`
        : `<p class="meta-copy">No comments yet. Start the discussion.</p>`;

      const imageMarkup = pattern.image_url
        ? `<figure class="pattern-media">
            <img class="pattern-image" src="${escapeHtml(pattern.image_url)}" alt="Uploaded architectural drawing for ${escapeHtml(pattern.title)}" />
          </figure>`
        : `<div class="diagram-placeholder" aria-hidden="true">
            <div class="diagram-node">Identity</div>
            <div class="diagram-node">Routing</div>
            <div class="diagram-node">Data</div>
            <div class="diagram-node">Comments</div>
          </div>`;

      return `
        <article class="card pattern-card" data-searchable="${escapeHtml(searchable)}">
          <div class="card-topline">
            <span class="badge">${escapeHtml(pattern.tag)}</span>
            <span class="meta-copy">${pattern.votes} votes</span>
          </div>
          <div class="meta-row">
            <p class="profile-name">${escapeHtml(pattern.author_name)}</p>
            <span class="meta-copy">${escapeHtml(formatDate(pattern.created_at))}</span>
          </div>
          <h3>${escapeHtml(pattern.title)}</h3>
          <p>${escapeHtml(pattern.summary)}</p>
          ${imageMarkup}
          <div class="button-row">
            <button class="button button-primary js-pattern-vote" type="button" data-pattern-id="${pattern.id}">
              ${iconMarkup("star-filled", "button__icon")}
              <span>Vote for this pattern</span>
            </button>
          </div>
          <section class="stack">
            <div class="meta-row">
              <h4>Discussion</h4>
              <span class="meta-copy">${pattern.comments.length} comments</span>
            </div>
            ${commentsMarkup}
            <form class="stack js-comment-form" data-pattern-id="${pattern.id}" novalidate>
              <div class="comment-form-grid">
                <div class="field">
                  <label for="comment-author-${pattern.id}">Your name</label>
                  <input id="comment-author-${pattern.id}" name="authorName" type="text" placeholder="e.g. Priya S" />
                </div>
                <div class="field">
                  <label for="comment-body-${pattern.id}">Add a comment</label>
                  <textarea id="comment-body-${pattern.id}" name="body" rows="3" placeholder="Share feedback, trade-offs, or implementation notes." required></textarea>
                </div>
              </div>
              <p class="field-status is-hidden" role="status" aria-live="polite"></p>
              <div class="button-row">
                <button class="button button-secondary" type="submit">Post comment</button>
              </div>
            </form>
          </section>
        </article>
      `;
    })
    .join("");
}

async function loadPatterns() {
  try {
    const response = await fetch("/api/patterns");
    if (!response.ok) {
      throw new Error("The pattern service is unavailable.");
    }

    const payload = await response.json();
    renderPatterns(payload.patterns ?? []);
    if (searchInput) {
      applySearchFilter(searchInput.value);
    }
  } catch (error) {
    if (patternsEmptyState) {
      patternsEmptyState.classList.remove("is-hidden");
      patternsEmptyState.innerHTML = `
        <h3>We could not load architectural patterns</h3>
        <p>${escapeHtml(error.message)}</p>
      `;
    }
  }
}

function refreshClientViews() {
  renderOverview();
  renderHelpRequests();
  renderExperts();
  renderExpertFeedback();
  renderAiCards();
  prefillHelpRequestForm();
  prefillExpertForm();
  if (searchInput) {
    applySearchFilter(searchInput.value);
  }
}

if (searchInput) {
  searchInput.addEventListener("input", () => applySearchFilter(searchInput.value));
}

if (clearSearchButton) {
  clearSearchButton.addEventListener("click", () => {
    if (!searchInput) {
      return;
    }

    searchInput.value = "";
    applySearchFilter("");
    searchInput.focus();
  });
}

skillFilter?.addEventListener("change", () => {
  renderExperts();
  if (searchInput) {
    applySearchFilter(searchInput.value);
  }
});

availabilityFilter?.addEventListener("change", () => {
  renderExperts();
  if (searchInput) {
    applySearchFilter(searchInput.value);
  }
});

helpRequestFormToggle?.addEventListener("click", () => {
  isHelpRequestComposerOpen = !isHelpRequestComposerOpen;
  renderHelpRequests();
  if (isHelpRequestComposerOpen) {
    prefillHelpRequestForm();
    helpRequestForm?.querySelector("#request-title")?.focus();
  }
});

helpRequestTabButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeHelpRequestTab = button.dataset.helpRequestTab || "open";
    openHelpOfferId = null;
    renderHelpRequests();
    if (searchInput) {
      applySearchFilter(searchInput.value);
    }
  });
});

helpRequestForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(helpRequestForm);
  const title = (formData.get("title") || "").toString().trim();
  const description = (formData.get("description") || "").toString().trim();

  if (!title || !description) {
    setStatusMessage(helpRequestFeedback, "Add both a title and description before posting.", "error");
    return;
  }

  helpRequests = [
    {
      id: `request-${Date.now()}`,
      requesterName: (formData.get("requesterName") || "You").toString().trim() || "You",
      requesterContact: (formData.get("requesterContact") || "").toString().trim(),
      title,
      category: (formData.get("category") || "Custom").toString(),
      description,
      openToChat: formData.get("openToChat") === "on",
      openToCall: formData.get("openToCall") === "on",
      needsSuggestions: formData.get("needsSuggestions") === "on",
      status: "open",
      acceptedResponseId: null,
      createdAt: new Date().toISOString(),
      responses: [],
    },
    ...helpRequests,
  ];

  saveCollection(STORAGE_KEYS.helpRequests, helpRequests);
  addActivityEntry(`${title} was posted in Help requests.`);
  setStatusMessage(helpRequestFeedback, "Help request posted.", "success");
  activeHelpRequestTab = "open";
  isHelpRequestComposerOpen = false;
  helpRequestForm.reset();
  refreshClientViews();
});

expertForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(expertForm);
  const name = (formData.get("name") || "").toString().trim();
  const skills = (formData.get("skills") || "").toString().trim();
  const contact = (formData.get("contact") || "").toString().trim();
  const availabilityDays = formData.getAll("availabilityDays").map((value) => value.toString());
  const availabilityStart = (formData.get("availabilityStart") || "").toString().trim();
  const availabilityEnd = (formData.get("availabilityEnd") || "").toString().trim();
  const availability = formatAvailability({ availabilityDays, availabilityStart, availabilityEnd });

  if (!name || !skills || !contact) {
    setStatusMessage(expertFormFeedback, "Name, skills, and Teams contact are required.", "error");
    return;
  }

  const existing = expertProfiles.find((expert) => expert.contact === contact);
  if (existing) {
    existing.name = name;
    existing.role = (formData.get("role") || "").toString().trim();
    existing.skills = skills;
    existing.availability = availability;
    existing.availabilityDays = availabilityDays;
    existing.availabilityStart = availabilityStart;
    existing.availabilityEnd = availabilityEnd;
  } else {
    expertProfiles.push({
      id: `expert-${Date.now()}`,
      name,
      role: (formData.get("role") || "").toString().trim(),
      skills,
      availability,
      availabilityDays,
      availabilityStart,
      availabilityEnd,
      contact,
      stars: 0,
      acceptedHelps: 0,
    });
  }

  saveCollection(STORAGE_KEYS.experts, expertProfiles);
  addActivityEntry(`${name} updated a knowledge profile.`);
  setStatusMessage(expertFormFeedback, "Knowledge profile saved.", "success");
  expertForm.reset();
  refreshClientViews();
});

expertFeedbackForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(expertFeedbackForm);
  const message = (formData.get("message") || "").toString().trim();

  if (!message) {
    setStatusMessage(expertFeedbackStatus, "Add feedback before sending.", "error");
    return;
  }

  const name = (formData.get("name") || "").toString().trim() || "Anonymous";
  const topic = (formData.get("topic") || "Expert directory").toString();

  expertFeedbackEntries = [
    {
      id: `feedback-${Date.now()}`,
      name,
      topic,
      message,
      createdAt: new Date().toISOString(),
    },
    ...expertFeedbackEntries,
  ];

  saveCollection(STORAGE_KEYS.expertFeedback, expertFeedbackEntries);
  addActivityEntry(`${name} left feedback about ${topic}.`);
  setStatusMessage(expertFeedbackStatus, "Feedback sent.", "success");
  expertFeedbackForm.reset();
  refreshClientViews();
});

aiCardForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(aiCardForm);
  const name = (formData.get("name") || "").toString().trim();
  const primarySkill = (formData.get("primarySkill") || "").toString().trim();

  if (!name || !primarySkill) {
    setStatusMessage(aiCardFeedback, "Name and primary skill are required.", "error");
    return;
  }

  const card = {
    id: `ai-${Date.now()}`,
    name,
    role: (formData.get("role") || "").toString().trim(),
    primarySkill,
    additionalExpertise: (formData.get("additionalExpertise") || "").toString().trim(),
    contact: (formData.get("contact") || "").toString().trim(),
  };

  aiCards = [card, ...aiCards];
  saveCollection(STORAGE_KEYS.aiCards, aiCards);
  addActivityEntry(`${name} saved an AI card.`);
  setStatusMessage(aiCardFeedback, "AI card saved.", "success");
  aiCardForm.reset();
  refreshClientViews();
});

patternForm?.addEventListener("submit", async (event) => {
  event.preventDefault();
  const submitButton = patternForm.querySelector("button[type='submit']");
  const formData = new FormData(patternForm);

  setStatusMessage(patternFormFeedback, "Saving your design pattern...", "neutral");
  submitButton.disabled = true;

  try {
    const response = await fetch("/api/patterns", {
      method: "POST",
      body: formData,
    });

    const payload = await response.json();
    if (!response.ok) {
      throw new Error(payload.error || "The design pattern could not be saved.");
    }

    addActivityEntry(`${payload.title} was published in Design patterns.`);
    patternForm.reset();
    setStatusMessage(patternFormFeedback, "Pattern saved. The discussion thread is ready.", "success");
    await loadPatterns();
    refreshClientViews();
  } catch (error) {
    setStatusMessage(patternFormFeedback, error.message, "error");
  } finally {
    submitButton.disabled = false;
  }
});

document.addEventListener("click", async (event) => {
  const helpToggle = event.target.closest(".js-toggle-help-offer");
  if (helpToggle) {
    openHelpOfferId =
      openHelpOfferId === helpToggle.dataset.requestId
        ? null
        : helpToggle.dataset.requestId;
    renderHelpRequests();
    if (searchInput) {
      applySearchFilter(searchInput.value);
    }
    return;
  }

  const closeHelpRequestButton = event.target.closest(".js-close-help-request");
  if (closeHelpRequestButton) {
    const requestItem = helpRequests.find((item) => item.id === closeHelpRequestButton.dataset.requestId);
    if (!requestItem || !isCurrentUserRequest(requestItem)) {
      return;
    }

    requestItem.status = "closed";
    openHelpOfferId = null;
    saveCollection(STORAGE_KEYS.helpRequests, helpRequests);
    addActivityEntry(`${requestItem.title} was closed by the requester.`);
    refreshClientViews();
    return;
  }

  const helpfulVoteButton = event.target.closest(".js-vote-help-answer");
  if (helpfulVoteButton) {
    const requestItem = helpRequests.find((item) => item.id === helpfulVoteButton.dataset.requestId);
    const responseItem = requestItem?.responses.find((response) => response.id === helpfulVoteButton.dataset.responseId);
    if (!requestItem || !responseItem) {
      return;
    }

    responseItem.helpfulVotes = Number(responseItem.helpfulVotes || 0) + 1;
    saveCollection(STORAGE_KEYS.helpRequests, helpRequests);
    addActivityEntry(`${responseItem.helperName} received a helpful vote on ${requestItem.title}.`);
    refreshClientViews();
    return;
  }

  const acceptHelpAnswerButton = event.target.closest(".js-accept-help-answer");
  if (acceptHelpAnswerButton) {
    const requestItem = helpRequests.find((item) => item.id === acceptHelpAnswerButton.dataset.requestId);
    if (!requestItem || !isCurrentUserRequest(requestItem)) {
      return;
    }

    const responseItem = requestItem.responses.find((response) => response.id === acceptHelpAnswerButton.dataset.responseId);
    if (!responseItem) {
      return;
    }

    requestItem.acceptedResponseId = responseItem.id;
    requestItem.status = "closed";
    const matchingExpert = expertProfiles.find(
      (expert) => expert.name.trim().toLowerCase() === responseItem.helperName.trim().toLowerCase(),
    );
    if (matchingExpert) {
      matchingExpert.acceptedHelps += 1;
      matchingExpert.stars += 1;
      saveCollection(STORAGE_KEYS.experts, expertProfiles);
    }

    openHelpOfferId = null;
    saveCollection(STORAGE_KEYS.helpRequests, helpRequests);
    addActivityEntry(`${requestItem.title} marked ${responseItem.helperName} as the best answer.`);
    activeHelpRequestTab = "closed";
    refreshClientViews();
    return;
  }

  const starButton = event.target.closest(".js-star-button");
  if (starButton) {
    const expert = expertProfiles.find((item) => item.id === starButton.dataset.expertId);
    if (!expert) {
      return;
    }

    expert.stars += 1;
    saveCollection(STORAGE_KEYS.experts, expertProfiles);
    addActivityEntry(`${expert.name} received a new star.`);
    refreshClientViews();
    return;
  }

  const voteButton = event.target.closest(".js-pattern-vote");
  if (!voteButton) {
    return;
  }

  voteButton.disabled = true;
  try {
    const response = await fetch(`/api/patterns/${voteButton.dataset.patternId}/vote`, {
      method: "POST",
    });
    const payload = await response.json();
    if (!response.ok) {
      throw new Error(payload.error || "The vote could not be recorded.");
    }

    addActivityEntry("A design pattern received a new vote.");
    await loadPatterns();
  } catch (error) {
    alert(error.message);
  } finally {
    voteButton.disabled = false;
  }
});

document.addEventListener("submit", async (event) => {
  const helpOfferForm = event.target.closest(".js-help-offer-form");
  if (helpOfferForm) {
    event.preventDefault();
    const formData = new FormData(helpOfferForm);
    const message = (formData.get("message") || "").toString().trim();
    const feedback = helpOfferForm.querySelector(".field-status");

    if (!message) {
      setStatusMessage(feedback, "Describe how you can help before sending the offer.", "error");
      return;
    }

    const requestItem = helpRequests.find((item) => item.id === helpOfferForm.dataset.requestId);
    if (!requestItem) {
      return;
    }

    if (getRequestStatus(requestItem) === "closed") {
      setStatusMessage(feedback, "This question is closed, so new answers are disabled.", "error");
      return;
    }

    requestItem.responses.unshift({
      id: `${requestItem.id}-response-${Date.now()}`,
      helperName: (formData.get("helperName") || "Helpful colleague").toString().trim() || "Helpful colleague",
      message,
      nextSteps: (formData.get("nextSteps") || "").toString().trim(),
      openToCall: formData.get("openToCall") === "on",
      helpfulVotes: 0,
      createdAt: new Date().toISOString(),
    });

    saveCollection(STORAGE_KEYS.helpRequests, helpRequests);
    addActivityEntry(`${requestItem.title} received a new helper response.`);
    openHelpOfferId = null;
    refreshClientViews();
    return;
  }

  const commentForm = event.target.closest(".js-comment-form");
  if (!commentForm) {
    return;
  }

  event.preventDefault();
  const feedback = commentForm.querySelector(".field-status");
  const submitButton = commentForm.querySelector("button[type='submit']");
  const formData = new FormData(commentForm);
  const body = (formData.get("body") || "").toString().trim();

  if (!body) {
    setStatusMessage(feedback, "Add a short comment before posting.", "error");
    return;
  }

  setStatusMessage(feedback, "Posting your comment...", "neutral");
  submitButton.disabled = true;

  try {
    const response = await fetch(`/api/patterns/${commentForm.dataset.patternId}/comments`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        authorName: (formData.get("authorName") || "").toString().trim(),
        body,
      }),
    });

    const payload = await response.json();
    if (!response.ok) {
      throw new Error(payload.error || "The comment could not be saved.");
    }

    addActivityEntry("A new design-pattern comment was posted.");
    commentForm.reset();
    await loadPatterns();
  } catch (error) {
    setStatusMessage(feedback, error.message, "error");
  } finally {
    submitButton.disabled = false;
  }
});

refreshClientViews();
if (searchInput) {
  applySearchFilter("");
}
loadPatterns();
