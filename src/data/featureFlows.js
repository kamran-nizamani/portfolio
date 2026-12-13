import { projectExperiences } from './experiences.js';

// These sequences explain the existing content. Animation does not represent
// live project activity, a submitted message, or a completed research result.
const additionalProjectFlows = {
  "rul-lstm": {"label":"RUL prediction experiment","steps":[{"id":"window","label":"Sensor windows"},{"id":"predict","label":"LSTM prediction"},{"id":"evaluate","label":"Evaluate RUL"}]},
  "autobugfix": {"label":"Bug investigation","steps":[{"id":"issue","label":"Record issue"},{"id":"triage","label":"AI triage"},{"id":"review","label":"Review diagnostics"}]},
  "docspace": {"label":"Document workflow","steps":[{"id":"create","label":"Create or import"},{"id":"edit","label":"Edit document"},{"id":"share","label":"Export or demo share"}]},
  "openresearch": {"label":"Research reading workflow","steps":[{"id":"discover","label":"Explore sample papers"},{"id":"compare","label":"Read and compare"},{"id":"notes","label":"Record notes"}]},
  "aether": {"label":"Evidence-first issue triage","steps":[{"id":"snapshot","label":"Snapshot source"},{"id":"rank","label":"Rank evidence"},{"id":"review","label":"Checklist or abstain"}]},

  apiforge: {
    label: 'Contract compiler',
    steps: [
      { id: 'contract', label: 'Contract DSL' },
      { id: 'compile', label: 'Compile' },
      { id: 'artifacts', label: 'API artifacts' },
    ],
  },
  amanatvote: {
    label: 'Voting prototype',
    steps: [
      { id: 'identity', label: 'Identity checks' },
      { id: 'ballots', label: 'Encrypted ballots' },
      { id: 'inclusion', label: 'Inclusion audit' },
    ],
  },
};

export function getProjectFlow(project) {
  if (!project?.id) return null;

  const experience = projectExperiences[project.id];
  if (experience?.steps) {
    return {
      label:
        project.id === 'intelligentquery'
          ? 'Search pipeline · backend unavailable'
          : 'Implementation steps',
      steps: experience.steps.map(({ id, label }) => ({
        id,
        label:
          project.id === 'agentiq' && id === 'archive'
            ? `${label} (optional)`
            : label,
      })),
    };
  }

  return Object.hasOwn(additionalProjectFlows, project.id)
    ? additionalProjectFlows[project.id]
    : null;
}

// Page sequences are reading and preparation paths grounded in the page's
// existing content and actions, not claims of running software or services.
export const pageFeatureFlows = {
  Projects: {
    label: 'Explore the projects',
    steps: [
      { id: 'focus', label: 'Choose a focus' },
      { id: 'case-study', label: 'Read a case study' },
      { id: 'evidence', label: 'Inspect the evidence' },
    ],
  },
  Research: {
    label: 'Research approach',
    steps: [
      { id: 'questions', label: 'Questions' },
      { id: 'prototype', label: 'Prototype' },
      { id: 'evaluate', label: 'Evaluate' },
    ],
  },
  'Open source': {
    label: 'Contribution process',
    steps: [
      { id: 'propose', label: 'Propose' },
      { id: 'review', label: 'Review' },
      { id: 'contribution', label: 'Contribution' },
    ],
  },
  Skills: {
    label: 'Explore a skill',
    steps: [
      { id: 'technology', label: 'Choose a technology' },
      { id: 'project', label: 'See the project' },
      { id: 'source', label: 'Read the source' },
    ],
  },
  Learning: {
    label: 'Explore the learning record',
    steps: [
      { id: 'coursework', label: 'Read coursework' },
      { id: 'skills', label: 'Explore skills' },
      { id: 'projects', label: 'See project context' },
    ],
  },
  Experience: {
    label: 'Explore engineering experience',
    steps: [
      { id: 'education', label: 'Education' },
      { id: 'projects', label: 'Projects' },
      { id: 'skills', label: 'Skills & learning' },
    ],
  },
  Contact: {
    label: 'Prepare a conversation',
    steps: [
      { id: 'template', label: 'Choose a template' },
      { id: 'details', label: 'Add your details' },
      { id: 'email', label: 'Open email draft' },
    ],
  },
  Apply: {
    label: 'Prepare an opportunity',
    steps: [
      { id: 'template', label: 'Choose a template' },
      { id: 'details', label: 'Describe the opportunity' },
      { id: 'email', label: 'Open email draft' },
    ],
  },
  About: {
    label: 'Meet the developer',
    steps: [
      { id: 'background', label: 'Background' },
      { id: 'interests', label: 'Technical interests' },
      { id: 'work', label: 'Explore the work' },
    ],
  },
  Résumé: {
    label: 'Review the résumé',
    steps: [
      { id: 'education', label: 'Education & skills' },
      { id: 'contributions', label: 'Projects & contributions' },
      { id: 'download', label: 'Download résumé' },
    ],
  },
};
