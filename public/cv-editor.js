"use strict";
const icons = {
  mail: '<svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 512 512" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M464 64H48C21.49 64 0 85.49 0 112v288c0 26.51 21.49 48 48 48h416c26.51 0 48-21.49 48-48V112c0-26.51-21.49-48-48-48zm0 48v40.805c-22.422 18.259-58.168 46.651-134.587 106.49-16.841 13.247-50.201 45.072-73.413 44.701-23.208.375-56.579-31.459-73.413-44.701C106.18 199.465 70.425 171.067 48 152.805V112h416zM48 400V214.398c22.914 18.251 55.409 43.862 104.938 82.646 21.857 17.205 60.134 55.186 103.062 54.955 42.717.231 80.509-37.199 103.053-54.947 49.528-38.783 82.032-64.401 104.947-82.653V400H48z"></path></svg>',
  pin: '<svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 384 512" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M172.268 501.67C26.97 291.031 0 269.413 0 192 0 85.961 85.961 0 192 0s192 85.961 192 192c0 77.413-26.97 99.031-172.268 309.67-9.535 13.774-29.93 13.773-39.464 0zM192 272c44.183 0 80-35.817 80-80s-35.817-80-80-80-80 35.817-80 80 35.817 80 80 80z"></path></svg>',
  link: '<svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 512 512" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M326.612 185.391c59.747 59.809 58.927 155.698.36 214.59-.11.12-.24.25-.36.37l-67.2 67.2c-59.27 59.27-155.699 59.262-214.96 0-59.27-59.26-59.27-155.7 0-214.96l37.106-37.106c9.84-9.84 26.786-3.3 27.294 10.606.648 17.722 3.826 35.527 9.69 52.721 1.986 5.822.567 12.262-3.783 16.612l-13.087 13.087c-28.026 28.026-28.905 73.66-1.155 101.96 28.024 28.579 74.086 28.749 102.325.51l67.2-67.19c28.191-28.191 28.073-73.757 0-101.83-3.701-3.694-7.429-6.564-10.341-8.569a16.037 16.037 0 0 1-6.947-12.606c-.396-10.567 3.348-21.456 11.698-29.806l21.054-21.055c5.521-5.521 14.182-6.199 20.584-1.731a152.482 152.482 0 0 1 20.522 17.197zM467.547 44.449c-59.261-59.262-155.69-59.27-214.96 0l-67.2 67.2c-.12.12-.25.25-.36.37-58.566 58.892-59.387 154.781.36 214.59a152.454 152.454 0 0 0 20.521 17.196c6.402 4.468 15.064 3.789 20.584-1.731l21.054-21.055c8.35-8.35 12.094-19.239 11.698-29.806a16.037 16.037 0 0 0-6.947-12.606c-2.912-2.005-6.64-4.875-10.341-8.569-28.073-28.073-28.191-73.639 0-101.83l67.2-67.19c28.239-28.239 74.3-28.069 102.325.51 27.75 28.3 26.872 73.934-1.155 101.96l-13.087 13.087c-4.35 4.35-5.769 10.79-3.783 16.612 5.864 17.194 9.042 34.999 9.69 52.721.509 13.906 17.454 20.446 27.294 10.606l37.106-37.106c59.271-59.259 59.271-155.699.001-214.959z"></path></svg>',
  phone:
    '<svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 512 512" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M497.39 361.8l-112-48a24 24 0 0 0-28 6.9l-49.6 60.6A370.66 370.66 0 0 1 130.6 204.11l60.6-49.6a23.94 23.94 0 0 0 6.9-28l-48-112A24.16 24.16 0 0 0 122.6.61l-104 24A24 24 0 0 0 0 48c0 256.5 207.9 464 464 464a24 24 0 0 0 23.4-18.6l24-104a24.29 24.29 0 0 0-14.01-27.6z"></path></svg>',
  github:
    '<svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 496 512" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M165.9 397.4c0 2-2.3 3.6-5.2 3.6-3.3.3-5.6-1.3-5.6-3.6 0-2 2.3-3.6 5.2-3.6 3-.3 5.6 1.3 5.6 3.6zm-31.1-4.5c-.7 2 1.3 4.3 4.3 4.9 2.6 1 5.6 0 6.2-2s-1.3-4.3-4.3-5.2c-2.6-.7-5.5.3-6.2 2.3zm44.2-1.7c-2.9.7-4.9 2.6-4.6 4.9.3 2 2.9 3.3 5.9 2.6 2.9-.7 4.9-2.6 4.6-4.6-.3-1.9-3-3.2-5.9-2.9zM244.8 8C106.1 8 0 113.3 0 252c0 110.9 69.8 205.8 169.5 239.2 12.8 2.3 17.3-5.6 17.3-12.1 0-6.2-.3-40.4-.3-61.4 0 0-70 15-84.7-29.8 0 0-11.4-29.1-27.8-36.6 0 0-22.9-15.7 1.6-15.4 0 0 24.9 2 38.6 25.8 21.9 38.6 58.6 27.5 72.9 20.9 2.3-16 8.8-27.1 16-33.7-55.9-6.2-112.3-14.3-112.3-110.5 0-27.5 7.6-41.3 23.6-58.9-2.6-6.5-11.1-33.3 2.6-67.9 20.9-6.5 69 27 69 27 20-5.6 41.5-8.5 62.8-8.5s42.8 2.9 62.8 8.5c0 0 48.1-33.6 69-27 13.7 34.7 5.2 61.4 2.6 67.9 16 17.7 25.8 31.5 25.8 58.9 0 96.5-58.9 104.2-114.8 110.5 9.2 7.9 17 22.9 17 46.4 0 33.7-.3 75.4-.3 83.6 0 6.5 4.6 14.4 17.3 12.1C428.2 457.8 496 362.9 496 252 496 113.3 383.5 8 244.8 8zM97.2 352.9c-1.3 1-1 3.3.7 5.2 1.6 1.6 3.9 2.3 5.2 1 1.3-1 1-3.3-.7-5.2-1.6-1.6-3.9-2.3-5.2-1zm-10.8-8.1c-.7 1.3.3 2.9 2.3 3.9 1.6 1 3.6.7 4.3-.7.7-1.3-.3-2.9-2.3-3.9-2-.6-3.6-.3-4.3.7zm32.4 35.6c-1.6 1.3-1 4.3 1.3 6.2 2.3 2.3 5.2 2.6 6.5 1 1.3-1.3.7-4.3-1.3-6.2-2.2-2.3-5.2-2.6-6.5-1zm-11.4-14.7c-1.6 1-1.6 3.6 0 5.9 1.6 2.3 4.3 3.3 5.6 2.3 1.6-1.3 1.6-3.9 0-6.2-1.4-2.3-4-3.3-5.6-2z"></path></svg>',
  linkedin:
    '<svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 448 512" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M100.28 448H7.4V148.9h92.88zM53.79 108.1C24.09 108.1 0 83.5 0 53.8a53.79 53.79 0 0 1 107.58 0c0 29.7-24.1 54.3-53.79 54.3zM447.9 448h-92.68V302.4c0-34.7-.7-79.2-48.29-79.2-48.29 0-55.69 37.7-55.69 76.7V448h-92.78V148.9h89.08v40.8h1.3c12.4-23.5 42.69-48.3 87.88-48.3 94 0 111.28 61.9 111.28 142.3V448z"></path></svg>',
};
const $ = (id) => document.getElementById(id);
let base,
  versions,
  key,
  region = "nz",
  logos,
  timeout;
const dirty = new Set();
const regions = { nz: "New Zealand", au: "Australia" };
const escape = (text) =>
  String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
const lines = (text) => text.split("\n").filter((s) => s.trim());
const list = (text) =>
  "<ul>" +
  lines(text)
    .map((line) => "<li>" + escape(line) + "</li>")
    .join("") +
  "</ul>";
const title = (text) => "<h2>" + escape(text) + "</h2>";
function brand(row) {
  const img = Object.hasOwn(base.images, row.logo)
    ? '<img alt="" src="' + base.images[row.logo] + '">'
    : "";
  return (
    '<div class="brand">' +
    img +
    "<div>" +
    (row.company
      ? "<h3>" + escape(row.company) + "</h3>"
      : "<strong>" + escape(row.school || "") + "</strong>") +
    (row.location ? '<div class="place">' + icons.pin + escape(row.location) + "</div>" : "") +
    (row.role ? '<div class="role">' + escape(row.role) + "</div>" : "") +
    "</div></div>"
  );
}
function job(row) {
  const tags = row.tags
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean)
    .map((t) => {
      const color = /full time/i.test(t)
        ? "green"
        : /design/i.test(t)
          ? "purple"
          : /development/i.test(t)
            ? "blue"
            : "";
      return '<span class="' + color + '">' + escape(t) + "</span>";
    })
    .join("");
  return (
    '<div class="job"><div><div class="date">' +
    escape(row.dates) +
    "</div>" +
    brand(row) +
    '</div><div><div class="tags">' +
    tags +
    "</div>" +
    list(row.points) +
    '<p class="tools">' +
    escape(row.tools) +
    "</p></div></div>"
  );
}
function info(label, items, language = false, divider = true) {
  if (!items.length) return "";
  return (
    '<section class="' +
    (divider ? "sub" : "") +
    '">' +
    title(label) +
    items
      .map((row) => {
        const icon = Object.hasOwn(icons, row.icon) ? icons[row.icon] : escape(row.icon);
        return (
          '<div class="info"><span class="icon ' +
          escape(row.icon) +
          '">' +
          icon +
          "</span><div>" +
          (language
            ? escape(row.label) + "<small>" + escape(row.value) + "</small>"
            : "<small>" + escape(row.label) + "</small>" + escape(row.value)) +
          "</div></div>"
        );
      })
      .join("") +
    "</section>"
  );
}
let layout = "visual";
const joinText = (values, separator = " · ") => values.filter(Boolean).map(escape).join(separator);
function profileLink(row) {
  const value = row.value.trim();
  if (!value) return "";
  const prefix = { github: "github.com/", linkedin: "www.linkedin.com/in/" }[row.icon];
  const path = prefix && !value.includes("/") ? prefix + value : value.replace(/^https?:\/\//i, "");
  const href =
    row.icon === "mail"
      ? "mailto:" + value
      : row.icon === "phone"
        ? "tel:" + value.replace(/[^+0-9]/g, "")
        : ["github", "linkedin", "link"].includes(row.icon)
          ? "https://" + path
          : "";
  return href
    ? '<a href="' +
        escape(href) +
        '">' +
        escape(prefix ? path.replace(/^www\./, "") : value) +
        "</a>"
    : escape(value);
}
function applicationJob(row) {
  const type = row.tags
    .split(",")
    .map((t) => t.trim())
    .find((t) => /^(full[ -]time|contract|part[ -]time|freelance|casual)$/i.test(t));
  return (
    '<section class="entry"><h3>' +
    joinText([row.company, row.role], " — ") +
    '</h3><p class="meta">' +
    joinText([row.dates, row.location, type]) +
    "</p>" +
    (row.points ? list(row.points) : "") +
    (row.tools ? '<p class="stack">' + escape(row.tools) + "</p>" : "") +
    "</section>"
  );
}
function application(v) {
  const section = (heading, html) => (html ? title(heading) + html : "");
  const recent = v.jobs.slice(0, 3);
  const other = v.jobs.slice(3, 6);
  const earlier = v.jobs.slice(6);
  const contacts = v.contact.map(profileLink).filter(Boolean);
  const profiles = v.social.map(profileLink).filter(Boolean);
  const header =
    "<h1>" +
    escape(v.name) +
    '</h1><p class="headline">' +
    escape(v.title.replaceAll("\n", " ")) +
    "</p><p>" +
    contacts.join(" · ") +
    "</p><p>" +
    profiles.join(" · ") +
    "</p>" +
    (v.rights ? "<p>" + joinText([v.rightsTitle, v.rights], ": ") + "</p>" : "");
  const summary = section(
    v.summaryTitle,
    v.summary ? '<p class="intro">' + escape(v.summary) + "</p>" : "",
  );
  const skills = section(
    v.skillsTitle,
    v.skills
      .map(
        (s) =>
          '<p class="specialty"><strong>' +
          escape(s.heading) +
          "</strong> " +
          joinText(lines(s.items), ", ") +
          "</p>",
      )
      .join(""),
  );
  const first =
    header + summary + skills + section(v.jobsTitle, recent.map(applicationJob).join(""));
  const second =
    section(v.jobsTitle, other.map(applicationJob).join("")) +
    section(
      "Earlier experience",
      earlier
        .map(
          (j) =>
            '<p class="prior"><strong>' +
            escape(j.company) +
            "</strong> — " +
            joinText([j.role, j.dates]) +
            (j.points ? "<br>" + escape(j.points) : "") +
            "</p>",
        )
        .join(""),
    ) +
    section(
      v.educationTitle,
      v.schools
        .map(
          (s) =>
            '<p class="prior"><strong>' +
            escape(s.school) +
            "</strong> — " +
            joinText([s.degree, s.dates]) +
            "</p>",
        )
        .join(""),
    ) +
    section(
      v.languageTitle,
      v.languages.length
        ? "<p>" + v.languages.map((l) => joinText([l.label, l.value], " — ")).join(" · ") + "</p>"
        : "",
    );
  return [first, second]
    .filter(Boolean)
    .map((html) => '<div class="sheet">' + html + "</div>")
    .join("");
}
for (const option of ["visual", "application"]) {
  $(option).onclick = () => {
    layout = option;
    render();
  };
}

function visual(v) {
  return (
    '<aside class="rail"><div><h1>' +
    escape(v.name) +
    '</h1><p class="position">' +
    escape(v.title) +
    "</p></div>" +
    (v.rights ? "<section>" + title(v.rightsTitle) + escape(v.rights) + "</section>" : "") +
    info(v.contactTitle, v.contact, false, false) +
    info(v.socialTitle, v.social) +
    info(v.languageTitle, v.languages, true) +
    (v.skills.length
      ? '<section class="sub">' +
        title(v.skillsTitle) +
        v.skills
          .map((s) => '<div class="skill">' + escape(s.heading) + list(s.items) + "</div>")
          .join("") +
        "</section>"
      : "") +
    '</aside><div class="timeline">' +
    (v.summary
      ? '<section class="stage">' +
        title(v.summaryTitle) +
        '<p class="summary">' +
        escape(v.summary) +
        "</p></section>"
      : "") +
    (v.jobs.length
      ? '<section class="stage experience">' +
        title(v.jobsTitle) +
        v.jobs.map(job).join("") +
        "</section>"
      : "") +
    (v.schools.length
      ? '<section class="stage">' +
        title(v.educationTitle) +
        '<div class="schools">' +
        v.schools
          .map(
            (s) =>
              '<div class="school">' +
              brand(s) +
              escape(s.degree) +
              "<small>" +
              escape(s.dates) +
              "</small></div>",
          )
          .join("") +
        "</div></section>"
      : "") +
    "</div>"
  );
}
// Keep the visual page independent of viewport size and free of editor controls.
function visualImage(v) {
  const host = document.createElement("div");
  host.style.cssText = "position:fixed;left:-10000px;top:0;visibility:hidden;pointer-events:none";
  const root = host.attachShadow({ mode: "closed" });
  const style = element(
    root,
    "style",
    Array.from($("paperStyle").sheet.cssRules)
      .filter((rule) => rule instanceof CSSStyleRule)
      .map((rule) => rule.cssText)
      .join("\n"),
  );
  const paper = element(root, "article");
  paper.id = "paper";
  paper.innerHTML = visual(v);
  document.body.append(host);
  const width = paper.scrollWidth,
    height = paper.scrollHeight;
  host.remove();
  const serializer = new XMLSerializer();
  const svg =
    '<svg xmlns="http://www.w3.org/2000/svg" width="' +
    width +
    '" height="' +
    height +
    '" viewBox="0 0 ' +
    width +
    " " +
    height +
    '"><foreignObject width="100%" height="100%"><div xmlns="http://www.w3.org/1999/xhtml">' +
    serializer.serializeToString(style) +
    serializer.serializeToString(paper) +
    "</div></foreignObject></svg>";
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}
let appendixTimer;
function appendVisual(v) {
  const page = element($("paper"), "div");
  page.className = "appendix";
  const img = element(page, "img");
  img.alt = "Visual CV";
  $("print").disabled = $("download").disabled = true;
  appendixTimer = setTimeout(
    async () => {
      if (!img.isConnected) return;
      try {
        img.src = visualImage(v);
        await img.decode();
        if (!img.isConnected) return;
        // Flatten the page so PDF readers index the application text only once.
        const canvas = document.createElement("canvas");
        canvas.width = img.naturalWidth * 3;
        canvas.height = img.naturalHeight * 3;
        const context = canvas.getContext("2d");
        context.fillStyle = "#fff";
        context.fillRect(0, 0, canvas.width, canvas.height);
        context.drawImage(img, 0, 0, canvas.width, canvas.height);
        try {
          const png = canvas.toDataURL("image/png");
          if (png.startsWith("data:image/png")) img.src = png;
        } catch {
          // Some browsers restrict canvas export. The self-contained SVG still prints.
        }
        canvas.width = canvas.height = 0;
        await img.decode();
        if (img.isConnected) $("print").disabled = $("download").disabled = false;
      } catch {
        if (img.isConnected)
          statusLine("Could not render the visual page. Switch layouts to retry.");
      }
    },
    $("editor").hidden ? 0 : 220,
  );
}

function render() {
  const v = versions[region];
  $("paper").classList.toggle("application", layout === "application");
  for (const option of ["visual", "application"])
    $(option).setAttribute("aria-pressed", String(layout === option));
  clearTimeout(appendixTimer);
  $("print").disabled = $("download").disabled = false;
  $("paper").innerHTML = layout === "application" ? application(v) : visual(v);
  if (layout === "application") appendVisual(v);
  for (const r of Object.keys(regions)) $(r).setAttribute("aria-pressed", String(region === r));
  statusLine();
}
function statusLine(message) {
  const paper = $("paper");
  const isApplication = layout === "application";
  const tooLong = isApplication
    ? window.innerWidth > 820 &&
      [...paper.querySelectorAll(".sheet")].some((sheet) => sheet.offsetHeight > 1136)
    : paper.scrollHeight > paper.clientHeight + 1;
  $("status").className = tooLong ? "warn" : "";
  $("status").textContent =
    (message || regions[region] + (dirty.has(region) ? " · Unsaved changes" : " · Private CV")) +
    (isApplication ? " · Single column · Visual CV on final page" : "") +
    (tooLong ? " · Check page breaks in print preview." : "");
}
function changed() {
  dirty.add(region);
  render();
}
function element(parent, tag, text) {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  parent.append(node);
  return node;
}
function button(parent, text, action) {
  const btn = element(parent, "button", text);
  btn.onclick = action;
  return btn;
}
function group(parent, name, open) {
  const node = element(parent, "details");
  element(node, "summary", name);
  node.open = open;
  return node;
}
function field(parent, obj, prop) {
  const label = element(
    parent,
    "label",
    {
      title: "Professional title",
      tags: "Tags (comma separated)",
      points: "Bullets (one per line)",
      items: "Skills (one per line)",
    }[prop] || prop.replace(/([A-Z])/g, " $1").replace(/^./, (c) => c.toUpperCase()),
  );
  const input = element(label, prop === "logo" ? "select" : "textarea");
  if (prop === "logo") {
    for (const [id, name] of Object.entries(logos)) input.add(new Option(name, id));
  } else input.rows = ["summary", "points", "items"].includes(prop) ? 4 : 1;
  input.value = obj[prop];
  input.oninput = () => {
    obj[prop] = input.value;
    changed();
  };
}
const groups = {
  contact: "Contact",
  social: "Socials",
  languages: "Languages",
  skills: "Skills",
  jobs: "Experience",
  schools: "Education",
};
function editor() {
  const root = $("editor"),
    v = versions[region];
  root.replaceChildren();
  element(root, "h3", regions[region] + " edition");
  element(
    root,
    "p",
    "Save keeps this version encrypted in this browser. Back up both versions to take them to another device.",
  );
  const profile = group(root, "Profile & work rights", true);
  for (const name of ["name", "title", "rightsTitle", "rights"]) field(profile, v, name);
  for (const name of ["contact", "social", "languages", "skills", "summary", "jobs", "schools"]) {
    const section = group(root, groups[name] || "Summary");
    field(section, v, ({ languages: "language", schools: "education" }[name] || name) + "Title");
    if (name === "summary") {
      field(section, v, name);
      continue;
    }
    const rows = v[name],
      container = element(section, "div");
    function refresh(index) {
      container.replaceChildren();
      rows.forEach((row, i) => {
        const item = group(
          container,
          row.company || row.school || row.heading || row.label || "New entry",
          i === index,
        );
        for (const prop of Object.keys(row)) field(item, row, prop);
        function move(n) {
          rows.splice(n, 0, ...rows.splice(i, 1));
          refresh(n);
          changed();
        }
        button(item, "↑ Up", () => move(i - 1)).disabled = !i;
        button(item, "↓ Down", () => move(i + 1)).disabled = i === rows.length - 1;
        button(item, "Remove", () => {
          if (confirm("Remove this entry?")) {
            rows.splice(i, 1);
            refresh();
            changed();
          }
        });
      });
    }
    refresh();
    button(section, "+ Add entry", () => {
      rows.push(Object.fromEntries(Object.keys(base.nz[name][0]).map((k) => [k, ""])));
      refresh(rows.length - 1);
      changed();
    });
  }
  const other = region === "nz" ? "au" : "nz";
  button(root, "Copy from " + regions[other], () => {
    if (confirm("Replace this draft with the other edition? Save to keep the change.")) {
      versions[region] = structuredClone(versions[other]);
      changed();
      editor();
    }
  });
  button(root, "Restore original", () => {
    if (confirm("Restore the original edition? Save to keep the change.")) {
      versions[region] = structuredClone(base[region]);
      changed();
      editor();
    }
  });
  button(root, "Back up both", async () => {
    try {
      download(await seal(versions, "backup"), "application/json", "CV-private.json");
    } catch {
      statusLine("Backup failed.");
    }
  });
  const upload = element(root, "label", "Restore backup");
  upload.className = "file";
  const file = element(upload, "input");
  file.type = "file";
  file.hidden = true;
  file.accept = ".json";
  file.onchange = async () => {
    try {
      const data = await unseal(await file.files[0].text(), "backup");
      if (!confirm("Replace both drafts from this backup? Save each version to keep it.")) return;
      for (const r of Object.keys(regions)) updateDefaults(data[r], r);
      versions = data;
      dirty.add("au");
      dirty.add("nz");
      render();
      editor();
    } catch {
      statusLine("Unable to open this backup. Check your key and file.");
    }
  };
}
const encoder = new TextEncoder();
const params = (iv, scope) => ({
  name: "AES-GCM",
  iv,
  additionalData: encoder.encode("draft-v1-" + scope),
});
async function seal(value, scope) {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const data = await crypto.subtle.encrypt(
    params(iv, scope),
    key,
    encoder.encode(JSON.stringify(value)),
  );
  return JSON.stringify({ iv: Array.from(iv), data: Array.from(new Uint8Array(data)) });
}
async function unseal(value, scope) {
  const { iv, data } = JSON.parse(value);
  const plain = await crypto.subtle.decrypt(
    params(new Uint8Array(iv), scope),
    key,
    new Uint8Array(data),
  );
  return JSON.parse(new TextDecoder().decode(plain));
}
// Refresh untouched fields in earlier drafts without overwriting personal edits.
function updateDefaults(draft, region) {
  const latest = base[region];
  if (draft.revision === latest.revision) return;
  if ((draft.revision ?? 1) < 4) updateProfileDefaults(draft, region);

  const previous = base.previous;
  const oldPoints = [
    previous.jobs,
    previous.revision2,
    previous.revision3.points,
    previous.revision4,
  ].slice((draft.revision ?? 1) - 1);
  for (const job of draft.jobs) {
    const updated = latest.jobs.find((row) => row.company === job.company);
    if (updated && oldPoints.some((entries) => entries[job.company] === job.points)) {
      job.points = updated.points;
    }
  }
  draft.revision = latest.revision;
}

function updateProfileDefaults(draft, region) {
  const latest = base[region];
  const legacy = !draft.revision;
  const previous = base.previous.revision3;
  if (
    (legacy && draft.summary === base.previous[region]) ||
    draft.summary === previous.summaries[region]
  ) {
    draft.summary = latest.summary;
  }
  for (const skill of draft.skills) {
    const before = previous.skills.find((s) => s.heading === skill.heading);
    const updated = latest.skills.find((s) => s.heading === skill.heading);
    if (before && updated && skill.items === before.items) skill.items = updated.items;
  }
  if (legacy && region === "au") {
    const location = draft.contact.find((row) => row.icon === "pin");
    if (location?.value === base.previous.location) {
      location.value = latest.contact.find((row) => row.icon === "pin").value;
    }
  }
}
const storage = (r) => "private-cv-v1-" + r;
async function save(r) {
  const source = versions[r],
    snapshot = structuredClone(source);
  const data = await seal(snapshot, r);
  if (key && source === versions[r]) {
    localStorage.setItem(storage(r), data);
    if (JSON.stringify(snapshot) === JSON.stringify(source)) dirty.delete(r);
  }
}
$("save").onclick = async () => {
  try {
    await save(region);
    statusLine(dirty.has(region) ? "Unsaved changes" : "Saved in this browser");
  } catch {
    statusLine("Could not save. Download an encrypted backup.");
  }
};
function download(text, type, name) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([text], { type }));
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 30000);
}
$("download").onclick = () => {
  if (
    confirm(
      "This HTML file includes your contact details and opens without a password. Download it?",
    )
  )
    download(
      '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>' +
        escape(versions[region].name) +
        " · CV</title>" +
        $("paperStyle").outerHTML +
        "</head><body>" +
        $("paper").outerHTML +
        "</body></html>",
      "text/html",
      "CV-" + region.toUpperCase() + "-" + layout + ".html",
    );
};
$("print").onclick = () => window.print();
$("edit").onclick = () => {
  $("editor").hidden = !$("editor").hidden;
  $("edit").textContent = $("editor").hidden ? "Edit CV" : "Preview";
  if (!$("editor").hidden) editor();
};
for (const r of Object.keys(regions))
  $(r).onclick = () => {
    region = r;
    render();
    editor();
  };
function lock() {
  clearTimeout(timeout);
  key = base = versions = logos = null;
  dirty.clear();
  $("desk").hidden = true;
  $("gate").hidden = false;
  $("paper").replaceChildren();
  $("editor").replaceChildren();
  $("editor").hidden = true;
  $("edit").textContent = "Edit CV";
  $("key").value = "";
}
$("lock").onclick = () => {
  if (!dirty.size || confirm("Discard unsaved changes and lock?")) lock();
};
function resetTimer() {
  if (!key) return;
  clearTimeout(timeout);
  timeout = setTimeout(
    async () => {
      try {
        await Promise.all([...dirty].map(save));
      } finally {
        lock();
      }
    },
    30 * 60 * 1000,
  );
}
for (const event of ["pointerdown", "keydown", "scroll"])
  document.addEventListener(event, resetTimer, true);
window.addEventListener("pagehide", lock);
window.addEventListener("beforeunload", (e) => {
  if (dirty.size) {
    e.preventDefault();
    e.returnValue = true;
  }
});
window.addEventListener("resize", () => {
  if (key) statusLine();
});
$("login").onsubmit = async (e) => {
  e.preventDefault();
  const button = e.target.querySelector("button");
  button.disabled = true;
  const secret = $("key").value.trim();
  $("key").value = "";
  $("error").textContent = "";
  try {
    if (!secret) {
      $("error").textContent = "Check your password and try again.";
      return;
    }
    const proof = await crypto.subtle.digest("SHA-256", encoder.encode("cv-login:" + secret));
    const token = Array.from(new Uint8Array(proof), (b) => b.toString(16).padStart(2, "0")).join(
      "",
    );
    const response = await fetch("/cv", {
      method: "POST",
      headers: { Authorization: "Bearer " + token },
      cache: "no-store",
    });
    if (response.status === 401) {
      $("error").textContent = "Check your password and try again.";
      return;
    }
    if (response.status === 503) {
      $("error").textContent =
        "CV login isn’t configured correctly. Check both CV variables in Vercel and redeploy.";
      return;
    }
    if (response.status === 429) {
      $("error").textContent = "Too many attempts. Try again in a minute.";
      return;
    }
    if (!response.ok) throw Error();
    const sealed = await response.json();
    const bytes = (value) => Uint8Array.from(atob(value), (c) => c.charCodeAt(0));
    const material = await crypto.subtle.importKey("raw", encoder.encode(secret), "PBKDF2", false, [
      "deriveKey",
    ]);
    const wrappingKey = await crypto.subtle.deriveKey(
      { name: "PBKDF2", hash: "SHA-256", salt: bytes(sealed.salt), iterations: 600000 },
      material,
      { name: "AES-KW", length: 256 },
      false,
      ["unwrapKey"],
    );
    key = await crypto.subtle.unwrapKey(
      "raw",
      bytes(sealed.wrapped),
      wrappingKey,
      "AES-KW",
      "AES-GCM",
      false,
      ["encrypt", "decrypt"],
    );
    const plaintext = await crypto.subtle.decrypt(
      { name: "AES-GCM", iv: bytes(sealed.iv), additionalData: encoder.encode("portfolio-cv-v1") },
      key,
      new Uint8Array([...bytes(sealed.body), ...bytes(sealed.tag)]),
    );
    base = JSON.parse(new TextDecoder().decode(plaintext));
    logos = { "": "No logo" };
    for (const item of [...base.nz.jobs, ...base.nz.schools])
      logos[item.logo] = item.company || item.school;
    versions = {};
    let failed = false;
    for (const r of Object.keys(regions)) {
      versions[r] = structuredClone(base[r]);
      try {
        const data = localStorage.getItem(storage(r));
        if (data) versions[r] = await unseal(data, r);
        updateDefaults(versions[r], r);
      } catch {
        failed = true;
      }
    }
    $("gate").hidden = true;
    $("desk").hidden = false;
    render();
    resetTimer();
    if (failed) statusLine("A local draft could not be opened. Check your backup before saving.");
  } catch {
    lock();
    $("error").textContent = "Couldn’t open the CV. Refresh this page and try again.";
  } finally {
    button.disabled = false;
  }
};
