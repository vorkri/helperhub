const STORAGE_KEYS = {
  helpRequests: "helperhub-help-requests",
  experts: "helperhub-experts",
  expertFeedback: "helperhub-expert-feedback",
  expertReactions: "helperhub-expert-reactions",
  aiCards: "helperhub-ai-cards",
  activity: "helperhub-activity",
  entraAccount: "helperhub-entra-account",
  surveyComplete: "helperhub-knowledge-survey-complete",
};

const pageSearchInput = document.querySelector("#page-search");
const clearSearchButton = document.querySelector(".clear-search");

const helpRequestForm = document.querySelector("#help-request-form");
const helpRequestFeedback = document.querySelector("#help-request-feedback");
const helpRequestFormShell = document.querySelector("#help-request-form-shell");
const helpRequestFormToggle = document.querySelector("#toggle-help-request-form");
const helpRequestList = document.querySelector("#help-request-list");
const helpRequestTabButtons = [...document.querySelectorAll(".js-help-request-tab")];
const requestCategorySelect = document.querySelector("#request-category");
const requestDescriptionField = document.querySelector("#request-description-field");
const requestDescriptionInput = document.querySelector("#request-description");
const requestNextStepField = document.querySelector("#request-next-step-field");
const requestContactGuidance = document.querySelector("#request-contact-guidance");
const requestContactGuidanceCategory = document.querySelector("#request-contact-guidance-category");
const requestContactGuidanceTitle = document.querySelector("#request-contact-guidance-title");
const requestContactGuidanceCopy = document.querySelector("#request-contact-guidance-copy");
const requestContactGuidanceList = document.querySelector("#request-contact-guidance-list");

const expertForm = document.querySelector("#expert-profile-form");
const expertFormFeedback = document.querySelector("#expert-form-feedback");
const expertsList = document.querySelector("#experts-list");
const skillKeywordFilter = document.querySelector("#skill-keyword-filter");
const skillFilter = document.querySelector("#skill-filter");
const availabilityFilter = document.querySelector("#availability-filter");
const expertFeedbackForm = document.querySelector("#expert-feedback-form");
const expertFeedbackStatus = document.querySelector("#expert-feedback-status");
const expertFeedbackList = document.querySelector("#expert-feedback-list");
const launchSsoButton = document.querySelector("#launch-sso-button");
const entraSsoDialog = document.querySelector("#entra-sso-dialog");
const entraSsoForm = document.querySelector("#entra-sso-form");
const entraSsoStatus = document.querySelector("#entra-sso-status");
const entraSsoCancel = document.querySelector("#entra-sso-cancel");
const knowledgeSurveyForm = document.querySelector("#knowledge-survey-form");
const knowledgeSurveyStatus = document.querySelector("#knowledge-survey-status");
const surveyKnowledgeItems = document.querySelector("#survey-knowledge-items");
const addKnowledgeItemButton = document.querySelector("#add-knowledge-item");

const aiCardForm = document.querySelector("#ai-card-form");
const aiCardFeedback = document.querySelector("#ai-card-feedback");
const aiCardList = document.querySelector("#ai-card-list");
const helperBotLog = document.querySelector("#helper-bot-log");
const helperBotForm = document.querySelector("#helper-bot-form");
const helperBotInput = document.querySelector("#helper-bot-input");
const helperBotStatus = document.querySelector("#helper-bot-status");
const helperBotPrompts = document.querySelector("#helper-bot-prompts");
const helperBotShell = document.querySelector("#helper-bot-shell");

const patternForm = document.querySelector("#pattern-form");
const patternFormShell = document.querySelector("#pattern-form-shell");
const patternFormToggle = document.querySelector("#toggle-pattern-form");
const patternFormFeedback = document.querySelector("#pattern-form-feedback");
const patternsList = document.querySelector("#patterns-list");
const patternsEmptyState = document.querySelector("#patterns-empty-state");
const patternFilterButton = document.querySelector("#pattern-filter-button");
const patternProductsButton = document.querySelector("#pattern-products-button");
const patternFilterPanel = document.querySelector("#pattern-filter-panel");
const patternProductsPanel = document.querySelector("#pattern-products-panel");
const patternSortSelect = document.querySelector("#pattern-sort");
const patternCategoryFilters = [...document.querySelectorAll("input[name='patternCategory']")];
const patternProductFilters = [...document.querySelectorAll("input[name='patternProduct']")];
const patternAuthorInput = document.querySelector("#pattern-author");
const patternAuthorAvatar = document.querySelector("#pattern-author-avatar");
const patternProductsInput = document.querySelector("#pattern-products");
const patternUploadInput = document.querySelector("#pattern-upload");
const patternAnalyzeButton = document.querySelector("#analyze-pattern-image");
const patternAiStatus = document.querySelector("#pattern-ai-analysis-status");
const patternAiSuggestions = document.querySelector("#pattern-ai-suggestions");

const leaderboardList = document.querySelector("#leaderboard-list");
const leaderboardExpertsList = document.querySelector("#leaderboard-experts-list");
const activityList = document.querySelector("#activity-list");

const metricOpenWeekCount = document.querySelector("#metric-open-week-count");
const metricClosedWeekCount = document.querySelector("#metric-closed-week-count");
const metricExpertCount = document.querySelector("#metric-expert-count");
const metricPatternCount = document.querySelector("#metric-pattern-count");
const requestTitleField = document.querySelector("#request-title-field");
const requestTitleInput = document.querySelector("#request-title");
const helpRequestFormActions = document.querySelector("#help-request-form-actions");
const myHelpRequestsList = document.querySelector("#my-help-requests-list");
const myPatternsList = document.querySelector("#my-patterns-list");
const profileMenu = document.querySelector(".js-profile-menu");
const profileMenuToggle = document.querySelector(".js-profile-menu-toggle");
const profileMenuPanel = document.querySelector(".js-profile-menu-panel");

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

const helperBotQuickPrompts = [
  "Who owns API gateway policy exceptions?",
  "Who knows Azure landing zones?",
  "How do I request Azure approval?",
  "Who supports claims events?",
  "Which team manages production data access?",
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

const defaultExpertReactions = [];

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

const CATEGORY_CONTACT_GUIDANCE = {
  Cloud: {
    title: "Cloud team to contact",
    copy: "For Cloud topics, use the team channels below before opening a general help request.",
    contacts: [
      { label: "Email", value: "cloud@if.eu", href: "mailto:cloud@if.eu" },
      {
        label: "ServiceNow request form",
        value: "Submit a request in ServiceNow",
        href: "https://ifit.service-now.com/serviceportal?id=emp_taxonomy_topic&topic_id=99a9ba251b729590c3d7c656464bcbf9",
      },
      {
        label: "Confluence landing page",
        value: "Open the Cloud team landing page",
        href: "https://confluence.ifint.biz/spaces/CDCE/",
      },
    ],
  },
  O365: {
    title: "O365 team to contact",
    copy: "For Microsoft 365 platform support, start with the team contact paths below.",
    contacts: [
      { label: "Email", value: "o365@if.eu", href: "mailto:o365@if.eu" },
      {
        label: "ServiceNow request form",
        value: "Submit an O365 request in ServiceNow",
        href: "https://ifit.service-now.com/serviceportal?id=emp_taxonomy_topic&topic_id=99a9ba251b729590c3d7c656464bcbf9",
      },
      {
        label: "Confluence landing page",
        value: "Open the O365 knowledge landing page",
        href: "https://confluence.ifint.biz/spaces/CDCE/",
      },
    ],
  },
  "Entra ID": {
    title: "Entra ID team to contact",
    copy: "For identity and access questions, use the Entra ID support routes below.",
    contacts: [
      { label: "Email", value: "entraid@if.eu", href: "mailto:entraid@if.eu" },
      {
        label: "ServiceNow request form",
        value: "Submit an identity request in ServiceNow",
        href: "https://ifit.service-now.com/serviceportal?id=emp_taxonomy_topic&topic_id=99a9ba251b729590c3d7c656464bcbf9",
      },
      {
        label: "Confluence landing page",
        value: "Open the identity team landing page",
        href: "https://confluence.ifint.biz/spaces/CDCE/",
      },
    ],
  },
  "On-prem AD": {
    title: "On-prem AD team to contact",
    copy: "For on-prem directory support, use the operational contact options below.",
    contacts: [
      { label: "Email", value: "onpremad@if.eu", href: "mailto:onpremad@if.eu" },
      {
        label: "ServiceNow request form",
        value: "Submit an on-prem AD request in ServiceNow",
        href: "https://ifit.service-now.com/serviceportal?id=emp_taxonomy_topic&topic_id=99a9ba251b729590c3d7c656464bcbf9",
      },
      {
        label: "Confluence landing page",
        value: "Open the AD operations landing page",
        href: "https://confluence.ifint.biz/spaces/CDCE/",
      },
    ],
  },
  SQL: {
    title: "SQL team to contact",
    copy: "For SQL platform and database support, use the direct team channels below.",
    contacts: [
      { label: "Email", value: "sql@if.eu", href: "mailto:sql@if.eu" },
      {
        label: "ServiceNow request form",
        value: "Submit a SQL request in ServiceNow",
        href: "https://ifit.service-now.com/serviceportal?id=emp_taxonomy_topic&topic_id=99a9ba251b729590c3d7c656464bcbf9",
      },
      {
        label: "Confluence landing page",
        value: "Open the SQL service landing page",
        href: "https://confluence.ifint.biz/spaces/CDCE/",
      },
    ],
  },
  Server: {
    title: "Server team to contact",
    copy: "For Windows and infrastructure server issues, use the support options below.",
    contacts: [
      { label: "Email", value: "server@if.eu", href: "mailto:server@if.eu" },
      {
        label: "ServiceNow request form",
        value: "Submit a server request in ServiceNow",
        href: "https://ifit.service-now.com/serviceportal?id=emp_taxonomy_topic&topic_id=99a9ba251b729590c3d7c656464bcbf9",
      },
      {
        label: "Confluence landing page",
        value: "Open the server support landing page",
        href: "https://confluence.ifint.biz/spaces/CDCE/",
      },
    ],
  },
  F5: {
    title: "F5 team to contact",
    copy: "For load balancer and edge traffic topics, use the specialist routes below.",
    contacts: [
      { label: "Email", value: "f5@if.eu", href: "mailto:f5@if.eu" },
      {
        label: "ServiceNow request form",
        value: "Submit an F5 request in ServiceNow",
        href: "https://ifit.service-now.com/serviceportal?id=emp_taxonomy_topic&topic_id=99a9ba251b729590c3d7c656464bcbf9",
      },
      {
        label: "Confluence landing page",
        value: "Open the F5 operations landing page",
        href: "https://confluence.ifint.biz/spaces/CDCE/",
      },
    ],
  },
  Network: {
    title: "Network team to contact",
    copy: "For routing, firewall, and connectivity support, use the network team channels below.",
    contacts: [
      { label: "Email", value: "network@if.eu", href: "mailto:network@if.eu" },
      {
        label: "ServiceNow request form",
        value: "Submit a network request in ServiceNow",
        href: "https://ifit.service-now.com/serviceportal?id=emp_taxonomy_topic&topic_id=99a9ba251b729590c3d7c656464bcbf9",
      },
      {
        label: "Confluence landing page",
        value: "Open the network team landing page",
        href: "https://confluence.ifint.biz/spaces/CDCE/",
      },
    ],
  },
};

let helpRequests = normalizeHelpRequests(loadStoredCollection(STORAGE_KEYS.helpRequests, defaultHelpRequests));
let expertProfiles = loadStoredCollection(STORAGE_KEYS.experts, defaultExperts);
let expertFeedbackEntries = loadStoredCollection(STORAGE_KEYS.expertFeedback, defaultExpertFeedback);
let expertReactions = loadStoredCollection(STORAGE_KEYS.expertReactions, defaultExpertReactions);
let aiCards = loadStoredCollection(STORAGE_KEYS.aiCards, defaultAiCards);
let recentActivity = loadStoredCollection(STORAGE_KEYS.activity, defaultActivity);
let patternCount = 0;
let patternEntries = [];
let openHelpOfferId = null;
let activeHelpRequestTab = "open";
let isHelpRequestComposerOpen = false;
let isPatternComposerOpen = false;
let expandedPatternId = null;
let patternSortOrder = "date";
const activePatternCategories = new Set();
const activePatternProducts = new Set();
let patternAiSuggestedProducts = [];
let helperBotConversation = [];
let helperBotContext = {};
let helperBotIsLoading = false;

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
      category: normalizeRequestCategory(request.category),
      description: request.description || "",
      status: request.status === "closed" || acceptedResponseId ? "closed" : "open",
      acceptedResponseId,
      responses,
    };
  });
}

function normalizeRequestCategory(value) {
  const category = String(value || "Other").trim();
  return category.toLowerCase() === "custom" ? "Other" : category;
}

function categoryUsesDirectContact(category) {
  return Boolean(CATEGORY_CONTACT_GUIDANCE[normalizeRequestCategory(category)]);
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
  const classes = new Set(
    String(extraClass || "")
      .split(/\s+/)
      .filter(Boolean),
  );
  classes.add("icon-mask");
  classes.add(`icon-${name}`);
  return `<span class="${[...classes].join(" ")}" aria-hidden="true"></span>`;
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

function setStatusMarkup(element, markup, tone = "neutral") {
  if (!element) {
    return;
  }

  element.innerHTML = markup;
  element.dataset.tone = tone;
  element.classList.toggle("is-hidden", !markup);
}

function setPanelExpanded(button, panel, expanded) {
  if (!button || !panel) {
    return;
  }
  button.setAttribute("aria-expanded", expanded ? "true" : "false");
  panel.classList.toggle("is-hidden", !expanded);
}

function parsePatternProducts(products) {
  if (Array.isArray(products)) {
    return products
      .map((item) => String(item || "").trim())
      .filter(Boolean);
  }
  return String(products || "")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

function getPatternLikes(pattern) {
  const directLikes = Number(pattern.likes);
  if (Number.isFinite(directLikes)) {
    return directLikes;
  }
  const fallbackVotes = Number(pattern.votes);
  return Number.isFinite(fallbackVotes) ? fallbackVotes : 0;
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

function isDefaultProfileName(name) {
  return String(name || "").trim().toLowerCase() === DEFAULT_PROFILE.name.toLowerCase();
}

function getAvatarMarkup(name, sizeClass = "avatar-small") {
  if (isDefaultProfileName(name)) {
    return `
      <span class="avatar ${sizeClass} avatar-photo" aria-hidden="true">
        <img class="avatar-image" src="/assets/profile-avatar.png" alt="" loading="lazy" decoding="async" />
      </span>
    `;
  }

  return `<span class="avatar ${sizeClass}" aria-hidden="true">${escapeHtml(getInitials(name))}</span>`;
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

function getStartOfWeek(date) {
  const normalized = new Date(date);
  normalized.setHours(0, 0, 0, 0);
  const day = normalized.getDay();
  const diff = day === 0 ? -6 : 1 - day;
  normalized.setDate(normalized.getDate() + diff);
  return normalized;
}

function isInCurrentWeek(value) {
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) {
    return false;
  }

  const startOfWeek = getStartOfWeek(new Date());
  const nextWeek = new Date(startOfWeek);
  nextWeek.setDate(nextWeek.getDate() + 7);

  return parsed >= startOfWeek && parsed < nextWeek;
}

function isCurrentUserRequest(request) {
  syncDefaultProfile();
  const requesterContact = String(request.requesterContact || "").trim().toLowerCase();
  const requesterName = String(request.requesterName || "").trim().toLowerCase();
  return requesterContact === DEFAULT_PROFILE.contact.toLowerCase() || requesterName === DEFAULT_PROFILE.name.toLowerCase();
}

function getCurrentVoterId() {
  const account = String(window.localStorage.getItem(STORAGE_KEYS.entraAccount) || DEFAULT_PROFILE.contact)
    .trim()
    .toLowerCase();
  return account || DEFAULT_PROFILE.contact.toLowerCase();
}

function formatFeedbackAuthor(voterId) {
  if (!voterId) {
    return "Colleague";
  }
  if (voterId === DEFAULT_PROFILE.contact.toLowerCase()) {
    return DEFAULT_PROFILE.name;
  }
  return voterId.includes("@") ? voterId.split("@")[0] : voterId;
}

function formatFeedbackDate(value) {
  if (!value) {
    return "Date not available";
  }
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) {
    return "Date not available";
  }
  return parsed.toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function formatFeedbackTopic(value) {
  const topic = String(value || "").trim();
  return topic || "General support";
}

function getExpertReaction(expertId, voterId = getCurrentVoterId()) {
  return expertReactions.find((reaction) => reaction.expertId === expertId && reaction.voterId === voterId) || null;
}

function getGoodFeedbackForExpert(expertId) {
  return expertReactions
    .filter((reaction) => reaction.expertId === expertId && String(reaction.feedback || "").trim())
    .sort((left, right) => new Date(right.updatedAt || 0).getTime() - new Date(left.updatedAt || 0).getTime());
}

function upsertExpertReaction(expertId, updates = {}) {
  const voterId = getCurrentVoterId();
  const existing = getExpertReaction(expertId, voterId);
  if (existing) {
    Object.assign(existing, updates, { updatedAt: new Date().toISOString() });
    return existing;
  }

  const created = {
    id: `reaction-${Date.now()}`,
    expertId,
    voterId,
    starred: false,
    feedback: "",
    feedbackTopic: "",
    updatedAt: new Date().toISOString(),
    ...updates,
  };
  expertReactions.push(created);
  return created;
}

function saveExpertReactions() {
  saveCollection(STORAGE_KEYS.expertReactions, expertReactions);
}

function getAcceptedResponse(request) {
  return request.responses.find((response) => response.id === request.acceptedResponseId) || null;
}

function setHelperBotStatus(message, tone = "neutral") {
  if (!helperBotStatus) {
    return;
  }
  helperBotStatus.textContent = message;
  helperBotStatus.dataset.tone = tone;
  helperBotStatus.classList.toggle("is-hidden", !message);
}

function buildHelperPool() {
  const entries = [];

  aiCards.forEach((card) => {
    entries.push({
      name: card.name,
      role: card.role || "Knowledge contributor",
      primarySkill: card.primarySkill,
      additionalExpertise: card.additionalExpertise || "",
      contact: card.contact || "",
      source: "AI card",
    });
  });

  expertProfiles.forEach((expert) => {
    entries.push({
      name: expert.name,
      role: expert.role || "Knowledge contributor",
      primarySkill: expert.skills,
      additionalExpertise: expert.availability || "",
      contact: expert.contact || "",
      source: "Expert profile",
    });
  });

  const deduped = new Map();
  entries.forEach((entry) => {
    const contactKey = String(entry.contact || "").trim().toLowerCase();
    const nameKey = String(entry.name || "").trim().toLowerCase();
    const key = contactKey || nameKey || `helper-${deduped.size}`;

    const existing = deduped.get(key);
    if (!existing) {
      deduped.set(key, {
        ...entry,
        primarySkill: String(entry.primarySkill || "").trim(),
        additionalExpertise: String(entry.additionalExpertise || "").trim(),
        role: String(entry.role || "").trim(),
      });
      return;
    }

    const mergedPrimary = [existing.primarySkill, entry.primarySkill].filter(Boolean).join(", ");
    const mergedExtra = [existing.additionalExpertise, entry.additionalExpertise].filter(Boolean).join(", ");
    existing.primarySkill = normalizeSkillTags(mergedPrimary).join(", ");
    existing.additionalExpertise = normalizeSkillTags(mergedExtra).join(", ");
    if (!existing.role && entry.role) {
      existing.role = entry.role;
    }
    if (!existing.contact && entry.contact) {
      existing.contact = entry.contact;
    }
  });

  return [...deduped.values()].filter((entry) => entry.name && entry.primarySkill);
}

function renderHelperBotPrompts() {
  if (!helperBotPrompts) {
    return;
  }

  helperBotPrompts.innerHTML = helperBotQuickPrompts
    .map(
      (prompt) => `
        <button class="helper-bot-prompt" type="button" data-bot-prompt="${escapeHtml(prompt)}">
          ${escapeHtml(prompt)}
        </button>
      `,
    )
    .join("");
}

function renderHelperBotAssistantCard(payload) {
  if (!payload) {
    return "";
  }

  const confidenceValue = Math.max(0, Math.min(100, Math.round(Number(payload.confidence || 0) * 100)));
  const contacts = Array.isArray(payload.contacts) ? payload.contacts : [];
  const actions = Array.isArray(payload.actions) ? payload.actions : [];
  const related = Array.isArray(payload.related_topics) ? payload.related_topics : [];
  const suggestions = Array.isArray(payload.suggestions) ? payload.suggestions : [];
  const evidence = Array.isArray(payload.evidence) ? payload.evidence : [];

  const contactMarkup = contacts.length
    ? `
        <div class="helper-bot-subcard">
          <h4>Best contacts</h4>
          <div class="helper-bot-actions">
            ${contacts
              .map((contact) => {
                const contactName = escapeHtml(contact.name || "Helper");
                const contactRole = escapeHtml(contact.role || "Role unavailable");
                const team = escapeHtml(contact.team || "Internal");
                const contactValue = contact.contact ? String(contact.contact) : "";
                const href = contactValue ? buildTeamsLink(contactValue) : "https://teams.microsoft.com/";
                return `
                  <a class="helper-bot-action-link" href="${escapeHtml(href)}" target="_blank" rel="noreferrer">
                    ${iconMarkup("mobile-chat", "icon-mask")}
                    <span>${contactName}</span>
                    <span class="meta-copy">${contactRole} · ${team}</span>
                  </a>
                `;
              })
              .join("")}
          </div>
        </div>
      `
    : "";

  const actionsMarkup = actions.length
    ? `
        <div class="helper-bot-subcard">
          <h4>Recommended actions</h4>
          <p>${actions.map((item) => escapeHtml(item)).join(" • ")}</p>
        </div>
      `
    : "";

  const evidenceMarkup = evidence.length
    ? `
        <div class="helper-bot-subcard">
          <h4>Why these matches</h4>
          <p>${evidence.map((item) => escapeHtml(item)).join(" • ")}</p>
        </div>
      `
    : "";

  const relatedMarkup = related.length
    ? `
        <div class="helper-bot-subcard">
          <h4>Related skills</h4>
          <div class="helper-bot-related">
            ${related.map((topic) => `<span class="chip">${escapeHtml(topic)}</span>`).join("")}
          </div>
        </div>
      `
    : "";

  const suggestionsMarkup = suggestions.length
    ? `
        <div class="helper-bot-subcard">
          <h4>Try asking</h4>
          <div class="helper-bot-suggestions">
            ${suggestions
              .map(
                (suggestion) => `
                  <button class="helper-bot-suggestion" type="button" data-bot-suggestion="${escapeHtml(suggestion)}">
                    ${escapeHtml(suggestion)}
                  </button>
                `,
              )
              .join("")}
          </div>
        </div>
      `
    : "";

  return `
    <div class="helper-bot-answer-card">
      <div class="helper-bot-answer-row">
        <span class="helper-bot-kind">${escapeHtml(payload.kind || "General")}</span>
        <span class="helper-bot-confidence">
          Confidence ${confidenceValue}%
          <span class="helper-bot-confidence__track" aria-hidden="true">
            <span class="helper-bot-confidence__bar" style="width:${confidenceValue}%"></span>
          </span>
        </span>
      </div>
      ${contactMarkup}
      ${actionsMarkup}
      ${evidenceMarkup}
      ${relatedMarkup}
      ${suggestionsMarkup}
    </div>
  `;
}

function renderHelperBotConversation() {
  if (!helperBotLog) {
    return;
  }

  if (!helperBotConversation.length) {
    helperBotLog.innerHTML = `
      <article class="helper-bot-empty" data-bot-empty>
        <h3>Ask Helper Bot for people, process owners, or next steps</h3>
        <p>Try a prompt above or type your own question. The bot uses registered AI cards and expert profiles to suggest contacts.</p>
      </article>
    `;
    return;
  }

  helperBotLog.innerHTML = helperBotConversation
    .map((entry) => {
      const roleClass = entry.role === "user" ? "helper-bot-message--user" : "helper-bot-message--assistant";
      const bubbleText = escapeHtml(entry.text || "");
      const detailsMarkup =
        entry.role === "assistant" ? renderHelperBotAssistantCard(entry.response_payload || null) : "";
      return `
        <article class="helper-bot-message ${roleClass}">
          <div class="helper-bot-bubble">
            <p>${bubbleText}</p>
            ${detailsMarkup}
          </div>
        </article>
      `;
    })
    .join("");

  helperBotLog.scrollTop = helperBotLog.scrollHeight;
}

function setHelperBotLoading(isLoading) {
  helperBotIsLoading = isLoading;
  if (helperBotForm) {
    helperBotForm.querySelector("button[type='submit']")?.toggleAttribute("disabled", isLoading);
  }
  if (helperBotInput) {
    helperBotInput.toggleAttribute("disabled", isLoading);
  }
}

async function askHelperBot(question, source = "message") {
  const trimmedQuestion = String(question || "").trim();
  if (!trimmedQuestion || helperBotIsLoading) {
    return;
  }

  helperBotConversation.push({
    role: "user",
    text: trimmedQuestion,
  });
  renderHelperBotConversation();
  setHelperBotLoading(true);
  setHelperBotStatus("Helper Bot is checking expertise cards and response patterns...", "neutral");

  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        message: trimmedQuestion,
        source,
        context: helperBotContext,
        helper_cards: buildHelperPool(),
      }),
    });

    const payload = await response.json();
    if (!response.ok) {
      throw new Error(payload.error || "Helper Bot could not process your request.");
    }

    helperBotConversation.push({
      role: "assistant",
      text: payload.message || "I found a few relevant contacts for you.",
      response_payload: payload,
    });

    helperBotContext = payload.context || {};
    renderHelperBotConversation();
    setHelperBotStatus("Response ready. You can ask a follow-up or use a suggested prompt.", "success");
  } catch (error) {
    helperBotConversation.push({
      role: "assistant",
      text: error.message || "Helper Bot is currently unavailable.",
      response_payload: {
        kind: "error",
        confidence: 0,
        suggestions: helperBotQuickPrompts.slice(0, 3),
      },
    });
    renderHelperBotConversation();
    setHelperBotStatus("Helper Bot failed to answer. Try another question in a moment.", "error");
  } finally {
    setHelperBotLoading(false);
  }
}

function initHelperBot() {
  if (!helperBotLog) {
    return;
  }

  renderHelperBotPrompts();
  helperBotConversation = [
    {
      role: "assistant",
      text:
        "I can help you find the best person for architecture, cloud, Entra ID, SQL, and internal process questions. Ask who can help, or use one of the prompts.",
      response_payload: {
        kind: "welcome",
        confidence: 0.98,
        suggestions: helperBotQuickPrompts.slice(0, 3),
      },
    },
  ];
  helperBotContext = {};
  renderHelperBotConversation();
  setHelperBotStatus("Helper Bot ready.", "neutral");

  helperBotForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    const value = (helperBotInput?.value || "").trim();
    if (!value) {
      setHelperBotStatus("Please enter a question before sending.", "error");
      return;
    }
    if (helperBotInput) {
      helperBotInput.value = "";
    }
    askHelperBot(value, "manual");
  });

  helperBotPrompts?.addEventListener("click", (event) => {
    const promptButton = event.target.closest("[data-bot-prompt]");
    if (!promptButton) {
      return;
    }
    askHelperBot(promptButton.dataset.botPrompt || "", "quick-prompt");
  });

  helperBotLog?.addEventListener("click", (event) => {
    const suggestionButton = event.target.closest("[data-bot-suggestion]");
    if (!suggestionButton) {
      return;
    }
    askHelperBot(suggestionButton.dataset.botSuggestion || "", "suggestion");
  });

  if (window.location.hash === "#helper-bot-shell") {
    helperBotShell?.scrollIntoView({ behavior: "smooth", block: "start" });
    window.setTimeout(() => helperBotInput?.focus(), 150);
  }
}

function renderPatternComposer() {
  if (!patternFormShell) {
    return;
  }
  patternFormShell.classList.toggle("is-hidden", !isPatternComposerOpen);
  patternFormShell.hidden = !isPatternComposerOpen;
  patternFormToggle?.setAttribute("aria-expanded", String(isPatternComposerOpen));
}

function renderMyHelpRequests() {
  if (!myHelpRequestsList) {
    return;
  }

  const myRequests = [...helpRequests]
    .filter((request) => isCurrentUserRequest(request))
    .sort((left, right) => new Date(right.createdAt) - new Date(left.createdAt));

  if (!myRequests.length) {
    myHelpRequestsList.innerHTML = `
      <article class="card empty-state">
        <h3>No requests yet</h3>
        <p>When you post a help request, it will appear here for quick edit or delete.</p>
      </article>
    `;
    return;
  }

  myHelpRequestsList.innerHTML = myRequests
    .map((request) => {
      const requestId = escapeHtml(request.id);
      const title = escapeHtml(request.title || "Untitled request");
      const category = escapeHtml(request.category || "Other");
      const description = escapeHtml(request.description || "");
      const status = escapeHtml(getRequestStatus(request));
      const createdAt = escapeHtml(formatDate(request.createdAt));
      const openToChat = request.openToChat ? "checked" : "";
      const openToCall = request.openToCall ? "checked" : "";
      const needsSuggestions = request.needsSuggestions ? "checked" : "";

      return `
        <article class="card request-card" data-searchable="${title} ${category} ${description} ${status}">
          <div class="request-summary__main">
            <h3 class="request-title">${title}</h3>
            <p class="request-description">${description || "No description provided."}</p>
          </div>
          <div class="request-summary__meta">
            <span class="status-pill status-open">${category}</span>
            <span class="status-pill ${status === "closed" ? "status-accepted" : "status-open"}">${status}</span>
            <span class="meta-copy">${createdAt}</span>
          </div>
          <div class="button-row">
            <button class="button button-secondary js-edit-my-request" type="button" data-request-id="${requestId}">
              Edit
            </button>
            <button class="button button-secondary js-delete-my-request" type="button" data-request-id="${requestId}">
              Delete
            </button>
          </div>
          <form class="stack is-hidden js-my-request-editor" data-request-id="${requestId}" novalidate>
            <div class="field">
              <label for="edit-title-${requestId}">Title</label>
              <input id="edit-title-${requestId}" name="title" type="text" value="${title}" required />
            </div>
            <div class="field">
              <label for="edit-category-${requestId}">Category</label>
              <select id="edit-category-${requestId}" name="category">
                ${["Cloud", "O365", "Entra ID", "On-prem AD", "SQL", "Server", "F5", "Network", "Other"]
                  .map((item) => `<option ${item === request.category ? "selected" : ""}>${item}</option>`)
                  .join("")}
              </select>
            </div>
            <div class="field">
              <label for="edit-description-${requestId}">Description</label>
              <textarea id="edit-description-${requestId}" name="description" rows="4" required>${description}</textarea>
            </div>
            <fieldset class="field">
              <legend>Preferred next step</legend>
              <div class="checkbox-row">
                <label><input type="checkbox" name="openToChat" ${openToChat}/> Open to Teams chat</label>
                <label><input type="checkbox" name="openToCall" ${openToCall}/> Open to call</label>
                <label><input type="checkbox" name="needsSuggestions" ${needsSuggestions}/> Need next-step suggestions only</label>
              </div>
            </fieldset>
            <p class="field-status is-hidden" role="status" aria-live="polite"></p>
            <div class="button-row">
              <button class="button button-primary" type="submit">Save changes</button>
              <button class="button button-secondary js-cancel-edit-my-request" type="button" data-request-id="${requestId}">Cancel</button>
            </div>
          </form>
        </article>
      `;
    })
    .join("");
}

function renderMyPatterns() {
  if (!myPatternsList) {
    return;
  }

  const mine = [...patternEntries]
    .filter((pattern) => String(pattern.author_name || "").trim().toLowerCase() === DEFAULT_PROFILE.name.toLowerCase())
    .sort((left, right) => new Date(right.created_at) - new Date(left.created_at));

  if (!mine.length) {
    myPatternsList.innerHTML = `
      <article class="card empty-state">
        <h3>No patterns yet</h3>
        <p>Patterns you publish from the Design patterns page will appear here.</p>
      </article>
    `;
    return;
  }

  myPatternsList.innerHTML = mine
    .map((pattern) => {
      const patternId = escapeHtml(String(pattern.id));
      const title = escapeHtml(pattern.title || "Untitled pattern");
      const teamName = escapeHtml(pattern.team_name || "Unknown team");
      const category = escapeHtml(pattern.category || "Architecture");
      const productsValue = escapeHtml(parsePatternProducts(pattern.products).join(", "));
      const summary = escapeHtml(pattern.summary || "");
      const createdAt = escapeHtml(formatDate(pattern.created_at));
      const likes = getPatternLikes(pattern);
      return `
        <article class="card pattern-card" data-searchable="${title} ${category} ${summary}">
          <div class="card-topline">
            <span class="status-pill status-open">${category}</span>
            <strong class="leaderboard-score">${iconMarkup("star-filled", "button__icon")}<span>${likes}</span></strong>
          </div>
          <h3>${title}</h3>
          <p>${summary}</p>
          <p class="meta-copy">${createdAt}</p>
          <div class="button-row">
            <button class="button button-secondary js-edit-my-pattern" type="button" data-pattern-id="${patternId}">Edit</button>
            <button class="button button-secondary js-delete-my-pattern" type="button" data-pattern-id="${patternId}">Remove</button>
            <a class="button button-secondary" href="/design-patterns#patterns-browse-section">Open in design patterns</a>
          </div>
          <form class="stack is-hidden js-my-pattern-editor" data-pattern-id="${patternId}" novalidate>
            <div class="field">
              <label for="edit-pattern-title-${patternId}">Pattern title</label>
              <input id="edit-pattern-title-${patternId}" name="title" type="text" value="${title}" required />
            </div>
            <div class="field">
              <label for="edit-pattern-team-${patternId}">Team</label>
              <input id="edit-pattern-team-${patternId}" name="teamName" type="text" value="${teamName}" required />
            </div>
            <div class="field">
              <label for="edit-pattern-category-${patternId}">Category</label>
              <select id="edit-pattern-category-${patternId}" name="category">
                ${["Architecture", "Integration", "Security", "Data", "Operations"]
                  .map((item) => `<option ${item === pattern.category ? "selected" : ""}>${item}</option>`)
                  .join("")}
              </select>
            </div>
            <div class="field">
              <label for="edit-pattern-products-${patternId}">Products</label>
              <input id="edit-pattern-products-${patternId}" name="products" type="text" value="${productsValue}" />
            </div>
            <div class="field">
              <label for="edit-pattern-summary-${patternId}">How it works</label>
              <textarea id="edit-pattern-summary-${patternId}" name="summary" rows="4" required>${summary}</textarea>
            </div>
            <p class="field-status is-hidden" role="status" aria-live="polite"></p>
            <div class="button-row">
              <button class="button button-primary" type="submit">Save changes</button>
              <button class="button button-secondary js-cancel-edit-my-pattern" type="button" data-pattern-id="${patternId}">Cancel</button>
            </div>
          </form>
        </article>
      `;
    })
    .join("");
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

  updateHelpRequestCategoryGuidance();
}

function updateHelpRequestCategoryGuidance() {
  if (
    !requestCategorySelect ||
    !requestDescriptionField ||
    !requestDescriptionInput ||
    !requestContactGuidance ||
    !requestNextStepField ||
    !requestTitleField ||
    !requestTitleInput ||
    !helpRequestFormActions
  ) {
    return;
  }

  const category = normalizeRequestCategory(requestCategorySelect.value);
  const guidance = CATEGORY_CONTACT_GUIDANCE[category];
  const showGuidance = Boolean(guidance);

  requestTitleField.classList.toggle("is-hidden", showGuidance);
  requestDescriptionField.classList.toggle("is-hidden", showGuidance);
  requestNextStepField.classList.toggle("is-hidden", showGuidance);
  helpRequestFormActions.classList.toggle("is-hidden", showGuidance);
  requestContactGuidance.classList.toggle("is-hidden", !showGuidance);
  requestTitleInput.required = !showGuidance;
  requestDescriptionInput.required = !showGuidance;

  if (showGuidance) {
    const openToChatInput = helpRequestForm?.querySelector("input[name='openToChat']");
    const openToCallInput = helpRequestForm?.querySelector("input[name='openToCall']");
    const needsSuggestionsInput = helpRequestForm?.querySelector("input[name='needsSuggestions']");

    if (openToChatInput) {
      openToChatInput.checked = false;
    }
    if (openToCallInput) {
      openToCallInput.checked = false;
    }
    if (needsSuggestionsInput) {
      needsSuggestionsInput.checked = false;
    }
  } else {
    const openToChatInput = helpRequestForm?.querySelector("input[name='openToChat']");
    const openToCallInput = helpRequestForm?.querySelector("input[name='openToCall']");
    const needsSuggestionsInput = helpRequestForm?.querySelector("input[name='needsSuggestions']");
    const hasSelection = Boolean(openToChatInput?.checked || openToCallInput?.checked || needsSuggestionsInput?.checked);

    if (openToChatInput && !hasSelection) {
      openToChatInput.checked = true;
    }
  }

  if (!showGuidance || !guidance || !requestContactGuidanceCategory || !requestContactGuidanceTitle || !requestContactGuidanceCopy || !requestContactGuidanceList) {
    return;
  }

  requestContactGuidanceCategory.textContent = category.toUpperCase();
  requestContactGuidanceTitle.textContent = guidance.title;
  requestContactGuidanceCopy.textContent = guidance.copy;
  requestContactGuidanceList.innerHTML = guidance.contacts
    .map(
      (contact) => `
        <li class="help-contact-list__item">
          <span class="help-contact-list__label">${escapeHtml(contact.label)}</span>
          <a class="text-link" href="${escapeHtml(contact.href)}" target="_blank" rel="noreferrer">${escapeHtml(contact.value)}</a>
        </li>
      `,
    )
    .join("");
}

function applyPageSearchFilter(query) {
  const normalized = String(query || "").trim().toLowerCase();
  const searchableCards = [...document.querySelectorAll("article.card, details.card")];

  searchableCards.forEach((card) => {
    if (card.closest("#help-request-form-shell") || card.closest("#pattern-form-shell")) {
      return;
    }

    const titleText = [...card.querySelectorAll("h2, h3, h4, .request-title, .profile-name")]
      .map((item) => item.textContent || "")
      .join(" ");
    const descriptionText = [...card.querySelectorAll("p, .meta-copy")]
      .map((item) => item.textContent || "")
      .join(" ");
    const haystack = `${titleText} ${descriptionText}`.toLowerCase().trim();

    if (!normalized || !haystack) {
      card.classList.remove("is-hidden");
      return;
    }

    card.classList.toggle("is-hidden", !haystack.includes(normalized));
  });

  if (clearSearchButton) {
    clearSearchButton.classList.toggle("is-hidden", normalized.length === 0);
  }
}

function renderSkillFilterOptions() {
  if (!skillFilter) {
    return;
  }

  const currentValue = skillFilter.value;
  const collator = new Intl.Collator(undefined, { sensitivity: "base", ignorePunctuation: true });
  const uniqueSkillMap = new Map();
  expertProfiles
    .flatMap((expert) => normalizeSkillTags(expert.skills))
    .forEach((skill) => {
      const normalized = skill.trim();
      if (!normalized) {
        return;
      }
      const dedupeKey = normalized.toLocaleLowerCase();
      if (!uniqueSkillMap.has(dedupeKey)) {
        uniqueSkillMap.set(dedupeKey, normalized);
      }
    });

  const skills = [...uniqueSkillMap.values()].sort((left, right) => collator.compare(left, right));

  skillFilter.innerHTML = `
    <option value="">All skills</option>
    ${skills.map((skill) => `<option value="${escapeHtml(skill)}">${escapeHtml(skill)}</option>`).join("")}
  `;
  skillFilter.value = skills.includes(currentValue) ? currentValue : "";
}

function renderOverview() {
  const requestsThisWeek = helpRequests.filter((request) => isInCurrentWeek(request.createdAt));
  const openThisWeek = requestsThisWeek.filter((request) => getRequestStatus(request) === "open").length;
  const closedThisWeek = requestsThisWeek.filter((request) => getRequestStatus(request) === "closed").length;

  if (metricOpenWeekCount) {
    metricOpenWeekCount.textContent = String(openThisWeek);
  }
  if (metricClosedWeekCount) {
    metricClosedWeekCount.textContent = String(closedThisWeek);
  }
  if (metricExpertCount) {
    metricExpertCount.textContent = String(expertProfiles.length);
  }
  if (metricPatternCount) {
    metricPatternCount.textContent = String(patternCount);
  }

  if (leaderboardList) {
    const rankedPatterns = [...patternEntries]
      .sort((left, right) => {
        const likeDelta = getPatternLikes(right) - getPatternLikes(left);
        if (likeDelta !== 0) {
          return likeDelta;
        }
        return new Date(right.created_at).getTime() - new Date(left.created_at).getTime();
      })
      .slice(0, 3);

    if (!rankedPatterns.length) {
      leaderboardList.innerHTML = `<li><span class="meta-copy">No design patterns yet.</span></li>`;
    } else {
      leaderboardList.innerHTML = rankedPatterns
        .map(
          (pattern) => `
            <li>
              <div class="profile-inline">
                ${getAvatarMarkup(pattern.team_name || pattern.author_name || pattern.title)}
                <div>
                  <p class="profile-name">${escapeHtml(pattern.title)}</p>
                  <p class="meta-copy">${escapeHtml(pattern.team_name || "Unknown team")}</p>
                </div>
              </div>
              <strong class="leaderboard-score">${iconMarkup("star-filled", "button__icon")}<span>${getPatternLikes(pattern)}</span></strong>
            </li>
          `,
        )
        .join("");
    }
  }

  if (leaderboardExpertsList) {
    const rankedExperts = [...expertProfiles]
      .sort((left, right) => {
        const starDelta = Number(right.stars || 0) - Number(left.stars || 0);
        if (starDelta !== 0) {
          return starDelta;
        }
        return Number(right.acceptedHelps || 0) - Number(left.acceptedHelps || 0);
      })
      .slice(0, 3);

    if (!rankedExperts.length) {
      leaderboardExpertsList.innerHTML = `<li><span class="meta-copy">No experts yet.</span></li>`;
    } else {
      leaderboardExpertsList.innerHTML = rankedExperts
        .map(
          (expert) => `
            <li>
              <div class="profile-inline">
                ${getAvatarMarkup(expert.name)}
                <div>
                  <p class="profile-name">${escapeHtml(expert.name)}</p>
                  <p class="meta-copy">${escapeHtml(expert.role || "Knowledge contributor")}</p>
                </div>
              </div>
              <strong class="leaderboard-score">${iconMarkup("star-filled", "button__icon")}<span>${Number(expert.stars || 0)}</span></strong>
            </li>
          `,
        )
        .join("");
    }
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
                      ${getAvatarMarkup(response.helperName)}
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
            ${
              request.description
                ? `<p>${escapeHtml(request.description)}</p>`
                : categoryUsesDirectContact(request.category)
                  ? `<p class="meta-copy">This category has a direct team contact path. Use the category contact guidance for the fastest response.</p>`
                  : ""
            }
            <div class="meta-row">
              <div class="profile-inline">
                ${getAvatarMarkup(request.requesterName)}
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

function prefillPatternForm() {
  if (!patternForm) {
    return;
  }

  const profileChipName = document.querySelector(".profile-chip__name")?.textContent?.trim();
  const profileAvatarSrc = document.querySelector(".profile-chip__avatar")?.getAttribute("src");

  if (patternAuthorInput) {
    patternAuthorInput.value = profileChipName || DEFAULT_PROFILE.name;
    patternAuthorInput.readOnly = true;
  }

  if (patternAuthorAvatar && profileAvatarSrc) {
    patternAuthorAvatar.setAttribute("src", profileAvatarSrc);
  }
}

function renderPatternAiSuggestions() {
  if (!patternAiSuggestions || !patternProductsInput) {
    return;
  }

  if (!patternAiSuggestedProducts.length) {
    patternAiSuggestions.classList.add("is-hidden");
    patternAiSuggestions.innerHTML = "";
    patternProductsInput.value = "";
    return;
  }

  patternProductsInput.value = patternAiSuggestedProducts.join(", ");
  patternAiSuggestions.classList.remove("is-hidden");
  patternAiSuggestions.innerHTML = patternAiSuggestedProducts
    .map(
      (item) => `
        <button class="chip chip-removable js-remove-ai-product" type="button" data-product="${escapeHtml(item)}" aria-label="Remove ${escapeHtml(item)}">
          <span>${escapeHtml(item)}</span>
          <span class="chip-removable__dismiss" aria-hidden="true">×</span>
        </button>
      `,
    )
    .join("");
}

function updatePatternAnalyzeButtonState() {
  if (!patternAnalyzeButton || !patternUploadInput) {
    return;
  }
  const hasFile = Boolean(patternUploadInput.files?.length);
  patternAnalyzeButton.disabled = !hasFile;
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

function showEntraSsoDialog() {
  if (!entraSsoDialog) {
    return;
  }
  if (typeof entraSsoDialog.showModal === "function") {
    if (!entraSsoDialog.open) {
      entraSsoDialog.showModal();
    }
  } else {
    entraSsoDialog.setAttribute("open", "open");
  }
  const accountInput = entraSsoForm?.querySelector("#entra-sso-account");
  accountInput?.focus();
}

function closeEntraSsoDialog() {
  if (!entraSsoDialog) {
    return;
  }
  if (typeof entraSsoDialog.close === "function") {
    entraSsoDialog.close();
  } else {
    entraSsoDialog.removeAttribute("open");
  }
}

function buildKnowledgeItemMarkup(title = "", description = "") {
  return `
    <article class="survey-knowledge-item js-knowledge-item">
      <div class="survey-knowledge-item__grid">
        <div class="field">
          <label>Knowledge or project item</label>
          <input class="js-knowledge-title" type="text" placeholder="Example: Built iOS + Android app with Cosmos DB" value="${escapeHtml(title)}" />
        </div>
        <div class="field">
          <label>Optional description</label>
          <textarea class="js-knowledge-description" rows="3" placeholder="Context, scope, outcomes, or company-specific know-how.">${escapeHtml(description)}</textarea>
        </div>
        <button class="button button-secondary js-remove-knowledge-item" type="button">Remove</button>
      </div>
    </article>
  `;
}

function getKnowledgeItemsFromSurvey() {
  if (!surveyKnowledgeItems) {
    return [];
  }

  return [...surveyKnowledgeItems.querySelectorAll(".js-knowledge-item")]
    .map((item) => {
      const title = String(item.querySelector(".js-knowledge-title")?.value || "").trim();
      const description = String(item.querySelector(".js-knowledge-description")?.value || "").trim();
      return { title, description };
    })
    .filter((item) => item.title);
}

function renderKnowledgeSurveyItems(items = []) {
  if (!surveyKnowledgeItems) {
    return;
  }

  const normalizedItems = Array.isArray(items) && items.length ? items : [{ title: "", description: "" }];
  surveyKnowledgeItems.innerHTML = normalizedItems
    .map((item) => buildKnowledgeItemMarkup(item.title, item.description))
    .join("");
}

function parseKnowledgeItemsFromSkills(skillsText) {
  return normalizeSkillTags(skillsText).map((entry) => {
    const matched = entry.match(/^(.*?)\s*-\s*(.*)$/);
    if (matched) {
      return { title: matched[1].trim(), description: matched[2].trim() };
    }
    return { title: entry, description: "" };
  });
}

function prefillKnowledgeSurveyForm() {
  if (!knowledgeSurveyForm) {
    return;
  }

  const params = new URLSearchParams(window.location.search);
  const accountFromQuery = String(params.get("account") || "").trim();
  if (accountFromQuery) {
    window.localStorage.setItem(STORAGE_KEYS.entraAccount, accountFromQuery);
  }

  const account = String(window.localStorage.getItem(STORAGE_KEYS.entraAccount) || DEFAULT_PROFILE.contact).trim();
  const existing = expertProfiles.find((expert) => String(expert.contact || "").trim().toLowerCase() === account.toLowerCase());

  const nameInput = knowledgeSurveyForm.querySelector("#survey-name");
  const roleInput = knowledgeSurveyForm.querySelector("#survey-role");
  const contactInput = knowledgeSurveyForm.querySelector("#survey-contact");
  const additionalInput = knowledgeSurveyForm.querySelector("#survey-additional-expertise");
  const availabilityInput = knowledgeSurveyForm.querySelector("#survey-availability");
  const teachCheckbox = knowledgeSurveyForm.querySelector("#survey-willing-to-teach");
  const yesRadio = knowledgeSurveyForm.querySelector("input[name='shareKnowledge'][value='yes']");

  if (nameInput) {
    nameInput.value = existing?.name || DEFAULT_PROFILE.name;
  }
  if (roleInput) {
    roleInput.value = existing?.role || DEFAULT_PROFILE.role;
  }
  if (contactInput) {
    contactInput.value = existing?.contact || account;
  }
  renderKnowledgeSurveyItems(parseKnowledgeItemsFromSkills(existing?.skills));
  if (additionalInput) {
    additionalInput.value = "";
  }
  if (availabilityInput) {
    availabilityInput.value = formatAvailability(existing || {});
  }
  if (teachCheckbox) {
    teachCheckbox.checked = true;
  }
  if (yesRadio && existing) {
    yesRadio.checked = true;
  }
}

function upsertSurveyExpert(formData, knowledgeItems) {
  const name = (formData.get("name") || "").toString().trim();
  const role = (formData.get("role") || "").toString().trim();
  const contact = (formData.get("contact") || "").toString().trim();
  const primarySkills = knowledgeItems.map((item) =>
    item.description ? `${item.title} - ${item.description}` : item.title,
  );
  const additionalExpertise = (formData.get("additionalExpertise") || "").toString().trim();
  const availability = (formData.get("availability") || "").toString().trim();
  const skills = [...primarySkills, additionalExpertise].filter(Boolean).join(", ");

  const existing = expertProfiles.find((expert) => String(expert.contact || "").trim().toLowerCase() === contact.toLowerCase());
  if (existing) {
    existing.name = name;
    existing.role = role;
    existing.contact = contact;
    existing.skills = skills || existing.skills;
    existing.availability = availability;
    return existing;
  }

  const created = {
    id: `expert-${Date.now()}`,
    name,
    role,
    skills,
    availability,
    contact,
    stars: 0,
    acceptedHelps: 0,
  };
  expertProfiles.unshift(created);
  return created;
}

function renderExperts() {
  if (!expertsList) {
    return;
  }

  renderSkillFilterOptions();

  const selectedKeyword = (skillKeywordFilter?.value || "").trim().toLowerCase();
  const selectedSkill = (skillFilter?.value || "").trim().toLowerCase();
  const selectedAvailability = (availabilityFilter?.value || "").trim().toLowerCase();
  const items = [...expertProfiles]
    .filter((expert) => {
      const skillTags = normalizeSkillTags(expert.skills).map((skill) => skill.toLowerCase());
      const availabilityBucket = getAvailabilityBucket(expert.availability);
      const searchable = [expert.name, expert.role, expert.skills, expert.availability].join(" ").toLowerCase();
      const matchesKeyword = !selectedKeyword || searchable.includes(selectedKeyword);
      const matchesSkill = !selectedSkill || skillTags.includes(selectedSkill);
      const matchesAvailability = !selectedAvailability || availabilityBucket === selectedAvailability;
      return matchesKeyword && matchesSkill && matchesAvailability;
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
      const personalReaction = getExpertReaction(expert.id);
      const hasStarred = Boolean(personalReaction?.starred);
      const personalFeedback = String(personalReaction?.feedback || "").trim();
      const personalFeedbackTopic = String(personalReaction?.feedbackTopic || "").trim();
      const allGoodFeedback = getGoodFeedbackForExpert(expert.id);
      const feedbackCount = allGoodFeedback.length;
      const goodFeedback = allGoodFeedback.slice(0, 5);

      return `
      <article class="card expert-card" data-searchable="${escapeHtml(searchable)}">
          <div class="profile-inline">
            ${getAvatarMarkup(expert.name, "avatar-medium")}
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
          <div class="icon-actions" role="group" aria-label="Expert quick actions">
            <div class="icon-action">
              <a
                class="icon-button teams-link"
                href="${escapeHtml(buildTeamsLink(expert.contact))}"
                target="_blank"
                rel="noreferrer"
                aria-label="Open Teams chat with ${escapeHtml(expert.name)}"
                title="Open Teams chat"
              >
                ${iconMarkup("mobile-chat", "button__icon")}
              </a>
              <span class="meta-copy">Teams chat</span>
            </div>
            <div class="icon-action">
              <button
                class="icon-button js-star-button"
                type="button"
                data-expert-id="${expert.id}"
                ${hasStarred ? "disabled" : ""}
                aria-label="${hasStarred ? "Star already given" : "Give a star"} for ${escapeHtml(expert.name)}"
                title="${hasStarred ? "Star already given" : "Give a star"}"
              >
                ${iconMarkup("star-filled", "button__icon")}
              </button>
              <span class="meta-copy">${hasStarred ? "Starred" : "Give star"}</span>
            </div>
            <div class="icon-action">
              <button
                class="icon-button js-open-feedback-dialog"
                type="button"
                data-dialog-id="feedback-dialog-${expert.id}"
                aria-label="Leave feedback for ${escapeHtml(expert.name)}"
                title="Leave feedback"
              >
                ${iconMarkup("help", "button__icon")}
              </button>
              <span class="meta-copy">Leave feedback</span>
            </div>
          </div>
          <details class="good-feedback-panel">
            <summary class="good-feedback-summary">
              <span>Feedback</span>
              <span class="feedback-count-badge" aria-label="${feedbackCount} feedback entries">${feedbackCount}</span>
            </summary>
            ${
              goodFeedback.length
                ? `<ul class="good-feedback-list">${goodFeedback
                    .map(
                      (entry) =>
                        `<li>
                          <div class="feedback-entry-header">
                            <strong>${escapeHtml(formatFeedbackAuthor(entry.voterId))}</strong>
                            <span class="meta-copy">${escapeHtml(formatFeedbackDate(entry.updatedAt))}</span>
                          </div>
                          <p class="meta-copy"><strong>Topic:</strong> ${escapeHtml(formatFeedbackTopic(entry.feedbackTopic))}</p>
                          <p>${escapeHtml(entry.feedback)}</p>
                        </li>`,
                    )
                    .join("")}</ul>`
                : `<p class="meta-copy">No feedback shared yet.</p>`
            }
          </details>
          <dialog class="sso-dialog feedback-dialog js-feedback-dialog" id="feedback-dialog-${expert.id}">
            <form class="stack good-feedback-form js-good-feedback-form" data-expert-id="${expert.id}">
              <h4>Leave feedback for ${escapeHtml(expert.name)}</h4>
              <div class="field">
                <label for="good-feedback-topic-${expert.id}">What helped</label>
                <input id="good-feedback-topic-${expert.id}" name="feedbackTopic" type="text" maxlength="120" placeholder="Example: Entra ID app registration and consent flow" value="${escapeHtml(personalFeedbackTopic)}" />
              </div>
              <div class="field">
                <label for="good-feedback-${expert.id}">Share good feedback</label>
                <textarea id="good-feedback-${expert.id}" name="feedback" rows="3" placeholder="Describe how this expert helped you.">${escapeHtml(personalFeedback)}</textarea>
              </div>
              <p class="field-help">One account can give one star per expert. Feedback can be updated later.</p>
              <p class="field-status is-hidden" data-role="feedback-status" data-tone="neutral" aria-live="polite"></p>
              <div class="button-row">
                <button class="button button-secondary" type="submit">${personalFeedback ? "Update good feedback" : "Save good feedback"}</button>
                <button class="button button-secondary js-close-feedback-dialog" type="button" data-dialog-id="feedback-dialog-${expert.id}">Close</button>
              </div>
            </form>
          </dialog>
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
            ${getAvatarMarkup(card.name, "avatar-medium")}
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

function getFilteredAndSortedPatterns(patterns) {
  const filtered = patterns.filter((pattern) => {
    const matchesCategory =
      activePatternCategories.size === 0 ||
      activePatternCategories.has(String(pattern.category || "").toLowerCase());
    if (!matchesCategory) {
      return false;
    }

    const products = parsePatternProducts(pattern.products).map((item) => item.toLowerCase());
    const matchesProducts =
      activePatternProducts.size === 0 ||
      products.some((product) => activePatternProducts.has(product));
    return matchesProducts;
  });

  return filtered.sort((left, right) => {
    if (patternSortOrder === "likes") {
      const likeDelta = getPatternLikes(right) - getPatternLikes(left);
      if (likeDelta !== 0) {
        return likeDelta;
      }
    }
    return new Date(right.created_at).getTime() - new Date(left.created_at).getTime();
  });
}

function renderPatterns(patterns) {
  patternEntries = [...patterns];
  patternCount = patterns.length;
  renderOverview();

  if (!patternsList || !patternsEmptyState) {
    return;
  }

  const visiblePatterns = getFilteredAndSortedPatterns(patterns);

  if (!visiblePatterns.length) {
    patternsList.innerHTML = "";
    patternsEmptyState.classList.remove("is-hidden");
    patternsEmptyState.innerHTML = `
      <h3>No design patterns match this view</h3>
      <p>Adjust filters or products, or share a new pattern.</p>
    `;
    return;
  }

  const profileChipName = document.querySelector(".profile-chip__name")?.textContent?.trim();
  const commentAuthorName = profileChipName || DEFAULT_PROFILE.name;

  patternsEmptyState.classList.add("is-hidden");
  patternsList.innerHTML = visiblePatterns
    .map((pattern) => {
      const detailPanelId = `pattern-details-${pattern.id}`;
      const isExpanded = expandedPatternId === pattern.id;
      const likes = getPatternLikes(pattern);
      const products = parsePatternProducts(pattern.products);
      const searchable = [
        pattern.title,
        pattern.summary,
        pattern.author_name,
        pattern.team_name,
        pattern.category,
        ...products,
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
                      <div class="profile-inline">
                        ${getAvatarMarkup(comment.author_name)}
                        <div>
                          <p class="profile-name">${escapeHtml(comment.author_name)}</p>
                          <p class="meta-copy">${escapeHtml(formatDate(comment.created_at))}</p>
                        </div>
                      </div>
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
        <article class="card pattern-card pattern-card-compact" data-searchable="${escapeHtml(searchable)}">
          <button
            class="pattern-summary js-pattern-summary"
            type="button"
            data-pattern-id="${pattern.id}"
            aria-expanded="${isExpanded ? "true" : "false"}"
            aria-controls="${detailPanelId}"
          >
            <div class="pattern-summary__media">${imageMarkup}</div>
            <div class="pattern-summary__content">
              <div class="card-topline">
                <span class="badge">${escapeHtml(pattern.category || "Architecture")}</span>
                <span class="meta-copy rating">${iconMarkup("thumbs-up", "button__icon")} ${likes}</span>
              </div>
              <h3>${escapeHtml(pattern.title)}</h3>
              <div class="meta-row">
                <span class="meta-copy"><strong>Shared by:</strong> ${escapeHtml(pattern.author_name || "Anonymous")}</span>
                <span class="meta-copy">${escapeHtml(formatDate(pattern.created_at))}</span>
              </div>
            </div>
          </button>
          <section id="${detailPanelId}" class="stack pattern-details ${isExpanded ? "" : "is-hidden"}">
            <p>${escapeHtml(pattern.summary)}</p>
            <p class="meta-copy"><strong>Team:</strong> ${escapeHtml(pattern.team_name || "Unknown team")}</p>
            ${
              products.length
                ? `<div class="chip-list" aria-label="Products used">
                    ${products.map((product) => `<span class="chip">${escapeHtml(product)}</span>`).join("")}
                  </div>`
                : ""
            }
            <div class="button-row">
              <button
                class="icon-button js-pattern-like"
                type="button"
                data-pattern-id="${pattern.id}"
                aria-label="Like this pattern"
                title="Like this pattern"
              >
                ${iconMarkup("thumbs-up", "button__icon")}
              </button>
              <span class="meta-copy">${likes} likes</span>
            </div>
            <div class="meta-row">
              <h4>Discussion and Q&A</h4>
              <span class="meta-copy">${pattern.comments.length} comments/questions</span>
            </div>
            ${commentsMarkup}
            <form class="stack js-comment-form" data-pattern-id="${pattern.id}" novalidate>
              <div class="comment-form-grid">
                <div class="field">
                  <label for="comment-author-${pattern.id}">Your name</label>
                  <input
                    id="comment-author-${pattern.id}"
                    name="authorName"
                    type="text"
                    value="${escapeHtml(commentAuthorName)}"
                    readonly
                    aria-readonly="true"
                    class="is-auto-filled"
                  />
                </div>
                <div class="field">
                  <label for="comment-body-${pattern.id}">Add a comment or ask a question</label>
                  <textarea id="comment-body-${pattern.id}" name="body" rows="3" placeholder="Share feedback, trade-offs, implementation notes, or a question." required></textarea>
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
    const response = await fetch(`/api/patterns?sort=${encodeURIComponent(patternSortOrder)}`);
    if (!response.ok) {
      throw new Error("The pattern service is unavailable.");
    }

    const payload = await response.json();
    if (patternsEmptyState) {
      patternsEmptyState.innerHTML = `
        <h3>Loading architectural patterns</h3>
        <p>Saved drawings, likes, and Q&A will appear here after the local database responds.</p>
      `;
    }
    renderPatterns(payload.patterns ?? []);
    renderMyPatterns();
    if (pageSearchInput) {
      applyPageSearchFilter(pageSearchInput.value);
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
  renderPatternComposer();
  renderMyHelpRequests();
  renderMyPatterns();
  renderExperts();
  renderExpertFeedback();
  renderAiCards();
  prefillHelpRequestForm();
  prefillExpertForm();
  prefillPatternForm();
  if (pageSearchInput) {
    applyPageSearchFilter(pageSearchInput.value);
  }
}

function setProfileMenuOpen(isOpen) {
  if (!profileMenu || !profileMenuToggle || !profileMenuPanel) {
    return;
  }
  profileMenu.classList.toggle("is-open", isOpen);
  profileMenuPanel.classList.toggle("is-hidden", !isOpen);
  profileMenuToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
}

function toggleProfileMenu() {
  if (!profileMenu) {
    return;
  }
  setProfileMenuOpen(!profileMenu.classList.contains("is-open"));
}

const deleteConfirmTimers = new Map();

function getDeleteLabelNode(button) {
  return button.querySelector("span:not(.icon-mask)") || button;
}

function resetDeleteConfirmation(button) {
  const labelNode = getDeleteLabelNode(button);
  const originalLabel = button.dataset.confirmOriginalLabel;
  if (originalLabel) {
    labelNode.textContent = originalLabel;
  }
  button.dataset.confirmArmed = "false";
  delete button.dataset.confirmOriginalLabel;
  const activeTimer = deleteConfirmTimers.get(button);
  if (activeTimer) {
    window.clearTimeout(activeTimer);
    deleteConfirmTimers.delete(button);
  }
}

function resetArmedDeleteConfirmations(exceptButton = null) {
  const armedButtons = [...deleteConfirmTimers.keys()];
  armedButtons.forEach((button) => {
    if (button !== exceptButton) {
      resetDeleteConfirmation(button);
    }
  });
}

function requireDeleteConfirmation(button, promptLabel) {
  resetArmedDeleteConfirmations(button);
  const labelNode = getDeleteLabelNode(button);
  if (button.dataset.confirmArmed === "true") {
    resetDeleteConfirmation(button);
    return true;
  }

  button.dataset.confirmArmed = "true";
  button.dataset.confirmOriginalLabel = labelNode.textContent.trim();
  labelNode.textContent = promptLabel;

  const timerId = window.setTimeout(() => {
    resetDeleteConfirmation(button);
  }, 5000);
  deleteConfirmTimers.set(button, timerId);
  return false;
}

if (pageSearchInput) {
  pageSearchInput.addEventListener("input", () => applyPageSearchFilter(pageSearchInput.value));
}

if (clearSearchButton) {
  clearSearchButton.addEventListener("click", () => {
    if (!pageSearchInput) {
      return;
    }
    pageSearchInput.value = "";
    applyPageSearchFilter("");
    pageSearchInput.focus();
  });
}

profileMenuToggle?.addEventListener("click", (event) => {
  event.preventDefault();
  toggleProfileMenu();
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") {
    return;
  }
  setProfileMenuOpen(false);
});

skillFilter?.addEventListener("change", () => {
  renderExperts();
  if (pageSearchInput) {
    applyPageSearchFilter(pageSearchInput.value);
  }
});

skillKeywordFilter?.addEventListener("input", () => {
  renderExperts();
  if (pageSearchInput) {
    applyPageSearchFilter(pageSearchInput.value);
  }
});

availabilityFilter?.addEventListener("change", () => {
  renderExperts();
  if (pageSearchInput) {
    applyPageSearchFilter(pageSearchInput.value);
  }
});

patternFormToggle?.addEventListener("click", () => {
  isPatternComposerOpen = !isPatternComposerOpen;
  renderPatternComposer();
  if (isPatternComposerOpen) {
    patternFormShell?.scrollIntoView({ behavior: "smooth", block: "start" });
    patternForm?.querySelector("#pattern-title")?.focus();
  }
});

patternFilterButton?.addEventListener("click", () => {
  const willExpand = patternFilterButton.getAttribute("aria-expanded") !== "true";
  setPanelExpanded(patternFilterButton, patternFilterPanel, willExpand);
});

patternProductsButton?.addEventListener("click", () => {
  const willExpand = patternProductsButton.getAttribute("aria-expanded") !== "true";
  setPanelExpanded(patternProductsButton, patternProductsPanel, willExpand);
});

patternCategoryFilters.forEach((input) => {
  input.addEventListener("change", () => {
    const value = String(input.value || "").trim().toLowerCase();
    if (!value) {
      return;
    }
    if (input.checked) {
      activePatternCategories.add(value);
    } else {
      activePatternCategories.delete(value);
    }
    renderPatterns(patternEntries);
    if (pageSearchInput) {
      applyPageSearchFilter(pageSearchInput.value);
    }
  });
});

patternProductFilters.forEach((input) => {
  input.addEventListener("change", () => {
    const value = String(input.value || "").trim().toLowerCase();
    if (!value) {
      return;
    }
    if (input.checked) {
      activePatternProducts.add(value);
    } else {
      activePatternProducts.delete(value);
    }
    renderPatterns(patternEntries);
    if (pageSearchInput) {
      applyPageSearchFilter(pageSearchInput.value);
    }
  });
});

patternSortSelect?.addEventListener("change", async () => {
  patternSortOrder = patternSortSelect.value === "likes" ? "likes" : "date";
  await loadPatterns();
});

patternUploadInput?.addEventListener("change", () => {
  updatePatternAnalyzeButtonState();
  if (!patternUploadInput.files?.length) {
    patternAiSuggestedProducts = [];
    renderPatternAiSuggestions();
    setStatusMessage(patternAiStatus, "", "neutral");
  }
});

patternAnalyzeButton?.addEventListener("click", async () => {
  if (!patternUploadInput?.files?.length) {
    setStatusMessage(patternAiStatus, "Add a picture before running AI analysis.", "error");
    return;
  }

  patternAnalyzeButton.disabled = true;
  setStatusMarkup(
    patternAiStatus,
    '<span class="progress-ring" aria-hidden="true"></span><span>Analyzing picture…</span>',
    "neutral",
  );

  await new Promise((resolve) => {
    window.setTimeout(resolve, 1000);
  });

  patternAiSuggestedProducts = ["Azure", "Azure Web App", "Storage Account", "Firewall"];
  renderPatternAiSuggestions();
  setStatusMessage(patternAiStatus, "AI suggestions added. Use × to remove any category.", "success");
  updatePatternAnalyzeButtonState();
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
    if (pageSearchInput) {
      applyPageSearchFilter(pageSearchInput.value);
    }
  });
});

requestCategorySelect?.addEventListener("change", () => {
  updateHelpRequestCategoryGuidance();
});

helpRequestForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(helpRequestForm);
  const category = normalizeRequestCategory(formData.get("category") || "Other");
  const title = (formData.get("title") || "").toString().trim();
  const description = categoryUsesDirectContact(category) ? "" : (formData.get("description") || "").toString().trim();

  if (categoryUsesDirectContact(category)) {
    setStatusMessage(helpRequestFeedback, "Use the team contact guidance for this category instead of posting a request here.", "error");
    return;
  }

  if (!title || (!categoryUsesDirectContact(category) && !description)) {
    setStatusMessage(helpRequestFeedback, "Add a title and description before posting an Other request.", "error");
    return;
  }

  helpRequests = [
    {
      id: `request-${Date.now()}`,
      requesterName: (formData.get("requesterName") || "You").toString().trim() || "You",
      requesterContact: (formData.get("requesterContact") || "").toString().trim(),
      title,
      category,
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

helpRequestForm?.addEventListener("reset", () => {
  window.setTimeout(() => {
    prefillHelpRequestForm();
    setStatusMessage(helpRequestFeedback, "", "neutral");
  }, 0);
});

launchSsoButton?.addEventListener("click", () => {
  showEntraSsoDialog();
});

entraSsoCancel?.addEventListener("click", () => {
  closeEntraSsoDialog();
});

entraSsoForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(entraSsoForm);
  const account = (formData.get("account") || "").toString().trim();

  if (!account) {
    setStatusMessage(entraSsoStatus, "Enter any account to continue.", "error");
    return;
  }

  window.localStorage.setItem(STORAGE_KEYS.entraAccount, account);
  window.localStorage.setItem(STORAGE_KEYS.surveyComplete, "pending");
  setStatusMessage(entraSsoStatus, "Sign-in accepted. Redirecting to knowledge survey...", "success");

  window.setTimeout(() => {
    window.location.href = `/knowledge-survey?account=${encodeURIComponent(account)}`;
  }, 500);
});

knowledgeSurveyForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(knowledgeSurveyForm);
  const shareKnowledge = (formData.get("shareKnowledge") || "").toString().trim().toLowerCase();
  const name = (formData.get("name") || "").toString().trim();
  const role = (formData.get("role") || "").toString().trim();
  const contact = (formData.get("contact") || "").toString().trim();
  const primarySkills = getKnowledgeItemsFromSurvey();
  const willingToTeach = formData.get("willingToTeach") === "yes";

  if (!shareKnowledge) {
    setStatusMessage(knowledgeSurveyStatus, "Select whether you want to be listed as an expert.", "error");
    return;
  }

  if (shareKnowledge === "yes") {
    if (!name || !role || !contact || primarySkills.length === 0) {
      setStatusMessage(knowledgeSurveyStatus, "Name, role, contact, and skills are required when joining the expert directory.", "error");
      return;
    }
    if (!willingToTeach) {
      setStatusMessage(knowledgeSurveyStatus, "Please confirm you are willing to teach and explain your expertise.", "error");
      return;
    }

    const expert = upsertSurveyExpert(formData, primarySkills);
    saveCollection(STORAGE_KEYS.experts, expertProfiles);
    window.localStorage.setItem(STORAGE_KEYS.surveyComplete, "yes");
    addActivityEntry(`${expert.name} joined the Find an expert directory via first-time survey onboarding.`);
    setStatusMessage(knowledgeSurveyStatus, "Survey saved. You are now listed under Find an expert.", "success");
  } else {
    window.localStorage.setItem(STORAGE_KEYS.surveyComplete, "no");
    addActivityEntry(`${name || DEFAULT_PROFILE.name} completed the knowledge survey and skipped expert listing.`);
    setStatusMessage(knowledgeSurveyStatus, "Survey saved. You can join Find an expert any time from this page.", "neutral");
  }

  refreshClientViews();
  window.setTimeout(() => {
    window.location.href = "/knowledge-directory";
  }, 700);
});

addKnowledgeItemButton?.addEventListener("click", () => {
  if (!surveyKnowledgeItems) {
    return;
  }
  surveyKnowledgeItems.insertAdjacentHTML("beforeend", buildKnowledgeItemMarkup("", ""));
  surveyKnowledgeItems.querySelector(".js-knowledge-item:last-child .js-knowledge-title")?.focus();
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
    prefillPatternForm();
    setStatusMessage(patternFormFeedback, "Pattern saved. The discussion thread is ready.", "success");
    isPatternComposerOpen = false;
    await loadPatterns();
    refreshClientViews();
  } catch (error) {
    setStatusMessage(patternFormFeedback, error.message, "error");
  } finally {
    submitButton.disabled = false;
  }
});

patternForm?.addEventListener("reset", () => {
  window.setTimeout(() => {
    prefillPatternForm();
    setStatusMessage(patternFormFeedback, "", "neutral");
    patternAiSuggestedProducts = [];
    renderPatternAiSuggestions();
    setStatusMessage(patternAiStatus, "", "neutral");
    updatePatternAnalyzeButtonState();
  }, 0);
});

document.addEventListener("click", async (event) => {
  const openFeedbackDialogButton = event.target.closest(".js-open-feedback-dialog");
  if (openFeedbackDialogButton) {
    const dialogId = openFeedbackDialogButton.dataset.dialogId;
    const dialog = dialogId ? document.getElementById(dialogId) : null;
    if (!dialog) {
      return;
    }
    if (typeof dialog.showModal === "function") {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else {
      dialog.setAttribute("open", "open");
    }
    dialog.querySelector("textarea[name='feedback']")?.focus();
    return;
  }

  const closeFeedbackDialogButton = event.target.closest(".js-close-feedback-dialog");
  if (closeFeedbackDialogButton) {
    const dialogId = closeFeedbackDialogButton.dataset.dialogId;
    const dialog = dialogId ? document.getElementById(dialogId) : closeFeedbackDialogButton.closest("dialog");
    if (!dialog) {
      return;
    }
    if (typeof dialog.close === "function") {
      dialog.close();
    } else {
      dialog.removeAttribute("open");
    }
    return;
  }

  const removeKnowledgeItemButton = event.target.closest(".js-remove-knowledge-item");
  if (removeKnowledgeItemButton) {
    const item = removeKnowledgeItemButton.closest(".js-knowledge-item");
    if (!item || !surveyKnowledgeItems) {
      return;
    }
    if (surveyKnowledgeItems.querySelectorAll(".js-knowledge-item").length === 1) {
      item.querySelector(".js-knowledge-title").value = "";
      item.querySelector(".js-knowledge-description").value = "";
      return;
    }
    item.remove();
    return;
  }

  const activeDeleteButton = event.target.closest(
    ".js-delete-my-request, .js-delete-my-pattern, .js-delete-expert-profile",
  );
  resetArmedDeleteConfirmations(activeDeleteButton);

  const helperBotNavLink = event.target.closest("a[href$='#helper-bot-shell']");
  if (helperBotNavLink && helperBotShell && window.location.pathname === "/ai-cards") {
    event.preventDefault();
    helperBotShell.scrollIntoView({ behavior: "smooth", block: "start" });
    window.setTimeout(() => helperBotInput?.focus(), 150);
    return;
  }

  if (profileMenu && !event.target.closest(".js-profile-menu")) {
    setProfileMenuOpen(false);
  }

  const profileMenuItem = event.target.closest(".js-profile-menu-item");
  if (profileMenuItem) {
    setProfileMenuOpen(false);
  }

  const removeAiProductButton = event.target.closest(".js-remove-ai-product");
  if (removeAiProductButton) {
    const product = removeAiProductButton.dataset.product;
    patternAiSuggestedProducts = patternAiSuggestedProducts.filter((item) => item !== product);
    renderPatternAiSuggestions();
    if (!patternAiSuggestedProducts.length) {
      setStatusMessage(patternAiStatus, "All AI suggestions removed.", "neutral");
    }
    return;
  }

  const patternSummaryButton = event.target.closest(".js-pattern-summary");
  if (patternSummaryButton) {
    const patternId = Number(patternSummaryButton.dataset.patternId);
    expandedPatternId = expandedPatternId === patternId ? null : patternId;
    renderPatterns(patternEntries);
    if (pageSearchInput) {
      applyPageSearchFilter(pageSearchInput.value);
    }
    return;
  }

  const helpToggle = event.target.closest(".js-toggle-help-offer");
  if (helpToggle) {
    openHelpOfferId =
      openHelpOfferId === helpToggle.dataset.requestId
        ? null
        : helpToggle.dataset.requestId;
    renderHelpRequests();
    if (pageSearchInput) {
      applyPageSearchFilter(pageSearchInput.value);
    }
    return;
  }

  const editMyRequestButton = event.target.closest(".js-edit-my-request");
  if (editMyRequestButton) {
    const requestId = editMyRequestButton.dataset.requestId;
    const editor = document.querySelector(`.js-my-request-editor[data-request-id="${requestId}"]`);
    editor?.classList.remove("is-hidden");
    editor?.querySelector("input[name='title']")?.focus();
    return;
  }

  const cancelEditMyRequestButton = event.target.closest(".js-cancel-edit-my-request");
  if (cancelEditMyRequestButton) {
    const requestId = cancelEditMyRequestButton.dataset.requestId;
    const editor = document.querySelector(`.js-my-request-editor[data-request-id="${requestId}"]`);
    editor?.classList.add("is-hidden");
    return;
  }

  const deleteMyRequestButton = event.target.closest(".js-delete-my-request");
  if (deleteMyRequestButton) {
    const requestId = deleteMyRequestButton.dataset.requestId;
    if (!requestId) {
      return;
    }
    if (!requireDeleteConfirmation(deleteMyRequestButton, "Click Delete again to confirm")) {
      return;
    }
    helpRequests = helpRequests.filter((request) => request.id !== requestId);
    saveCollection(STORAGE_KEYS.helpRequests, helpRequests);
    addActivityEntry("A personal help request was deleted.");
    refreshClientViews();
    return;
  }

  const deleteExpertProfileButton = event.target.closest(".js-delete-expert-profile");
  if (deleteExpertProfileButton) {
    if (!requireDeleteConfirmation(deleteExpertProfileButton, "Click Remove profile again to confirm")) {
      return;
    }
    const defaultContact = DEFAULT_PROFILE.contact.trim().toLowerCase();
    const defaultName = DEFAULT_PROFILE.name.trim().toLowerCase();
    const beforeCount = expertProfiles.length;

    expertProfiles = expertProfiles.filter((expert) => {
      const expertContact = String(expert.contact || "").trim().toLowerCase();
      const expertName = String(expert.name || "").trim().toLowerCase();
      return expertContact !== defaultContact && expertName !== defaultName;
    });

    if (expertProfiles.length === beforeCount) {
      setStatusMessage(expertFormFeedback, "No profile was found to remove.", "error");
      return;
    }

    saveCollection(STORAGE_KEYS.experts, expertProfiles);
    addActivityEntry("A personal expert profile was removed.");
    setStatusMessage(expertFormFeedback, "Profile removed.", "success");
    refreshClientViews();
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

    const existingReaction = getExpertReaction(expert.id);
    if (existingReaction?.starred) {
      return;
    }

    expert.stars += 1;
    saveCollection(STORAGE_KEYS.experts, expertProfiles);
    upsertExpertReaction(expert.id, { starred: true });
    saveExpertReactions();
    addActivityEntry(`${expert.name} received a new star.`);
    refreshClientViews();
    return;
  }

  const editMyPatternButton = event.target.closest(".js-edit-my-pattern");
  if (editMyPatternButton) {
    const patternId = Number(editMyPatternButton.dataset.patternId);
    if (!Number.isFinite(patternId)) {
      return;
    }
    const editor = document.querySelector(`.js-my-pattern-editor[data-pattern-id="${patternId}"]`);
    editor?.classList.remove("is-hidden");
    editor?.querySelector("input[name='title']")?.focus();
    return;
  }

  const cancelEditMyPatternButton = event.target.closest(".js-cancel-edit-my-pattern");
  if (cancelEditMyPatternButton) {
    const patternId = Number(cancelEditMyPatternButton.dataset.patternId);
    if (!Number.isFinite(patternId)) {
      return;
    }
    const editor = document.querySelector(`.js-my-pattern-editor[data-pattern-id="${patternId}"]`);
    editor?.classList.add("is-hidden");
    return;
  }

  const deleteMyPatternButton = event.target.closest(".js-delete-my-pattern");
  if (deleteMyPatternButton) {
    const patternId = Number(deleteMyPatternButton.dataset.patternId);
    if (!Number.isFinite(patternId)) {
      return;
    }

    if (!requireDeleteConfirmation(deleteMyPatternButton, "Click Remove again to confirm")) {
      return;
    }

    deleteMyPatternButton.disabled = true;
    try {
      const response = await fetch(`/api/patterns/${patternId}`, {
        method: "DELETE",
      });
      const payload = await response.json();
      if (!response.ok) {
        throw new Error(payload.error || "The design pattern could not be deleted.");
      }
      addActivityEntry("A personal design pattern was removed.");
      await loadPatterns();
      refreshClientViews();
    } catch (error) {
      alert(error.message);
    } finally {
      deleteMyPatternButton.disabled = false;
    }
    return;
  }

  const voteButton = event.target.closest(".js-pattern-like, .js-pattern-vote");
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

    addActivityEntry("A design pattern received a new like.");
    await loadPatterns();
  } catch (error) {
    alert(error.message);
  } finally {
    voteButton.disabled = false;
  }
});

document.addEventListener("submit", async (event) => {
  const goodFeedbackForm = event.target.closest(".js-good-feedback-form");
  if (goodFeedbackForm) {
    event.preventDefault();
    const expertId = goodFeedbackForm.dataset.expertId;
    const expert = expertProfiles.find((item) => item.id === expertId);
    const topicField = goodFeedbackForm.querySelector("input[name='feedbackTopic']");
    const feedbackField = goodFeedbackForm.querySelector("textarea[name='feedback']");
    const feedbackStatus = goodFeedbackForm.querySelector("[data-role='feedback-status']");
    const feedbackTopic = (topicField?.value || "").trim();
    const feedbackMessage = (feedbackField?.value || "").trim();

    if (!expert || !expertId) {
      setStatusMessage(feedbackStatus, "This expert profile is no longer available.", "error");
      return;
    }
    if (!feedbackMessage) {
      setStatusMessage(feedbackStatus, "Add good feedback before saving.", "error");
      return;
    }
    if (!feedbackTopic) {
      setStatusMessage(feedbackStatus, "Add what helped before saving feedback.", "error");
      return;
    }

    const existingReaction = getExpertReaction(expertId);
    const shouldAwardStar = !existingReaction?.starred;
    upsertExpertReaction(expertId, {
      starred: true,
      feedbackTopic,
      feedback: feedbackMessage,
    });

    if (shouldAwardStar) {
      expert.stars += 1;
      addActivityEntry(`${expert.name} received a new star and good feedback.`);
    } else {
      addActivityEntry(`Good feedback for ${expert.name} was updated.`);
    }

    saveCollection(STORAGE_KEYS.experts, expertProfiles);
    saveExpertReactions();
    setStatusMessage(
      feedbackStatus,
      shouldAwardStar
        ? "Thanks. Your good feedback is saved and one star has been added."
        : "Good feedback updated.",
      "success",
    );
    refreshClientViews();
    return;
  }

  const myPatternEditorForm = event.target.closest(".js-my-pattern-editor");
  if (myPatternEditorForm) {
    event.preventDefault();
    const patternId = Number(myPatternEditorForm.dataset.patternId);
    if (!Number.isFinite(patternId)) {
      return;
    }

    const formData = new FormData(myPatternEditorForm);
    const title = (formData.get("title") || "").toString().trim();
    const summary = (formData.get("summary") || "").toString().trim();
    const teamName = (formData.get("teamName") || "").toString().trim();
    const category = (formData.get("category") || "Architecture").toString().trim();
    const productsRaw = (formData.get("products") || "").toString();
    const productsUsed = productsRaw
      .split(",")
      .map((value) => value.trim())
      .filter(Boolean);
    const feedback = myPatternEditorForm.querySelector(".field-status");
    const submitButton = myPatternEditorForm.querySelector("button[type='submit']");

    if (!title || !summary || !teamName) {
      setStatusMessage(feedback, "Title, explanation, and team are required.", "error");
      return;
    }

    submitButton.disabled = true;
    setStatusMessage(feedback, "Saving changes...", "neutral");
    try {
      const response = await fetch(`/api/patterns/${patternId}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title,
          summary,
          team_name: teamName,
          category,
          products_used: productsUsed,
        }),
      });
      const payload = await response.json();
      if (!response.ok) {
        throw new Error(payload.error || "The design pattern could not be updated.");
      }
      addActivityEntry("A personal design pattern was updated.");
      await loadPatterns();
      refreshClientViews();
    } catch (error) {
      setStatusMessage(feedback, error.message, "error");
    } finally {
      submitButton.disabled = false;
    }
    return;
  }

  const myRequestEditorForm = event.target.closest(".js-my-request-editor");
  if (myRequestEditorForm) {
    event.preventDefault();
    const requestId = myRequestEditorForm.dataset.requestId;
    if (!requestId) {
      return;
    }

    const formData = new FormData(myRequestEditorForm);
    const title = (formData.get("title") || "").toString().trim();
    const description = (formData.get("description") || "").toString().trim();
    const category = normalizeRequestCategory(formData.get("category") || "Other");
    const feedback = myRequestEditorForm.querySelector(".field-status");

    if (!title || !description) {
      setStatusMessage(feedback, "Title and description are required.", "error");
      return;
    }

    helpRequests = helpRequests.map((request) => {
      if (request.id !== requestId) {
        return request;
      }
      return {
        ...request,
        title,
        category,
        description,
        openToChat: formData.get("openToChat") === "on",
        openToCall: formData.get("openToCall") === "on",
        needsSuggestions: formData.get("needsSuggestions") === "on",
      };
    });

    saveCollection(STORAGE_KEYS.helpRequests, helpRequests);
    addActivityEntry("A personal help request was updated.");
    refreshClientViews();
    return;
  }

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
initHelperBot();
prefillKnowledgeSurveyForm();
if (entraSsoDialog) {
  showEntraSsoDialog();
}
if (pageSearchInput) {
  applyPageSearchFilter("");
}
renderPatternAiSuggestions();
updatePatternAnalyzeButtonState();
loadPatterns();
