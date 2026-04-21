const STORAGE_KEY = "social-media-studio-projects";

export function loadProjects() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveProject(project) {
  const existing = loadProjects();
  const id = project.id || crypto.randomUUID();
  const next = [
    { ...project, id, updatedAt: new Date().toISOString() },
    ...existing.filter((item) => item.id !== id),
  ].slice(0, 15);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  return id;
}
