import { climateQuestions } from './climate';
import { geographyQuestions } from './geography';
import { urbanFormQuestions } from './urbanForm';
import { architectureQuestions } from './architecture';
import { historyQuestions } from './history';
import { cultureQuestions } from './culture';
import { economyQuestions } from './economy';
import { dailyLifeQuestions } from './dailyLife';
import { societyQuestions } from './society';
import { governanceQuestions } from './governance';
import { symbolsQuestions } from './symbols';
import { networksQuestions } from './networks';
import { lifeStageQuestions } from './lifeStage';
import { localDistinctionQuestions } from './localDistinction';
import { highInformationQuestions } from './highInformation';
import { curatedIdentityQuestions } from './curatedIdentity';
import { curatedRoundTwoQuestions } from './curatedRoundTwo';
import { curatedRoundThreeQuestions } from './curatedRoundThree';
import { valenceSafeQuestions } from './valenceSafeQuestions';
import { contextQuestions } from './contextQuestions';
import { applyQuestionQuality } from './quality';
import type { Question } from '../../types';

const rawQuestions: Question[] = [
  ...climateQuestions,
  ...geographyQuestions,
  ...urbanFormQuestions,
  ...architectureQuestions,
  ...historyQuestions,
  ...cultureQuestions,
  ...economyQuestions,
  ...dailyLifeQuestions,
  ...societyQuestions,
  ...governanceQuestions,
  ...symbolsQuestions,
  ...networksQuestions,
  ...lifeStageQuestions,
  ...localDistinctionQuestions,
  ...highInformationQuestions,
  ...curatedIdentityQuestions,
  ...curatedRoundTwoQuestions,
  ...curatedRoundThreeQuestions,
  ...valenceSafeQuestions,
  ...contextQuestions,
];

export const questions = applyQuestionQuality(rawQuestions);
