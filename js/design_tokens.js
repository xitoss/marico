/**
 * DESIGN TOKENS
 * The single source for Marico's visual identity. main.js turns every entry
 * into a CSS custom property, e.g. colors.primary -> --color-primary.
 * Change a value here and the whole website follows.
 */
export const DESIGN_TOKENS = {
    colors: {
        primary: "#0B1F3A",        // deep navy: dark panels, headings, buttons
        primaryDeep: "#071529",    // footer, darkest surfaces
        secondary: "#162F52",      // raised navy surfaces
        accent: "#C5A04A",         // gold: rules, highlights, primary buttons
        accentLight: "#E3C77F",    // gold text on navy
        accentDark: "#7A5C14",     // gold text on white (meets contrast)
        brandRed: "#B5232B",       // red from the Marico emblem
        pillarTrading: "#C5A04A",
        pillarConsultancy: "#2F6299",
        pillarCleaning: "#B5232B",
        background: "#FFFFFF",
        surface: "#F4F6F9",
        surfaceStrong: "#E8ECF2",
        text: "#1C2735",
        muted: "#566374",
        onDark: "#FFFFFF",
        onDarkMuted: "#BCC8D8",
        border: "#DCE2EA",
        borderDark: "#2B4568",
        mapLand: "#24405F",
        fieldBorder: "#7C8898",
        success: "#1C6B45",
        error: "#A51D24"
    },

    typography: {
        headingFont: "'Archivo', 'Segoe UI', Arial, sans-serif",
        bodyFont: "'Hanken Grotesk', 'Segoe UI', Arial, sans-serif",
        headingWeight: "600",
        headingTracking: "-0.015em",
        lineHeight: "1.65"
    },

    fontSizes: {
        display: "clamp(2.1rem, 1.35rem + 2.2vw, 3rem)",
        h1: "clamp(2rem, 1.4rem + 2vw, 3rem)",
        h2: "clamp(1.6rem, 1.25rem + 1.2vw, 2.25rem)",
        h3: "1.2rem",
        lead: "clamp(1.06rem, 1rem + 0.25vw, 1.2rem)",
        body: "1rem",
        small: "0.9rem",
        nav: "0.78rem"
    },

    layout: {
        maxWidth: "1240px",
        textWidth: "66ch",
        gutter: "clamp(1.15rem, 4vw, 2.5rem)",
        headerHeight: "84px",
        headerHeightCompact: "68px",
        sectionSpacing: "clamp(3.25rem, 6vw, 5.5rem)",
        gridGap: "clamp(1.25rem, 2.5vw, 2rem)"
    },

    radius: {
        small: "2px",
        medium: "4px"
    },

    shadows: {
        header: "0 1px 12px rgba(11, 31, 58, 0.10)",
        card: "0 10px 30px rgba(11, 31, 58, 0.10)"
    },

    animation: {
        enabled: true,             // false switches off all animation
        duration: "600ms",
        fast: "180ms",
        easing: "cubic-bezier(0.2, 0.65, 0.3, 1)",
        distance: "16px"
    },

    /**
     * navCollapse is read by JavaScript and can be changed freely.
     * CSS media queries cannot read custom properties, so the layout
     * breakpoints are fixed in style.css at 1000px and 680px.
     */
    breakpoints: {
        navCollapse: 1180
    }
};

const PREFIX = {
    colors: "color",
    typography: "type",
    fontSizes: "size",
    layout: "layout",
    radius: "radius",
    shadows: "shadow",
    animation: "motion"
};

const kebab = (s) => s.replace(/([A-Z])/g, "-$1").toLowerCase();

export function applyDesignTokens(tokens = DESIGN_TOKENS, root = document.documentElement) {
    for (const [group, prefix] of Object.entries(PREFIX)) {
        for (const [key, value] of Object.entries(tokens[group] || {})) {
            if (typeof value === "string") root.style.setProperty(`--${prefix}-${kebab(key)}`, value);
        }
    }
    const theme = document.querySelector('meta[name="theme-color"]');
    if (theme) theme.content = tokens.colors.primary;
}
