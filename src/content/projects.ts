import { getCollection, type CollectionEntry } from 'astro:content';

export type ProjectKind = 'research' | 'engineering';
export type Project = CollectionEntry<ProjectKind>;

export async function getProjects(kind: ProjectKind) {
  const projects = await getCollection(kind);
  return projects.sort((a, b) =>
    (a.data.featured ?? Infinity) - (b.data.featured ?? Infinity) ||
    (b.data.year ?? 0) - (a.data.year ?? 0) ||
    a.data.title.localeCompare(b.data.title));
}

export function projectPath(project: Project) {
  return project.body?.trim() ? `/${project.collection}/${project.id}/` : undefined;
}
