import { cache } from "react";
import { getActiveCampaign } from "./repo";
import { effectiveVotingState, type VotingStatus } from "./state";

/** States in which People's Choice is shown to the public at all. */
const PUBLIC_STATES: VotingStatus[] = ["open", "paused", "closed", "finalised"];

/**
 * People's Choice stays hidden (no menu links, page, FAQs, rules or contestant voting panels)
 * until the organiser opens a campaign in Admin → Voting. Organiser request, 4 Dec 2026:
 * "we will open it up once we have the contestants finalised".
 */
export const isPeoplesChoicePublic = cache(async (): Promise<boolean> => {
  const campaign = await getActiveCampaign();
  return !!campaign && PUBLIC_STATES.includes(effectiveVotingState(campaign));
});
