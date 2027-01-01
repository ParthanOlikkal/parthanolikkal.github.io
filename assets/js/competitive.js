const GITHUB_USER = "ParthanOlikkal";
const GITHUB_REPO = "Competitive-Programming";
const BRANCH = "main";

const API_URL =
  `https://api.github.com/repos/${GITHUB_USER}/${GITHUB_REPO}`;

const RAW_URL =
  `https://raw.githubusercontent.com/${GITHUB_USER}/${GITHUB_REPO}`;

const languages = {
  py: "Python",
  cpp: "C++",
  cc: "C++",
  c: "C",
  java: "Java",
  js: "JavaScript",
  ts: "TypeScript",
  rs: "Rust",
  go: "Go",
  cs: "C#",
  kt: "Kotlin",
  swift: "Swift",
  sql: "SQL"
};

const platforms = {
  leetcode: "LeetCode",
  codeforces: "Codeforces",
  codechef: "CodeChef",
  geeksforgeeks: "GeeksforGeeks",
  gfg: "GeeksforGeeks",
  cses: "CSES"
};

function createElement(tag, className, text) {
  const element = document.createElement(tag);

  if (className) {
    element.className = className;
  }

  if (text !== undefined) {
    element.textContent = text;
  }

  return element;
}

function encodePath(path) {
  return path.split("/").map(encodeURIComponent).join("/");
}

function formatTitle(filename) {
  return filename
    .replace(/\.[^.]+$/, "")
    .replace(/[_-]+/g, " ")
    .replace(/\b\w/g, c => c.toUpperCase())
    .trim();
}

async function loadSolutions() {

  const container =
    document.getElementById("competitive-content");

  const total =
    document.getElementById("total-solved");

  try {

    const response = await fetch(
      `${API_URL}/git/trees/${BRANCH}?recursive=1`
    );

    if (!response.ok) {
      throw new Error(`GitHub API error: ${response.status}`);
    }

    const data = await response.json();

    if (data.truncated) {
      throw new Error("Repository listing is incomplete.");
    }

    const grouped = {};

    for (const file of data.tree) {

      if (file.type !== "blob") continue;

      const parts = file.path.split("/");

      if (parts.length < 2) continue;

      const folder = parts[0]
        .toLowerCase()
        .replace(/[^a-z0-9]/g, "");

      const platform = platforms[folder];

      if (!platform) continue;

      const filename = parts[parts.length - 1];

      const extension = filename
        .split(".")
        .pop()
        .toLowerCase();

      if (!Object.hasOwn(languages, extension)) continue;

      const title = formatTitle(filename);

      const category = parts.slice(1, -1).join(" / ");

      if (!grouped[platform]) {
        grouped[platform] = new Map();
      }

      // Treat identical filename stems within a platform
      // as the same problem.

      const problemKey = filename
        .replace(/\.[^.]+$/, "")
        .toLowerCase();

      if (!grouped[platform].has(problemKey)) {

        grouped[platform].set(problemKey, {
          title,
          category,
          language: languages[extension],
          path: file.path
        });

      }
    }

    container.replaceChildren();

    const search = createElement("input", "cp-search");

    search.type = "search";
    search.placeholder = "Search problems...";
    search.setAttribute("aria-label", "Search problems");

    container.appendChild(search);

    let totalProblems = 0;

    const orderedPlatforms = [
      "LeetCode",
      "Codeforces",
      "CodeChef",
      "GeeksforGeeks",
      "CSES"
    ];

    for (const platform of orderedPlatforms) {

      if (!grouped[platform]) continue;

      const problems =
        Array.from(grouped[platform].values());

      totalProblems += problems.length;

      problems.sort((a, b) =>
        a.title.localeCompare(
          b.title,
          undefined,
          { numeric: true }
        )
      );

      const section =
        createElement("details", "platform-section");

      const summary =
        createElement("summary", "", platform);

      const count = createElement(
        "span",
        "solved-count",
        `${problems.length} solved`
      );

      summary.appendChild(count);

      section.appendChild(summary);

      for (const problem of problems) {

        const card =
          createElement("div", "problem-card");

        const title = createElement(
          "div",
          "problem-title",
          problem.title
        );

        const info = createElement(
          "div",
          "problem-info",
          [problem.language, problem.category]
            .filter(Boolean)
            .join(" • ")
        );

        const button = createElement(
          "button",
          "solution-button",
          "View Solution"
        );

        button.type = "button";

        const github = createElement(
          "a",
          "solution-button",
          "GitHub ↗"
        );

        github.href =
          `https://github.com/${GITHUB_USER}/` +
          `${GITHUB_REPO}/blob/${BRANCH}/` +
          encodePath(problem.path);

        github.target = "_blank";
        github.rel = "noopener noreferrer";

        const code =
          createElement("pre", "solution-code");

        code.hidden = true;

        let loaded = false;

        button.addEventListener("click", async () => {

          if (!code.hidden) {

            code.hidden = true;
            button.textContent = "View Solution";
            return;

          }

          code.hidden = false;
          button.textContent = "Hide Solution";

          if (loaded) return;

          code.textContent = "Loading solution...";

          try {

            const result = await fetch(
              `${RAW_URL}/${BRANCH}/` +
              encodePath(problem.path)
            );

            if (!result.ok) {
              throw new Error("Unable to fetch solution");
            }

            code.textContent = await result.text();

            loaded = true;

          } catch (error) {

            code.textContent =
              "Unable to load solution. Open GitHub instead.";

          }

        });

        card.append(title, info, button, github, code);

        card.dataset.search =
          `${problem.title} ${problem.category} ` +
          `${problem.language} ${platform}`.toLowerCase();

        section.appendChild(card);

      }

      container.appendChild(section);

    }

    total.textContent = `${totalProblems} solved`;

    if (totalProblems === 0) {

      container.replaceChildren(
        createElement(
          "p",
          "",
          "No solutions available yet."
        )
      );

      return;

    }

    search.addEventListener("input", () => {

      const query = search.value.toLowerCase().trim();

      container
        .querySelectorAll(".platform-section")
        .forEach(section => {

          let matches = 0;

          section
            .querySelectorAll(".problem-card")
            .forEach(card => {

              const match = card.dataset.search
                .toLowerCase()
                .includes(query);

              card.hidden = !match;

              if (match) matches++;

            });

          section.hidden = matches === 0;

          if (query && matches > 0) {
            section.open = true;
          }

        });

    });

  } catch (error) {

    console.error(error);

    container.textContent =
      "Unable to load solutions. Please try again later.";

  }
}

const competitiveSection =
  document.getElementById("competitive-programming");

if (competitiveSection) {

  let initialized = false;

  competitiveSection.addEventListener("toggle", () => {

    if (competitiveSection.open && !initialized) {

      initialized = true;
      loadSolutions();

    }

  });

}
