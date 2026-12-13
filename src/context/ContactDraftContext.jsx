import { createContext, useContext, useMemo, useRef, useState } from 'react';

const ContactDraftContext = createContext(null);

// Mount this provider above the routes. Visitor text belongs only to this React
// session: it is never serialized to browser storage or sent to a server.
export function ContactDraftProvider({ children }) {
  const [draft, setDraft] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [baseline, setBaseline] = useState(null);
  const [activeTemplate, setActiveTemplate] = useState(null);
  const [activeProject, setActiveProject] = useState(null);
  const [pendingTemplate, setPendingTemplate] = useState(null);
  const handledProjectRequestRef = useRef(null);

  const value = useMemo(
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
