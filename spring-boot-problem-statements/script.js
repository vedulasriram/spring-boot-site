const projects = [
{name:"ReleaseGuard", title:"Software Release Risk Assessment and Management System", domain:"DevOps | Software Engineering | Quality Assurance", group:"DevOps", color:"#4f46e5", issue:"Software release failures", level:"Advanced",
statement:["Software companies frequently release updates to add features, fix bugs and improve performance. Managing releases gets harder when many developers contribute changes at once.","Traditional release processes often involve disconnected testing reports, manual approvals and limited visibility into deployment risks. Updates with unresolved defects, failed tests or security vulnerabilities may reach production, causing failures, disruptions and financial losses.","The challenge is to develop a centralized release management platform that evaluates release readiness, identifies deployment risks and helps teams make informed release decisions."],
example:"A bank plans to release a new version of its payment app. ReleaseGuard checks the items below and marks the release Not Ready if critical conditions are not met.",
steps:"Did automated tests pass?|Do critical defects remain unresolved?|Did security checks pass?|Are required approvals completed?",
solves:"Poor visibility into release readiness|Manual and inconsistent approvals|Undetected issues before deployment|Difficulty tracking release defects|No centralized release history",
product:"Improves release governance|Helps maintain product reliability|Supports frequent updates",
service:"Manages releases across client projects|Improves deployment transparency|Provides readiness reports to clients",
stack:"Java, Spring Boot, PostgreSQL, Spring Security, GitHub API, JUnit, Docker",
future:"Predict deployment risks using historical release, testing and incident data."},

{name:"CodeShield", title:"Automated Code Quality and Security Assessment Platform", domain:"Software Development | Application Security | Code Quality", group:"Security", color:"#c02674", issue:"Poor code quality and security", level:"Intermediate–Advanced",
statement:["Teams continuously modify large codebases. Keeping quality, security and maintainability consistent is hard with many contributors, tight deadlines and frequent changes.","Manual reviews are time-consuming and may miss standard violations, needless complexity, duplicate code and common security weaknesses. Inconsistent practices also increase technical debt.","The challenge is to develop an automated platform that analyzes source code, identifies predefined coding and security issues, and generates actionable reports before integration or deployment."],
example:"A developer submits a Spring Boot app, and CodeShield reports these issues using static analysis tools.",
steps:"Hardcoded database credentials|Unused variables|Excessively complex methods|Missing input validation",
solves:"Inconsistent coding standards|Repetitive manual inspections|Security weaknesses in code|Poor maintainability|Accumulating technical debt",
product:"Improves maintainability|Supports consistent engineering standards|Helps developers find issues earlier",
service:"Maintains quality across client projects|Supports automated quality reports|Reduces repetitive reviews",
stack:"Java, Spring Boot, PostgreSQL, Checkstyle, SpotBugs, GitHub API",
future:"Generate contextual explanations and code improvement suggestions."},

{name:"CloudCost", title:"Cloud Resource Monitoring and Cost Optimization Platform", domain:"Cloud Computing | DevOps | FinOps", group:"DevOps", color:"#067a6b", issue:"Unnecessary cloud spending", level:"Advanced",
statement:["Software companies rely heavily on cloud infrastructure to host applications, manage databases, store information and run development environments.","As adoption grows, organizations struggle to monitor utilization, spot unnecessary spending and allocate costs across projects and departments. Unused virtual machines, oversized servers and inactive environments may keep generating expenses without equal business value.","The challenge is to develop a platform that gives centralized visibility into cloud spending, identifies underutilized resources and supports informed optimization decisions."],
example:"Servers created for testing stay active after testing ends. CloudCost analyzes usage and billing data.",
steps:"Analyzes resource usage and billing|Identifies potentially unnecessary resources|Recommends reviewing them for shutdown or resizing",
solves:"Limited visibility into expenses|Unnecessary infrastructure spending|Underutilized resources|Unexpected billing increases|Difficulty allocating costs across projects",
product:"Supports cost optimization|Improves resource planning|Helps monitor operating expenses",
service:"Supports spending reports for clients|Identifies waste across customer environments|Improves cost transparency",
stack:"Java, Spring Boot, PostgreSQL, AWS SDK, AWS CloudWatch, cloud billing APIs, Docker",
future:"Forecast cloud expenses and identify unusual spending patterns."},

{name:"DependencyGuard", title:"Software Dependency Vulnerability and Version Management System", domain:"Cybersecurity | Software Engineering | DevSecOps", group:"Security", color:"#b4480f", issue:"Vulnerable software libraries", level:"Intermediate",
statement:["Modern applications depend on many third-party libraries and frameworks, which may contain disclosed vulnerabilities, outdated components or compatibility issues.","As applications grow, tracking versions and risks by hand becomes difficult. Missing vulnerable or unsupported dependencies exposes applications to threats and increases maintenance complexity.","The challenge is to develop a centralized platform that analyzes dependencies, identifies known vulnerabilities, tracks outdated components and recommends remediation."],
example:"A Spring Boot app uses a Maven dependency with a publicly disclosed vulnerability. DependencyGuard takes these steps.",
steps:"Reads the project’s pom.xml|Identifies the dependency|Checks it against a vulnerability database|Displays the vulnerability details|Suggests an available fixed version when verified",
solves:"Outdated libraries|Unidentified vulnerabilities|Difficulty tracking versions|Manual security checks|Limited visibility into third-party risks",
product:"Supports continuous security monitoring|Reduces maintenance risks|Helps prioritize security updates",
service:"Supports audits of client applications|Simplifies maintenance reporting|Manages vulnerabilities across projects",
stack:"Java, Spring Boot, PostgreSQL, Maven, OWASP Dependency-Check, OSV API",
future:"Explain vulnerabilities and recommend upgrade strategies."},

{name:"AgentWatch", title:"AI Agent Activity Monitoring and Access Governance Platform", domain:"AI Security | Cybersecurity | Enterprise Software", group:"Security", color:"#7c3aed", issue:"Unmonitored automated agents", level:"Advanced",
statement:["Organizations increasingly use autonomous and semi-autonomous AI agents for data retrieval, workflows, customer support and software development operations.","These agents may touch sensitive systems, take automated actions and access company information. Without monitoring and access governance, it is hard to know what was done, what was accessed and whether permissions were followed.","The challenge is to develop a centralized platform that tracks agent operations, enforces access policies, records audit trails and alerts administrators to unauthorized or suspicious actions."],
example:"A support agent may access support tickets but not payroll records.",
steps:"AgentWatch monitors the agent’s requests|A payroll request through an integrated system is rejected|The incident is recorded",
solves:"No visibility into agent activity|Excessive access permissions|Missing audit trails|Unauthorized automated operations|Hard-to-investigate incidents",
product:"Helps secure AI-enabled products|Supports activity auditing|Improves access governance",
service:"Monitors client AI integrations|Improves compliance reporting|Helps build secure agent workflows",
stack:"Java, Spring Boot, PostgreSQL, Spring Security, JWT, REST APIs, Kafka",
initial:"Build the platform using a simulated agent or ordinary automated service that generates activity events.",
future:"Detect unusual agent behavior using intelligent analysis."},

{name:"LegacyLift", title:"Legacy Java Application Assessment and Modernization Management Platform", domain:"Enterprise Software | Application Modernization | Software Maintenance", group:"Code & testing", color:"#1668b8", issue:"Legacy software maintenance", level:"Advanced",
statement:["Many organizations still run legacy applications that support essential business activities, often on old Java versions with deprecated libraries, poorly structured code and thin documentation.","Modernizing them means understanding code dependencies, identifying compatibility risks and prioritizing improvements without disrupting operations. Manual assessment takes considerable time and expertise.","The challenge is to develop a platform that analyzes Java projects, identifies outdated technologies and maintainability concerns, and generates modernization recommendations and progress reports."],
example:"A financial services company runs an app on an older Java version. LegacyLift scans it and reports the following.",
steps:"Java version compatibility concerns|Outdated libraries|Code complexity issues|Recommended modernization tasks",
solves:"Difficult legacy maintenance|Outdated technologies|Poor documentation|Complex modernization planning|Technical debt",
product:"Supports product modernization|Helps prioritize improvements|Improves long-term maintainability",
service:"Supports modernization services|Helps assess client legacy systems|Generates structured reports",
stack:"Java, Spring Boot, PostgreSQL, Maven, JavaParser, Checkstyle, REST APIs",
future:"Explain complex legacy code and suggest modernization approaches."},

{name:"TestPredict", title:"Risk-Based Software Testing and Test Coverage Management Platform", domain:"Quality Assurance | Software Testing | DevOps", group:"Code & testing", color:"#3f7d20", issue:"Inefficient software testing", level:"Intermediate–Advanced",
statement:["Teams continuously release and modify features. Each change can affect several components, so regression testing is essential.","Running large test suites for every change is resource-intensive, while picking tests by hand may miss important scenarios. Teams often lack one system connecting code changes, past defects, test results and components.","The challenge is to develop a risk-based platform that links changes to relevant test cases, tracks outcomes and helps QA teams prioritize validation before releases."],
example:"An e-commerce company changes its discount module. TestPredict finds related test cases and highlights failed tests and untested functionality.",
steps:"Discount calculations|Cart totals|Checkout processing|Order pricing",
solves:"Inefficient regression testing|Missed scenarios|Lack of testing visibility|Poor coverage management|Difficulty identifying high-risk changes",
product:"Improves visibility into testing quality|Supports faster release validation|Helps prevent regressions",
service:"Supports QA across client projects|Produces structured test reports|Helps prioritize limited resources",
stack:"Java, Spring Boot, PostgreSQL, JUnit, Mockito, JaCoCo, GitHub API",
future:"Recommend test cases based on past defects and code changes."}
];

const $ = id => document.getElementById(id);
const list = text => "<ul>" + text.split("|").map(t => "<li>" + t + "</li>").join("") + "</ul>";
const dialog = $("details");
let group = "All", current = 0;

function draw() {
  const query = $("search").value.trim().toLowerCase();
  const cards = projects.map((p, i) => {
    const match = (group === "All" || p.group === group) &&
      Object.values(p).join(" ").toLowerCase().includes(query);
    return match ? `<button class="card" style="--c:${p.color}" data-open="${i}">
      <span class="rank">${i + 1}</span><h2>${p.name}</h2><p>${p.title}</p>
      <p>${p.issue}</p><strong>View problem statement</strong></button>` : "";
  }).join("");
  $("grid").innerHTML = cards || "<p>No matches. Try another word or choose All.</p>";
}

function show(i) {
  current = i;
  const p = projects[i];
  dialog.style.setProperty("--c", p.color);
  dialog.innerHTML = `
    <h2 id="dialog-title">${p.name}</h2><p>${p.title}</p><p class="muted">${p.domain}</p>
    <h3>Problem statement</h3>${p.statement.map(s => `<p>${s}</p>`).join("")}
    <h3>Real-world example</h3><div class="example"><p>${p.example}</p>${list(p.steps)}</div>
    <h3>Problems it solves</h3>${list(p.solves)}
    <h3>Product-based companies</h3>${list(p.product)}
    <h3>Service-based companies</h3>${list(p.service)}
    <h3>Suggested technology stack</h3><p>${p.stack}</p>
    ${p.initial ? `<h3>Initial version without AI</h3><p>${p.initial}</p>` : ""}
    <h3>Future AI integration</h3><p>${p.future}</p>
    <div class="actions">
      <button class="primary" data-copy>Copy statement</button>
      <button data-open="${(i + 6) % 7}">Previous</button>
      <button data-open="${(i + 1) % 7}">Next</button>
      <button data-close>Close</button>
    </div>`;
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
}

["All", "DevOps", "Security", "Code & testing"].forEach(name => {
  const button = document.createElement("button");
  button.textContent = name;
  button.setAttribute("aria-pressed", name === group);
  button.onclick = () => {
    group = name;
    [...$("filters").children].forEach(b => b.setAttribute("aria-pressed", b === button));
    draw();
  };
  $("filters").append(button);
});

$("rows").innerHTML = projects.map(p =>
  `<tr><td><b>${p.name}</b></td><td>${p.issue}</td><td>${p.level}</td><td>No</td></tr>`).join("");

document.addEventListener("click", async e => {
  const open = e.target.closest("[data-open]");
  const copy = e.target.closest("[data-copy]");
  if (open) show(Number(open.dataset.open));
  else if (copy) {
    const p = projects[current];
    try {
      await navigator.clipboard.writeText(`${p.name}: ${p.title}\n\n${p.statement.join("\n\n")}`);
      copy.textContent = "Copied";
    } catch {
      copy.textContent = "Copy failed, select the text instead";
    }
  }
  else if (e.target.closest("[data-close]") || e.target === dialog) dialog.close();
});

$("search").oninput = draw;
draw();
// 3D tilt and spotlight that follow the mouse
$("grid").addEventListener("pointermove", e => {
  const card = e.target.closest(".card");
  if (!card || e.pointerType !== "mouse") return;
  const box = card.getBoundingClientRect();
  const x = (e.clientX - box.left) / box.width;
  const y = (e.clientY - box.top) / box.height;
  card.style.setProperty("--ry", `${(x - .5) * 8}deg`);
  card.style.setProperty("--rx", `${(.5 - y) * 8}deg`);
  card.style.setProperty("--mx", `${x * 100}%`);
  card.style.setProperty("--my", `${y * 100}%`);
});

$("grid").addEventListener("pointerout", e => {
  const card = e.target.closest(".card");
  if (!card || card.contains(e.relatedTarget)) return;
  card.style.removeProperty("--rx");
  card.style.removeProperty("--ry");
});

// Reveal the table section on scroll
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: .15 });

document.querySelectorAll(".heading, .wrap").forEach(el => {
  el.classList.add("reveal");
  observer.observe(el);
});