import { MARICO_DATA as D } from "./key_data.js";
import { DESIGN_TOKENS, applyDesignTokens } from "./design_tokens.js";
import { COMPONENTS, links } from "./components.js";
import { icon } from "./icons.js";

const root = document.documentElement;
const $$ = (sel, scope = document) => [...scope.querySelectorAll(sel)];

/* ---------- Rendering ---------- */

function applyDisplaySettings() {
    // data-show="a b" keeps a section while at least one of its settings is on.
    $$("[data-show]").forEach((el) => {
        if (!el.dataset.show.split(" ").some((key) => D.display[key])) el.remove();
    });
}

function renderComponents() {
    $$("[data-component]").forEach((el) => {
        const render = COMPONENTS[el.dataset.component];
        if (render) render(el);
        else console.warn(`Unknown component: ${el.dataset.component}`);
    });
    $$("[data-icon]").forEach((el) => { el.innerHTML = icon(el.dataset.icon); });
}

function bindData() {
    const read = (path) => path.split(".").reduce((o, k) => o?.[k], D) ?? "";
    $$("[data-text]").forEach((el) => { el.textContent = read(el.dataset.text); });
    $$("[data-link]").forEach((el) => {
        const href = links[el.dataset.link]?.();
        if (href) el.href = href; else el.remove();
    });
}

function applySiteUrl() {
    if (document.body.dataset.page === "404.html") return;
    const base = D.site.baseUrl;
    if (!base) return;
    const page = document.body.dataset.page;
    const url = base + (page === "index.html" ? "" : page);
    const set = (sel, attr, value) => document.querySelector(sel)?.setAttribute(attr, value);
    set('link[rel="canonical"]', "href", url);
    set('meta[property="og:url"]', "content", url);
    set('meta[property="og:image"]', "content", `${base}media/hero/og-image.jpg`);
}

/* ---------- Navigation ---------- */

function setupNavigation() {
    const head = document.querySelector(".site-header");
    const toggle = head.querySelector(".nav-toggle");
    const nav = head.querySelector(".site-nav");
    const compact = matchMedia(`(max-width: ${DESIGN_TOKENS.breakpoints.navCollapse}px)`);

    const setOpen = (open) => {
        toggle.setAttribute("aria-expanded", String(open));
        nav.classList.toggle("is-open", open);
        root.classList.toggle("nav-open", open);
        nav.inert = compact.matches && !open;
    };
    const sync = () => {
        root.classList.toggle("nav-compact", compact.matches);
        setOpen(false);
    };
    toggle.addEventListener("click", () => setOpen(toggle.getAttribute("aria-expanded") !== "true"));
    compact.addEventListener("change", sync);
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && nav.classList.contains("is-open")) { setOpen(false); toggle.focus(); }
    });
    document.addEventListener("click", (e) => {
        if (nav.classList.contains("is-open") && !head.contains(e.target)) setOpen(false);
    });
    sync();

    const onScroll = () => head.classList.toggle("is-stuck", scrollY > 24);
    addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    head.querySelector(".skip-link").addEventListener("click", (e) => {
        e.preventDefault();
        const main = document.getElementById("main");
        main.tabIndex = -1;
        main.focus();
    });
}

/* ---------- Animation ---------- */

function setupReveal() {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!DESIGN_TOKENS.animation.enabled || reduced || !("IntersectionObserver" in window)) {
        root.classList.add("no-motion");
        return;
    }
    root.classList.add("motion");
    const seen = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
            if (!e.isIntersecting) return;
            e.target.classList.add("is-visible");
            seen.unobserve(e.target);
        });
    }, { rootMargin: "0px 0px -6% 0px", threshold: 0.05 });
    $$("[data-reveal]").forEach((el) => {
        const i = [...el.parentElement.children].filter((c) => c.hasAttribute("data-reveal")).indexOf(el);
        el.style.setProperty("--reveal-order", Math.min(i, 5));
        seen.observe(el);
    });
    $$(".trade-map").forEach((el) => seen.observe(el));
}

/* ---------- Enquiry form (no backend: opens WhatsApp or email) ---------- */

function setupEnquiryForm() {
    const form = document.querySelector("form.enquiry");
    if (!form) return;
    const status = form.querySelector(".form-status");
    const wanted = new URLSearchParams(location.search).get("enquiry");
    if (wanted && D.enquiryCategories.includes(wanted)) form.elements.category.value = wanted;

    const rules = {
        name: (v) => v.length < 2 ? "Enter your full name." : "",
        email: (v) => !v ? "Enter your email address." : /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? "" : "Enter an email address in the format name@example.com.",
        telephone: (v) => v && (!/^[+\d][\d\s().-]*$/.test(v) || v.replace(/\D/g, "").length < 7) ? "Enter a valid telephone number, for example +60 12-345 6789." : "",
        category: (v) => v ? "" : "Select an enquiry category.",
        message: (v) => v.length < 10 ? "Enter a message of at least 10 characters." : ""
    };
    const check = (name) => {
        const input = form.elements[name];
        const message = rules[name](input.value.trim());
        const note = document.getElementById(`e-${name}`);
        note.textContent = message;
        note.hidden = !message;
        input.setAttribute("aria-invalid", String(Boolean(message)));
        return !message;
    };
    Object.keys(rules).forEach((name) => {
        const input = form.elements[name];
        input.addEventListener("blur", () => { if (input.value.trim()) check(name); });
        input.addEventListener("input", () => { if (input.getAttribute("aria-invalid") === "true") check(name); });
    });
    const say = (kind, text, href, label) => {
        status.className = `form-status is-${kind}`;
        status.textContent = text;
        if (href) {
            const a = document.createElement("a");
            a.href = href;
            a.textContent = label;
            if (href.startsWith("https")) { a.target = "_blank"; a.rel = "noopener"; }
            status.append(" ", a);
        }
    };

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const failed = Object.keys(rules).filter((name) => !check(name));
        if (failed.length) {
            say("error", failed.length === 1 ? "Please correct the marked field." : `Please correct the ${failed.length} marked fields.`);
            form.elements[failed[0]].focus();
            return;
        }
        const v = (n) => form.elements[n].value.trim();
        const details = [
            `Enquiry category: ${v("category")}`,
            `Name: ${v("name")}`,
            v("company") && `Company: ${v("company")}`,
            `Email: ${v("email")}`,
            v("telephone") && `Telephone: ${v("telephone")}`
        ];
        const body = [...details.filter(Boolean), "", v("message")].join("\n");
        const channel = e.submitter?.value || (D.contact.whatsapp ? "whatsapp" : "email");

        if (channel === "whatsapp") {
            const href = links.whatsapp(body);
            window.open(href, "_blank", "noopener");
            say("ready", "Your enquiry has been prepared in WhatsApp. It is not sent until you press Send there.", href, "Open WhatsApp again");
        } else {
            const href = `${links.email()}?subject=${encodeURIComponent(`Website enquiry: ${v("category")}`)}&body=${encodeURIComponent(body.replace(/\n/g, "\r\n"))}`;
            location.href = href;
            say("ready", "Your enquiry has been prepared in your email app. It is not sent until you press Send there.", href, "Open the email again");
        }
    });
}

/* ---------- Start ---------- */

applyDesignTokens();
applyDisplaySettings();
renderComponents();
bindData();
applySiteUrl();
setupNavigation();
setupReveal();
setupEnquiryForm();
root.classList.add("ready");
// Components change the page height, so honour #anchors once they are in place.
if (location.hash.length > 1) document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView();
