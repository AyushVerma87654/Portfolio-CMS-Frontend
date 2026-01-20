import { SkillMap } from "../models/skill";

export const calculateGroupedSkills = (skills: SkillMap) =>
  skills.reduce<Record<string, typeof skills>>((acc, skill) => {
    acc[skill.category] = acc[skill.category] || [];
    acc[skill.category].push(skill);
    return acc;
  }, {});
