import { createContext, useContext, useState } from 'react';

const WorkspaceContext = createContext();

const MOCK_WORKSPACES = [
  { _id: 'ws_1', name: 'Linear Engine', slug: 'linear-engine', icon: '⚡', role: 'Owner' },
  { _id: 'ws_2', name: 'Notion Design System', slug: 'notion-design', icon: '🎨', role: 'Member' },
  { _id: 'ws_3', name: 'Vercel Deployments', slug: 'vercel-deploy', icon: '▲', role: 'Admin' },
];

export const WorkspaceProvider = ({ children }) => {
  const [workspaces, setWorkspaces] = useState(MOCK_WORKSPACES);
  const [activeWorkspace, setActiveWorkspace] = useState(MOCK_WORKSPACES[0]);

  const switchWorkspace = (id) => {
    const ws = workspaces.find((w) => w._id === id);
    if (ws) setActiveWorkspace(ws);
  };

  return (
    <WorkspaceContext.Provider
      value={{
        workspaces,
        activeWorkspace,
        switchWorkspace,
      }}
    >
      {children}
    </WorkspaceContext.Provider>
  );
};

export const useWorkspace = () => useContext(WorkspaceContext);
