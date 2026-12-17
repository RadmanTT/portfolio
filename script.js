const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav-links");

if (menuButton && nav) {
  menuButton.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });

  document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open menu");
    });
  });
}

const revealElements = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealElements.forEach(el => observer.observe(el));
  document.documentElement.classList.add("js-reveal");
} else {
  revealElements.forEach(el => el.classList.add("visible"));
}

const projectData = {
  cloud: {
    kicker: "Cloud Infrastructure",
    title: "Multi-zone cloud deployment",
    summary: "A team cloud-computing project using AWS and Google Cloud concepts to deploy virtual machines, secure access, and route traffic across zones.",
    built: "Virtual machines, SSH access, IAM permissions, firewall rules, instance grouping, health checks, and load-balancing configuration.",
    focus: "Cloud networking, access control, availability, troubleshooting, and team coordination.",
    challenge: "Resolving connectivity and health-check failures caused by firewall configuration, missing network tags, and cross-zone setup details.",
    takeaway: "Cloud systems depend on precise alignment between identity, network rules, service health, and deployment architecture."
  },
  python: {
    kicker: "Python & Analytics",
    title: "Library catalog data analysis",
    summary: "An object-oriented Python analysis project built in Google Colab using Pandas and Matplotlib.",
    built: "A structured analysis workflow with data preparation, class-based organization, trend exploration, and multiple visualizations.",
    focus: "Python, OOP, Pandas, data cleaning, visualization, and communicating findings.",
    challenge: "Organizing the dataset and selecting visualizations that accurately represented patterns without adding noise.",
    takeaway: "Strong analysis requires both correct code and clear explanation of what the data actually supports."
  },
  sql: {
    kicker: "Database Design",
    title: "Relational schema and advanced SQL",
    summary: "A database project centered on relational design, normalization, ER diagrams, and PostgreSQL querying.",
    built: "Normalized tables, keys and constraints, ER diagrams, and queries using joins, filters, grouping, aggregates, and subqueries.",
    focus: "PostgreSQL, pgAdmin, relational modeling, integrity, and analytical querying.",
    challenge: "Designing relationships that reduced redundancy while still supporting realistic reporting and business questions.",
    takeaway: "Good database design makes later analysis, security, and application development significantly more reliable."
  },
  siem: {
    kicker: "Security Strategy",
    title: "SIEM platform evaluation",
    summary: "A comparative evaluation of security platforms for a growing security operations environment.",
    built: "A structured comparison covering pricing, scalability, visibility, detection capabilities, operational fit, and implementation considerations.",
    focus: "SIEM/MDR strategy, vendor research, SOC requirements, and decision support.",
    challenge: "Comparing products fairly when feature packaging, pricing structures, and deployment models differ significantly.",
    takeaway: "The strongest platform is not automatically the most expensive one; fit depends on staffing, environment, workflow, and risk priorities."
  }
};

const modal = document.getElementById("project-modal");
const modalCloseButton = modal?.querySelector(".modal-close");
const fields = {
  kicker: document.getElementById("modal-kicker"),
  title: document.getElementById("modal-title"),
  summary: document.getElementById("modal-summary"),
  built: document.getElementById("modal-built"),
  focus: document.getElementById("modal-focus"),
  challenge: document.getElementById("modal-challenge"),
  takeaway: document.getElementById("modal-takeaway")
};

let modalOpener = null;
let recruiterOpener = null;

function syncBodyScroll() {
  const overlayOpen = modal?.classList.contains("open") || recruiterPanel?.classList.contains("open");
  document.body.classList.toggle("overlay-open", Boolean(overlayOpen));
  document.querySelectorAll("header, main, footer, .skip-link").forEach(el => { el.inert = Boolean(overlayOpen); });
}

document.querySelectorAll(".project-open").forEach(button => {
  button.addEventListener("click", () => {
    const data = projectData[button.dataset.project];
    if (!data || !modal) return;

    Object.keys(fields).forEach(key => {
      if (fields[key]) fields[key].textContent = data[key];
    });

    modalOpener = button;
    modal.hidden = false;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    syncBodyScroll();
    modalCloseButton?.focus();
  });
});

document.querySelectorAll("[data-close-modal]").forEach(el => el.addEventListener("click", closeModal));

function closeModal() {
  if (!modal?.classList.contains("open")) return;
  modal.classList.remove("open");
  modal.hidden = true;
  modal.setAttribute("aria-hidden", "true");
  syncBodyScroll();
  modalOpener?.focus();
  modalOpener = null;
}

const recruiterPanel = document.querySelector(".recruiter-panel");
const panelBackdrop = document.querySelector(".panel-backdrop");
const panelCloseButton = document.querySelector(".panel-close");

document.querySelectorAll(".recruiter-open").forEach(button => button.addEventListener("click", () => {
  if (!recruiterPanel || !panelBackdrop) return;
  recruiterOpener = button;
  recruiterPanel.hidden = false;
  panelBackdrop.hidden = false;
  recruiterPanel.classList.add("open");
  panelBackdrop.classList.add("open");
  recruiterPanel.setAttribute("aria-hidden", "false");
  syncBodyScroll();
  panelCloseButton?.focus();
}));

function closePanel() {
  if (!recruiterPanel?.classList.contains("open")) return;
  recruiterPanel.classList.remove("open");
  panelBackdrop?.classList.remove("open");
  recruiterPanel.hidden = true;
  if (panelBackdrop) panelBackdrop.hidden = true;
  recruiterPanel.setAttribute("aria-hidden", "true");
  syncBodyScroll();
  recruiterOpener?.focus();
  recruiterOpener = null;
}

panelCloseButton?.addEventListener("click", closePanel);
panelBackdrop?.addEventListener("click", closePanel);

const themeButton = document.querySelector(".theme-toggle");
let savedTheme = null;
try {
  savedTheme = localStorage.getItem("portfolio-theme");
} catch (_) {}

if (savedTheme === "light" || (!savedTheme && window.matchMedia("(prefers-color-scheme: light)").matches)) document.documentElement.classList.add("light");

function syncThemeButton() {
  if (!themeButton) return;
  const isLight = document.documentElement.classList.contains("light");
  themeButton.setAttribute("aria-pressed", String(isLight));
  themeButton.setAttribute("aria-label", isLight ? "Switch to dark theme" : "Switch to light theme");
}
syncThemeButton();

themeButton?.addEventListener("click", () => {
  document.documentElement.classList.toggle("light");
  syncThemeButton();
  try {
    localStorage.setItem("portfolio-theme", document.documentElement.classList.contains("light") ? "light" : "dark");
  } catch (_) {}
});

document.addEventListener("keydown", event => {
  const activeDialog = modal?.classList.contains("open") ? modal : recruiterPanel?.classList.contains("open") ? recruiterPanel : null;
  if (event.key === "Tab" && activeDialog) {
    const items = [...activeDialog.querySelectorAll('a[href], button:not([disabled]), [tabindex="0"]')].filter(el => el.getClientRects().length);
    const first = items[0], last = items[items.length - 1];
    if (first && last && (event.shiftKey ? document.activeElement === first || !activeDialog.contains(document.activeElement) : document.activeElement === last || !activeDialog.contains(document.activeElement))) {
      event.preventDefault(); (event.shiftKey ? last : first).focus();
    }
  }
  if (event.key !== "Escape") return;
  if (modal?.classList.contains("open")) closeModal();
  else if (recruiterPanel?.classList.contains("open")) closePanel();
  else if (nav?.classList.contains("open")) { nav.classList.remove("open"); menuButton?.setAttribute("aria-expanded", "false"); menuButton?.setAttribute("aria-label", "Open menu"); menuButton?.focus(); }
});

document.querySelectorAll(".investigation-toggle").forEach(button => {
  button.addEventListener("click", () => {
    const details = button.nextElementSibling;
    if (!details) return;
    const expanded = button.getAttribute("aria-expanded") === "true";
    button.setAttribute("aria-expanded", String(!expanded));
    details.hidden = expanded;
  });
});

/* V7: decorative local canvas, scroll progress and section navigation. */
(() => {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const canvas = document.querySelector(".cyber-network");
  const progress = document.querySelector(".cyber-progress");
  const links = [...document.querySelectorAll('.nav-links a[href^="#"]')];
  const sections = links.map(a => document.getElementById(a.hash.slice(1))).filter(Boolean);
  let queued = false;
  function updateScroll(){
    queued = false;
    const range = document.documentElement.scrollHeight - innerHeight;
    if(progress) progress.style.transform = "scaleX(" + (range > 0 ? Math.min(1,Math.max(0,scrollY/range)) : 0) + ")";
    let active = "";
    for(const section of sections) if(section.getBoundingClientRect().top <= 150) active = section.id;
    links.forEach(a => {if(a.hash === "#" + active) a.setAttribute("aria-current","location");else a.removeAttribute("aria-current");});
  }
  addEventListener("scroll",()=>{if(!queued){queued=true;requestAnimationFrame(updateScroll);}}, {passive:true});
  addEventListener("resize",updateScroll);updateScroll();
  if(matchMedia("(hover:hover) and (pointer:fine)").matches && !reduced.matches){
    document.querySelectorAll(".investigation-card,.skill-card,.project-card,.metrics article,.education-card").forEach(card=>{
      card.classList.add("cyber-card");
      card.addEventListener("pointermove",e=>{const r=card.getBoundingClientRect();card.style.setProperty("--mx",(e.clientX-r.left)+"px");card.style.setProperty("--my",(e.clientY-r.top)+"px");},{passive:true});
    });
  }
  if(!canvas || reduced.matches) return;
  const ctx=canvas.getContext("2d");if(!ctx)return;
  let w=0,h=0,nodes=[],raf=0,visible=true,previous=0;
  const pointer={x:-1000,y:-1000};
  function resize(){
    const rect=canvas.getBoundingClientRect();if(!rect.width||!rect.height)return;
    w=rect.width;h=rect.height;const d=Math.min(devicePixelRatio||1,1.5);
    canvas.width=Math.round(w*d);canvas.height=Math.round(h*d);ctx.setTransform(d,0,0,d,0,0);
    nodes=Array.from({length:w<700?24:48},()=>({x:Math.random()*w,y:Math.random()*h,vx:(Math.random()-.5)*.3,vy:(Math.random()-.5)*.3}));
  }
  function frame(now){
    raf=0;if(!visible||document.hidden||reduced.matches)return;
    const dt=Math.min(2,(now-previous)/16.67||1);previous=now;
    ctx.clearRect(0,0,w,h);
    for(let i=0;i<nodes.length;i++){
      const p=nodes[i];p.x+=p.vx*dt;p.y+=p.vy*dt;
      if(p.x<0||p.x>w)p.vx*=-1;if(p.y<0||p.y>h)p.vy*=-1;
      for(let j=i+1;j<nodes.length;j++){
        const q=nodes[j],d=Math.hypot(p.x-q.x,p.y-q.y);
        if(d<145){ctx.strokeStyle="rgba(99,215,255,"+(.25*(1-d/145))+")";ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);ctx.stroke();}
      }
      const d=Math.hypot(p.x-pointer.x,p.y-pointer.y);
      if(d<170){ctx.strokeStyle="rgba(127,140,255,"+(.55*(1-d/170))+")";ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(pointer.x,pointer.y);ctx.stroke();}
      ctx.fillStyle="rgba(99,215,255,.65)";ctx.beginPath();ctx.arc(p.x,p.y,1.6,0,Math.PI*2);ctx.fill();
    }
    raf=requestAnimationFrame(frame);
  }
  function sync(){if(visible&&!document.hidden&&!reduced.matches){if(!raf){previous=performance.now();raf=requestAnimationFrame(frame);}}else if(raf){cancelAnimationFrame(raf);raf=0;}}
  canvas.parentElement.addEventListener("pointermove",e=>{const r=canvas.getBoundingClientRect();pointer.x=e.clientX-r.left;pointer.y=e.clientY-r.top;},{passive:true});
  canvas.parentElement.addEventListener("pointerleave",()=>{pointer.x=pointer.y=-1000;});
  if("ResizeObserver" in window)new ResizeObserver(resize).observe(canvas);else addEventListener("resize",resize);
  if("IntersectionObserver" in window)new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;sync();}).observe(canvas);
  document.addEventListener("visibilitychange",sync);reduced.addEventListener?.("change",()=>{resize();sync();});resize();sync();
})();
