import { projects } from "@/constants/dashboardMockData";

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const projectService = {
  fetchProjects: async () => {
    await delay(800);
    return projects;
  },
  
  fetchProjectById: async (id: number) => {
    await delay(500);
    const project = projects.find((p) => p.id === id);
    if (!project) throw new Error("Project not found");
    return project;
  },

  createProject: async (data: any) => {
    await delay(1000);
    return { ...data, id: Date.now() };
  }
};

export const authService = {
  login: async (credentials: any) => {
    await delay(1000);
    return {
      token: "mock-jwt-token",
      user: {
        id: "1",
        name: "John Doe",
        email: "john@structureai.eu",
        role: "admin",
      }
    };
  },
  
  logout: async () => {
    await delay(300);
    return true;
  }
};
