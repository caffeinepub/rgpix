import { useCallback, useEffect, useState } from "react";
import type { Project } from "../types";

const STORAGE_KEY = "rgpix_projects";

const SAMPLE_PROJECTS: Project[] = [
  {
    id: "proj-001",
    name: "Green Valley Farmland Survey",
    description:
      "Agricultural land assessment for irrigation planning. Coverage of 450 hectares of wheat and corn fields.",
    location: "Kansas, USA",
    createdAt: "2026-03-10T09:00:00Z",
    imageIds: [],
    mapCenter: [38.5, -98.35],
    mapZoom: 12,
    thumbnail: "/assets/generated/project-farmland.dim_600x400.jpg",
  },
  {
    id: "proj-002",
    name: "Downtown Construction Monitor",
    description:
      "Monthly progress tracking for a 24-storey mixed-use development. 3D point cloud generation enabled.",
    location: "Chicago, USA",
    createdAt: "2026-03-18T14:00:00Z",
    imageIds: [],
    mapCenter: [41.878, -87.629],
    mapZoom: 15,
    thumbnail: "/assets/generated/project-construction.dim_600x400.jpg",
  },
  {
    id: "proj-003",
    name: "Pacific Coastal Erosion Study",
    description:
      "Bi-annual coastal monitoring project tracking erosion patterns and sediment transport.",
    location: "Oregon Coast, USA",
    createdAt: "2026-03-24T11:30:00Z",
    imageIds: [],
    mapCenter: [44.6, -124.05],
    mapZoom: 13,
    thumbnail: "/assets/generated/project-coastal.dim_600x400.jpg",
  },
];

function loadProjects(): Project[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored) as Project[];
    }
  } catch {
    // ignore
  }
  return SAMPLE_PROJECTS;
}

function saveProjects(projects: Project[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
  } catch {
    // ignore
  }
}

export function useProjectStore() {
  const [projects, setProjectsState] = useState<Project[]>(loadProjects);

  useEffect(() => {
    saveProjects(projects);
  }, [projects]);

  const createProject = useCallback(
    (data: Omit<Project, "id" | "createdAt" | "imageIds">) => {
      const project: Project = {
        ...data,
        id: `proj-${Date.now()}`,
        createdAt: new Date().toISOString(),
        imageIds: [],
      };
      setProjectsState((prev) => [project, ...prev]);
      return project;
    },
    [],
  );

  const updateProject = useCallback((id: string, updates: Partial<Project>) => {
    setProjectsState((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...updates } : p)),
    );
  }, []);

  const deleteProject = useCallback((id: string) => {
    setProjectsState((prev) => prev.filter((p) => p.id !== id));
  }, []);

  const addImageToProject = useCallback(
    (projectId: string, imageId: string) => {
      setProjectsState((prev) =>
        prev.map((p) =>
          p.id === projectId ? { ...p, imageIds: [...p.imageIds, imageId] } : p,
        ),
      );
    },
    [],
  );

  const getProject = useCallback(
    (id: string) => projects.find((p) => p.id === id),
    [projects],
  );

  return {
    projects,
    createProject,
    updateProject,
    deleteProject,
    addImageToProject,
    getProject,
  };
}
