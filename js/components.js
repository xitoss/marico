/**
 * SHARED COMPONENTS
 * Each function fills a placeholder such as <div data-component="timeline">.
 * Options are passed as data attributes on the placeholder.
 */
import { MARICO_DATA as D } from "./key_data.js";
import { icon } from "./icons.js";

export const NAV = [
    { label: "Home", href: "index.html" },
    { label: "Corporate", href: "corporate.html" },
    { label: "Local Trade", href: "local-trade.html" },
    { label: "International Trade", href: "international-trade.html" },
    { label: "Consultancy", href: "consultancy.html" },
    { label: "Cleaning & Service Work", href: "service-cleaning.html" },
    { label: "Contact Us", href: "contact.html" }
];

const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const small = (src) => src.replace(/\.webp$/, "-sm.webp");
const currentPage = () => document.body.dataset.page || "";

/* ---------- Links built from key_data.js ---------- */

export const links = {
    tel: (v = D.contact.telephone) => v ? `tel:${v.replace(/[^+\d]/g, "")}` : "",
    email: (v = D.contact.email) => v ? `mailto:${v}` : "",
    whatsapp: (text = D.contact.whatsappGreeting) => D.contact.whatsapp
        ? `https://wa.me/${D.contact.whatsapp.replace(/\D/g, "")}${text ? `?text=${encodeURIComponent(text)}` : ""}` : "",
    website: () => D.contact.website ? `https://${D.contact.website.replace(/^https?:\/\//, "")}` : "",
    map: (address = D.addresses.business) => address.confirmed && address.value
        ? `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(address.mapQuery || address.value)}` : ""
};

/** Text to publish for an address. Unconfirmed addresses never show a full address. */
function addressHTML(a) {
    if (a.confirmed && a.value) return esc(a.value);
    return [a.publicArea, a.pendingNote].filter(Boolean).map((t, i, all) =>
        i === all.length - 1 && all.length > 1 ? `<span class="note">${esc(t)}</span>` : esc(t)).join("<br>");
}

const list = (items) => `<ul class="ticks">${items.map((t) => `<li>${icon("check")}<span>${esc(t)}</span></li>`).join("")}</ul>`;
const arrowLink = (href, label) => `<a class="arrow-link" href="${esc(href)}">${esc(label)}${icon("arrow")}</a>`;

const flagOrIcon = (m) => m.flag
    ? `<img class="flag" src="${m.flag}" alt="" width="32" height="24">`
    : `<span class="flag flag-icon">${icon("globe")}</span>`;

/* ---------- Page furniture ---------- */

// Transparent emblem plus live text, so the logo works on light and dark surfaces.
function logo({ registration = false, lazy = false } = {}) {
    const { name, shortName, registrationNo } = D.company;
    const legal = name.startsWith(shortName) ? name.slice(shortName.length).trim() : name;
    return `<img src="${D.company.logo}" alt="" width="232" height="400"${lazy ? ' loading="lazy"' : ""}>
        <span class="logo-text" aria-hidden="true"><span class="logo-name">${esc(shortName)}</span><span class="logo-legal">${esc(legal)}</span>${registration ? `<span class="logo-reg">Reg. No. ${esc(registrationNo)}</span>` : ""}</span>`;
}

export function header(el) {
    const page = currentPage();
    el.className = "site-header";
    el.innerHTML = `
        <a class="skip-link" href="#main">Skip to content</a>
        <div class="container header-inner">
            <a class="brand logo" href="index.html" aria-label="${esc(D.company.name)}: home">
                ${logo({ registration: true })}
            </a>
            <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav">
                <span class="nav-toggle-open">${icon("menu")}</span><span class="nav-toggle-close">${icon("close")}</span>
                <span class="visually-hidden">Menu</span>
            </button>
            <nav id="site-nav" class="site-nav" aria-label="Main">
                <div class="site-nav-inner"><ul>
                    ${NAV.map((n) => `<li><a href="${n.href}"${n.href === page ? ' aria-current="page"' : ""}>${esc(n.label)}</a></li>`).join("")}
                </ul></div>
            </nav>
        </div>`;
}

/* PDF names in /resources. The deployment workflow writes index.json. Local
   preview servers have no index.json, so their folder listing is read instead. */
async function resourceFiles() {
    const isPdf = (name) => typeof name === "string" && /\.pdf$/i.test(name);
    const get = (url) => fetch(url, { cache: "no-cache" }).catch(() => ({ ok: false }));
    let names = [];
    const index = await get("resources/index.json");
    if (index.ok) names = await index.json();
    else if (/^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname)) {
        const listing = await get("resources/");
        if (listing.ok) {
            const doc = new DOMParser().parseFromString(await listing.text(), "text/html");
            names = [...doc.querySelectorAll("a[href]")].map((a) => decodeURIComponent(a.getAttribute("href").split(/[?#]/)[0].split(/[\\/]/).pop()));
        }
    }
    return [...new Set(names.filter(isPdf))].sort((a, b) => a.localeCompare(b, "en", { numeric: true }));
}

// company_profile.pdf -> Company Profile
const resourceTitle = (file) => file.replace(/\.pdf$/i, "").replace(/[_-]+/g, " ").trim().replace(/(^|\s)\S/g, (c) => c.toUpperCase());

async function fillResources(section) {
    const files = await resourceFiles();
    section.querySelector("ul").innerHTML = files.map((f) =>
        `<li><a href="resources/${esc(encodeURIComponent(f))}" type="application/pdf" target="_blank" rel="noopener">${esc(resourceTitle(f))}<span class="visually-hidden"> (PDF, opens in a new tab)</span></a></li>`).join("");
    section.hidden = !files.length;
}

export function footer(el) {
    const c = D.contact;
    const socials = Object.entries(D.socialLinks).filter(([, url]) => url);
    el.className = "site-footer";
    el.innerHTML = `
        <div class="container footer-grid">
            <div class="footer-brand">
                <a class="logo logo-dark" href="index.html" aria-label="${esc(D.company.name)}: home">${logo({ lazy: true })}</a>
                <p>${esc(D.company.summary)}</p>
                ${socials.length ? `<ul class="footer-social">${socials.map(([k, url]) => `<li><a href="${esc(url)}" rel="noopener" target="_blank">${esc(k)}</a></li>`).join("")}</ul>` : ""}
            </div>
            <nav aria-label="Footer">
                <h2>Pages</h2>
                <ul>${NAV.map((n) => `<li><a href="${n.href}">${esc(n.label)}</a></li>`).join("")}</ul>
            </nav>
            <nav class="footer-resources" aria-label="Resources" hidden>
                <h2>Resources</h2>
                <ul></ul>
            </nav>
            <div>
                <h2>Contact</h2>
                <ul>
                    ${c.telephone ? `<li><a href="${links.tel()}">${esc(c.telephone)}</a></li>` : ""}
                    ${c.whatsapp ? `<li><a href="${esc(links.whatsapp())}" target="_blank" rel="noopener">WhatsApp ${esc(c.whatsapp)}</a></li>` : ""}
                    ${c.email ? `<li><a href="${links.email()}">${esc(c.email)}</a></li>` : ""}
                    <li>${esc(c.businessHours)}</li>
                    <li>${addressHTML(D.addresses.business)}</li>
                </ul>
            </div>
        </div>
        <div class="container footer-base">
            <p>© ${new Date().getFullYear()} ${esc(D.company.name)}</p>
            <p>Registration no. ${esc(D.company.registrationNo)}</p>
        </div>`;
    fillResources(el.querySelector(".footer-resources")).catch((e) => console.warn("Resources list unavailable", e));
}

export function breadcrumbs(el) {
    el.innerHTML = `<nav class="breadcrumbs" aria-label="Breadcrumb"><ol><li><a href="index.html">Home</a></li><li aria-current="page">${esc(el.dataset.label)}</li></ol></nav>`;
}

export function cta(el) {
    const category = el.dataset.category || "";
    const href = `contact.html${category ? `?enquiry=${encodeURIComponent(category)}` : ""}#enquiry`;
    el.className = "cta";
    el.innerHTML = `
        <div class="container cta-inner">
            <div><h2>${esc(el.dataset.heading)}</h2><p>${esc(el.dataset.copy)}</p></div>
            <div class="button-row">
                <a class="button button-accent" href="${href}">${esc(el.dataset.button || "Send an enquiry")}</a>
                ${D.contact.telephone ? `<a class="button button-ghost" href="${links.tel()}">${icon("phone")}${esc(D.contact.telephone)}</a>` : ""}
            </div>
        </div>`;
}

/* ---------- Business pillars ---------- */

export function pillars(el) {
    el.classList.add("pillars");
    el.innerHTML = D.businessPillars.map((p) => `
        <article class="pillar pillar-${p.id}" data-reveal>
            <div class="pillar-media"><img src="${p.image}" srcset="${small(p.image)} 520w, ${p.image} 1000w" sizes="(max-width: 1000px) 92vw, 410px" alt="${esc(p.imageAlt)}" width="1000" height="667" loading="lazy"></div>
            <div class="pillar-body">
                <p class="msic">MSIC ${esc(p.msic)}</p>
                <h3>${esc(p.title)}</h3>
                <p>${esc(p.description)}</p>
                <div class="pillar-links">${p.links.map((l) => arrowLink(l.href, l.label)).join("")}</div>
            </div>
        </article>`).join("");
}

/** Short links to the pillars, used inside the home hero. */
export function pillarStrip(el) {
    el.className = "pillar-strip";
    el.innerHTML = `<ul class="container">${D.businessPillars.map((p) => `
        <li class="pillar-${p.id}"><a href="#pillar-sections"><strong>${esc(p.title)}</strong><span>MSIC ${esc(p.msic)}</span></a></li>`).join("")}</ul>`;
}

/** Tree diagram: company -> three pillars -> activities. */
export function capabilities(el) {
    el.className = "cap-tree";
    el.innerHTML = `
        <p class="cap-root" data-reveal>${esc(D.company.name)}</p>
        <ul class="cap-branches">${D.businessPillars.map((p) => `
            <li class="cap-branch pillar-${p.id}" data-reveal>
                <p class="cap-head">${icon(p.icon)}<span>${esc(p.title)}</span></p>
                <ul>${p.capabilities.map((c) => `<li>${esc(c)}</li>`).join("")}</ul>
            </li>`).join("")}</ul>`;
}

/** Heading strip on a service page: shows the MSIC code of its pillar. */
export function msicTag(el) {
    const p = D.businessPillars.find((x) => x.id === el.dataset.pillar);
    if (p) el.textContent = `MSIC ${p.msic}, ${p.title}`;
}

/* ---------- Corporate page ---------- */

export function companyInfo(el) {
    const c = D.company;
    const s = D.shareCapital;
    const rows = [
        ["Company name", esc(c.name)],
        ["Registration number", esc(c.registrationNo)],
        ["Incorporation date", esc(c.incorporationDate)],
        ["Company type", esc(c.companyType)],
        ["Country of incorporation", esc(c.country)],
        D.display.shareCapital ? ["Paid-up capital", `${esc(s.amount)}<span class="note">${esc(s.description)}</span>`] : null,
        ["Registered nature of business", D.businessPillars.map((p) => `${esc(p.title)}, MSIC ${esc(p.msic)}`).join("<br>")],
        [D.addresses.business.label, addressHTML(D.addresses.business)],
        [D.addresses.registered.label, addressHTML(D.addresses.registered)]
    ].filter((r) => r && r[1]);
    el.innerHTML = `<dl class="facts">${rows.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${v}</dd></div>`).join("")}</dl>`;
}

export function timeline(el) {
    el.innerHTML = `<ol class="timeline">${D.companyHistory.map((h) => `
        <li data-reveal><p class="timeline-date">${esc(h.date)}</p><h3>${esc(h.title)}</h3><p>${esc(h.text)}</p></li>`).join("")}</ol>`;
}

function personMeta(p) {
    const bits = [];
    if (p.appointed) bits.push(`Appointed ${esc(p.appointed)}`);
    if (p.shareholding && D.display.personnelShareholding) bits.push(`${esc(p.shareholding)} shareholder`);
    return bits.length ? `<p class="person-meta">${bits.join("<br>")}</p>` : "";
}
const personContact = (p) => p.email || p.tel ? `<p class="person-contact">
    ${p.email ? `<a href="${links.email(p.email)}">${icon("mail")}${esc(p.email)}</a>` : ""}
    ${p.tel ? `<a href="${links.tel(p.tel)}">${icon("phone")}${esc(p.tel)}</a>` : ""}</p>` : "";

export function personnel(el) {
    el.className = "people";
    el.innerHTML = D.employees.map((p) => {
        const photo = p.photo && D.display.personnelPhotos;
        const name = `<h3>${esc([p.honorific, p.name].filter(Boolean).join(" "))}</h3>
                <p class="person-role">${[p.position, p.secondaryPosition].filter(Boolean).map(esc).join("<br>")}</p>`;
        const details = `
                ${p.description ? `<p>${esc(p.description)}</p>` : ""}
                ${p.focus.length ? `<p class="person-focus-label">Leadership focus</p>${list(p.focus)}` : ""}
                ${personMeta(p)}
                ${personContact(p)}`;
        const initials = `<span class="person-avatar person-initials" aria-hidden="true">${esc(p.initials)}</span>`;
        // Featured people get a large portrait; everyone else a fixed-size round avatar.
        if (p.featured) return `
        <article class="person person-featured${photo ? " has-photo" : ""}" data-reveal>
            ${photo ? `<img class="person-photo" src="${p.photo}" alt="Portrait of ${esc(p.name)}" width="800" height="920" loading="lazy">` : ""}
            <div class="person-body">
                ${photo ? "" : initials}
                ${name}${details}
            </div>
        </article>`;
        return `
        <article class="person" data-reveal>
            <div class="person-head">
                ${photo ? `<img class="person-avatar" src="${p.photo}" alt="Portrait of ${esc(p.name)}" width="88" height="88" loading="lazy">` : initials}
                <div>${name}</div>
            </div>
            <div class="person-body">${details}
            </div>
        </article>`;
    }).join("");
}

export function shareCapital(el) {
    const s = D.shareCapital;
    el.className = "capital";
    el.innerHTML = `
        ${D.display.shareCapital ? `<div class="capital-total"><p>Issued and paid-up share capital</p><p class="capital-figure">${esc(s.amount)}</p><p>${esc(s.description)}</p></div>` : ""}
        ${D.display.shareholding ? `
        <figure class="holding">
            <figcaption>Shareholding by ordinary shares</figcaption>
            <div class="holding-bar" aria-hidden="true">${s.shareholders.map((h, i) => `<span class="holding-${i}" style="flex-grow:${Number(h.percent)}"></span>`).join("")}</div>
            <ul>${s.shareholders.map((h, i) => `<li><span class="holding-key holding-${i}" aria-hidden="true"></span><div><strong>${esc(h.name)}</strong><span>${esc(h.shares)} shares</span></div><b>${esc(h.percent)}%</b></li>`).join("")}</ul>
        </figure>` : ""}`;
}

export function governance(el) {
    el.innerHTML = `<div class="org"><p class="org-root">Board of Directors</p><ul>${D.governance.map((g) => `<li><h3>${esc(g.title)}</h3><p>${esc(g.text)}</p></li>`).join("")}</ul></div>`;
}

export function dataList(el) {
    el.innerHTML = list(D[el.dataset.key] || []);
}

/* ---------- Markets ---------- */

export function marketList(el) {
    el.innerHTML = `<ul class="market-list">${D.markets.map((m) => `
        <li><a href="international-trade.html#market-${m.id}">${flagOrIcon(m)}<span><strong>${esc(m.name)}</strong><span>${esc(m.role)}</span></span></a></li>`).join("")}</ul>`;
}

export function marketSections(el) {
    el.className = "markets";
    el.innerHTML = D.markets.map((m) => `
        <article class="market" id="market-${m.id}" data-reveal>
            <img class="market-photo" src="${m.image}" srcset="${small(m.image)} 520w, ${m.image} 1000w" sizes="(max-width: 680px) 92vw, (max-width: 1000px) 46vw, 400px" alt="${esc(m.imageAlt)}" width="1000" height="667" loading="lazy">
            <div class="market-body">
                <div class="market-head">${flagOrIcon(m)}<div><h3>${esc(m.name)}</h3><p>${esc(m.role)}</p></div></div>
                <p>${esc(m.text)}</p>
                ${list(m.focus)}
            </div>
        </article>`).join("");
}

/** Loads the base map and draws routes and markers from key_data.js. */
export async function marketMap(el) {
    el.classList.add("trade-map");
    try {
        const res = await fetch("media/markets/trade-map.svg");
        if (!res.ok) throw new Error(`map ${res.status}`);
        el.innerHTML = await res.text();
    } catch {
        el.hidden = true;   // the market list beside it carries the same information
        return;
    }
    const svg = el.querySelector("svg");
    const { lon, lat, k } = svg.dataset;
    const pos = (m) => [(m.lon - lon) * k, (lat - m.lat) * k];
    const origin = D.markets.find((m) => m.origin) || D.markets[0];
    const [ox, oy] = pos(origin);
    const routes = D.markets.filter((m) => m !== origin).map((m) => {
        const [x, y] = pos(m);
        const dx = x - ox, dy = y - oy;
        const bend = Math.abs(dx) < 40 ? 0.18 : 0.22;
        const side = dx < 0 ? 1 : -1;
        const cx = (ox + x) / 2 - dy * bend * side, cy = (oy + y) / 2 + dx * bend * side;
        return `<path class="map-route" pathLength="1" d="M${ox} ${oy}Q${cx} ${cy} ${x} ${y}"/>`;
    }).join("");
    const nodes = D.markets.map((m) => {
        const [x, y] = pos(m);
        const at = m.label === "top" ? `x="${x}" y="${y - 20}" text-anchor="middle"` : `x="${x + 18}" y="${y + 6}"`;
        return `<g class="map-node${m === origin ? " map-origin" : ""}"><circle class="map-halo" cx="${x}" cy="${y}" r="13"/><circle class="map-dot" cx="${x}" cy="${y}" r="6"/><text ${at}>${esc(m.name)}</text></g>`;
    }).join("");
    svg.insertAdjacentHTML("beforeend", routes + nodes);
    svg.setAttribute("role", "img");
    svg.setAttribute("aria-label", `Map linking ${origin.name} with market focus areas: ${D.markets.filter((m) => m !== origin).map((m) => m.name).join(", ")}.`);
}

export function salesChannels(el) {
    el.innerHTML = `<ul class="channels">${D.salesChannels.map((c) => {
        const inner = `${icon(c.icon)}<span><strong>${esc(c.name)}</strong><span>${esc(c.type)}</span></span>`;
        return `<li>${c.url ? `<a href="${esc(c.url)}" target="_blank" rel="noopener">${inner}</a>` : `<div>${inner}</div>`}</li>`;
    }).join("")}</ul>`;
}

/* ---------- Contact ---------- */

export function contactInfo(el) {
    const c = D.contact;
    const map = links.map();
    const item = (ic, label, body) => body ? `<li>${icon(ic)}<div><h3>${label}</h3><p>${body}</p></div></li>` : "";
    el.innerHTML = `
        <p class="contact-company">${esc(D.company.name)}</p>
        <ul class="contact-list">
            ${item("phone", "Telephone", c.telephone && `<a href="${links.tel()}">${esc(c.telephone)}</a>`)}
            ${item("chat", "WhatsApp", c.whatsapp && `<a href="${esc(links.whatsapp())}" target="_blank" rel="noopener">${esc(c.whatsapp)}</a>`)}
            ${item("mail", "Email", c.email && `<a href="${links.email()}">${esc(c.email)}</a>`)}
            ${item("globe", "Website", c.website && `<a href="${links.website()}">${esc(c.website)}</a>`)}
            ${item("clock", "Business hours", c.businessHours && `${esc(c.businessHours)}<span class="note">${esc(c.businessHoursNote)}</span>`)}
            ${item("pin", esc(D.addresses.business.label), addressHTML(D.addresses.business) + (map ? `<br><a href="${esc(map)}" target="_blank" rel="noopener">Get directions in Google Maps</a>` : ""))}
            ${item("building", esc(D.addresses.registered.label), addressHTML(D.addresses.registered))}
        </ul>`;
}

export function enquiryForm(el) {
    const field = (id, label, control, hint = "") => `
        <div class="field${["category", "message"].includes(id) ? " field-wide" : ""}"><label for="f-${id}">${label}</label>${control}${hint}<p class="field-error" id="e-${id}" hidden></p></div>`;
    const attrs = (id, req) => `id="f-${id}" name="${id}" aria-describedby="e-${id}"${req ? " required" : ""}`;
    el.innerHTML = `
        <form class="enquiry" novalidate>
            <p class="form-intro">Fields marked * are required. Your message opens in WhatsApp or your email app, ready for you to review and send.</p>
            <div class="form-grid">
                ${field("name", "Full name *", `<input type="text" autocomplete="name" maxlength="120" ${attrs("name", true)}>`)}
                ${field("company", "Company name", `<input type="text" autocomplete="organization" maxlength="160" ${attrs("company")}>`)}
                ${field("email", "Email *", `<input type="email" autocomplete="email" maxlength="160" ${attrs("email", true)}>`)}
                ${field("telephone", "Telephone", `<input type="tel" autocomplete="tel" maxlength="40" ${attrs("telephone")}>`)}
                ${field("category", "Enquiry category *", `<select ${attrs("category", true)}><option value="">Select a category</option>${D.enquiryCategories.map((c) => `<option>${esc(c)}</option>`).join("")}</select>`)}
                ${field("message", "Message *", `<textarea rows="6" maxlength="1500" ${attrs("message", true)}></textarea>`)}
            </div>
            <div class="button-row">
                ${D.contact.whatsapp ? `<button class="button button-primary" type="submit" value="whatsapp">${icon("chat")}Continue in WhatsApp</button>` : ""}
                ${D.contact.email ? `<button class="button button-outline" type="submit" value="email">${icon("mail")}Continue by email</button>` : ""}
            </div>
            <div class="form-status" role="status" aria-live="polite"></div>
        </form>`;
}

export const COMPONENTS = {
    header, footer, breadcrumbs, cta, pillars, "pillar-strip": pillarStrip, capabilities, "msic-tag": msicTag,
    "company-info": companyInfo, timeline, personnel, "share-capital": shareCapital, governance, "data-list": dataList,
    "market-list": marketList, "market-sections": marketSections, "market-map": marketMap,
    "sales-channels": salesChannels, "contact-info": contactInfo, "enquiry-form": enquiryForm
};
