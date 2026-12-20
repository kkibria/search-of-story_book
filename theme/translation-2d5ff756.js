(() => {
    const hostname = window.location.hostname.toLowerCase();
    const isGoogleTranslate = hostname === "translate.goog"
        || hostname.endsWith(".translate.goog")
        || hostname === "translate.google.com";

    if (!isGoogleTranslate) return;

    const hideTranslationLink = () => {
        const link = document.getElementById("bangla-translation-link");
        if (link) link.hidden = true;
    };

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", hideTranslationLink, { once: true });
    } else {
        hideTranslationLink();
    }
})();
