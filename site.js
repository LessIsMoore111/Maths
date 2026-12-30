// Shared by every page. Adds the "All interactives" link and counts visits. You shouldn't need to edit this.
{
  const base = document.currentScript.src.replace(/site\.js.*$/, "");
  const page = PAGES.find(p => location.href.startsWith(base + p.folder + "/"));

  if (page) {
    const bar = document.createElement("div");
    bar.style.cssText = "background:#12344c;font:600 15px/1.4 system-ui,-apple-system,'Segoe UI',sans-serif;text-align:left";
    const a = document.createElement("a");
    // Spelling out index.html lets the site also work when opened from a folder on a computer.
    const subject = page.subject || SITE.subjects[0].name, first = subject === SITE.subjects[0].name;
    a.href = base + "index.html" + (first ? "" : "#" + subject.toLowerCase().replace(/\s+/g, "-"));
    a.textContent = first ? "← All interactives" : "← " + subject;
    a.style.cssText = "display:inline-block;padding:11px 16px;color:#fff;text-decoration:none";
    bar.append(a);
    document.body.prepend(bar);
  }

  // Counts each browser once per page per day. Only the page name is sent as the visit,
  // and the "already counted today" note stays in the student's own browser.
  const onWeb = location.protocol === "https:" && !/^(localhost|127\.)/.test(location.hostname);
  const path = page ? "/" + page.folder : /site-map/.test(location.pathname) ? null : "/home";
  if (/^[a-z0-9-]+$/i.test(SITE.counter) && onWeb && path) {
    const d = new Date(), today = [d.getFullYear(), d.getMonth() + 1, d.getDate()].join("-");
    const key = "counted:" + path;
    let done = false;
    try { done = localStorage.getItem(key) === today; } catch {}
    if (!done) {
      window.goatcounter = { no_onload: true, allow_frame: true };
      const s = document.createElement("script");
      s.src = "https://gc.zgo.at/count.js";
      s.dataset.goatcounter = `https://${SITE.counter}.goatcounter.com/count`;
      s.onload = () => {
        window.goatcounter.count({ path, title: page ? page.title : SITE.name });
        try { localStorage.setItem(key, today); } catch {}
      };
      document.head.append(s);
    }
  }
}
