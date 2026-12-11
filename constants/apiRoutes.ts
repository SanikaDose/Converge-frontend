/**
 * Every backend route the app calls, in one place — the frontend mirror of
 * `converge_backend/src/constants/routeConstants.ts`. `main.root` is the
 * backend's global prefix. Endpoints build URLs from these instead of inlining
 * strings, so a moved route is one edit on each side.
 */
export const apiRoutes = {
  main: {
    root: 'api/v1',
  },

  auth: {
    root: 'auth',
    login: 'login',
    me: 'me',
    updateProfile: 'profile',
    changePassword: 'change-password',
    forgotPassword: 'forgot-password',
    verifyOtp: 'verify-otp',
    resetPassword: 'reset-password',
  },
  projects: {
    root: 'projects',
    getList: '',
    // Bulk board fetch: index + full details for every project in one request.
    board: 'board',
    // Lean, server-computed payload for the dashboard.
    dashboard: 'dashboard',
    create: '',
    getById: (id: string) => id,
    // Live Gitea existence check for a project's repos.
    repoStatus: (id: string) => `${id}/repos`,
    updateById: (id: string) => id,
    deleteById: (id: string) => id,
  },

  tickets: {
    root: 'tickets',
    getList: '',
    create: '',
    updateById: (id: string) => id,
    deleteById: (id: string) => id,
  },

  miscTasks: {
    root: 'misc-tasks',
    getList: '',
    create: '',
    updateById: (id: string) => id,
    updateStatusById: (id: string) => `${id}/status`,
    deleteById: (id: string) => id,
  },

  projectTemplates: {
    root: 'project-templates',
    list: '',
    create: '',
    getOne: (templateId: string) => `${templateId}`,
    updateTemplate: (templateId: string) => `${templateId}`,
    deleteTemplate: (templateId: string) => `${templateId}`,
    addPhase: (templateId: string) => `${templateId}/phases`,
    updatePhase: (phaseId: string) => `phases/${phaseId}`,
    deletePhase: (phaseId: string) => `phases/${phaseId}`,
    addTask: (phaseId: string) => `phases/${phaseId}/tasks`,
    reorderTasks: (phaseId: string) => `phases/${phaseId}/tasks/reorder`,
    updateTask: (taskId: string) => `tasks/${taskId}`,
    deleteTask: (taskId: string) => `tasks/${taskId}`,
  },

  employees: {
    root: 'employees',
    getList: '',
    create: '',
    updateById: (id: string) => id,
    deleteById: (id: string) => id,
  },

  teamPerformance: {
    root: 'team-performance',
    getList: '',
  },

  dashboard: {
    root: 'dashboard-summary',
    getSummary: '',
  },

  notifications: {
    root: 'notifications',
    getList: '',
    markRead: 'mark-read',
  },

  scrum: {
    root: 'scrum',
    getByDate: '',
    save: '',
  },
} as const;

/** Joins a controller root and an endpoint path, tolerating an empty path. */
export const routePath = (root: string, path = ''): string => (path ? `${root}/${path}` : root);
