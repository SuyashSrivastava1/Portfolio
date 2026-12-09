import researchJson from './json/research.json';
import type {
  Publication,
  ResearchData,
  ResearchExperience,
  ResearchInterest,
} from '../types';

const researchData: ResearchData = researchJson as ResearchData;

export const researchInterests: ResearchInterest[] = researchData.interests;
export const publications: Publication[] = researchData.publications;
export const researchExperiences: ResearchExperience[] = researchData.experiences;
export const futureResearchDirection: string = researchData.futureResearchDirection;
