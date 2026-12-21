import type { projectExperiences } from './data/experiences';

export type SkillSelection = {
  selectedSkill: string | null;
  onSelectSkill: (skill: string | null) => void;
};

export type Project = {
  id: string;
  name: string;
  category: string;
  tagline?: string;
  problem: string;
  built: string;
  contribution: string;
  tags: string[];
  scope: string;
  evidence: string[];
  repo: string | null;
  demo?: string | null;
  image?: string | null;
  imageLabel?: string | null;
  imageAlt?: string | null;
  team?: boolean;
  notice?: string | null;
  repositoryVisibility?: string;
  previewItems?: string[];
};

export type Experience = (typeof projectExperiences)[keyof typeof projectExperiences];
