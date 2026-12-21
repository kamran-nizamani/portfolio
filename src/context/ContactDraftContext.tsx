import { createContext, useContext, useMemo, useRef, useState } from 'react';

export type ContactTemplate = { id: string; subject: string; message: string; label: string; project?: { id: string; name: string; repo: string | null; repositoryVisibility: string } };
type Choice = {template: ContactTemplate; source: 'project' | 'template'};
const ContactDraftContext = createContext<ReturnType<typeof useDraftState> | null>(null);

// Mount this provider above the routes. Visitor text belongs only to this React
// session: it is never serialized to browser storage or sent to a server.
function useDraftState() {
  const [draft, setDraft] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [baseline, setBaseline] = useState<Pick<ContactTemplate, "subject" | "message"> | null>(null);
  const [activeTemplate, setActiveTemplate] = useState<string | null>(null);
  const [activeProject, setActiveProject] = useState<ContactTemplate["project"] | null>(null);
  const [pendingTemplate, setPendingTemplate] = useState<Choice | null>(null);
  const handledProjectRequestRef = useRef<string | number | null>(null);

  return useMemo(
    () => ({
      draft,
      setDraft,
      baseline,
      setBaseline,
      activeTemplate,
      setActiveTemplate,
      activeProject,
      setActiveProject,
      pendingTemplate,
      setPendingTemplate,
      handledProjectRequestRef,
    }),
    [draft, baseline, activeTemplate, activeProject, pendingTemplate],
  );

}

export function ContactDraftProvider({ children }: {children: React.ReactNode}) {
  const value = useDraftState();
  return (
    <ContactDraftContext.Provider value={value}>
      {children}
    </ContactDraftContext.Provider>
  );
}

export function useContactDraft() {
  const context = useContext(ContactDraftContext);
  if (!context)
    throw new Error('Contact must be rendered inside ContactDraftProvider.');
  return context;
}
