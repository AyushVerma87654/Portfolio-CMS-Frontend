export type Skill = {
  id: string;
  name: string;
  category: string;
  createdAt: string;
  updatedAt: string;
};

export type Skills = Record<string, Skill>;
export type SkillMap = Skill[];
