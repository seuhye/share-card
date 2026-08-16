import { Locale } from "./question";

// Team has been intentionally removed from the data model. A Room is now
// the only unit of grouping: everyone in the same Room shares one
// usedQuestionIds list, so question-repeat prevention is scoped to the
// Room, not to any sub-group within it.
export type Room = {
  id: string;
  name: string;
  usedQuestionIds: string[];
  createdAt: string;
  defaultLocale: Locale;
};
