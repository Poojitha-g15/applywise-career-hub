const STORAGE_KEY = "applywise-career-hub-jobs";

const starterJobs = [
  {
    id: crypto.randomUUID(),
    title: "Junior Frontend Developer",
    company: "BrightPath Labs",
    location: "Remote",
    link: "https://example.com/frontend-developer",
    status: "Saved",
    priority: "High",
    skills: ["React", "JavaScript", "CSS", "Git"],
    notes: "Strong match for portfolio projects. Update resume with React dashboard project before applying.",
    createdAt: Date.now() - 1000 * 60 * 60 * 24 * 1,
  },
  {
    id: crypto.randomUUID(),
    title: "Software Engineer Intern",
    company: "Northstar Systems",
    location: "New York, NY",
    link: "https://example.com/software-engineer-intern",
    status: "Applied",
    priority: "Medium",
    skills: ["Python", "SQL", "APIs", "Problem Solving"],
    notes: "Application submitted. Follow up with recruiter after one week.",
    createdAt: Date.now() - 1000 * 60 * 60 * 24 * 4,
  },
  {
    id: crypto.randomUUID(),
    title: "Data Analyst Trainee",
    company: "MetroHealth Analytics",
    location: "Hybrid",
    link: "https://example.com/data-analyst-trainee",
    status: "Interviewing",
    priority: "High",
    skills: ["Excel", "SQL", "Tableau", "Communication"],
    notes: "Prepare one project story about data cleaning and one story about teamwork.",
    createdAt: Date.now() - 1000 * 60 * 60 * 24 * 7,
  },
];

const storyPrompts = [
  {
    title: "Project impact",
    prompt: "Describe a project where you solved a real problem. Mention the goal, your action, and the result.",
  },
  {
    title: "Team conflict",
    prompt: "Prepare a short story about disagreement, how you communicated, and what changed after that.",
  },
  {
    title: "Learning fast",
    prompt: "Pick a time you learned a new tool quickly and used it to finish something important.",
  },
];

let jobs = loadJobs();

const elements = {
  form: document.querySelector("#jobForm"),
  title: document.querySelector("#jobTitle"),
  company: document.querySelector("#company"),
  location: document.querySelector("#location"),
  link: document.querySelector("#jobLink"),
  status: document.querySelector("#status"),
  priority: document.querySelector("#priority"),
  skills: document.querySelector("#skills"),
  notes: document.querySelector("#notes"),
  search: document.querySelector("#searchInput"),
  statusFilter: document.querySelector("#statusFilter"),
  sortSelect: document.querySelector("#sortSelect"),
  list: document.querySelector("#jobList"),
  template: document.querySelector("#jobTemplate"),
  totalJobs: document.querySelector("#totalJobs"),
  savedJobs: document.querySelector("#savedJobs"),
  appliedJobs: document.querySelector("#appliedJobs"),
  interviewJobs: document.querySelector("#interviewJobs"),
  focusScore: document.querySelector("#focusScore"),
  focusMessage: document.querySelector("#focusMessage"),
  exportBtn: document.querySelector("#exportBtn"),
  resetBtn: document.querySelector("#resetBtn"),
  storyCards: document.querySelector("#storyCards"),
};

function loadJobs() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) return starterJobs;

  try {
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed : starterJobs;
  } catch (error) {
    console.warn("Could not read saved jobs. Loading starter jobs.", error);
    return starterJobs;
  }
}

function saveJobs() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(jobs));
}

function normalizeSkills(value) {
  return value
    .split(",")
    .map((skill) => skill.trim())
    .filter(Boolean);
}

function calculateScore(job) {
  const base = Math.min(55, job.skills.length * 10);
  const priorityBoost = { High: 25, Medium: 14, Low: 6 }[job.priority] ?? 8;
  const statusBoost = {
    Saved: 5,
    Applied: 12,
    Interviewing: 20,
    Offer: 25,
    Rejected: 0,
  }[job.status] ?? 5;
  const remoteBoost = /remote|hybrid/i.test(job.location) ? 5 : 0;

  return Math.min(100, base + priorityBoost + statusBoost + remoteBoost);
}

function scoreClass(score) {
  if (score >= 75) return "high";
  if (score >= 50) return "medium";
  return "low";
}

function priorityValue(priority) {
  return { High: 3, Medium: 2, Low: 1 }[priority] ?? 0;
}

function filteredJobs() {
  const query = elements.search.value.trim().toLowerCase();
  const status = elements.statusFilter.value;
  const sortBy = elements.sortSelect.value;

  const result = jobs.filter((job) => {
    const haystack = [
      job.title,
      job.company,
      job.location,
      job.status,
      job.priority,
      job.notes,
      job.skills.join(" "),
    ]
      .join(" ")
      .toLowerCase();

    const matchesQuery = !query || haystack.includes(query);
    const matchesStatus = status === "All" || job.status === status;
    return matchesQuery && matchesStatus;
  });

  return result.sort((a, b) => {
    if (sortBy === "recent") return b.createdAt - a.createdAt;
    if (sortBy === "priority") return priorityValue(b.priority) - priorityValue(a.priority);
    return calculateScore(b) - calculateScore(a);
  });
}

function renderJobs() {
  elements.list.innerHTML = "";
  const visibleJobs = filteredJobs();

  if (visibleJobs.length === 0) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = "No jobs match your filters. Add a role or change the search.";
    elements.list.appendChild(empty);
    return;
  }

  visibleJobs.forEach((job) => {
    const score = calculateScore(job);
    const node = elements.template.content.cloneNode(true);

    node.querySelector(".job-title").textContent = job.title;
    node.querySelector(".job-company").textContent = `${job.company} · ${job.location}`;
    node.querySelector(".score-pill").textContent = `${score}% fit`;
    node.querySelector(".score-pill").classList.add(scoreClass(score));
    node.querySelector(".job-notes").textContent = job.notes || "No notes yet.";

    const meta = node.querySelector(".meta-row");
    meta.innerHTML = `
      <span>${job.status}</span>
      <span>${job.priority} priority</span>
      <span>Added ${formatDate(job.createdAt)}</span>
    `;

    const tags = node.querySelector(".skill-tags");
    tags.innerHTML = "";
    job.skills.forEach((skill) => {
      const tag = document.createElement("span");
      tag.className = "skill-tag";
      tag.textContent = skill;
      tags.appendChild(tag);
    });

    const statusControl = node.querySelector(".status-control");
    statusControl.value = job.status;
    statusControl.addEventListener("change", () => updateJobStatus(job.id, statusControl.value));

    const link = node.querySelector(".job-link");
    if (job.link) {
      link.href = job.link;
    } else {
      link.setAttribute("aria-disabled", "true");
      link.textContent = "No link";
      link.addEventListener("click", (event) => event.preventDefault());
    }

    node.querySelector(".delete-btn").addEventListener("click", () => deleteJob(job.id));
    elements.list.appendChild(node);
  });
}

function renderDashboard() {
  const total = jobs.length;
  const saved = jobs.filter((job) => job.status === "Saved").length;
  const applied = jobs.filter((job) => job.status === "Applied").length;
  const interviewing = jobs.filter((job) => job.status === "Interviewing").length;
  const average = total
    ? Math.round(jobs.reduce((sum, job) => sum + calculateScore(job), 0) / total)
    : 0;

  elements.totalJobs.textContent = total;
  elements.savedJobs.textContent = saved;
  elements.appliedJobs.textContent = applied;
  elements.interviewJobs.textContent = interviewing;
  elements.focusScore.textContent = `${average}%`;

  if (average >= 75) {
    elements.focusMessage.textContent = "Great pipeline. Prioritize high-fit jobs and follow up today.";
  } else if (average >= 50) {
    elements.focusMessage.textContent = "Solid start. Add skill notes and apply to the strongest roles first.";
  } else if (total > 0) {
    elements.focusMessage.textContent = "Improve fit by finding roles closer to your skills and goals.";
  } else {
    elements.focusMessage.textContent = "Add jobs to build your search pipeline.";
  }
}

function renderStoryCards() {
  elements.storyCards.innerHTML = "";
  storyPrompts.forEach((item) => {
    const card = document.createElement("div");
    card.className = "story-card";
    card.innerHTML = `<strong>${item.title}</strong><p>${item.prompt}</p>`;
    elements.storyCards.appendChild(card);
  });
}

function formatDate(timestamp) {
  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
  }).format(new Date(timestamp));
}

function updateJobStatus(id, status) {
  jobs = jobs.map((job) => (job.id === id ? { ...job, status } : job));
  saveJobs();
  render();
}

function deleteJob(id) {
  jobs = jobs.filter((job) => job.id !== id);
  saveJobs();
  render();
}

function exportJobs() {
  const file = new Blob([JSON.stringify(jobs, null, 2)], { type: "application/json" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(file);
  link.download = "applywise-career-hub-jobs.json";
  link.click();
  URL.revokeObjectURL(link.href);
}

function resetDemo() {
  jobs = starterJobs.map((job) => ({ ...job, id: crypto.randomUUID() }));
  saveJobs();
  render();
}

function handleSubmit(event) {
  event.preventDefault();

  const newJob = {
    id: crypto.randomUUID(),
    title: elements.title.value.trim(),
    company: elements.company.value.trim(),
    location: elements.location.value.trim(),
    link: elements.link.value.trim(),
    status: elements.status.value,
    priority: elements.priority.value,
    skills: normalizeSkills(elements.skills.value),
    notes: elements.notes.value.trim(),
    createdAt: Date.now(),
  };

  jobs.unshift(newJob);
  saveJobs();
  elements.form.reset();
  render();
}

function render() {
  renderDashboard();
  renderJobs();
}

elements.form.addEventListener("submit", handleSubmit);
elements.search.addEventListener("input", renderJobs);
elements.statusFilter.addEventListener("change", renderJobs);
elements.sortSelect.addEventListener("change", renderJobs);
elements.exportBtn.addEventListener("click", exportJobs);
elements.resetBtn.addEventListener("click", resetDemo);

renderStoryCards();
render();
