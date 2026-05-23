const STORE_KEY = "eq-dkp-ledger-v1";
const DEFAULT_ADMIN_EMAIL = "admin@local.test";
const DEFAULT_ADMIN_PASSWORD = "admin123";
const DEFAULT_ADMIN_PASSWORD_HASH = "240be518fabd2724ddb6f04eeb1da5967448d7e831c08c8fa822809f74c720a9";
const ADMIN_CHARACTER_NAMES = ["anayar"];

const seedPlayers = [
  { name: "Aeloria", className: "Cleric", dkp: 18, accessRole: "administrator", email: DEFAULT_ADMIN_EMAIL, passwordHash: DEFAULT_ADMIN_PASSWORD_HASH },
  { name: "Bromm", className: "Warrior", dkp: 14, accessRole: "member" },
  { name: "Cyren", className: "Enchanter", dkp: 9, accessRole: "member" },
  { name: "Drazik", className: "Rogue", dkp: 6, accessRole: "member" }
];

const eqClasses = [
  "Bard",
  "Beastlord",
  "Berserker",
  "Cleric",
  "Druid",
  "Enchanter",
  "Magician",
  "Monk",
  "Necromancer",
  "Paladin",
  "Ranger",
  "Rogue",
  "Shadow Knight",
  "Shaman",
  "Warrior",
  "Wizard"
];

let state = loadState();
let selectedLogFiles = [];

const elements = {
  viewTitle: document.querySelector("#viewTitle"),
  navLinks: document.querySelectorAll(".nav-link"),
  views: document.querySelectorAll(".view"),
  themeToggle: document.querySelector("#themeToggle"),
  accountStatus: document.querySelector("#accountStatus"),
  activeRole: document.querySelector("#activeRole"),
  menuLogin: document.querySelector("#menuLogin"),
  logoutButton: document.querySelector("#logoutButton"),
  loginForm: document.querySelector("#loginForm"),
  loginEmail: document.querySelector("#loginEmail"),
  loginPassword: document.querySelector("#loginPassword"),
  loginMessage: document.querySelector("#loginMessage"),
  recoveryForm: document.querySelector("#recoveryForm"),
  recoveryEmail: document.querySelector("#recoveryEmail"),
  recoveryPassword: document.querySelector("#recoveryPassword"),
  recoveryMessage: document.querySelector("#recoveryMessage"),
  accountAvatarForm: document.querySelector("#accountAvatarForm"),
  accountAvatar: document.querySelector("#accountAvatar"),
  avatarPositionX: document.querySelector("#avatarPositionX"),
  avatarPositionY: document.querySelector("#avatarPositionY"),
  avatarZoom: document.querySelector("#avatarZoom"),
  avatarPreview: document.querySelector("#avatarPreview"),
  accountSummary: document.querySelector("#accountSummary"),
  accountMessage: document.querySelector("#accountMessage"),
  accountCharacters: document.querySelector("#accountCharacters"),
  accountAuctions: document.querySelector("#accountAuctions"),
  adminMessageForm: document.querySelector("#adminMessageForm"),
  adminMessageRecipient: document.querySelector("#adminMessageRecipient"),
  adminMessageSubject: document.querySelector("#adminMessageSubject"),
  adminMessageBody: document.querySelector("#adminMessageBody"),
  sendAdminMessage: document.querySelector("#sendAdminMessage"),
  adminMessageStatus: document.querySelector("#adminMessageStatus"),
  messagePanelTitle: document.querySelector("#messagePanelTitle"),
  messagePanelMeta: document.querySelector("#messagePanelMeta"),
  clearMemberMessages: document.querySelector("#clearMemberMessages"),
  adminMessageInbox: document.querySelector("#adminMessageInbox"),
  guestAccountForm: document.querySelector("#guestAccountForm"),
  guestEmail: document.querySelector("#guestEmail"),
  guestCharacterName: document.querySelector("#guestCharacterName"),
  guestAvatar: document.querySelector("#guestAvatar"),
  guestPassword: document.querySelector("#guestPassword"),
  guestVisitorCount: document.querySelector("#guestVisitorCount"),
  memberVisitorCount: document.querySelector("#memberVisitorCount"),
  presenceNote: document.querySelector("#presenceNote"),
  playerForm: document.querySelector("#playerForm"),
  playerName: document.querySelector("#playerName"),
  playerGuild: document.querySelector("#playerGuild"),
  playerDkp: document.querySelector("#playerDkp"),
  playerClass: document.querySelector("#playerClass"),
  playerLevel: document.querySelector("#playerLevel"),
  playerIsAlt: document.querySelector("#playerIsAlt"),
  playerMainCharacter: document.querySelector("#playerMainCharacter"),
  mainCharacterField: document.querySelector("#mainCharacterField"),
  rosterBody: document.querySelector("#rosterBody"),
  rosterSearch: document.querySelector("#rosterSearch"),
  playerCount: document.querySelector("#playerCount"),
  totalDkp: document.querySelector("#totalDkp"),
  attendanceCount: document.querySelector("#attendanceCount"),
  auctionCount: document.querySelector("#auctionCount"),
  topPlayers: document.querySelector("#topPlayers"),
  luckiestWinners: document.querySelector("#luckiestWinners"),
  classMains: document.querySelector("#classMains"),
  guildCounts: document.querySelector("#guildCounts"),
  activityScope: document.querySelector("#activityScope"),
  clearActivity: document.querySelector("#clearActivity"),
  activityFeed: document.querySelector("#activityFeed"),
  calendarEmbed: document.querySelector("#calendarEmbed"),
  openGoogleCalendar: document.querySelector("#openGoogleCalendar"),
  auctionForm: document.querySelector("#auctionForm"),
  auctionItem: document.querySelector("#auctionItem"),
  tradeskillItem: document.querySelector("#tradeskillItem"),
  bidStatusText: document.querySelector("#bidStatusText"),
  openBids: document.querySelector("#openBids"),
  closeBids: document.querySelector("#closeBids"),
  clearCurrentAuction: document.querySelector("#clearCurrentAuction"),
  bidderChecklist: document.querySelector("#bidderChecklist"),
  ticketRanges: document.querySelector("#ticketRanges"),
  ticketTotal: document.querySelector("#ticketTotal"),
  rollResult: document.querySelector("#rollResult"),
  auctionHistory: document.querySelector("#auctionHistory"),
  clearAuctions: document.querySelector("#clearAuctions"),
  discordCommands: document.querySelector("#discordCommands"),
  runDiscordCommands: document.querySelector("#runDiscordCommands"),
  discordCommandResults: document.querySelector("#discordCommandResults"),
  logFiles: document.querySelector("#logFiles"),
  awardFromLogs: document.querySelector("#awardFromLogs"),
  attendanceLabel: document.querySelector("#attendanceLabel"),
  processLogs: document.querySelector("#processLogs"),
  logResults: document.querySelector("#logResults"),
  logSummary: document.querySelector("#logSummary"),
  adminRolePlayer: document.querySelector("#adminRolePlayer"),
  adminRoleSelect: document.querySelector("#adminRoleSelect"),
  saveRole: document.querySelector("#saveRole"),
  memberAccountList: document.querySelector("#memberAccountList"),
  adminAdjustPlayer: document.querySelector("#adminAdjustPlayer"),
  adminDkpValue: document.querySelector("#adminDkpValue"),
  adminAttendanceLabel: document.querySelector("#adminAttendanceLabel"),
  saveDkp: document.querySelector("#saveDkp"),
  addDkp: document.querySelector("#addDkp"),
  addAdminAttendance: document.querySelector("#addAdminAttendance"),
  wipeAllDkp: document.querySelector("#wipeAllDkp"),
  resetAllAttendance: document.querySelector("#resetAllAttendance"),
  resetRoster: document.querySelector("#resetRoster"),
  maxDkp: document.querySelector("#maxDkp"),
  attendanceAward: document.querySelector("#attendanceAward"),
  decayMonths: document.querySelector("#decayMonths"),
  calendarUrl: document.querySelector("#calendarUrl"),
  saveSettings: document.querySelector("#saveSettings"),
  resetData: document.querySelector("#resetData"),
  exportData: document.querySelector("#exportData"),
  importData: document.querySelector("#importData"),
  emptyStateTemplate: document.querySelector("#emptyStateTemplate")
};

function loadState() {
  const saved = localStorage.getItem(STORE_KEY);
  if (saved) {
    try {
      return normalizeState(JSON.parse(saved));
    } catch {
      localStorage.removeItem(STORE_KEY);
    }
  }

  return normalizeState({
    settings: { maxDkp: 20, attendanceAward: 1, decayMonths: 3, lastDecayCheck: "", theme: "night", calendarUrl: "" },
    session: { playerId: "" },
    players: seedPlayers.map((player) => ({
      ...player,
      attendance: [],
      notes: []
    })),
    auctions: [],
    auctionBids: [],
    auctionOpen: true,
    auctionTradeskill: false,
    adminMessages: [],
    activity: [
      {
        type: "system",
        message: "Ledger created with starter players.",
        date: new Date().toISOString()
      }
    ]
  });
}

function normalizeState(raw) {
  const settings = {
    maxDkp: Number(raw.settings?.maxDkp || 20),
    attendanceAward: Number(raw.settings?.attendanceAward || 1),
    decayMonths: Number(raw.settings?.decayMonths || 3),
    lastDecayCheck: raw.settings?.lastDecayCheck || "",
    theme: raw.settings?.theme === "day" ? "day" : "night",
    calendarUrl: raw.settings?.calendarUrl || ""
  };

  const players = (raw.players || []).map((player) => ({
    id: player.id || crypto.randomUUID(),
    name: player.name || "Unknown",
    guildName: player.guildName || "",
    className: player.className || "",
    level: player.level || "",
    role: player.role || "",
    email: player.email || "",
    passwordHash: player.passwordHash || "",
    avatar: player.avatar || "",
    avatarPosition: player.avatarPosition || { x: 50, y: 50 },
    avatarZoom: Number(player.avatarZoom || 100),
    isAlt: Boolean(player.isAlt),
    mainId: player.mainId || "",
    accessRole: player.accessRole || player.access || "member",
    createdAt: player.createdAt || new Date().toISOString(),
    dkpResetAt: player.dkpResetAt || "",
    dkp: clampDkp(player.dkp || 0, settings.maxDkp),
    attendance: Array.isArray(player.attendance) ? player.attendance : [],
    notes: Array.isArray(player.notes) ? player.notes : []
  }));
  if (players.length && !players.some((player) => player.accessRole === "administrator")) {
    players[0].accessRole = "administrator";
  }
  players.forEach((player) => {
    if (ADMIN_CHARACTER_NAMES.includes(player.name.toLowerCase())) {
      player.accessRole = "administrator";
    }
  });
  const firstAdmin = players.find((player) => player.accessRole === "administrator");
  if (firstAdmin && !players.some((player) => player.accessRole === "administrator" && player.passwordHash)) {
    firstAdmin.email = firstAdmin.email || DEFAULT_ADMIN_EMAIL;
    firstAdmin.passwordHash = DEFAULT_ADMIN_PASSWORD_HASH;
  }
  const sessionPlayerId = players.some((player) => player.id === raw.session?.playerId && player.passwordHash)
    ? raw.session.playerId
    : "";

  return {
    settings,
    session: { playerId: sessionPlayerId },
    players,
    auctions: Array.isArray(raw.auctions) ? raw.auctions : [],
    auctionBids: Array.isArray(raw.auctionBids) ? raw.auctionBids : [],
    auctionOpen: raw.auctionOpen !== false,
    auctionTradeskill: Boolean(raw.auctionTradeskill),
    adminMessages: Array.isArray(raw.adminMessages) ? raw.adminMessages : [],
    activity: Array.isArray(raw.activity) ? raw.activity : []
  };
}

function saveState() {
  localStorage.setItem(STORE_KEY, JSON.stringify(state));
}

function clampDkp(value, max = state.settings.maxDkp) {
  return Math.min(Math.max(Number(value) || 0, 0), max);
}

function getDkpOwner(player) {
  let owner = player;
  const seen = new Set();
  while (owner?.isAlt && owner.mainId && !seen.has(owner.id)) {
    seen.add(owner.id);
    const main = state.players.find((candidate) => candidate.id === owner.mainId);
    if (!main) break;
    owner = main;
  }
  return owner || player;
}

function getPlayerDkp(player) {
  return getDkpOwner(player).dkp || 0;
}

function setPlayerDkp(player, value) {
  const owner = getDkpOwner(player);
  owner.dkp = clampDkp(value);
  return owner.dkp;
}

function addPlayerDkp(player, value) {
  return setPlayerDkp(player, getPlayerDkp(player) + value);
}

function getMainName(player) {
  if (!player.isAlt) return "Main";
  return state.players.find((candidate) => candidate.id === player.mainId)?.name || "Unlinked";
}

function addActivity(message, type = "info") {
  const actor = getActivePlayer();
  state.activity.unshift({
    type,
    message,
    actorName: actor?.name || "System",
    date: new Date().toISOString()
  });
  state.activity = state.activity.slice(0, 80);
}

function formatDate(value) {
  if (!value) return "Never";
  return new Intl.DateTimeFormat(undefined, {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit"
  }).format(new Date(value));
}

function raidDayKey(value = new Date()) {
  const date = value instanceof Date ? value : new Date(value);
  return date.toLocaleDateString("en-CA");
}

function hasTradeskillWinToday(player) {
  const owner = getDkpOwner(player);
  const today = raidDayKey();
  return state.auctions.some((auction) => {
    if (!auction.tradeskillItem || auction.raidDay !== today) return false;
    return auction.winnerId === player.id || auction.winnerId === owner.id || String(auction.winner).toLowerCase() === player.name.toLowerCase() || String(auction.winner).toLowerCase() === owner.name.toLowerCase();
  });
}

function monthsAgo(months) {
  const date = new Date();
  date.setMonth(date.getMonth() - months);
  return date;
}

function getLatestAttendanceDate(player) {
  return player.attendance
    .map((entry) => new Date(entry.date))
    .filter((date) => !Number.isNaN(date.getTime()))
    .sort((a, b) => b - a)[0] || null;
}

function getLatestPoolAttendanceDate(player) {
  const owner = getDkpOwner(player);
  return state.players
    .filter((candidate) => getDkpOwner(candidate).id === owner.id)
    .map(getLatestAttendanceDate)
    .filter(Boolean)
    .sort((a, b) => b - a)[0] || null;
}

function getAttendanceStatus(player) {
  const latestAttendance = getLatestPoolAttendanceDate(player);
  if (!latestAttendance) {
    return {
      label: "Inactive",
      value: "inactive",
      note: "No recorded attendance"
    };
  }

  const cutoff = monthsAgo(Math.max(1, Number(state.settings.decayMonths) || 3));
  const active = latestAttendance >= cutoff;
  return {
    label: active ? "Active" : "Inactive",
    value: active ? "active" : "inactive",
    note: active ? "Attendance within window" : `No attendance in ${state.settings.decayMonths} months`
  };
}

function runDkpDecay(force = false) {
  const todayKey = new Date().toISOString().slice(0, 10);
  if (!force && state.settings.lastDecayCheck === todayKey) return;

  const cutoff = monthsAgo(Math.max(1, Number(state.settings.decayMonths) || 3));
  state.players.filter((player) => !player.isAlt).forEach((player) => {
    if (getPlayerDkp(player) <= 0) return;
    const latestAttendance = getLatestPoolAttendanceDate(player);
    const activityDate = latestAttendance || new Date(player.createdAt || Date.now());
    if (activityDate < cutoff) {
      const oldDkp = getPlayerDkp(player);
      setPlayerDkp(player, 0);
      player.dkpResetAt = new Date().toISOString();
      state.auctionBids = state.auctionBids.filter((id) => id !== player.id);
      addActivity(`${player.name} DKP reset from ${oldDkp} to 0 for no attendance in ${state.settings.decayMonths} months.`, "decay");
    }
  });
  state.settings.lastDecayCheck = todayKey;
}

function getActivePlayer() {
  return state.players.find((player) => player.id === state.session.playerId) || null;
}

function getActiveRole() {
  return getActivePlayer()?.accessRole || "guest";
}

function isAdmin() {
  return getActiveRole() === "administrator";
}

function isMember() {
  return getActiveRole() === "member";
}

function canUseView(viewName) {
  if (viewName === "account") return isAdmin() || isMember();
  if (viewName === "messages") return isAdmin() || isMember();
  if (viewName === "auction") return isAdmin() || isMember();
  if (["logs", "settings", "admin"].includes(viewName)) return isAdmin();
  return true;
}

function canEditPlayer(player) {
  if (isAdmin()) return true;
  return isMember() && player.id === state.session.playerId;
}

function switchView(viewName) {
  if (!document.querySelector(`#${viewName}View`)) viewName = "dashboard";
  if (!canUseView(viewName)) viewName = "dashboard";
  elements.views.forEach((view) => view.classList.toggle("active", view.id === `${viewName}View`));
  elements.navLinks.forEach((link) => link.classList.toggle("active", link.dataset.view === viewName));
  elements.viewTitle.textContent = viewName === "messages"
    ? "Message Admin"
    : viewName.charAt(0).toUpperCase() + viewName.slice(1).replace("-", " ");
  if (location.hash !== `#${viewName}`) {
    history.replaceState(null, "", `#${viewName}`);
  }
}

function render() {
  runDkpDecay();
  saveState();
  applyTheme();
  renderAccess();
  renderDashboard();
  renderCalendar();
  renderRoster();
  renderBidders();
  renderAuctionHistory();
  renderAdminControls();
  renderAccountPage();
  renderAdminMessages();
  renderMainCharacterOptions();
  applyPermissions();
  elements.playerDkp.max = state.settings.maxDkp;
  elements.adminDkpValue.max = state.settings.maxDkp;
  elements.maxDkp.value = state.settings.maxDkp;
  elements.attendanceAward.value = state.settings.attendanceAward;
  elements.decayMonths.value = state.settings.decayMonths;
  elements.calendarUrl.value = state.settings.calendarUrl;
}

function renderCalendar() {
  const calendarUrl = state.settings.calendarUrl.trim();
  elements.openGoogleCalendar.href = calendarUrl || "https://calendar.google.com/";
  if (!calendarUrl) {
    elements.calendarEmbed.innerHTML = `
      <div class="empty-state">
        <strong>No calendar linked yet</strong>
        <span>An administrator can paste a public Google Calendar embed URL in Settings.</span>
      </div>
    `;
    return;
  }

  elements.calendarEmbed.innerHTML = `
    <iframe title="Google Calendar" src="${escapeHtml(calendarUrl)}" loading="lazy"></iframe>
  `;
}

function applyTheme() {
  document.body.dataset.theme = state.settings.theme || "night";
  elements.themeToggle.textContent = state.settings.theme === "night" ? "Day Mode" : "Night Mode";
  elements.themeToggle.setAttribute("aria-pressed", state.settings.theme === "night" ? "true" : "false");
}

function renderAccess() {
  const activePlayer = getActivePlayer();
  elements.accountStatus.textContent = activePlayer ? activePlayer.name : "Guest";
  elements.accountStatus.title = activePlayer?.email || "Guest";
  elements.activeRole.textContent = roleLabel(getActiveRole());
  elements.activeRole.dataset.role = getActiveRole();
  elements.menuLogin.hidden = Boolean(activePlayer);
  elements.logoutButton.hidden = !activePlayer;
}

function applyPermissions() {
  const role = getActiveRole();
  elements.navLinks.forEach((link) => {
    const allowed = canUseView(link.dataset.view);
    link.hidden = !allowed || (link.dataset.view === "login" && role !== "guest");
  });

  const adminOnlyControls = [
    elements.exportData,
    elements.importData.closest(".file-button"),
    elements.clearAuctions,
    elements.clearActivity,
    elements.processLogs,
    elements.saveSettings,
    elements.resetData,
    elements.runDiscordCommands
  ];
  adminOnlyControls.forEach((control) => {
    if (control) control.hidden = !isAdmin();
  });
  elements.activeRole.hidden = role === "guest";
  elements.themeToggle.hidden = false;

  elements.playerDkp.disabled = !isAdmin();
  elements.playerDkp.title = isAdmin() ? "" : "Only administrators can edit DKP.";
  const characterControls = [
    elements.playerName,
    elements.playerGuild,
    elements.playerClass,
    elements.playerLevel,
    elements.playerIsAlt,
    elements.playerMainCharacter,
    elements.playerForm.querySelector("button[type='submit']")
  ];
  characterControls.forEach((control) => {
    control.disabled = role === "guest";
  });
  elements.auctionItem.disabled = !isAdmin();
  elements.tradeskillItem.disabled = !isAdmin();
  elements.tradeskillItem.closest("label").hidden = !isAdmin();
  elements.openBids.hidden = role === "guest";
  elements.closeBids.hidden = role === "guest";
  elements.openBids.disabled = !isAdmin();
  elements.closeBids.disabled = !isAdmin();
  elements.clearCurrentAuction.hidden = !isAdmin();
  elements.discordCommands.disabled = !isAdmin();
  elements.auctionForm.querySelector("button[type='submit']").disabled = !isAdmin();
  elements.bidderChecklist.querySelectorAll("input").forEach((control) => {
    const isOwnBid = control.value === state.session.playerId;
    control.disabled = (!isAdmin() && (!isOwnBid || !state.auctionOpen)) || control.dataset.hasDkp === "false" || control.dataset.tradeskillBlocked === "true";
  });
  elements.activeRole.dataset.role = role;
}

function roleLabel(role) {
  const labels = {
    guest: "Guest",
    member: "Member",
    administrator: "Administrator"
  };
  return labels[role] || "Guest";
}

function emptyState() {
  return elements.emptyStateTemplate.content.firstElementChild.cloneNode(true);
}

function renderDashboard() {
  const totalAttendance = state.players.reduce((sum, player) => sum + player.attendance.length, 0);
  const activeRole = getActiveRole();
  const savedMembers = state.players.filter((player) => player.accessRole === "member" || player.accessRole === "administrator").length;
  const guestVisitors = activeRole === "guest" ? 1 : 0;
  const memberVisitors = activeRole === "guest" ? savedMembers : Math.max(1, savedMembers);
  elements.playerCount.textContent = state.players.length;
  elements.totalDkp.textContent = state.players.filter((player) => !player.isAlt).reduce((sum, player) => sum + getPlayerDkp(player), 0);
  elements.attendanceCount.textContent = totalAttendance;
  elements.auctionCount.textContent = state.auctions.length;
  elements.guestVisitorCount.textContent = guestVisitors;
  elements.memberVisitorCount.textContent = memberVisitors;
  elements.presenceNote.textContent = activeRole === "guest"
    ? "You are browsing as a guest. Create an email-linked account to become a member."
    : `You are browsing as ${roleLabel(activeRole)}. Saved member accounts are included in the member count.`;
  elements.guestAccountForm.hidden = activeRole !== "guest";

  elements.topPlayers.replaceChildren();
  const topPlayers = [...state.players]
    .filter((player) => !player.isAlt)
    .sort((a, b) => getPlayerDkp(b) - getPlayerDkp(a))
    .slice(0, 5);
  if (!topPlayers.length) {
    elements.topPlayers.append(emptyState());
  } else {
    topPlayers.forEach((player) => {
      const item = document.createElement("div");
      item.className = "stack-item";
      item.innerHTML = `<span><strong>${escapeHtml(player.name)}</strong><br><small>${escapeHtml(player.className || "No class set")}</small></span><span class="dkp-pill">${getPlayerDkp(player)}</span>`;
      elements.topPlayers.append(item);
    });
  }

  elements.luckiestWinners.replaceChildren();
  const winnerStats = new Map();
  state.auctions.forEach((auction) => {
    if (!auction.winner) return;
    const key = String(auction.winner).toLowerCase();
    const current = winnerStats.get(key) || {
      name: auction.winner,
      wins: 0,
      dkpSpent: 0
    };
    current.wins += 1;
    current.dkpSpent += Number(auction.winnerDkpSpent || 0);
    winnerStats.set(key, current);
  });
  const luckiestWinners = [...winnerStats.values()]
    .map((winner) => ({
      ...winner,
      luckScore: winner.wins / Math.max(1, winner.dkpSpent)
    }))
    .sort((a, b) => b.luckScore - a.luckScore || b.wins - a.wins || a.dkpSpent - b.dkpSpent || a.name.localeCompare(b.name))
    .slice(0, 5);
  if (!luckiestWinners.length) {
    elements.luckiestWinners.append(emptyState());
  } else {
    luckiestWinners.forEach((winner) => {
      const item = document.createElement("div");
      item.className = "stack-item";
      item.innerHTML = `
        <span><strong>${escapeHtml(winner.name)}</strong><br><small>${winner.wins} item${winner.wins === 1 ? "" : "s"} won - ${winner.dkpSpent} DKP spent</small></span>
        <span class="luck-pill">${winner.luckScore.toFixed(2)}</span>
      `;
      elements.luckiestWinners.append(item);
    });
  }

  elements.classMains.replaceChildren();
  const mainMembers = state.players.filter((player) =>
    !player.isAlt && (player.accessRole === "member" || player.accessRole === "administrator")
  );
  const classCounts = eqClasses.map((className) => ({
    className,
    count: mainMembers.filter((player) => player.className === className).length
  }));
  const totalMains = classCounts.reduce((sum, item) => sum + item.count, 0);
  if (!totalMains) {
    elements.classMains.append(emptyState());
  } else {
    classCounts.forEach(({ className, count }) => {
      const item = document.createElement("div");
      item.className = `class-count ${count ? "" : "is-empty"}`;
      item.innerHTML = `<span>${escapeHtml(className)}</span><strong>${count}</strong>`;
      elements.classMains.append(item);
    });
  }

  elements.guildCounts.replaceChildren();
  const guildCounts = [...state.players.reduce((counts, player) => {
    const guildName = player.guildName?.trim() || "No Guild";
    counts.set(guildName, (counts.get(guildName) || 0) + 1);
    return counts;
  }, new Map()).entries()]
    .map(([guildName, count]) => ({ guildName, count }))
    .sort((a, b) => b.count - a.count || a.guildName.localeCompare(b.guildName));
  if (!guildCounts.length) {
    elements.guildCounts.append(emptyState());
  } else {
    guildCounts.forEach(({ guildName, count }) => {
      const item = document.createElement("div");
      item.className = "class-count";
      item.innerHTML = `<span>${escapeHtml(guildName)}</span><strong>${count}</strong>`;
      elements.guildCounts.append(item);
    });
  }

  elements.activityFeed.replaceChildren();
  if (getActiveRole() === "guest") {
    elements.activityScope.textContent = "Hidden from guests";
    const locked = document.createElement("div");
    locked.className = "empty-state";
    locked.innerHTML = "<strong>Members only</strong><span>Create or select a member account to view recent activity.</span>";
    elements.activityFeed.append(locked);
  } else {
    elements.activityScope.textContent = "Past 30 days";
    const cutoff = new Date();
    cutoff.setDate(cutoff.getDate() - 30);
    const recent = state.activity.filter((event) => new Date(event.date) >= cutoff);
    if (!recent.length) {
      elements.activityFeed.append(emptyState());
      return;
    }
    recent.forEach((event) => {
      const item = document.createElement("div");
      item.className = "activity-item";
      const actorName = event.actorName || "System";
      item.innerHTML = `<strong>${escapeHtml(event.message)}</strong><small>${escapeHtml(actorName)} - ${formatDate(event.date)}</small>`;
      elements.activityFeed.append(item);
    });
  }
}

function renderRoster() {
  const query = elements.rosterSearch.value.trim().toLowerCase();
  const players = [...state.players]
    .filter((player) => `${player.name} ${player.className}`.toLowerCase().includes(query))
    .sort((a, b) => a.name.localeCompare(b.name));

  elements.rosterBody.replaceChildren();
  if (!players.length) {
    const row = document.createElement("tr");
    row.innerHTML = `<td colspan="10"><div class="empty-state"><strong>No players found</strong><span>Add a character or adjust the search.</span></div></td>`;
    elements.rosterBody.append(row);
    return;
  }

  players.forEach((player) => {
    const row = document.createElement("tr");
    const lastSeen = player.attendance.length ? player.attendance[0].date : null;
    const attendanceStatus = getAttendanceStatus(player);
    const editButton = canEditPlayer(player)
      ? `<button class="icon-button tooltip-button" type="button" aria-label="Edit player" data-tooltip="Edit this character's roster data, including class, level, DKP, and linked main or alt status." data-action="edit" data-id="${player.id}">Edit</button>`
      : "";
    const adminButtons = isAdmin()
      ? `
          <button class="icon-button tooltip-button" type="button" aria-label="Add DKP" data-tooltip="Add DKP to this character's shared point pool. The total will not go above the DKP cap." data-action="add-dkp" data-id="${player.id}">+DKP</button>
          <button class="icon-button tooltip-button" type="button" aria-label="Delete player" data-tooltip="Remove this character from the roster. You will be asked to confirm before it is deleted." data-action="remove" data-id="${player.id}">Del</button>
        `
      : "";
    row.innerHTML = `
      <td><span class="player-name">${avatarMarkup(player)}<strong>${escapeHtml(player.name)}</strong></span></td>
      <td><span class="class-pill">${escapeHtml(player.className || "Unset")}</span></td>
      <td>${escapeHtml(player.level || "-")}</td>
      <td><span class="link-pill">${escapeHtml(getMainName(player))}</span></td>
      <td><span class="role-chip" data-role="${escapeHtml(player.accessRole || "member")}">${roleLabel(player.accessRole || "member")}</span></td>
      <td><span class="dkp-pill">${getPlayerDkp(player)}</span></td>
      <td>${player.attendance.length}</td>
      <td><span class="status-pill" data-status="${attendanceStatus.value}" title="${escapeHtml(attendanceStatus.note)}">${attendanceStatus.label}</span></td>
      <td>${formatDate(lastSeen)}</td>
      <td>
        <div class="row-actions">
          ${adminButtons}
          ${editButton}
        </div>
      </td>
    `;
    elements.rosterBody.append(row);
  });
}

function renderBidders() {
  elements.bidderChecklist.replaceChildren();
  elements.tradeskillItem.checked = Boolean(state.auctionTradeskill);
  elements.bidStatusText.textContent = state.auctionOpen
    ? "Bids are open. Players need at least 1 DKP to bid. Winning an auction resets that player's DKP to zero."
    : "Bids are closed. Members cannot add or remove their bids until an administrator opens bidding.";
  elements.openBids.classList.toggle("bid-open-active", state.auctionOpen);
  elements.closeBids.classList.toggle("bid-closed-active", !state.auctionOpen);
  state.auctionBids = state.auctionBids.filter((id) => {
    const player = state.players.find((candidate) => candidate.id === id);
    return player && getPlayerDkp(player) >= 1 && !(state.auctionTradeskill && hasTradeskillWinToday(player));
  });
  const activePlayer = getActivePlayer();
  const eligible = [...state.players]
    .filter((player) => isAdmin() || player.id === activePlayer?.id)
    .sort((a, b) => getPlayerDkp(b) - getPlayerDkp(a) || a.name.localeCompare(b.name));
  if (!eligible.length) {
    elements.bidderChecklist.append(emptyState());
    renderTicketRanges(getSelectedBidders());
    return;
  }

  eligible.forEach((player) => {
    const tradeskillBlocked = state.auctionTradeskill && hasTradeskillWinToday(player);
    const label = document.createElement("label");
    label.className = "bidder-option";
    label.innerHTML = `
      <input type="checkbox" value="${player.id}" data-has-dkp="${getPlayerDkp(player) >= 1}" data-tradeskill-blocked="${tradeskillBlocked}" ${state.auctionBids.includes(player.id) ? "checked" : ""} ${getPlayerDkp(player) < 1 || tradeskillBlocked ? "disabled" : ""}>
      <span>${escapeHtml(player.name)} &middot; ${getPlayerDkp(player)} DKP${player.isAlt ? ` shared with ${escapeHtml(getMainName(player))}` : ""}${getPlayerDkp(player) < 1 ? " - needs 1 DKP" : ""}${tradeskillBlocked ? " - already won a Tradeskill Item today" : ""}</span>
    `;
    elements.bidderChecklist.append(label);
  });
  renderTicketRanges(getSelectedBidders());
}

function getSelectedBidders() {
  const checkedIds = state.auctionBids;
  return state.players.filter((player) => checkedIds.includes(player.id) && getPlayerDkp(player) >= 1 && !(state.auctionTradeskill && hasTradeskillWinToday(player)));
}

function buildTicketRanges(players) {
  let next = 1;
  return players
    .sort((a, b) => getPlayerDkp(b) - getPlayerDkp(a) || a.name.localeCompare(b.name))
    .map((player) => {
      const start = next;
      const dkp = getPlayerDkp(player);
      const end = next + dkp - 1;
      next = end + 1;
      return { player, start, end, count: dkp };
    });
}

function renderTicketRanges(players) {
  const ranges = buildTicketRanges(players);
  elements.ticketRanges.replaceChildren();
  const total = ranges.reduce((sum, range) => sum + range.count, 0);
  elements.ticketTotal.textContent = `${total} number${total === 1 ? "" : "s"}`;

  if (!ranges.length) {
    elements.ticketRanges.append(emptyState());
    return;
  }

  ranges.forEach((range) => {
    const item = document.createElement("div");
    item.className = "range-item";
    item.innerHTML = `
      <span><strong>${escapeHtml(range.player.name)}</strong><br><small>${range.count} DKP ticket${range.count === 1 ? "" : "s"}</small></span>
      <strong>${range.start}-${range.end}</strong>
    `;
    elements.ticketRanges.append(item);
  });
}

function renderAuctionHistory() {
  elements.auctionHistory.replaceChildren();
  if (!state.auctions.length) {
    elements.auctionHistory.append(emptyState());
    return;
  }

  state.auctions.slice(0, 12).forEach((auction) => {
    const item = document.createElement("div");
    item.className = "history-item";
    item.innerHTML = `
      <strong>${escapeHtml(auction.item)}: ${escapeHtml(auction.winner)}</strong>
      <small>Rolled ${auction.roll} of ${auction.totalTickets} on ${formatDate(auction.date)}. Winner spent ${auction.winnerDkpSpent ?? "their"} DKP.</small>
    `;
    elements.auctionHistory.append(item);
  });
}

function renderAdminControls() {
  const players = [...state.players].sort((a, b) => a.name.localeCompare(b.name));
  const roleValue = elements.adminRolePlayer.value;
  const adjustValue = elements.adminAdjustPlayer.value;

  elements.adminRolePlayer.replaceChildren();
  elements.adminAdjustPlayer.replaceChildren();
  elements.memberAccountList.replaceChildren();

  players.forEach((player) => {
    elements.adminRolePlayer.add(new Option(player.name, player.id));
    elements.adminAdjustPlayer.add(new Option(player.name, player.id));
  });

  if (players.length) {
    elements.adminRolePlayer.value = players.some((player) => player.id === roleValue) ? roleValue : players[0].id;
    elements.adminAdjustPlayer.value = players.some((player) => player.id === adjustValue) ? adjustValue : players[0].id;
    const rolePlayer = state.players.find((player) => player.id === elements.adminRolePlayer.value);
    const adjustPlayer = state.players.find((player) => player.id === elements.adminAdjustPlayer.value);
    elements.adminRoleSelect.value = rolePlayer?.accessRole || "member";
    elements.adminDkpValue.value = adjustPlayer ? getPlayerDkp(adjustPlayer) : 0;
  } else {
    elements.adminRoleSelect.value = "member";
    elements.adminDkpValue.value = 0;
  }

  const disabled = !isAdmin() || !players.length;
  [
    elements.adminRolePlayer,
    elements.adminRoleSelect,
    elements.saveRole,
    elements.adminAdjustPlayer,
    elements.adminDkpValue,
    elements.adminAttendanceLabel,
    elements.saveDkp,
    elements.addDkp,
    elements.addAdminAttendance,
    elements.wipeAllDkp,
    elements.resetAllAttendance,
    elements.resetRoster
  ].forEach((control) => {
    control.disabled = disabled;
  });

  const accounts = players.filter((player) => player.passwordHash && player.accessRole === "member");
  if (!accounts.length) {
    elements.memberAccountList.append(emptyState());
    return;
  }

  accounts.forEach((account) => {
    const linkedCharacters = getAccountLinkedCharacters(account);
    const item = document.createElement("div");
    item.className = "member-account-item";
    item.innerHTML = `
      <div>
        <strong>${escapeHtml(account.name)}</strong>
        <small>${escapeHtml(account.email || "No email on file")} - ${roleLabel(account.accessRole)}</small>
        <span>${linkedCharacters.map((character) => escapeHtml(character.name)).join(", ") || "No linked characters"}</span>
      </div>
      <button class="ghost-button" type="button" data-action="edit-account-character" data-id="${account.id}">Edit Characters</button>
    `;
    elements.memberAccountList.append(item);
  });
}

function runAuctionRoll(itemName = "") {
  const bidders = getSelectedBidders();
  const ranges = buildTicketRanges(bidders);
  const totalTickets = ranges.reduce((sum, range) => sum + range.count, 0);
  if (!totalTickets) {
    elements.rollResult.innerHTML = `<span>No eligible bidders</span><strong>Roll blocked</strong><p>Select at least one player with 1 or more DKP.</p>`;
    return { ok: false, message: "Roll blocked: no eligible bidders." };
  }

  const roll = Math.floor(Math.random() * totalTickets) + 1;
  const winnerRange = ranges.find((range) => roll >= range.start && roll <= range.end);
  const item = itemName.trim() || elements.auctionItem.value.trim() || "Unnamed item";
  const winningDkp = getPlayerDkp(winnerRange.player);
  const isTradeskillItem = Boolean(state.auctionTradeskill);
  if (isTradeskillItem && hasTradeskillWinToday(winnerRange.player)) {
    elements.rollResult.innerHTML = `<span>Roll blocked</span><strong>${escapeHtml(winnerRange.player.name)}</strong><p>This player has already won a Tradeskill Item today.</p>`;
    return { ok: false, message: `Roll blocked: ${winnerRange.player.name} already won a Tradeskill Item today.` };
  }
  const auction = {
    id: crypto.randomUUID(),
    item,
    tradeskillItem: isTradeskillItem,
    raidDay: raidDayKey(),
    roll,
    totalTickets,
    winnerId: winnerRange.player.id,
    winner: winnerRange.player.name,
    winnerDkpSpent: winningDkp,
    ranges: ranges.map((range) => ({
      player: range.player.name,
      start: range.start,
      end: range.end,
      count: range.count
    })),
    date: new Date().toISOString()
  };

  setPlayerDkp(winnerRange.player, 0);
  state.auctionBids = state.auctionBids.filter((id) => id !== winnerRange.player.id);
  state.auctions.unshift(auction);
  addActivity(`${winnerRange.player.name} won ${item}${isTradeskillItem ? " (Tradeskill Item)" : ""} with roll ${roll}; DKP reset from ${winningDkp} to 0.`, "auction");
  elements.rollResult.innerHTML = `
    <span>Winning roll: ${roll}</span>
    <strong class="rainbow-winner">${escapeHtml(winnerRange.player.name)}</strong>
    <p>${escapeHtml(item)}${isTradeskillItem ? " &middot; Tradeskill Item" : ""} &middot; assigned range ${winnerRange.start}-${winnerRange.end}. DKP reset to 0.</p>
  `;
  return { ok: true, message: `${winnerRange.player.name} won ${item} with roll ${roll}; spent ${winningDkp} DKP.` };
}

function getAccountLinkedCharacters(account) {
  if (!account) return [];
  const owner = getDkpOwner(account);
  return state.players
    .filter((player) => player.id === account.id || player.email?.toLowerCase() === account.email?.toLowerCase() || getDkpOwner(player).id === owner.id)
    .sort((a, b) => {
      if (a.id === account.id) return -1;
      if (b.id === account.id) return 1;
      return a.name.localeCompare(b.name);
    });
}

function renderAccountPage() {
  const account = getActivePlayer();
  elements.accountSummary.replaceChildren();
  elements.accountCharacters.replaceChildren();
  elements.accountAuctions.replaceChildren();
  if (!account) {
    elements.accountSummary.innerHTML = "<p class=\"field-help\">Login to view your account.</p>";
    elements.avatarPreview.replaceChildren();
    elements.accountCharacters.append(emptyState());
    elements.accountAuctions.append(emptyState());
  elements.accountAvatarForm.querySelector("button[type='submit']").disabled = true;
  elements.accountAvatar.disabled = true;
  elements.avatarPositionX.disabled = true;
  elements.avatarPositionY.disabled = true;
  elements.avatarZoom.disabled = true;
  return;
}

  elements.accountAvatarForm.querySelector("button[type='submit']").disabled = false;
  elements.accountAvatar.disabled = false;
  elements.avatarPositionX.disabled = false;
  elements.avatarPositionY.disabled = false;
  elements.avatarZoom.disabled = false;
  elements.avatarPositionX.value = account.avatarPosition?.x ?? 50;
  elements.avatarPositionY.value = account.avatarPosition?.y ?? 50;
  elements.avatarZoom.value = account.avatarZoom ?? 100;
  elements.accountSummary.innerHTML = `
    <div>
      <strong>${escapeHtml(account.name)}</strong>
      <span>${escapeHtml(account.email || "No email on file")}</span>
      <span>${roleLabel(account.accessRole)}</span>
    </div>
  `;
  renderAvatarPreview(account);

  const linkedCharacters = getAccountLinkedCharacters(account);
  linkedCharacters.forEach((character) => {
    const item = document.createElement("div");
    item.className = "account-character";
    item.innerHTML = `
      ${avatarMarkup(character)}
      <span><strong>${escapeHtml(character.name)}</strong><small>${escapeHtml(character.className || "No class")} - Level ${escapeHtml(character.level || "-")} - ${escapeHtml(getMainName(character))}</small></span>
      <span class="dkp-pill">${getPlayerDkp(character)}</span>
    `;
    elements.accountCharacters.append(item);
  });

  const linkedNames = new Set(linkedCharacters.map((character) => character.name.toLowerCase()));
  const wonAuctions = state.auctions.filter((auction) => linkedNames.has(String(auction.winner).toLowerCase()));
  if (!wonAuctions.length) {
    elements.accountAuctions.append(emptyState());
  } else {
    wonAuctions.forEach((auction) => {
      const item = document.createElement("div");
      item.className = "account-auction";
      item.innerHTML = `
        <span><strong>${escapeHtml(auction.item)}</strong><small>${escapeHtml(auction.winner)} won on ${formatDate(auction.date)}</small></span>
        <span class="dkp-pill">${auction.winnerDkpSpent ?? 0} DKP</span>
      `;
      elements.accountAuctions.append(item);
    });
  }
}

function renderAdminMessages() {
  const activePlayer = getActivePlayer();
  const admins = state.players
    .filter((player) => player.accessRole === "administrator")
    .sort((a, b) => a.name.localeCompare(b.name));
  const recipientValue = elements.adminMessageRecipient.value;

  elements.adminMessageRecipient.replaceChildren();
  admins.forEach((admin) => {
    elements.adminMessageRecipient.add(new Option(`${admin.name}${admin.email ? ` - ${admin.email}` : ""}`, admin.id));
  });
  if (admins.length) {
    elements.adminMessageRecipient.value = admins.some((admin) => admin.id === recipientValue) ? recipientValue : admins[0].id;
  }

  const canSend = Boolean(activePlayer && admins.length);
  elements.adminMessageRecipient.disabled = !canSend;
  elements.adminMessageSubject.disabled = !canSend;
  elements.adminMessageBody.disabled = !canSend;
  elements.sendAdminMessage.disabled = !canSend;
  if (!activePlayer) {
    elements.adminMessageStatus.textContent = "Login as a member or administrator to message raid leadership.";
  } else if (!admins.length) {
    elements.adminMessageStatus.textContent = "No administrator accounts are available to receive messages.";
  }

  elements.adminMessageInbox.replaceChildren();
  const visibleMessages = state.adminMessages
    .filter((message) => {
      if (isAdmin()) return message.toId === activePlayer?.id || message.fromId === activePlayer?.id;
      return message.fromId === activePlayer?.id;
    })
    .sort((a, b) => new Date(b.date) - new Date(a.date));

  elements.messagePanelTitle.textContent = isAdmin() ? "Admin Inbox" : "Message History";
  elements.messagePanelMeta.textContent = isAdmin()
    ? `${visibleMessages.length} request${visibleMessages.length === 1 ? "" : "s"} involving you`
    : "Your sent requests";
  elements.clearMemberMessages.hidden = !isMember() || !visibleMessages.length;

  if (!visibleMessages.length) {
    elements.adminMessageInbox.append(emptyState());
    return;
  }

  visibleMessages.forEach((message) => {
    const item = document.createElement("div");
    item.className = "message-item";
    const reply = message.reply
      ? `<div class="message-reply"><strong>Admin reply</strong><span>${escapeHtml(message.reply)}</span><small>${escapeHtml(message.replyBy || "Administrator")} - ${formatDate(message.replyDate)}</small></div>`
      : "";
    const actions = isAdmin() && message.toId === activePlayer?.id
      ? `
          <div class="message-actions">
            <button class="ghost-button" type="button" data-action="reply-message" data-id="${message.id}">Reply</button>
            <button class="ghost-button" type="button" data-action="resolve-message" data-id="${message.id}">${message.status === "resolved" ? "Reopen" : "Resolve"}</button>
          </div>
        `
      : "";
    item.innerHTML = `
      <div class="message-header">
        <strong>${escapeHtml(message.subject)}</strong>
        <span class="status-pill" data-status="${message.status === "resolved" ? "inactive" : "active"}">${message.status === "resolved" ? "Resolved" : "Open"}</span>
      </div>
      <small>From ${escapeHtml(message.fromName)} to ${escapeHtml(message.toName)} - ${formatDate(message.date)}</small>
      <p>${escapeHtml(message.body)}</p>
      ${reply}
      ${actions}
    `;
    elements.adminMessageInbox.append(item);
  });
}

function renderAvatarPreview(account) {
  const previewPlayer = {
    ...account,
    avatar: elements.accountAvatar.dataset.preview || account.avatar,
    avatarPosition: {
      x: Number(elements.avatarPositionX.value),
      y: Number(elements.avatarPositionY.value)
    },
    avatarZoom: Number(elements.avatarZoom.value)
  };
  elements.avatarPreview.innerHTML = `
    <div class="avatar-preview-frame">${avatarMarkup(previewPlayer)}</div>
  `;
}

function renderMainCharacterOptions() {
  const currentName = elements.playerName.value.trim().toLowerCase();
  const currentPlayer = state.players.find((player) => player.name.toLowerCase() === currentName);
  const currentMain = elements.playerMainCharacter.value;
  elements.playerMainCharacter.replaceChildren(new Option("Select main character", ""));
  state.players
    .filter((player) => player.id !== currentPlayer?.id && !player.isAlt)
    .sort((a, b) => a.name.localeCompare(b.name))
    .forEach((player) => {
      elements.playerMainCharacter.add(new Option(`${player.name} - ${getPlayerDkp(player)} DKP`, player.id));
    });
  elements.playerMainCharacter.value = currentPlayer?.mainId || currentMain;
  elements.mainCharacterField.hidden = !elements.playerIsAlt.checked;
}

function fillCharacterForm(player) {
  elements.playerName.value = player.name;
  elements.playerGuild.value = player.guildName || "";
  elements.playerDkp.value = getPlayerDkp(player);
  elements.playerClass.value = player.className;
  elements.playerLevel.value = player.level || "";
  elements.playerIsAlt.checked = Boolean(player.isAlt);
  renderMainCharacterOptions();
  elements.playerMainCharacter.value = player.mainId || "";
  elements.mainCharacterField.hidden = !elements.playerIsAlt.checked;
}

function upsertPlayer({ name, dkp = 0, guildName = "", className = "", level = "", role = "", email = "", avatar = "", isAlt = false, mainId = "", attendanceEvent = null }) {
  const cleanName = name.trim();
  if (!cleanName) return null;

  let player = state.players.find((candidate) => candidate.name.toLowerCase() === cleanName.toLowerCase());
  if (!player) {
    player = {
      id: crypto.randomUUID(),
      name: cleanName,
      guildName,
      className,
      level,
      role,
      email,
      avatar,
      isAlt,
      mainId: isAlt ? mainId : "",
      accessRole: "member",
      createdAt: new Date().toISOString(),
      dkpResetAt: "",
      dkp: 0,
      attendance: [],
      notes: []
    };
    state.players.push(player);
  }

  player.guildName = guildName.trim();
  if (className) player.className = className;
  if (level !== "") player.level = level;
  if (role) player.role = role;
  if (email) player.email = email;
  if (avatar) player.avatar = avatar;
  player.isAlt = Boolean(isAlt);
  player.mainId = player.isAlt ? mainId : "";
  if (player.mainId === player.id) player.mainId = "";
  setPlayerDkp(player, dkp);

  if (attendanceEvent) {
    const alreadyRecorded = player.attendance.some((entry) => entry.key === attendanceEvent.key);
    if (!alreadyRecorded) {
      player.attendance.unshift(attendanceEvent);
    }
  }

  return player;
}

function awardAttendance(player, label, sourceKey) {
  const key = `${sourceKey}:${player.name.toLowerCase()}`;
  if (player.attendance.some((entry) => entry.key === key)) return false;
  player.attendance.unshift({
    key,
    label,
    date: new Date().toISOString()
  });
  addPlayerDkp(player, state.settings.attendanceAward);
  return true;
}

function parseEverQuestLog(text) {
  const names = new Map();
  const rosterEntries = [];
  const lootLines = [];
  const raidPatterns = [
    /(?:\] )?([A-Z][a-zA-Z'`-]{2,}) has joined the raid/i,
    /(?:\] )?([A-Z][a-zA-Z'`-]{2,}) joins the raid/i,
    /(?:\] )?([A-Z][a-zA-Z'`-]{2,}) has entered the raid/i,
    /(?:\] )?([A-Z][a-zA-Z'`-]{2,}) tells the raid/i,
    /(?:\] )?([A-Z][a-zA-Z'`-]{2,}) says to your raid/i,
    /(?:\] )?([A-Z][a-zA-Z'`-]{2,}) has looted/i
  ];

  text.split(/\r?\n/).forEach((line) => {
    const cells = line.split("\t").map((cell) => cell.trim());
    const classIndex = cells.findIndex((cell) => eqClasses.includes(cell));
    if (cells.length >= 4 && classIndex >= 3 && /^\d+$/.test(cells[0]) && /^\d+$/.test(cells[2])) {
      const entry = {
        group: cells[0],
        name: normalizeName(cells[1]),
        level: cells[2],
        className: cells[classIndex],
        attended: cells.some((cell) => cell.toLowerCase() === "yes")
      };
      rosterEntries.push(entry);
      names.set(entry.name.toLowerCase(), entry.name);
      return;
    }

    for (const pattern of raidPatterns) {
      const match = line.match(pattern);
      if (match?.[1]) {
        const name = normalizeName(match[1]);
        names.set(name.toLowerCase(), name);
        break;
      }
    }
    if (/has looted|You have looted|--You have received/i.test(line)) {
      lootLines.push(line.trim());
    }
  });

  return {
    names: [...names.values()].sort((a, b) => a.localeCompare(b)),
    rosterEntries,
    lootLines: lootLines.slice(0, 20)
  };
}

function normalizeName(name) {
  return name.replace(/[^a-zA-Z'`-]/g, "").replace(/^./, (letter) => letter.toUpperCase());
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function avatarMarkup(player) {
  if (player.avatar) {
    const x = Number(player.avatarPosition?.x ?? 50);
    const y = Number(player.avatarPosition?.y ?? 50);
    const zoom = Number(player.avatarZoom ?? 100);
    return `<img class="avatar" src="${escapeHtml(player.avatar)}" alt="${escapeHtml(player.name)} avatar" style="object-position: ${x}% ${y}%; transform: scale(${zoom / 100});">`;
  }
  return `<span class="avatar avatar-fallback">${escapeHtml(player.name.slice(0, 2).toUpperCase())}</span>`;
}

function readImageFile(file) {
  return new Promise((resolve, reject) => {
    if (!file) {
      resolve("");
      return;
    }
    const reader = new FileReader();
    reader.addEventListener("load", () => resolve(reader.result));
    reader.addEventListener("error", () => reject(new Error("Could not read avatar image.")));
    reader.readAsDataURL(file);
  });
}

async function hashPassword(password) {
  if (!crypto.subtle) {
    throw new Error("Password hashing is not available in this browser.");
  }
  const bytes = new TextEncoder().encode(password);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

elements.navLinks.forEach((link) => {
  link.addEventListener("click", () => switchView(link.dataset.view));
});

elements.themeToggle.addEventListener("click", () => {
  state.settings.theme = state.settings.theme === "night" ? "day" : "night";
  render();
});

elements.menuLogin.addEventListener("click", () => {
  switchView("login");
});

elements.loginForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const email = elements.loginEmail.value.trim().toLowerCase();
  const password = elements.loginPassword.value;
  const account = state.players.find((player) => player.email?.toLowerCase() === email);
  if (!account?.passwordHash) {
    elements.loginMessage.textContent = "No account was found for that email address.";
    return;
  }

  try {
    const passwordHash = await hashPassword(password);
    if (passwordHash !== account.passwordHash) {
      elements.loginMessage.textContent = "Incorrect password.";
      return;
    }
    state.session.playerId = account.id;
    elements.loginForm.reset();
    elements.loginMessage.textContent = "Login successful.";
    switchView("dashboard");
    render();
  } catch (error) {
    elements.loginMessage.textContent = error.message;
  }
});

elements.recoveryForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const email = elements.recoveryEmail.value.trim().toLowerCase();
  const newPassword = elements.recoveryPassword.value;
  const account = state.players.find((player) => player.email?.toLowerCase() === email);
  if (!account) {
    elements.recoveryMessage.textContent = "No account was found for that email address.";
    return;
  }

  try {
    account.passwordHash = await hashPassword(newPassword);
    elements.recoveryForm.reset();
    elements.recoveryMessage.textContent = "Password reset complete. You can now log in with the new password.";
    saveState();
  } catch (error) {
    elements.recoveryMessage.textContent = error.message;
  }
});

elements.accountAvatarForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const account = getActivePlayer();
  if (!account) return;
  const file = elements.accountAvatar.files[0];

  try {
    if (file) account.avatar = await readImageFile(file);
    if (elements.accountAvatar.dataset.preview) account.avatar = elements.accountAvatar.dataset.preview;
    account.avatarPosition = {
      x: Number(elements.avatarPositionX.value),
      y: Number(elements.avatarPositionY.value)
    };
    account.avatarZoom = Number(elements.avatarZoom.value);
    delete elements.accountAvatar.dataset.preview;
    elements.accountAvatarForm.reset();
    elements.accountMessage.textContent = "Avatar updated.";
    render();
  } catch (error) {
    elements.accountMessage.textContent = error.message;
  }
});

elements.accountAvatar.addEventListener("change", async () => {
  const account = getActivePlayer();
  if (!account) return;
  const file = elements.accountAvatar.files[0];
  if (!file) {
    delete elements.accountAvatar.dataset.preview;
    renderAvatarPreview(account);
    return;
  }
  try {
    elements.accountAvatar.dataset.preview = await readImageFile(file);
    renderAvatarPreview(account);
  } catch (error) {
    elements.accountMessage.textContent = error.message;
  }
});

elements.adminMessageForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const sender = getActivePlayer();
  const recipient = state.players.find((player) => player.id === elements.adminMessageRecipient.value && player.accessRole === "administrator");
  const subject = elements.adminMessageSubject.value.trim();
  const body = elements.adminMessageBody.value.trim();
  if (!sender || !recipient || !subject || !body) return;

  state.adminMessages.unshift({
    id: crypto.randomUUID(),
    fromId: sender.id,
    fromName: sender.name,
    toId: recipient.id,
    toName: recipient.name,
    subject,
    body,
    status: "open",
    reply: "",
    replyBy: "",
    replyDate: "",
    date: new Date().toISOString()
  });
  state.adminMessages = state.adminMessages.slice(0, 120);
  elements.adminMessageForm.reset();
  elements.adminMessageStatus.textContent = `Message sent to ${recipient.name}.`;
  render();
});

elements.adminMessageInbox.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-action]");
  if (!button || !isAdmin()) return;
  const message = state.adminMessages.find((candidate) => candidate.id === button.dataset.id);
  const activeAdmin = getActivePlayer();
  if (!message || message.toId !== activeAdmin?.id) return;

  if (button.dataset.action === "reply-message") {
    const reply = prompt(`Reply to ${message.fromName}:`, message.reply || "");
    if (reply === null) return;
    message.reply = reply.trim();
    message.replyBy = activeAdmin.name;
    message.replyDate = new Date().toISOString();
    if (message.reply) message.status = "resolved";
    render();
  }

  if (button.dataset.action === "resolve-message") {
    message.status = message.status === "resolved" ? "open" : "resolved";
    render();
  }
});

elements.clearMemberMessages.addEventListener("click", () => {
  const member = getActivePlayer();
  if (!isMember() || !member) return;
  const hasMessages = state.adminMessages.some((message) => message.fromId === member.id);
  if (!hasMessages) return;
  if (!confirm("Clear your message history? This removes your sent admin messages from this browser ledger.")) return;
  state.adminMessages = state.adminMessages.filter((message) => message.fromId !== member.id);
  render();
});

[elements.avatarPositionX, elements.avatarPositionY, elements.avatarZoom].forEach((slider) => {
  slider.addEventListener("input", () => {
    const account = getActivePlayer();
    if (!account) return;
    account.avatarPosition = {
      x: Number(elements.avatarPositionX.value),
      y: Number(elements.avatarPositionY.value)
    };
    account.avatarZoom = Number(elements.avatarZoom.value);
    renderAvatarPreview(account);
    renderAccountPage();
    renderRoster();
    saveState();
  });
});

elements.logoutButton.addEventListener("click", () => {
  state.session.playerId = "";
  if (!canUseView(location.hash.replace("#", "") || "dashboard")) {
    switchView("dashboard");
  }
  render();
});

elements.guestAccountForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (getActiveRole() !== "guest") return;

  const email = elements.guestEmail.value.trim().toLowerCase();
  const name = elements.guestCharacterName.value.trim();
  const password = elements.guestPassword.value;
  const avatar = await readImageFile(elements.guestAvatar.files[0]);
  if (!email || !name || !password) return;

  const existingEmail = state.players.find((player) => player.email?.toLowerCase() === email);
  if (existingEmail) {
    alert("An account already exists for that email. Use the Login page.");
    switchView("login");
    return;
  }
  const existingName = state.players.find((player) => player.name.toLowerCase() === name.toLowerCase());
  if (existingName?.passwordHash) {
    alert("An account already exists for that character name. Use the Login page.");
    switchView("login");
    return;
  }
  if (existingName?.accessRole === "administrator") {
    alert("That administrator character already exists. Please choose a different character name.");
    return;
  }

  try {
    const player = upsertPlayer({
      name,
      email,
      avatar,
      dkp: 0,
      isAlt: false
    });
    if (player.accessRole !== "administrator") player.accessRole = "member";
    player.passwordHash = await hashPassword(password);
    state.session.playerId = player.id;
    addActivity(`${player.name} created an email-linked member account.`, "account");
    elements.guestAccountForm.reset();
    render();
  } catch (error) {
    alert(error.message);
  }
});

elements.playerIsAlt.addEventListener("change", renderMainCharacterOptions);
elements.playerName.addEventListener("input", renderMainCharacterOptions);
elements.playerMainCharacter.addEventListener("change", () => {
  const main = state.players.find((player) => player.id === elements.playerMainCharacter.value);
  if (main) elements.playerDkp.value = getPlayerDkp(main);
});

window.addEventListener("hashchange", () => {
  switchView(location.hash.replace("#", "") || "dashboard");
});

document.querySelectorAll("[href^='#']").forEach((link) => {
  link.addEventListener("click", (event) => {
    const target = link.getAttribute("href").replace("#", "");
    if (document.querySelector(`#${target}View`)) {
      event.preventDefault();
      switchView(target);
    }
  });
});

elements.playerForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (getActiveRole() === "guest") {
    alert("Guests can view the roster only. Select a member or administrator role to submit character data.");
    return;
  }

  const activePlayer = getActivePlayer();
  const requestedName = elements.playerName.value.trim();
  const isAlt = elements.playerIsAlt.checked;
  const mainId = elements.playerMainCharacter.value;
  const selectedMain = state.players.find((candidate) => candidate.id === mainId);
  const memberOwnsCharacter = activePlayer && requestedName.toLowerCase() === activePlayer.name.toLowerCase();
  const memberCreatesOwnAlt = activePlayer && isAlt && mainId === activePlayer.id;
  if (isAlt && !selectedMain) {
    alert("Choose the main character that owns this alt or box DKP pool.");
    return;
  }
  if (isMember() && !memberOwnsCharacter && !memberCreatesOwnAlt) {
    alert("Members can edit their assigned character or create an alt linked to their main character only.");
    return;
  }
  const player = upsertPlayer({
    name: elements.playerName.value,
    guildName: elements.playerGuild.value,
    dkp: isAlt && mainId
      ? getPlayerDkp(selectedMain)
      : isAdmin() ? elements.playerDkp.value : activePlayer ? getPlayerDkp(activePlayer) : 0,
    className: elements.playerClass.value.trim(),
    level: elements.playerLevel.value.trim(),
    isAlt,
    mainId
  });
  if (player) {
    if (!state.session.playerId) state.session.playerId = player.id;
    addActivity(`${player.name} saved at ${getPlayerDkp(player)} DKP${player.isAlt ? ` shared with ${getMainName(player)}` : ""}.`, "player");
  }
  elements.playerForm.reset();
  elements.playerGuild.value = "";
  elements.playerDkp.value = 0;
  elements.mainCharacterField.hidden = true;
  render();
});

elements.rosterBody.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-action]");
  if (!button) return;

  const player = state.players.find((candidate) => candidate.id === button.dataset.id);
  if (!player) return;

  if (button.dataset.action === "edit") {
    if (!canEditPlayer(player)) {
      alert("Members can edit their assigned character only.");
      return;
    }
    fillCharacterForm(player);
    switchView("account");
    elements.playerName.focus();
  }

  if (button.dataset.action === "attend") {
    if (!isAdmin()) return;
    const added = awardAttendance(player, "Manual attendance", `manual:${Date.now()}`);
    if (added) addActivity(`${player.name} received attendance credit.`, "attendance");
    render();
  }

  if (button.dataset.action === "add-dkp") {
    if (!isAdmin()) return;
    const rawAmount = prompt(`How much DKP should be added to ${player.name}?`, "1");
    if (rawAmount === null) return;
    const amount = Number(rawAmount);
    if (!Number.isFinite(amount) || amount <= 0) {
      alert("Enter a DKP amount greater than zero.");
      return;
    }
    const before = getPlayerDkp(player);
    const after = addPlayerDkp(player, amount);
    addActivity(`${player.name} DKP pool increased by ${amount}, from ${before} to ${after}.`, "admin");
    render();
  }

  if (button.dataset.action === "remove" && isAdmin() && confirm(`Remove ${player.name} from the roster?`)) {
    state.players = state.players.filter((candidate) => candidate.id !== player.id);
    addActivity(`${player.name} removed from the roster.`, "player");
    render();
  }
});

elements.rosterSearch.addEventListener("input", renderRoster);

elements.bidderChecklist.addEventListener("change", () => {
  if (!state.auctionOpen && !isAdmin()) {
    renderBidders();
    return;
  }
  if (isAdmin()) {
    state.auctionBids = [...elements.bidderChecklist.querySelectorAll("input:checked")].map((input) => input.value);
  } else if (isMember()) {
    const activePlayer = getActivePlayer();
    const selfInput = activePlayer ? elements.bidderChecklist.querySelector(`input[value="${CSS.escape(activePlayer.id)}"]`) : null;
    state.auctionBids = state.auctionBids.filter((id) => id !== activePlayer?.id);
    if (selfInput?.checked) state.auctionBids.push(activePlayer.id);
  }
  renderTicketRanges(getSelectedBidders());
  saveState();
});

elements.tradeskillItem.addEventListener("change", () => {
  if (!isAdmin()) return;
  state.auctionTradeskill = elements.tradeskillItem.checked;
  render();
});

elements.openBids.addEventListener("click", () => {
  if (!isAdmin()) return;
  state.auctionOpen = true;
  addActivity("Auction bids opened.", "auction");
  render();
});

elements.closeBids.addEventListener("click", () => {
  if (!isAdmin()) return;
  state.auctionOpen = false;
  addActivity("Auction bids closed.", "auction");
  render();
});

elements.clearCurrentAuction.addEventListener("click", () => {
  if (!isAdmin()) return;
  state.auctionBids = [];
  state.auctionTradeskill = false;
  elements.auctionItem.value = "";
  elements.rollResult.innerHTML = `
    <span>Ready</span>
    <strong>No roll yet</strong>
    <p>Select bidders and roll to pick a winner.</p>
  `;
  addActivity("Current auction cleared.", "auction");
  render();
});

elements.adminRolePlayer.addEventListener("change", () => {
  const player = state.players.find((candidate) => candidate.id === elements.adminRolePlayer.value);
  elements.adminRoleSelect.value = player?.accessRole || "member";
});

elements.memberAccountList.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-action='edit-account-character']");
  if (!button || !isAdmin()) return;
  const account = state.players.find((player) => player.id === button.dataset.id);
  if (!account) return;
  const character = getAccountLinkedCharacters(account)[0] || account;
  fillCharacterForm(character);
  switchView("account");
  elements.playerName.focus();
});

elements.adminAdjustPlayer.addEventListener("change", () => {
  const player = state.players.find((candidate) => candidate.id === elements.adminAdjustPlayer.value);
  elements.adminDkpValue.value = player ? getPlayerDkp(player) : 0;
});

elements.saveRole.addEventListener("click", () => {
  if (!isAdmin()) return;
  const player = state.players.find((candidate) => candidate.id === elements.adminRolePlayer.value);
  if (!player) return;
  player.accessRole = elements.adminRoleSelect.value;
  addActivity(`${player.name} assigned ${roleLabel(player.accessRole)} role.`, "admin");
  render();
});

elements.saveDkp.addEventListener("click", () => {
  if (!isAdmin()) return;
  const player = state.players.find((candidate) => candidate.id === elements.adminAdjustPlayer.value);
  if (!player) return;
  const dkp = setPlayerDkp(player, elements.adminDkpValue.value);
  addActivity(`${player.name} DKP pool set to ${dkp}.`, "admin");
  render();
});

elements.addDkp.addEventListener("click", () => {
  if (!isAdmin()) return;
  const player = state.players.find((candidate) => candidate.id === elements.adminAdjustPlayer.value);
  if (!player) return;
  const amount = Math.max(0, Number(elements.adminDkpValue.value) || 0);
  const before = getPlayerDkp(player);
  const dkp = addPlayerDkp(player, amount);
  addActivity(`${player.name} DKP pool increased by ${amount}, from ${before} to ${dkp}.`, "admin");
  render();
});

elements.addAdminAttendance.addEventListener("click", () => {
  if (!isAdmin()) return;
  const player = state.players.find((candidate) => candidate.id === elements.adminAdjustPlayer.value);
  if (!player) return;
  const label = elements.adminAttendanceLabel.value.trim() || "Admin attendance credit";
  if (awardAttendance(player, label, `admin:${Date.now()}`)) {
    addActivity(`${player.name} received administrator attendance credit.`, "admin");
  }
  render();
});

elements.wipeAllDkp.addEventListener("click", () => {
  if (!isAdmin()) return;
  if (!confirm("Wipe all DKP points from every character? Attendance, roster data, and auction history will remain.")) return;

  state.players.forEach((player) => {
    player.dkp = 0;
  });
  state.auctionBids = [];
  addActivity("All DKP points were wiped by an administrator.", "admin");
  render();
});

elements.resetAllAttendance.addEventListener("click", () => {
  if (!isAdmin()) return;
  if (!confirm("Reset all attendance history for every character? DKP points, roster data, and auction history will remain.")) return;

  state.players.forEach((player) => {
    player.attendance = [];
  });
  addActivity("All attendance records were reset by an administrator.", "admin");
  render();
});

elements.resetRoster.addEventListener("click", () => {
  if (!isAdmin()) return;
  if (!confirm("Reset the roster and delete all character records? Current auction bids will be cleared. The active administrator account will be kept so you can continue managing the site.")) return;

  const activeAdmin = getActivePlayer();
  addActivity("The roster was reset by an administrator.", "admin");
  state.players = activeAdmin
    ? [{
        ...activeAdmin,
        className: activeAdmin.className || "",
        level: activeAdmin.level || "",
        dkp: 0,
        attendance: [],
        isAlt: false,
        mainId: "",
        accessRole: "administrator"
      }]
    : [];
  state.auctionBids = [];
  render();
});

elements.auctionForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!isAdmin()) {
    alert("Only administrators can run auctions.");
    return;
  }
  runAuctionRoll();
  render();
});

function findPlayerByName(name) {
  return state.players.find((player) => player.name.toLowerCase() === name.trim().toLowerCase());
}

function processDiscordCommand(rawLine) {
  const line = rawLine.replace(/^\[[^\]]+\]\s*/, "").replace(/^.*?:\s*(?=!)/, "").trim();
  if (!line.startsWith("!")) return null;
  const [command, ...parts] = line.slice(1).split(/\s+/);
  const value = parts.join(" ").trim();

  if (command === "bid") {
    const player = findPlayerByName(value);
    if (!player) return `!bid ${value}: player not found.`;
    if (!state.auctionOpen) return `!bid ${player.name}: rejected, bids are closed.`;
    if (getPlayerDkp(player) < 1) return `!bid ${player.name}: rejected, needs at least 1 DKP.`;
    if (state.auctionTradeskill && hasTradeskillWinToday(player)) return `!bid ${player.name}: rejected, already won a Tradeskill Item today.`;
    if (!state.auctionBids.includes(player.id)) state.auctionBids.push(player.id);
    return `!bid ${player.name}: accepted with ${getPlayerDkp(player)} DKP.`;
  }

  if (command === "unbid") {
    const player = findPlayerByName(value);
    if (!player) return `!unbid ${value}: player not found.`;
    state.auctionBids = state.auctionBids.filter((id) => id !== player.id);
    return `!unbid ${player.name}: removed.`;
  }

  if (command === "bidders") {
    const bidders = getSelectedBidders();
    return bidders.length
      ? `Bidders: ${bidders.map((player) => `${player.name} (${getPlayerDkp(player)} DKP)`).join(", ")}.`
      : "Bidders: none.";
  }

  if (command === "roll") {
    return runAuctionRoll(value).message;
  }

  if (command === "clearbids") {
    state.auctionBids = [];
    elements.auctionItem.value = "";
    state.auctionTradeskill = false;
    return "Current auction cleared.";
  }

  return `Unknown command: !${command}.`;
}

elements.runDiscordCommands.addEventListener("click", () => {
  if (!isAdmin()) return;
  const results = elements.discordCommands.value
    .split(/\r?\n/)
    .map(processDiscordCommand)
    .filter(Boolean);
  elements.discordCommandResults.innerHTML = results.length
    ? results.map((result) => `<div class="discord-result">${escapeHtml(result)}</div>`).join("")
    : "<div class=\"discord-result\">No commands found.</div>";
  render();
});

elements.clearAuctions.addEventListener("click", () => {
  if (!isAdmin()) return;
  if (!state.auctions.length) return;
  if (confirm("Clear all auction history?")) {
    state.auctions = [];
    addActivity("Auction history cleared.", "auction");
    render();
  }
});

elements.clearActivity.addEventListener("click", () => {
  if (!isAdmin()) return;
  if (!state.activity.length) return;
  if (confirm("Clear all recent activity?")) {
    state.activity = [];
    render();
  }
});

elements.logFiles.addEventListener("change", () => {
  selectedLogFiles = [...elements.logFiles.files];
  elements.logSummary.textContent = `${selectedLogFiles.length} file${selectedLogFiles.length === 1 ? "" : "s"} selected`;
});

elements.processLogs.addEventListener("click", async () => {
  if (!isAdmin()) {
    alert("Only administrators can import logs and award attendance.");
    return;
  }
  if (!selectedLogFiles.length) {
    elements.logResults.replaceChildren(emptyState());
    elements.logSummary.textContent = "Choose one or more log files first";
    return;
  }

  const award = elements.awardFromLogs.checked;
  const label = elements.attendanceLabel.value.trim() || "Imported raid log";
  let createdPlayers = 0;
  let attendanceAdded = 0;
  const resultRows = [];

  for (const file of selectedLogFiles) {
    const text = await file.text();
    const parsed = parseEverQuestLog(text);
    const beforeCount = state.players.length;
    const entries = parsed.rosterEntries.length
      ? parsed.rosterEntries
      : parsed.names.map((name) => ({ name, level: "", className: "", attended: true }));

    entries.forEach((entry) => {
      const existing = state.players.find((candidate) => candidate.name.toLowerCase() === entry.name.toLowerCase());
      const player = upsertPlayer({
        name: entry.name,
        dkp: existing ? getPlayerDkp(existing) : 0,
        className: entry.className || existing?.className || "",
        level: entry.level || existing?.level || ""
      });
      if (award && entry.attended && awardAttendance(player, label, `log:${file.name}:${file.lastModified}`)) {
        attendanceAdded += 1;
      }
    });
    createdPlayers += state.players.length - beforeCount;
    resultRows.push({ file: file.name, names: parsed.names, rosterEntries: parsed.rosterEntries, lootLines: parsed.lootLines });
  }

  addActivity(`Imported ${selectedLogFiles.length} log file${selectedLogFiles.length === 1 ? "" : "s"} and credited ${attendanceAdded} attendance record${attendanceAdded === 1 ? "" : "s"}.`, "log");
  elements.logSummary.textContent = `${createdPlayers} new player${createdPlayers === 1 ? "" : "s"} - ${attendanceAdded} attendance credit${attendanceAdded === 1 ? "" : "s"}`;
  renderLogResults(resultRows);
  render();
});

function renderLogResults(rows) {
  elements.logResults.replaceChildren();
  rows.forEach((row) => {
    const item = document.createElement("div");
    item.className = "log-item";
    const attendedCount = row.rosterEntries?.filter((entry) => entry.attended).length || 0;
    const rosterSummary = row.rosterEntries?.length
      ? `<small>Raid roster rows: ${row.rosterEntries.length}; attendance marked Yes: ${attendedCount}</small>`
      : "";
    const loot = row.lootLines.length
      ? `<small>Loot lines found: ${row.lootLines.length}</small><small>${row.lootLines.map(escapeHtml).join("<br>")}</small>`
      : "<small>No loot lines found</small>";
    item.innerHTML = `
      <strong>${escapeHtml(row.file)}</strong>
      <small>${row.names.length ? row.names.map(escapeHtml).join(", ") : "No raid participants detected"}</small>
      ${rosterSummary}
      ${loot}
    `;
    elements.logResults.append(item);
  });
}

elements.saveSettings.addEventListener("click", () => {
  if (!isAdmin()) return;
  state.settings.maxDkp = Math.max(1, Number(elements.maxDkp.value) || 20);
  state.settings.attendanceAward = Math.max(0, Number(elements.attendanceAward.value) || 0);
  state.settings.decayMonths = Math.max(1, Number(elements.decayMonths.value) || 3);
  state.settings.calendarUrl = elements.calendarUrl.value.trim();
  state.settings.lastDecayCheck = "";
  state.players.filter((player) => !player.isAlt).forEach((player) => {
    setPlayerDkp(player, getPlayerDkp(player));
  });
  runDkpDecay(true);
  addActivity(`Rules updated: max DKP ${state.settings.maxDkp}, attendance award ${state.settings.attendanceAward}, inactivity reset ${state.settings.decayMonths} months.`, "settings");
  render();
});

elements.resetData.addEventListener("click", () => {
  if (!isAdmin()) return;
  if (confirm("Reset all roster, auction, and attendance data?")) {
    localStorage.removeItem(STORE_KEY);
    state = normalizeState({ settings: { maxDkp: 20, attendanceAward: 1, decayMonths: 3, lastDecayCheck: "", theme: state.settings.theme || "night", calendarUrl: state.settings.calendarUrl || "" }, players: [], auctions: [], auctionBids: [], auctionOpen: true, auctionTradeskill: false, adminMessages: [], activity: [] });
    addActivity("Ledger reset.", "settings");
    render();
  }
});

elements.exportData.addEventListener("click", () => {
  if (!isAdmin()) return;
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = `eq-dkp-ledger-${new Date().toISOString().slice(0, 10)}.json`;
  link.click();
  URL.revokeObjectURL(link.href);
});

elements.importData.addEventListener("change", async () => {
  if (!isAdmin()) return;
  const file = elements.importData.files[0];
  if (!file) return;
  try {
    state = normalizeState(JSON.parse(await file.text()));
    addActivity(`Imported ledger backup ${file.name}.`, "settings");
    render();
  } catch {
    alert("That file was not a valid Council of Bertox DKP Ledger export.");
  } finally {
    elements.importData.value = "";
  }
});

switchView(location.hash.replace("#", "") || "dashboard");
render();
