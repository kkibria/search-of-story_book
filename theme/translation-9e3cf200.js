(() => {
    const updateTranslationLink = () => {
        const link = document.getElementById("bangla-translation-link");
        if (!link) return;

        const hostname = window.location.hostname.toLowerCase();
        const isGoogleTranslate = hostname === "translate.goog"
            || hostname.endsWith(".translate.goog")
            || hostname === "translate.google.com"
            || document.querySelector('meta[http-equiv="X-Translated-By"]') !== null;

        // Google Translate can omit this script. The HTML starts hidden so the
        // translated copy remains hidden even when no script runs at all.
        link.hidden = isGoogleTranslate;
        if (isGoogleTranslate) {
            link.style.setProperty("display", "none", "important");
        } else {
            link.style.removeProperty("display");
        }
    };

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", updateTranslationLink, { once: true });
    } else {
        updateTranslationLink();
    }
})();
