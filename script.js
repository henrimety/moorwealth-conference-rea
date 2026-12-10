(() => {
  const header = document.querySelector(".site-header");
  const navToggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("site-nav");

  const setNav = (open) => {
    if (!nav || !navToggle) return;
    nav.classList.toggle("is-open", open);
    navToggle.setAttribute("aria-expanded", String(open));
    const label = navToggle.querySelector(".sr-only");
    if (label) label.textContent = open ? "Close menu" : "Open menu";
  };

  if (navToggle && nav) {
    navToggle.addEventListener("click", () => {
      setNav(navToggle.getAttribute("aria-expanded") !== "true");
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setNav(false));
    });

    document.addEventListener("click", (event) => {
      if (nav.classList.contains("is-open") && !header.contains(event.target)) {
        setNav(false);
      }
    });

    const desktop = window.matchMedia("(min-width: 861px)");
    desktop.addEventListener("change", (event) => {
      if (event.matches) setNav(false);
    });
  }

  const authTabs = document.querySelectorAll(".auth-tab");
  if (authTabs.length) {
    authTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        authTabs.forEach((other) => {
          const selected = other === tab;
          other.setAttribute("aria-selected", String(selected));
          other.tabIndex = selected ? 0 : -1;
        });
        document.querySelectorAll('[role="tabpanel"]').forEach((panel) => {
          panel.hidden = panel.id !== tab.getAttribute("aria-controls");
        });
      });
    });
  }

  const countdown = document.getElementById("countdown");
  if (countdown) {
    const target = new Date("2027-01-15T00:00:00");
    const days = document.getElementById("cd-days");
    const hours = document.getElementById("cd-hours");
    const minutes = document.getElementById("cd-minutes");
    const seconds = document.getElementById("cd-seconds");
    const pad = (value) => String(value).padStart(2, "0");

    const updateCountdown = () => {
      const diff = target.getTime() - Date.now();
      if (diff <= 0) {
        if (days) days.textContent = "00";
        if (hours) hours.textContent = "00";
        if (minutes) minutes.textContent = "00";
        if (seconds) seconds.textContent = "00";
        return;
      }

      const totalSeconds = Math.floor(diff / 1000);
      if (days) days.textContent = String(Math.floor(totalSeconds / 86400)).padStart(3, "0");
      if (hours) hours.textContent = pad(Math.floor((totalSeconds % 86400) / 3600));
      if (minutes) minutes.textContent = pad(Math.floor((totalSeconds % 3600) / 60));
      if (seconds) seconds.textContent = pad(totalSeconds % 60);
    };

    updateCountdown();
    window.setInterval(updateCountdown, 1000);
  }

  const filterButtons = document.querySelectorAll(".filter-button");
  const sponsorCards = document.querySelectorAll(".sponsor-card");
  const filterStatus = document.getElementById("filter-status");
  if (filterButtons.length && sponsorCards.length) {
    const applyFilter = (filter) => {
      let visible = 0;
      sponsorCards.forEach((card) => {
        const locations = (card.dataset.location || "").split(/\s+/);
        const show = filter === "all" || locations.includes(filter);
        card.hidden = !show;
        if (show) visible += 1;
      });

      if (filterStatus) {
        filterStatus.textContent = filter === "all"
          ? `Showing all ${sponsorCards.length} 2026 seminar sponsors.`
          : `Showing ${visible} 2026 seminar sponsor${visible === 1 ? "" : "s"}.`;
      }
    };

    filterButtons.forEach((button) => {
      button.addEventListener("click", () => {
        filterButtons.forEach((other) => other.setAttribute("aria-pressed", String(other === button)));
        applyFilter(button.dataset.filter || "all");
      });
    });

    applyFilter("all");
  }

  const tierCards = document.querySelectorAll(".price-card[data-tier]");
  const tierSummary = document.getElementById("tier-summary");
  if (tierCards.length) {
    const selectTier = (card) => {
      tierCards.forEach((other) => {
        const selected = other === card;
        other.classList.toggle("is-selected", selected);
        other.setAttribute("aria-pressed", String(selected));
      });
      if (tierSummary) {
        tierSummary.textContent = `Selected tier: ${card.dataset.tier}. The live booking page handles registration.`;
      }
    };

    tierCards.forEach((card) => {
      card.addEventListener("click", () => selectTier(card));
      card.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          selectTier(card);
        }
      });
    });
  }

  const buyButtons = document.querySelectorAll(".buy-button[data-tier]");
  const sponsorshipSummary = document.getElementById("sponsorship-summary");
  if (buyButtons.length) {
    buyButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const card = button.closest(".price-card");
        buyButtons.forEach((other) => {
          const selected = other === button;
          other.classList.toggle("is-selected", selected);
          other.setAttribute("aria-pressed", String(selected));
        });
        if (card) {
          document.querySelectorAll(".price-card").forEach((otherCard) => {
            otherCard.classList.toggle("is-selected", otherCard === card);
          });
        }
        if (sponsorshipSummary) {
          sponsorshipSummary.textContent = `Selected: ${button.dataset.tier}. The live purchase is handled by Moor Wealth's secure checkout.`;
        }
      });
    });
  }

  const statusButton = document.getElementById("status-check");
  const statusResult = document.getElementById("status-result");
  if (statusButton && statusResult) {
    statusButton.addEventListener("click", () => {
      statusResult.hidden = false;
      statusResult.textContent = "Prototype ready: this member-area preview is connected, but no account is associated with this browser. Use the live Moor Wealth portal for secure sign-in.";
      statusButton.textContent = "Status checked";
      statusButton.disabled = true;
    });
  }

  const launcher = document.getElementById("chat-launcher");
  const panel = document.getElementById("chat-panel");
  const closeBtn = document.getElementById("chat-close");
  const clearBtn = document.getElementById("chat-clear");
  const form = document.getElementById("chat-form");
  const input = document.getElementById("chat-input");
  const log = document.getElementById("chat-log");
  const quickButtons = document.querySelectorAll(".chat-quick button");

  if (!launcher || !panel || !form || !input || !log) return;

  const GREETING =
    "Hello. I am the Moor Wealth assistant. Ask me about the 2027 dates, pricing, who the conference is for, what to expect, or registration.";

  let busy = false;

  const scrollToBottom = () => {
    log.scrollTop = log.scrollHeight;
  };

  const addMessage = (text, isUser) => {
    const wrapper = document.createElement("div");
    wrapper.className = isUser ? "chat-bubble chat-user" : "chat-bubble chat-bot";
    const message = document.createElement("p");
    message.textContent = text;
    wrapper.appendChild(message);
    log.appendChild(wrapper);
    scrollToBottom();
    return wrapper;
  };

  const showTyping = () => {
    const typing = document.createElement("div");
    typing.className = "chat-typing";
    typing.setAttribute("aria-label", "Assistant is typing");
    [0, 1, 2].forEach(() => {
      const dot = document.createElement("span");
      typing.appendChild(dot);
    });
    log.appendChild(typing);
    scrollToBottom();
    return typing;
  };

  const getReply = (text) => {
    const q = text.toLowerCase();

    if (/(bye|goodbye|good night)/.test(q)) {
      return "Goodbye. We hope to see you in January 2027.";
    }

    if (/(thank|thanks)/.test(q)) {
      return "You are welcome. Is there anything else about the 2027 conference I can help with?";
    }

    if (/(where|location|venue)/.test(q)) {
      return "The 2027 venue has not been announced. The 2026 seminar sponsors are listed in the Sponsors section of this site.";
    }

    if (/(2026[^.]{0,120}(sponsor|seminar)|(sponsor|seminar)[^.]{0,120}2026)/.test(q)) {
      return "The 2026 seminar sponsors are TDIP (Lagrange, GA), GG Granville Enterprises (Columbus, GA), McConnell Jones (Texas / Georgia / North Carolina / Washington DC), Davenport Worldwide (Atlanta, GA), Intelus (Birmingham, AL), State Farm (Columbus, GA), Supreme Service Co (Columbus, GA), River City Sports & Spine (Columbus, GA), Midtown Surgery (Columbus, GA), and National (Columbus, GA).";
    }

    if (/(member area|member portal|sign in|log in|account)/.test(q)) {
      return "The member area is an entry point for the 2027 conference. This prototype shows sign-up and log-in options; secure authentication and any account data remain with Moor Wealth's live portal.";
    }

    if (/(who|for whom|audience|attend|participants?)/.test(q)) {
      return "It is designed for men who want to strengthen their financial foundation, including the employed, entrepreneur, investor, business owner, heir, and student.";
    }

    if (/(what happens|agenda|schedule|seminar|case study|format|expect)/.test(q)) {
      return "Expect seminars, real-life small-group case studies, networking, and practical tools. A full agenda will be published as it is finalized.";
    }

    if (/(early bird|regular|late tier|\$|price|cost|fee|pricing|tier|tiers|how much|amount)/.test(q)) {
      return "Early Bird is $750 through October 31, 2026; Regular is $875 through December 15, 2026; Late is $990 from December 16, 2026 through January 8, 2027. The live booking page sets the tier available on your booking date.";
    }

    if (/(register|registration|ticket|tickets)/.test(q)) {
      return "Registration is handled on the event's secure booking page. Use the Register button or the link on the registration page to open it.";
    }

    if (/(gold|silver|bronze|tier|tiers|package|\$6,000|\$4,000|\$2,500|sponsorship level|sponsorship package)/.test(q)) {
      return "Gold is $6,000, Silver is $4,000, and Bronze is $2,500, each valid for 12 months. The live purchase is handled by Moor Wealth's secure checkout; the package PDF has the full details.";
    }

    if (/(sponsor|sponsorship|partner|partnership)/.test(q)) {
      return "The 2026 seminar sponsors are TDIP, GG Granville Enterprises, McConnell Jones, Davenport Worldwide, Intelus, State Farm, Supreme Service Co, River City Sports & Spine, Midtown Surgery, and National. Sponsorship opportunities are listed on the sponsorship page.";
    }

    if (/(date|when|january|15|16|2027)/.test(q)) {
      return "The 2027 Moor Wealth Men's Conference is Friday, January 15 through Saturday, January 16, 2027.";
    }

    if (/(men|women|female)/.test(q)) {
      return "The current event is the Moor Wealth Men's Conference, so it is designed for men.";
    }

    if (/(contact|human|person|help|support)/.test(q)) {
      return "For questions that need a person, use the main event page or the registration page to reach the organizers. I can help with dates, audience, format, sponsors, or sponsorship.";
    }

    if (/(website|site|link|url)/.test(q)) {
      return "You can use the header and footer links to visit the registration page, the member area, or the sponsorship page.";
    }

    return "That is outside what I can confirm here. I can help with the 2027 dates, who the conference is for, what to expect, registration, or sponsorship.";
  };

  const sendMessage = (text) => {
    const clean = text.trim();
    if (!clean || busy) return;

    busy = true;
    input.value = "";
    addMessage(clean, true);

    const typing = showTyping();

    window.setTimeout(() => {
      typing.remove();
      addMessage(getReply(clean), false);
      busy = false;
      input.focus();
    }, 500);
  };

  const openChat = () => {
    panel.hidden = false;
    launcher.setAttribute("aria-expanded", "true");
    if (nav && nav.classList.contains("is-open")) setNav(false);
    scrollToBottom();
    input.focus();
  };

  const closeChat = () => {
    panel.hidden = true;
    launcher.setAttribute("aria-expanded", "false");
    launcher.focus();
  };

  launcher.addEventListener("click", () => {
    if (panel.hidden) openChat();
    else closeChat();
  });

  closeBtn.addEventListener("click", closeChat);

  clearBtn.addEventListener("click", () => {
    if (busy) return;
    log.replaceChildren();
    addMessage(GREETING, false);
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    sendMessage(input.value);
  });

  quickButtons.forEach((button) => {
    button.addEventListener("click", () => {
      sendMessage(button.dataset.question || "");
    });
  });

  panel.addEventListener("keydown", (event) => {
    if (event.key !== "Tab") return;

    const focusable = Array.from(
      panel.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')
    ).filter((element) => !element.disabled && element.offsetParent !== null);

    if (!focusable.length) return;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    if (!panel.hidden) {
      closeChat();
    } else if (nav && nav.classList.contains("is-open")) {
      setNav(false);
    }
  });

  addMessage(GREETING, false);
})();