// NZ General Election 2026 — data for the /nz-election-live page.
// Official result declared by the NZ Electoral Commission on 27 November 2026.
// To post a new update (e.g. a coalition deal), add an item to the TOP of
// `updates` and change `lastUpdated`.

export type PartyResult = {
  name: string
  short: string
  bloc: 'right' | 'left' | 'other'
  color: string
  votePct: string
  electorate: number
  list: number
}

export const electionInfo = {
  title: 'NZ Election 2026',
  status: 'Official result: no bloc has a majority',
  electionDate: '7 November 2026',
  officialResultIso: '2026-11-27T14:00:00+13:00',
  officialResultLabel: 'Friday 27 November 2026',
  lastUpdated: '25 December 2026',
  totalSeats: 130,
  majority: 66,
  overhang: 10,
  specialVotes: '484,865',
  sourceUrl: 'https://electionresults.govt.nz/ge2026/',
}

export const parties: PartyResult[] = [
  { name: 'National', short: 'NAT', bloc: 'right', color: '#1f4e9c', votePct: '28.35%', electorate: 40, list: 0 },
  { name: 'ACT', short: 'ACT', bloc: 'right', color: '#f5c400', votePct: '10.54%', electorate: 1, list: 12 },
  { name: 'NZ First', short: 'NZF', bloc: 'right', color: '#222222', votePct: '9.60%', electorate: 0, list: 12 },
  { name: 'Labour', short: 'LAB', bloc: 'left', color: '#d82a20', votePct: '29.88%', electorate: 22, list: 14 },
  { name: 'Greens', short: 'GRN', bloc: 'left', color: '#2e9e44', votePct: '14.06%', electorate: 3, list: 14 },
  { name: 'Te Pāti Māori', short: 'TPM', bloc: 'left', color: '#7a1f2b', votePct: '0.63%', electorate: 5, list: 0 },
  { name: 'Opportunity', short: 'TOP', bloc: 'other', color: '#0fa3a3', votePct: '6.06%', electorate: 0, list: 7 },
]

export const flippedSeats = [
  { seat: 'Wairarapa', winner: 'Kieran McAnulty (Labour)', before: 'Mike Butterick (National)', margin: 81 },
  { seat: 'Hamilton East', winner: 'Georgie Dansey (Labour)', before: 'Ryan Hamilton (National)', margin: 173 },
  { seat: 'Wellington Bays', winner: 'Julie Anne Genter (Greens)', before: 'Craig Renney (Labour)', margin: 1610 },
]

export const updates = [
  {
    time: '24 Dec',
    headline: 'No coalition deal before Christmas; talks resume next week',
    body: 'National leader Christopher Luxon said on Christmas Eve that "we don\'t have a deal yet". National, ACT, NZ First and Opportunity are taking a short break and will resume talks in the week after Christmas. The caretaker government stays in place until a new one is formed.',
  },
  {
    time: '27 Nov',
    headline: 'Official result: National, ACT and NZ First fall one seat short',
    body: 'The Electoral Commission declared the official result. National lost two seats to finish on 40 and the Greens gained one to reach 17. National, ACT and NZ First have 65 of the 130 seats, one short of the 66 needed. Labour, the Greens and Te Pāti Māori have 58, and Opportunity holds the balance with 7. There were 484,865 special votes, and turnout was 77.2% of enrolled voters.',
  },
  {
    time: '16 Nov',
    headline: 'Day 9 of the special-vote count: 11 days to the official result',
    body: 'The Electoral Commission is still checking and counting about 399,000 special votes, including about 96,000 from overseas. No new results are released until the official count on Friday 27 November. On election-night figures, a swing of just one or two seats would take the National, ACT and NZ First coalition from 67 seats to 65, short of the 66 needed, which would put Opportunity in the kingmaker role.',
  },
  {
    time: '14 Nov',
    headline: 'Poll: 45% trust Luxon less after his Opportunity U-turn',
    body: 'A Stuff "Pulse of the Nation" survey of 533 people, taken after the election, found 45% are less likely to trust Christopher Luxon to keep his word after he met Opportunity\'s Qiulae Wong despite ruling the party out during the campaign. Only 8% said it made them more likely to trust him. Just 21% want MMP kept exactly as it is.',
  },
  {
    time: '14 Nov',
    headline: 'Right bloc only about 17,000 party votes ahead',
    body: 'The Post\'s Henry Cooke reports that National, ACT and NZ First are only about 17,000 party votes ahead of the rest of Parliament, compared with a gap of about 256,000 in 2023. The Post also estimates each overhang MP costs about $2.1 million over a three-year term, and this Parliament has 11 of them.',
  },
  {
    time: '13 Nov',
    headline: 'Special votes still being counted',
    body: 'About 399,000 special votes, roughly 14% of all votes, are still being checked and counted. Special votes have usually helped the left by one or two seats. The official result, and the start of formal coalition talks, is due on Friday 27 November.',
  },
  {
    time: '12 Nov',
    headline: 'Seymour has raised the finance job with Luxon',
    body: 'ACT leader David Seymour says he has discussed the finance minister role with Christopher Luxon, but only in terms of how a wider government would be formed, and that serious negotiations will wait until all votes are counted. The Council of Trade Unions has urged Luxon to keep finance with National and keep ACT away from workplace relations.',
  },
  {
    time: '10–11 Nov',
    headline: 'Wong meets Hipkins; Swarbrick says it is time to "pick a side"',
    body: 'Opportunity leader Qiulae Wong met Labour\'s Chris Hipkins for an hour, a day after meeting Luxon. Hipkins said the talk was about understanding each other\'s priorities. Wong says Opportunity will talk to National first but will turn to Labour if those talks stall. Greens co-leader Chlöe Swarbrick, who also caught up with Wong, has urged Opportunity to pick a side.',
  },
  {
    time: '10 Nov',
    headline: 'Opportunity: our five bottom lines will not move',
    body: 'Wong said her party\'s five bottom lines are the minimum for joining any government and will not be dropped to help either side. She said nobody wants another election and that New Zealanders would love a government by Christmas.',
  },
  {
    time: '10 Nov',
    headline: 'Luxon confirms talks with Opportunity\'s Qiulae Wong',
    body: 'The Prime Minister confirmed he has spoken with the Opportunity leader. He said New Zealanders would not thank the parties for going back to the polls if no government can be formed, but repeated that National can govern with its current partners and that everyone must wait for the special votes.',
  },
  {
    time: '10 Nov',
    headline: 'Hipkins: National "manipulated" the electoral system',
    body: 'The Labour leader pointed out that National lost the party vote but still won the most seats because of the overhang. Labour is waiting for the final count before deciding its next steps.',
  },
  {
    time: '10 Nov',
    headline: 'Chris Bishop says he is out of Parliament',
    body: 'The senior National minister lost Hutt South to Labour\'s Ginny Andersen by fewer than 900 votes and does not expect special votes to change it. He called the vote-splitting overhang campaign "terribly confusing for voters" and wants the electoral system reviewed.',
  },
  {
    time: '9–10 Nov',
    headline: '35 new MPs arrive at Parliament',
    body: 'Inductions for the new MPs began at Parliament while about 400,000 special votes are still being counted. National says any decision on replacing deputy leader Nicola Willis, who is out on preliminary figures, will wait for the final result.',
  },
  {
    time: '9 Nov, 1:45am NZT',
    headline: 'Live page opened: the wait for special votes begins',
    body: 'Neither Christopher Luxon nor Chris Hipkins has claimed victory. The Electoral Commission is now counting special votes, including votes from New Zealanders overseas. Nothing official changes until 27 November.',
  },
  {
    time: '8 Nov',
    headline: 'Luxon: "We have a pathway… but it is too close to call"',
    body: 'The Prime Minister said National is again the largest party and that ministers stay on under caretaker rules until the official result. He had ruled out working with Opportunity during the campaign; that question is now being asked again.',
  },
  {
    time: '7 Nov, late',
    headline: 'Hipkins does not concede',
    body: 'Speaking in Upper Hutt, the Labour leader told supporters that every vote matters and every vote must now be counted.',
  },
  {
    time: '7 Nov, late',
    headline: 'Big names at risk for National',
    body: 'National won no list seats on the night because its electorate wins already exceed its share of the party vote. That leaves list-only candidates such as deputy leader Nicola Willis outside Parliament on preliminary figures, and Chris Bishop trails in Hutt South.',
  },
  {
    time: '7 Nov, 11:30pm',
    headline: 'Preliminary count complete: coalition 67 of 131 seats',
    body: 'National, ACT and NZ First have 67 seats, one more than the 66 needed. Labour, the Greens and Te Pāti Māori have 57, and Opportunity enters Parliament with 7. Labour is narrowly ahead on the party vote.',
  },
]
