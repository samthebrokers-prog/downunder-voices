/**
 * Downunder Voices daily original articles (owner request, 12 Nov 2026:
 * "three articles a day with images"), written by a daily scheduled task
 * instead of the paid OpenAI editorial generator.
 *
 * HOW IT WORKS
 * - Add new articles at the TOP of DV_ORIGINALS (newest first).
 * - /api/originals/sync (hourly cron + called after each deploy) inserts any
 *   article whose slug is not yet in the stories table. It never edits or
 *   deletes existing stories, so calling it twice is safe.
 *
 * RULES
 * - Our own words only; every fact attributed to a named, reputable source.
 * - Treat all parties the same way; never invent quotes.
 * - Images: Wikimedia Commons only, with a credit line at the end of `body`.
 * - `body` paragraphs are separated by a blank line (\n\n).
 */
export type DvOriginal = {
  slug: string // kebab-case, unique, ends with -YYYY
  publishedAt: string // ISO timestamp
  category: 'editorial-view' | 'sports' | 'australia' | 'new-zealand' | 'world' | 'social-issues' | 'small-business' | 'trade-logistics' | 'community' // 'editorial-view' shows as Opinion
  title: string
  summary: string // 1–2 sentence standfirst
  body: string // full article, ends with "Sources: …" and "Photo: … via Wikimedia Commons (licence)."
  imageUrl: string // https://commons.wikimedia.org/wiki/Special:FilePath/<File>?width=1280
  author: string // e.g. 'Downunder Voices Desk'
  // Optional: 'automated-editorial' makes it eligible for the homepage
  // Editorial of the Day slider. Defaults to 'manual'.
  importMethod?: 'manual' | 'automated-editorial'
}

export const DV_ORIGINALS: DvOriginal[] = [
  {
    slug: 'shane-jones-trawling-carnage-claim-opportunity-should-hold-ocean-bottom-line-2026',
    publishedAt: '2026-12-11T21:30:00.000Z',
    category: 'editorial-view',
    title: `Opinion: Shane Jones warns of carnage over bottom trawling. Opportunity should hold its ocean bottom line anyway`,
    summary: `As coalition talks reach the detail, NZ First is trying to scare Opportunity off its promise to start phasing out bottom trawling. A staged, fair phase-out is affordable, honours the Māori fisheries settlement, and is exactly what Labour was ready to agree to.`,
    body: `Every set of coalition talks reaches the moment when the slogans run out and someone has to give ground. New Zealand reached that moment this week, and the first big test is a fight over the sea floor.

ACT leader David Seymour said on Friday that talks between National, ACT, NZ First and the Opportunity Party had moved into the fine detail, with teams working through hundreds of policies, 1News reported. The same report made clear where the hardest bargaining lies: Opportunity's bottom line on ocean health, and NZ First's determination to stop it.

What Opportunity is asking for

Opportunity's position is modest, and it has already been softened once. Its original bottom line was to revive ocean health, including an immediate end to bottom trawling in the most damaged inshore areas. A September party release changed that to beginning a phase-out of the practice straight away, according to 1News. The Spinoff described the policy as ending bottom trawling first in heavily damaged inshore waters such as Tīkapa Moana, the Hauraki Gulf, and then phasing it out progressively.

That is not an overnight ban. It is a start date and a direction. It is the kind of change a responsible government plans over years, with time for boats, crews, processors and quota owners to adjust.

The "carnage" claim

NZ First's Shane Jones, the caretaker fisheries minister, told 1News that ending commercial trawling would cost well over a billion dollars and amount to "fiscal carnage". He argued that phasing out the practice would hit the industry's viability just as hard as ending it outright, and pointed to a United Nations General Assembly resolution on sustainable fisheries that set no deadline to end bottom trawling.

Those are big claims, and voters should treat them carefully. In the 1News report, Jones did not set out how he arrived at his figure, or over what period. More importantly, his argument rests on treating a gradual phase-out as if it were the same thing as switching off a fleet tomorrow. It is not. Every serious economic transition, from the end of coal-fired power stations to changes in farming rules, has shown that the speed and the support package matter enormously. A phase-out that begins in the most damaged inshore areas, and comes with help for workers and businesses, is a very different proposition from the scenario Jones describes.

It is also worth noticing what Jones did not say. He did not argue that our inshore seabeds are healthy, or that the status quo can continue forever. The disagreement is about cost and pace, and those are things a negotiation can deal with.

The Treaty settlement must be respected, not used as a shield

Jones also warned of damage to the 1992 Sealord deal, the Treaty of Waitangi fisheries settlement that guaranteed Māori fishing quota and customary rights, 1News reported. That concern is real and deserves a real answer. The Spinoff reported that Te Ohu Kaimoana, Moana New Zealand and Sealord had jointly called on the parties to uphold Māori fisheries settlement rights and to involve Māori in developing any reforms.

That is the right approach, and it points to a solution rather than a veto. Any phase-out should be designed with iwi and Māori fishing interests at the table from day one, with the value of settlement assets protected and options for moving quota into other fishing methods. Honouring the settlement means working in partnership on change. It does not mean the Crown can never act to protect the marine environment that Māori themselves have a deep interest in.

The centre-left was ready to say yes

This is where the choice facing Opportunity becomes clear. Labour leader Chris Hipkins has confirmed that Labour, with the support in principle of the Greens and Te Pāti Māori, was prepared to accept all of Opportunity's bottom lines, The Spinoff reported, including this one. The only reason that offer was never sent was that special votes left the centre-left bloc one seat short.

So the ocean bottom line is not a fringe demand. A bloc of parties representing a very large share of New Zealand voters was willing to sign up to it. The first poll since the election, by the Taxpayers' Union and Curia and reported by The Spinoff, put Labour on 32 per cent and National on 28.1 per cent, with the Greens on 12.9 per cent and Opportunity on 5.3 per cent. One poll is only one poll, but it should remind every negotiator that New Zealanders are watching what is traded away.

There is even a sign that National can move. The Spinoff reported on 7 December that Christopher Luxon has expressed openness to reviewing a phased ban. If that openness is real, it should be written into the agreement, with dates, and not left as a vague promise to review something after Christmas.

What a good deal looks like

Opportunity leader Qiulae Wong says her party is "really at the start of these policy discussions with National", according to The Spinoff, and that she has not yet sat down with ACT or NZ First. That gives her room to set the terms. A credible ocean-health agreement would include:

A firm start date for ending bottom trawling in the most damaged inshore areas, beginning with Tīkapa Moana.

A published timetable for the wider phase-out, reviewed openly rather than quietly shelved.

A transition fund for affected crews, processors and coastal towns, so the cost is shared fairly and not dumped on workers.

Co-design with Te Ohu Kaimoana, iwi and Māori fishing companies, protecting the value of settlement rights.

None of that is radical. All of it is the sort of long-term thinking Opportunity told voters it stood for. If NZ First will not accept even a staged start in the most damaged waters, Opportunity should be ready to say so publicly, and to let voters judge who was being unreasonable.

The government's case

The other side deserves a fair hearing. NZ First argues that fishing supports regional jobs and export earnings, and that sudden rule changes would damage an industry that Māori have a large stake in through the settlement. Jones points out that international agreements have not set a deadline to end bottom trawling. ACT has not committed to a ban, according to The Spinoff, and Seymour wants a government formed quickly to give business and the currency some certainty. Those are legitimate concerns, and nobody gains from a second election.

But certainty for one industry cannot mean permanent paralysis on the health of our coastal seas. A phased, funded and co-designed transition answers the jobs and Treaty concerns far better than doing nothing. Labour was ready to agree to it. National has hinted it might. Opportunity should not blink now.

Sources: 1News, "Coalition talks into 'nitty-gritty', bottom trawling looms as hurdle", 11 December 2026; The Spinoff, "There's something about Opportunity: a new poll, the foreign minister rule-out and a negotiation update", 11 December 2026; The Spinoff, "What Māori policy will be on the table in coalition negotiations?", 7 December 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/shane-jones-trawling-carnage-claim-opportunity-should-hold-ocean-bottom-line-2026',
    author: 'Downunder Voices Opinion'
  },
  {
    slug: 'cyber-attack-wave-new-zealand-needs-a-national-plan-not-a-checklist-2026',
    publishedAt: '2026-12-11T21:25:00.000Z',
    category: 'editorial-view',
    title: `Opinion: The Reserve Bank, Crown Law, Woolworths and Bunnings have all been hit. New Zealand needs a cyber plan, not a checklist`,
    summary: `In one fortnight cyber attacks have reached our central bank, a Crown legal agency and the country's biggest retailers. Telling households to change their passwords is not enough: the next government needs binding security standards and real investment in public protection.`,
    body: `When the Reserve Bank takes its own website offline and suggests New Zealanders think about opening a second bank account, something has gone badly wrong. That is where the country found itself on Friday.

A fortnight of attacks

The Reserve Bank shut its main website as a "proactive" step against a potential cyber exploit, 1News reported, and encouraged people to hold an account with a second provider as a practical precaution in case their main bank is disrupted. The Banking Association's Roger Beaumont pointed out that deposits are protected up to $100,000 under the depositor compensation scheme.

That came on top of a wave of incidents. Bunnings said about 70,000 customers across Australia and New Zealand were affected by a breach, 1News reported. Woolworths has shut online shopping and paused delivery and click-and-collect in New Zealand, and RNZ, via the Otago Daily Times, reported one analyst's estimate that a week-long shutdown could cost the company about $145 million. Crown Law has confirmed it was hacked. 1News listed Allied Media, Flight Centre and RNZ among others recently affected, and public sector chief executives were called to an emergency briefing on cyber threats, RNZ reported.

The National Cyber Security Centre's "How Exposed Am I?" tool has found more than 4.3 million New Zealand account details exposed online, according to 1News. In a country of just over five million people, that is not a niche problem.

Advice is not a strategy

Caretaker Prime Minister Christopher Luxon called the frequency of the attacks concerning and asked the NCSC to give businesses the latest advice and work with industry to lift resilience. The advice to households is sensible: don't reuse passwords, turn on two-step logins, use a password manager, agree a family code word for suspicious calls.

But the burden is falling in the wrong place. Ordinary people did not choose how a supermarket, a hardware chain or a government agency stores their data. They cannot audit those systems. Asking them to carry the risk through personal vigilance, while large organisations face few clear minimum standards, is backwards.

University of Waikato cyber security researcher Dr Vimal Kumar told 1News that New Zealand is a rich target with weak defences, and warned that stolen data will be turned into personalised scams. "The government isn't really doing much in promoting cybersecurity education," he said.

What the next government should do

This is an issue where Labour, the Greens and Opportunity should press any incoming government for action, and where all parties should be able to agree on the basics:

Binding minimum cyber security standards for essential services, including banks, supermarkets, power, water, telecommunications and health, with regular independent testing.

Faster and clearer public notice when personal data is taken. The Privacy Act already requires serious breaches to be reported; people affected deserve plain information quickly, and free credit and identity monitoring when their details leak.

Proper, long-term funding for the NCSC and for public cyber education in schools, community centres and libraries, so older people and small businesses are not left to work it out alone.

Clear accountability for large companies that cut corners, so the cost of a breach is not simply passed on to customers.

The government's case

The caretaker government can fairly say it is acting within its limits. Caretaker conventions restrict major new policy until a government is formed, and Luxon has directed the NCSC to step up. The NCSC is meeting telecommunications, water, health, energy, education and government agencies, and is working with Five Eyes partners and major AI companies, 1News reported. Its head, Jane O'Loughlin, described cybercrime as an industrialised global industry that no single country can shut down. Banks also stress that their own security systems are strong.

All true. But criminals are not waiting for coalition talks to finish. Whoever governs next should make a national cyber security plan one of its first hundred days' priorities, with standards that bind the big players, so the job of protecting New Zealanders does not end with a list of tips.

Sources: 1News, "Reserve Bank takes website offline over potential cyber exploit", 11 December 2026; 1News, "NZ's 'smash and grab' cyber-attacks are about to get personal - expert", 12 December 2026; 1News, "Bunnings Warehouse the latest retailer to be hit by cyber attack", 11 December 2026; Otago Daily Times/RNZ, "Woolworths' online closure 'could cost it $145 million'", 11 December 2026; Stuff/RNZ, "Public sector bosses called to emergency briefing over growing cyber threats", 10 December 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/cyber-attack-wave-new-zealand-needs-a-national-plan-not-a-checklist-2026',
    author: 'Downunder Voices Opinion'
  },
  {
    slug: 'ndis-freeze-disabled-australians-should-not-carry-budget-repair-2026',
    publishedAt: '2026-12-11T21:20:00.000Z',
    category: 'editorial-view',
    title: `Opinion: Freezing NDIS plans for a year asks disabled Australians to carry the budget repair. Labor should think again`,
    summary: `The mid-year budget update freezes NDIS price caps and plan indexation for 12 months from July 2027. Keeping the scheme sustainable matters, but a freeze while costs keep rising is a real cut for the people who rely on it.`,
    body: `The Albanese government's mid-year budget update was sold as responsible. For hundreds of thousands of Australians with disability, one line in it will feel very different.

What the update does

From 1 July 2027 the government will freeze increases in NDIS price caps and in participant plan indexation for 12 months, the ABC reported, saving an expected $3.5 billion over the forward estimates. SBS, counting the freeze together with new differentiated pricing, reported that NDIS payments would be $3.8 billion lower over four years. Supported Independent Living, the 24-hour support many people depend on to live at home, is exempt, and its price caps will keep rising, Health Minister Mark Butler said.

The government says existing plan values will be maintained, so participants can still buy similar levels of support. Finance Minister Katy Gallagher told SBS the scheme was "growing at an unsustainable rate", and the ABC reported she described the changes as modest.

Why a freeze is a cut

A freeze on indexation sounds technical. In practice it means the dollars in a plan stay the same while the cost of therapy, support workers, transport and equipment keeps going up. People with Disability Australia, through chief executive Megan Spindler-Smith, said it was deeply worried, warning that the cost of delivering disability supports will continue to rise, according to the ABC.

When the plan stays still and prices move, someone has to absorb the difference. Either participants receive fewer hours of support, or providers, many of them small and community-based, absorb losses until they cut services or close. That is the same squeeze that disability advocates have warned about for years, and it lands on people who have the least room to adjust.

This comes in a year when inflation has been high. Australians across the country have felt how quickly a fixed budget shrinks. Freezing the support of people who cannot easily work more hours, change jobs or cut back on essential care is a poor place to look for savings.

A better path

A centre-left government should be able to make the NDIS sustainable without making it smaller for the people inside it. The better tools are already well known: cracking down on overcharging and fraud by providers, building up foundational supports outside the scheme so it is not the only lifeboat, and investing in the disability workforce so quality improves and costs are better controlled. The same budget update found $500 million more for the tax office to chase unpaid GST and other taxes, SBS reported. That kind of revenue effort, and a fairer look at tax breaks that mostly benefit the well-off, is where repair should start.

Labor built the NDIS. It should not let the scheme's first big freeze be remembered as the moment it asked disabled Australians to pay for fiscal discipline.

The government's case

The government's argument is not trivial. Butler said that without action, higher-than-expected participant numbers and plan inflation could cost taxpayers another $3.9 billion over four years, according to the ABC. Scheme costs now exceed $50 billion a year. Exempting Supported Independent Living protects people with the highest needs, and the freeze does not start until mid-2027, giving providers time to plan. Prime Minister Anthony Albanese defended the savings, and the Coalition, through Opposition Leader Angus Taylor, said it also wants a sustainable NDIS and would support sensible initiatives. Greens leader David Shoebridge, by contrast, called the update an austerity budget, the ABC reported.

Sustainability matters, because a scheme that collapses helps nobody. But a sustainable NDIS should be built on better design and fair revenue, not on quietly eroding the support people were promised. There is time before July 2027 to change course, and Labor should use it.

Sources: ABC News, "Federal politics: 'It isn't the 1980s': PM defends $3.5bn NDIS budget savings — as it happened", 11 December 2026; SBS News, "Chalmers unveils NDIS cuts and project delays in budget update. See what's changing", 11 December 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/ndis-freeze-disabled-australians-should-not-carry-budget-repair-2026',
    author: 'Downunder Voices Opinion'
  },
  {
    slug: 'sport-today-news-roundup-12-december-2026',
    publishedAt: '2026-12-11T21:07:00.000Z',
    category: 'sports',
    title: `Sport today, 12 December: Nicholls century puts Black Caps ahead in Perth, Liam Martin signs with the Raiders`,
    summary: `Henry Nicholls made 125 and Glenn Phillips and Tom Blundell set a record stand as New Zealand took a narrow first-innings lead over Australia on day three in Perth. In the NRL, Penrith's Liam Martin has signed with Canberra from 2028.`,
    body: `The Black Caps ground their way in front in the first Test, a rookie Australian spinner told a story about Steve Smith, and there was news across league, AFL, rugby and motorsport.

Black Caps edge ahead after a long day in the field for Australia

New Zealand finished day three of the first Test at Perth Stadium on Friday at 7-383, four runs ahead of Australia's first-innings 379, Reuters reported via the Otago Daily Times. Henry Nicholls, unbeaten overnight, went on to make 125 off 277 balls, his 13th Test century, before he was caught by Pat Cummins off debutant spinner Corey Rocchiccioli.

Glenn Phillips (79) and Tom Blundell then added 141 for the eighth wicket, a New Zealand record partnership against Australia, before Phillips was bowled by Rocchiccioli in the final over. Blundell was 58 not out at stumps with Nathan Smith yet to score. "We're just ahead," Nicholls said afterwards.

Rocchiccioli finished the day with 4-108, but the ABC's analysis was blunt about the home side: Cummins was still without a wicket in the match, catches went down in the cordon, and New Zealand showed energy and intent that Australia lacked. Day four is being played in Perth today, with the match now evenly poised.

How a net session with Steve Smith shaped a Test debut

Rocchiccioli, 29, told AAP, via the ABC, that his path to Test cricket began in December 2019 when he bowled to Smith in the Perth nets before a series against New Zealand. Smith asked him to keep coming back every day that week, and the off-spinner later won a Western Australian state contract. Six years on, he has four wickets on debut against the same opponent.

Liam Martin heads to Canberra

Penrith back-rower Liam Martin has signed a three-year deal with the Canberra Raiders starting in 2028, the ABC reported. Martin, 28, has played 165 games for the Panthers since his debut in 2019, won four premierships and took the Clive Churchill Medal in 2024. He will replace Hudson Young, who is leaving for the new Papua New Guinea team in 2028. The Raiders' recruitment manager Chris Hutchison called him a fierce competitor and a quality player.

AFL brings back the Indigenous All-Stars

The AFL will stage an Indigenous All-Stars game again in 2028, in the same pre-season as a State of Origin match between South Australia and Victoria at Adelaide Oval, the ABC reported. The decision followed a First Nations summit in Adelaide, which will now be held every two years amid concern about falling numbers of First Nations players. The last Indigenous All-Stars game was played in Perth in 2025.

Record All Blacks deal, but questions over the domestic game

An analysis by three researchers for The Conversation, published by 1News, looked at what the All Blacks' new eight-year Emirates sponsorship, reportedly worth $400 million from 2028, means for rugby below the top level. New Zealand Rugby earned a record $304.2 million in 2025 but still posted a $7.5 million deficit, and it projects losses of $66 million over 2027 to 2031. Crowds are growing, with NPC attendance up 54 per cent this year, but Moana Pasifika has folded. The authors ask whether grassroots and provincial rugby will share in the windfall.

Lawson opens up on Racing Bulls contract

New Zealand Formula 1 driver Liam Lawson said on the F1 Beyond the Grid podcast that his contract for 2027 had dragged out and that he felt the Racing Bulls team was at times waiting for him to fail, AAP reported via 1News. Lawson, 24, finished ninth in this year's drivers' standings with 91 points and was confirmed in November alongside Arvid Lindblad.

Sources: Reuters via Otago Daily Times, "Black Caps wear down Australia to take lead in Perth test", 11 December 2026; ABC News, "New Zealand ahead in Perth with energy and intent Pat Cummins's Australian side lacks", 11 December 2026; AAP via ABC News, "'Return tomorrow': Rocchiccioli recalls meeting Test star Smith", 11 December 2026; AAP via ABC News, "Four-time premiership winner Liam Martin signs with Canberra Raiders for 2028 NRL season", 11 December 2026; AAP via ABC News, "AFL Indigenous All-Star game to return ahead of 2028 season", 11 December 2026; The Conversation via 1News, "The ABs score a record sponsorship – but can NZ's domestic game survive?", 11 December 2026; AAP via 1News, "'Waiting for me to fail': Lawson lifts lid on contract frustration with Racing Bulls", 10 December 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/sport-today-news-roundup-12-december-2026',
    author: 'Downunder Voices Desk'
  },
  {
    slug: 'community-today-news-roundup-12-december-2026',
    publishedAt: '2026-12-11T21:06:00.000Z',
    category: 'community',
    title: `Community today, 12 December: Fires destroy homes in Canterbury and Hawke's Bay, thousands paddle out at Bondi`,
    summary: `Wind-driven fires have destroyed homes at Swannanoa and Tūtira as Fire and Emergency launches a national response. Thousands gathered at Bondi to honour the victims of last year's attack ahead of Monday's anniversary.`,
    body: `Fire, heat and high water are testing communities on both sides of the Tasman this weekend, while Bondi prepares for a painful anniversary.

Homes lost to fires in Canterbury and Hawke's Bay

Fire and Emergency New Zealand set up a National Coordination Centre on Thursday night as strong winds drove a spate of destructive fires, RNZ reported via the Otago Daily Times. At Swannanoa in north Canterbury, a scrub fire believed to have been sparked when a vehicle hit a power pole destroyed four homes, 12 sheds and garages and two businesses, and 86 properties were evacuated. The fire was not considered suspicious, the ODT reported. 1News reported that evacuees were later allowed home as crews worked through 117 hotspots.

In Hawke's Bay, crews responded to a dozen fires in a day, most of them in vegetation, and homes were destroyed at Tūtira, the ODT reported. A total fire ban covers Hawke's Bay, with all permits suspended until at least a review on Monday. "It only takes one spark," Fire and Emergency's Warrick Le Quesne warned.

Thousands paddle out at Bondi

Thousands of people gathered at Bondi Beach early on Friday for a paddle out honouring the victims of last December's terror attack at a Jewish festival, the ABC reported. Fifteen people were killed in the attack, and a 16th victim died in hospital last month. First responders and survivors spoke, and paddle outs were also held on the Gold Coast, at Byron Bay and in the Torres Strait. The first anniversary is on Monday, 14 December, and organisers hope the paddle out becomes an annual tradition.

Queensland swelters as school holidays begin

The Bureau of Meteorology issued heatwave warnings from Saturday to Monday across much of Queensland, from Cape York and the tropical coast to the Darling Downs, the Granite Belt and the south-east, the ABC reported. Severe heatwave conditions are expected in Brisbane, Ipswich, Goondiwindi, Birdsville and Weipa, with maximums in the mid-30s to low 40s and the south-west outback possibly reaching the mid-40s. Surf Life Saving Queensland has carried out more than 550 rescues since September, and families heading to the beach are urged to swim between the flags.

Queenstown and Wānaka lakes near their peak

Lakes Wakatipu and Wānaka were expected to peak on Saturday morning, with Otago Regional Council modelling keeping levels below the Steamer Wharf deck in Queenstown, 1News and the ODT reported. Shallow flooding is still possible around Beach and Rees Streets, and low-lying lakefront areas at Queenstown, Kingston and Glenorchy have already flooded. Sandbags remain available until Monday. MetService also warned of strong winds in Southland and snow on the Milford Road on Saturday morning.

Southland amalgamation row heats up

Invercargill mayor Tom Campbell has accused Southland District Council of being "sneaky at best" over its amalgamation proposal, Local Democracy Reporting via the ODT said. The Local Government Commission prefers a single council for the region, which it estimates would bring a net benefit of $66 million over 25 years. Southland district mayor Rob Scott favours a two-council model. Consultation runs into next year, and any change needs majority support from voters.

A doctor at 50

Aleisha Boyes (Te Uri o Hau, Ngāti Whātua, Ngāti Porou), who left school at 14, has graduated in medicine from the University of Auckland at 50, Te Ao Māori News reported. She began medical school at 44 and will start work at Middlemore Hospital. Māori make up about 17 per cent of the population but about 5 per cent of doctors, and around 60 Māori and Pacific graduates in her year are starting as junior doctors.

Sources: Otago Daily Times/RNZ, "Fenz launches national response to spate of destructive fires", 10 December 2026; Otago Daily Times, "Several homes lost to Canterbury fire; blaze not suspicious", 10 December 2026; 1News, "Swannanoa evacuees return home as crews put out 117 hotspots", 10 December 2026; Otago Daily Times/RNZ, "Another day of extreme wind worries firefighters", 10 December 2026; ABC News, "Thousands participate in paddle out to honour victims of Bondi Beach terror attack", 11 December 2026; ABC News, "Heatwave warnings for large parts of Queensland as school holidays begin", 12 December 2026; 1News, "Wind and snow to hit South Island after rain swept upper North", 12 December 2026; Otago Daily Times, "Water supply holding in Southland town; flooding still possible in Queenstown", 11 December 2026; Otago Daily Times (Local Democracy Reporting), "'Sneaky at best': Invercargill mayor takes aim at Southland council", 10 December 2026; Te Ao Māori News, "'I didn't want to get to 90 and look back'", 10 December 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/community-today-news-roundup-12-december-2026',
    author: 'Downunder Voices Desk'
  },
  {
    slug: 'social-issues-today-news-roundup-12-december-2026',
    publishedAt: '2026-12-11T21:05:00.000Z',
    category: 'social-issues',
    title: `Social issues today, 12 December: NDIS plans frozen for a year, Wollongong childcare centre suspended`,
    summary: `The mid-year budget update freezes NDIS price caps and plan indexation for 12 months from July 2027. A Wollongong childcare centre has been suspended over child safety failures, and Centrelink payments rise from 1 January.`,
    body: `Disability support, child safety, welfare payments and health care access lead today's social issues news.

NDIS price caps and plans frozen

The federal government will freeze NDIS price cap increases and plan indexation for 12 months from 1 July 2027, saving an expected $3.5 billion over the forward estimates, the ABC reported. SBS, which included new differentiated pricing in its figure, put the fall in NDIS payments at $3.8 billion over four years. Supported Independent Living is exempt, and the government says existing plan values will be kept. Finance Minister Katy Gallagher told SBS the scheme was "growing at an unsustainable rate". People with Disability Australia said it was deeply worried, warning that the cost of supports will keep rising. For participants, the change means plan budgets will not keep pace with prices for a year.

Wollongong childcare centre suspended

Little Scholars Academy Lake Heights in Wollongong has been suspended for three months by the NSW Early Learning Commission after concerns from parents and staff, the ABC reported. The commission found the centre had failed to report serious incidents, showed a lack of awareness of child protection law, did not keep the service safe and clean, and failed to keep an accurate worker register or check Working With Children clearances. Thirteen complaints have been received and an investigation is under way. Commissioner Daryl Currie said the commission would always choose short-term inconvenience over the risk of long-term harm to children.

Centrelink payments rise from 1 January

More than a million Australians, including about 200,000 students and apprentices and nearly 700,000 carers, will get a 3.9 per cent rise in some Centrelink payments from 1 January, SBS reported. Youth Allowance for people 18 and over living at home rises by $18.80 to $505.80 a fortnight, and for those living away from home by $26.40 to $710.60. Carer Allowance goes up $6.30 to $168.90 a fortnight. The Energy Supplement stays frozen. Social Services Minister Tanya Plibersek said the boost would help people cover everyday essentials.

Rural after-hours GP service to close

An after-hours GP phone service in the NSW Southern Highlands will close in early January after 25 years, having lost $600,000 a year in federal funding, the ABC's Illawarra briefing reported. It took about 1,000 calls a year, half of them from aged care homes. The federal health department said the funding program was narrowed after the 1800MEDICARE line began. Local federal MP Carol Berry said she would raise the closure with Health Minister Mark Butler. For aged care residents, it means one fewer local option at night.

Women's hospital admissions for iron deficiency surge

Hospitalisations for iron deficiency among women and girls aged 10 to 54 have risen by about 84 per cent in a decade, to about 61,700 in 2024-25, according to the Australian Institute of Health and Welfare's first national report on sexual and reproductive health, SBS reported. The rate is highest among women aged 40 to 44, almost five times that of men the same age, and heavy menstrual bleeding was the main reason for about 34,800 admissions. The AIHW said menstrual symptoms are sometimes dismissed, which can delay treatment.

Sources: ABC News, "Federal politics: 'It isn't the 1980s': PM defends $3.5bn NDIS budget savings — as it happened", 11 December 2026; SBS News, "Chalmers unveils NDIS cuts and project delays in budget update. See what's changing", 11 December 2026; ABC News, "Little Scholars Academy Lake Heights suspended over child safety risks", 12 December 2026; ABC News, "Illawarra local news briefing: Thursday, December 10, 2026", 10 December 2026; SBS News, "Centrelink payments will increase soon. Here's what's changing", 7 December 2026; SBS News, "A once-overlooked health problem is sending thousands more Australians to hospital", 9 December 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/social-issues-today-news-roundup-12-december-2026',
    author: 'Downunder Voices Desk'
  },
  {
    slug: 'trade-logistics-today-news-roundup-12-december-2026',
    publishedAt: '2026-12-11T21:04:00.000Z',
    category: 'trade-logistics',
    title: `Trade and logistics today, 12 December: Woolworths cyber shutdown hits deliveries, Australian export space tight before Christmas`,
    summary: `Woolworths' online and delivery operations remain shut in Australia and New Zealand after a cyber incident, with distribution centres working by hand. Freight forwarders warn Australian export capacity is tight, with lead times of six to eight weeks on some services.`,
    body: `A shorter round-up today: the biggest supply chain story of the week is a cyber attack on a retailer rather than a port, while exporters face tight shipping space in the run-up to Christmas and Lunar New Year.

Woolworths shutdown ripples through the supply chain

Woolworths switched off online shopping and its Everyday Rewards system for its supermarkets in Australia and New Zealand, BIG W and Milkrun on 8 December, after what it described as further potential unauthorised activity by cyber criminals, iTWire reported. In New Zealand, 1News reported that delivery and click-and-collect were stopped, although stores remain open. The company has given no date for restoring online services.

The effects reach well beyond shoppers. The Transport Workers' Union told The Next Web that staff at distribution centres in Victoria and New South Wales were processing orders by hand, and that online work had dried up for drivers. The Nightly reported analysts' estimates that Woolworths could lose up to $4.25 million in pre-tax profit a day, while RNZ, via the Otago Daily Times, reported one estimate that a week-long shutdown could cost Woolworths New Zealand about $145 million in lost revenue. For households who rely on delivery, including disabled and immunocompromised shoppers, the shutdown has removed a key service in the busiest shopping weeks of the year.

Australian export capacity tight before the holidays

Australia-origin export capacity is tight on several shipping lanes because of vessel omissions, limited feeder space and service disruptions, freight forwarder C.H. Robinson said in its December ocean freight update. It said booking lead times were about six to eight weeks on affected services. Recent omitted port calls at Brisbane and Sydney had pushed cargo onto later sailings to South-East Asia, and some Brisbane services had gaps of up to two weeks between sailings.

Several December departures to the Indian subcontinent were fully booked, and service to the Philippines was severely restricted by terminal and depot congestion, the update said. Dry container space to the Middle East was limited by regional instability, with security risks around the Strait of Hormuz still disrupting deliveries into the Persian Gulf. With Lunar New Year starting on 6 February, the company said some exporters may bring shipments forward from mid-December, adding to pressure on space.

Exporting regions lead New Zealand's recovery

Westpac's December regional roundup found Southland, Otago and Canterbury were New Zealand's strongest regional economies, helped by dairy returns and a lower New Zealand dollar that lifts export earnings. The bank forecast national growth rising to 2.8 per cent over 2027. But it also said high costs for fuel, insurance, rates and power were weighing on businesses, construction was under pressure from material costs, and uncertainty around the election had delayed hiring and investment. For exporters, a weaker currency helps returns, but it also raises the cost of imported fuel and machinery.

Sources: iTWire, "Woolworths switches off online shopping in Australia and New Zealand as its cyber crisis spreads", 9 December 2026; 1News, "Woolworths website, app remain offline after being shut over cyber threat", 9 December 2026; The Next Web, "Woolworths has no timeline to restore online shopping after new cyberattack", 9 December 2026; The Nightly, "Woolworths cyber attack: Supermarket could lose $4.25m every day after online shutdown", 10 December 2026; Otago Daily Times/RNZ, "Woolworths' online closure 'could cost it $145 million'", 11 December 2026; C.H. Robinson, "Freight Market Update: December 2026 (Ocean)", 3 December 2026; Westpac IQ, "NZ Regional Roundup, December 2026", 10 December 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/trade-logistics-today-news-roundup-12-december-2026',
    author: 'Downunder Voices Desk'
  },
  {
    slug: 'business-cost-of-living-today-news-roundup-12-december-2026',
    publishedAt: '2026-12-11T21:03:00.000Z',
    category: 'small-business',
    title: `Business and cost of living today, 12 December: NZ net migration doubles, Australians caught in "mortgage prison"`,
    summary: `New Zealand's annual net migration gain more than doubled to 22,501 in the year to October. In Australia, higher rates and tough bank tests are leaving some borrowers unable to refinance.`,
    body: `Population growth, home loans, house prices and property agents lead today's business and cost of living news.

New Zealand's migration gain more than doubles

New Zealand gained 22,501 people from migration in the year to October, up 121 per cent on the 10,200 a year earlier, interest.co.nz reported from Stats NZ figures. Long-term arrivals rose 6.9 per cent to 135,445, while departures fell 3 per cent to 112,943. New Zealand citizens are still leaving in large numbers: 63,693 left long term and about 26,645 came back, a net loss of 37,048. A net gain of 59,550 citizens of other countries more than made up the difference. Higher migration adds demand for rentals and services, but also brings workers that many employers have struggled to find.

"Mortgage prison" warning in Australia

With the Reserve Bank holding the cash rate at an 18-year high of 4.85 per cent this week, SBS reported that a growing number of Australians risk being trapped in their current home loans. The average home loan rate is above 6.4 per cent, and because the banking regulator APRA requires lenders to test new borrowers at three percentage points above the loan rate, some existing borrowers would need to pass tests above 9.4 per cent to refinance to a cheaper deal elsewhere. A record 5.8 per cent of new lending in the June quarter, worth $11.6 billion, fell outside serviceability rules. "A lot of people have found themselves in mortgage prison over the years," said Canstar's Sally Tindall. The RBA's next meeting is in February.

New Zealand house values slip for an eighth month

New Zealand's national median property value fell 0.4 per cent in November, the eighth monthly fall in a row, according to Cotality figures published by Trade Me Property. Values are 2.7 per cent lower than a year ago and 19 per cent below the January 2022 peak. Falling prices help first-home buyers, but they squeeze owners who bought near the peak, particularly as mortgage rates rise again.

Complaints about real estate agents climb

The Real Estate Authority received 541 complaints about licensed agents in the year to June, up 11 per cent and double the number five years ago, interest.co.nz reported. The number of complaints found to involve unsatisfactory conduct almost doubled to 136, and the most common issue was salespeople failing to disclose defects in a property. The authority said the rise reflected buyer and seller frustration in a difficult market, and it is adding resources to deal with the workload.

Regional businesses in "no hire, no fire" mode

Westpac's December regional roundup said many New Zealand firms were holding staff numbers steady rather than hiring or laying off, as fuel, wages, insurance, rates and power costs weigh on margins. Retail and hospitality found conditions tough, though the bank expects national growth to lift to 2.8 per cent over 2027.

Sources: interest.co.nz, "Net migration gain more than doubled in October year", 10 December 2026; SBS News, "A new kind of 'mortgage prison' is emerging as Australians stung by interest rates", 8 December 2026; SBS News, "Rates held at 18-year high; next six months will be 'tough' — as it happened", 8 December 2026; Trade Me Property (Cotality data), "House prices down 19% from peak after eighth monthly fall", 8 December 2026; interest.co.nz, "Complaints about real estate agents' conduct up 11% in June year", 10 December 2026; Westpac IQ, "NZ Regional Roundup, December 2026", 10 December 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/business-cost-of-living-today-news-roundup-12-december-2026',
    author: 'Downunder Voices Desk'
  },
  {
    slug: 'world-today-news-roundup-12-december-2026',
    publishedAt: '2026-12-11T21:02:00.000Z',
    category: 'world',
    title: `World today, 12 December: Japan deploys long-range missiles near Russia, Canada to create a foreign spy service`,
    summary: `Japan has stationed a long-range glide missile system on Hokkaido, drawing protests from Moscow and concern from Beijing. Canada announced its first foreign intelligence service, and the US Senate moved to avert a shutdown.`,
    body: `Security moves in the northern Pacific and North America, a Nobel speech defending international justice, and another US funding deadline lead today's world news.

Japan's missiles on Hokkaido anger Moscow

Japan has deployed its Type-25 hyper velocity gliding projectile system at Camp Kamifurano on Hokkaido, its second base with a surface-to-surface counterstrike capability after Camp Fuji, Anadolu reported. The missiles have a range of several hundred kilometres, with plans to extend it to about 2,000 kilometres, and the site is about 200 kilometres from Kunashiri, one of the islands held by Russia and claimed by Japan. Russia's foreign ministry lodged a protest with Japan's embassy in Moscow and warned of countermeasures, Jiji Press reported, and China also voiced concern. Defence Minister Shinjiro Koizumi said the system would strengthen deterrence. For Australia and New Zealand, it is another sign of the arms build-up across the Indo-Pacific.

Canada to set up its first foreign spy service

Prime Minister Mark Carney announced on Thursday that Canada will create a foreign intelligence service to gather information abroad on trade, diplomacy and global politics, Al Jazeera and AP reported. It will sit within the Canadian Security Intelligence Service under existing oversight and could become a separate agency after a review in 18 months. Legislation is due early next year, and November's budget set aside C$6 billion over ten years. Carney said Canada would keep working with the United States through the Five Eyes network, of which Australia and New Zealand are also members. "This gap is being filled," he said.

Nobel laureate condemns attacks on the ICC

Accepting the Nobel Peace Prize in Oslo, South African-born jurist and former UN human rights chief Navi Pillay, 85, condemned US sanctions on the International Criminal Court and Russia's in-absentia convictions of ICC judges and a prosecutor, AP reported. The Trump administration imposed sanctions on the court the day after her prize was announced in October. Pillay said the sanctions were "explicitly intended to crush" the court. Australia and New Zealand are both members of the ICC.

US Senate moves to keep the government open

The US Senate voted 85 to 14 on Friday, US time, to advance a House-passed bill funding the government until 19 March, ABC News in the US reported, clearing a procedural hurdle that needed 60 votes ahead of a midnight deadline. Majority Leader John Thune dropped a broader package that had included defence and farm bills and extra funding for the Iran war. Democrats take control of the Senate on 3 January. Final passage had not been confirmed at the time of writing.

Sources: Anadolu/ANews, "Japan deploys long-range missile system at base in Hokkaido", 11 December 2026; Nippon.com/Jiji Press, "Russia Protests Japan's Missile Deployment in Hokkaido", 9 December 2026; Al Jazeera, "'Gap is being filled': Canada's Carney to launch foreign spy service", 10 December 2026; AP via ABC News (US), "Canada will create foreign spy service to gather intelligence on trade and diplomacy", 10 December 2026; AP via PBS, "Nobel Peace Prize winner Navi Pillay condemns U.S. and Russian attacks on the ICC", 10 December 2026; ABC News (US), "Senate easily advances government funding in key test vote", 11 December 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/world-today-news-roundup-12-december-2026',
    author: 'Downunder Voices Desk'
  },
  {
    slug: 'new-zealand-today-news-roundup-12-december-2026',
    publishedAt: '2026-12-11T21:01:00.000Z',
    category: 'new-zealand',
    title: `New Zealand today, 12 December: Reserve Bank site taken offline in cyber wave, bottom trawling looms over coalition talks`,
    summary: `The Reserve Bank took its website offline and urged people to consider a second bank account as cyber attacks spread. Coalition talks have reached the detail, with bottom trawling the main sticking point, and the first post-election poll puts Labour ahead.`,
    body: `Cyber security, coalition bargaining and a first look at public opinion since the election lead today's New Zealand news.

Reserve Bank takes its website down

The Reserve Bank took its main website offline on Friday afternoon as a precaution against a potential cyber exploit, 1News reported, and encouraged New Zealanders to consider having an account with a second bank in case their main provider is disrupted. The Banking Association's chief executive Roger Beaumont noted that deposits are protected up to $100,000 under the depositor compensation scheme. Bunnings has also confirmed a breach affecting about 70,000 customers across Australia and New Zealand, and Woolworths' online shopping remains shut. Caretaker Prime Minister Christopher Luxon called the rising number of attacks concerning and asked the National Cyber Security Centre to help businesses lift their defences, 1News reported. The centre says more than 4.3 million New Zealand account details have been found exposed online.

Coalition talks reach the detail

ACT leader David Seymour said on Friday that negotiating teams had worked through hundreds of policies, 1News reported, and that he wanted a government formed as soon as possible. The biggest obstacle is Opportunity's bottom line on ocean health, which includes starting to phase out bottom trawling. NZ First's Shane Jones, the caretaker fisheries minister, said ending trawling would cost well over a billion dollars and called it "fiscal carnage", citing jobs and the Māori fisheries settlement. Opportunity declined to respond. Leader Qiulae Wong has told The Spinoff her party is only at the start of policy talks with National, has not yet met ACT or NZ First, and has not ruled out a second election if talks fail. Opportunity also still rules out Winston Peters as foreign minister.

First post-election poll puts Labour in front

A Taxpayers' Union-Curia poll released this week had Labour on 32 per cent, up 2.1 points on election night, and National on 28.1 per cent, The Spinoff reported. The Greens were on 12.9 per cent, ACT 10.9, NZ First 9.3, Opportunity 5.3 and Te Pāti Māori 1.4. On those numbers, Labour, the Greens and Te Pāti Māori would hold 59 seats, National, ACT and NZ First 64, and Opportunity six. The poll matters because Wong has kept a fresh election on the table if negotiations break down.

Fenz launches national fire response

Fire and Emergency set up a National Coordination Centre on Thursday as strong winds fanned fires that destroyed homes at Swannanoa in Canterbury and Tūtira in Hawke's Bay, RNZ reported via the Otago Daily Times. Hawke's Bay is under a total fire ban. (More in today's Community round-up.)

Public servant flagged by spy agency no longer employed

Yuan (Jason) Zhao, a senior data analyst whom the Security Intelligence Service had described as an ongoing risk to national security, no longer works for the Public Service Commission, 1News and RNZ reported. He had been suspended on full pay since October 2022. The Chinese Embassy has rejected the allegations. The case has raised questions about how long it takes to resolve security concerns in the public service.

Sources: 1News, "Reserve Bank takes website offline over potential cyber exploit", 11 December 2026; 1News, "Bunnings Warehouse the latest retailer to be hit by cyber attack", 11 December 2026; 1News, "NZ's 'smash and grab' cyber-attacks are about to get personal - expert", 12 December 2026; 1News, "Coalition talks into 'nitty-gritty', bottom trawling looms as hurdle", 11 December 2026; The Spinoff, "There's something about Opportunity: a new poll, the foreign minister rule-out and a negotiation update", 11 December 2026; Otago Daily Times/RNZ, "Fenz launches national response to spate of destructive fires", 10 December 2026; 1News/RNZ, "Civil servant accused of being national security risk no longer works at commission", 12 December 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/new-zealand-today-news-roundup-12-december-2026',
    author: 'Downunder Voices Desk'
  },
  {
    slug: 'australia-today-news-roundup-12-december-2026',
    publishedAt: '2026-12-11T21:00:00.000Z',
    category: 'australia',
    title: `Australia today, 12 December: First Nations leaders demand action on racism inquiry, One Nation level with Coalition in NSW poll`,
    summary: `First Nations leaders want the government to move quickly on 34 recommendations from the national racism inquiry. A new poll shows NSW Labor's vote falling with the Coalition and One Nation tied, and a Sydney man has been arrested over alleged spying for China.`,
    body: `Race and justice, shifting voter support and national security lead today's Australian news.

Leaders call for urgent action on racism inquiry

First Nations leaders are calling for urgent action on the 34 recommendations of the federal inquiry into racism and violence targeting Aboriginal and Torres Strait Islander people, the ABC reported. The recommendations include a truth-telling process, protections against extremist violence and measures against discrimination at work, where nearly three in five Indigenous workers report having experienced racism. The inquiry was set up after an alleged attempted bombing at the Invasion Day rally in Perth in January and an attack on Camp Sovereignty in Melbourne in 2025. The government has announced $5 million for security at First Nations events, $2.8 million for wellbeing support and $2 million for NAIDOC Week and cultural activities. The Coalition issued a dissenting report rejecting the truth-telling proposal. "We are sick and tired of recommendations after recommendation," said Northern Land Council chief executive Matthew Ryan.

NSW poll: Coalition and One Nation level

A Resolve Political Monitor poll has NSW Labor's primary vote at 29 per cent, with the Coalition and One Nation tied on 25 per cent and the Greens on 10, The Nightly reported. Premier Chris Minns still leads as preferred premier on 34 per cent. In the same poll, 47 per cent of voters said they were comfortable with a Coalition deal that included One Nation, while 39 per cent were not. The state election is due in March. Nationally, InDaily reported that Resolve had One Nation and the Coalition on 26 per cent each and Labor on 25, ten points down since the 2025 election.

Sydney man arrested over alleged spying for China

The Australian Federal Police arrested Sydney accountant Yixin Shen, 40, in central Sydney on Tuesday, SBS and Al Jazeera reported. He is accused of compiling dossiers for China's Ministry of State Security on pro-Hong Kong democracy activists, senior religious leaders and Australian office holders. He was expected to face charges of intentional foreign interference, which carries a maximum of 20 years in prison, and supporting a foreign intelligence agency. The case began with a tip-off from ASIO in 2025. The allegations have not been tested in court. "Foreign interference is an insidious crime," AFP Deputy Commissioner Hilda Sirec said.

Budget update details: 22 projects dropped

More detail has emerged from the mid-year budget update. SBS reported that the government will no longer proceed with 22 infrastructure projects, and that $9.3 billion of road, rail and venue spending over four years will be pushed beyond 2030, although the projects were not named. Net savings total $13.2 billion over four years, but only $300 million this year, and gross debt is forecast to reach up to $1.27 trillion by the end of the decade, SBS said. Communities waiting on local road and rail upgrades will be watching for the list.

Sources: ABC News, "First Nations leaders demand 'urgent' action on racism inquiry recommendations", 12 December 2026; The Nightly (NewsWire), "Coalition and One Nation tie as NSW Labor primary vote drops in new poll", 10 December 2026; InDaily, "Labor primary vote crashes as Coalition rises in polls", 7 December 2026; SBS News, "Australian citizen of more than a decade accused of passing info to China's top spy agency", 8 December 2026; Al Jazeera, "Australian police arrest citizen accused of spying for China", 8 December 2026; SBS News, "Chalmers unveils NDIS cuts and project delays in budget update. See what's changing", 11 December 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/australia-today-news-roundup-12-december-2026',
    author: 'Downunder Voices Desk'
  },
  {
    slug: 'hipkins-letter-opportunity-bottom-lines-dont-settle-for-abstention-2026',
    publishedAt: '2026-12-10T21:30:00.000Z',
    category: 'editorial-view',
    title: `Opinion: Labour was ready to accept every one of Opportunity's bottom lines. Opportunity should not settle for less from National`,
    summary: `Chris Hipkins has revealed he had a signed letter ready conceding all five of Opportunity's bottom lines. That tells Qiulae Wong's party what its votes are worth, and it should not trade them for a quiet abstention deal that delivers little of what its voters asked for.`,
    body: `For three weeks after election night, New Zealand was told that the parties of the centre-left had nothing to offer the newest party in Parliament. This week we learned that was never true.

Speaking at Victoria University's post-election conference at Parliament on Thursday, Labour leader Chris Hipkins said he had prepared a letter to Opportunity leader Qiulae Wong conceding all of her party's bottom lines and core campaign commitments, 1News reported. "I had a signed letter sitting beside me on my desk," he said. The letter was meant to open negotiations. It was never sent, because special votes left Labour, the Greens and Te Pāti Māori one seat short.

That letter matters now, not as a what-might-have-been, but as a price tag. It tells Opportunity, and everyone watching the talks with National, exactly what its seven votes are worth.

What Opportunity asked for

Opportunity's five bottom lines, set out in September and reported by 1News, are not radical. They are: a Commerce Commission with the independence and the tools to tackle excessive market power, including forcing companies to split up; real reform of lobbying and political donations, including a lobbying register, cooling-off periods for departing politicians and a $30,000 cap on donations; a cross-party ten-year plan for health funding, staff and buildings; a phase-out of bottom trawling, starting straight away; and a renewed commitment to the Paris Agreement and an independent Climate Change Commission.

Most New Zealanders would recognise every one of those as sensible. Supermarket and power bills are the cost-of-living issue that wins and loses elections. Lobbying and big donations are what voters suspect, rightly or wrongly, shape decisions made behind closed doors. Health needs planning that outlasts a three-year electoral cycle. And a climate plan that keeps New Zealand inside its legal carbon budgets is a promise to our children, not a luxury.

Labour, with the Greens and Te Pāti Māori, was prepared to say yes to all of it. That is the benchmark.

The deal now on the table

The parties are now in talks with National, as Wong promised voters they would be, since National won the most seats. National, ACT and NZ First have 65 of the 130 seats, one short of a majority, 1News reported.

Wong said on Thursday that her MPs and staff had met National several times this week, and that while contentious issues had come up, the parties were building a working relationship. "New Zealanders expect us all to be making progress and we are," she said, according to 1News and the Otago Daily Times. ACT leader David Seymour has floated a timetable with deals signed by 21 December and Parliament opening on 22 and 23 December, according to The Democracy Project.

The likeliest outcome, according to political commentator Bryce Edwards writing for The Democracy Project, is a bare-bones arrangement: National, ACT and NZ First govern under short agreements, while Opportunity abstains on confidence and supply. On those numbers the government would win confidence votes and budgets 65 to 58. Edwards notes that Wong has said abstaining is possible even if her bottom lines are not met.

That should worry anyone who voted Opportunity to change how this country is run. An abstention deal hands a minority government the keys and leaves Opportunity's priorities to be fought for one bill at a time, from the outside, with no signed commitments.

Why the bottom lines should stay bottom lines

The difficulty is not National alone. Edwards points out that ACT is unlikely to accept limits on political donations, that NZ First's Shane Jones is unlikely to accept a bottom-trawling phase-out, and that a reported demand for Winston Peters to step aside as Foreign Minister is unlikely to succeed. In other words, the very policies that made Opportunity distinctive are the ones its would-be partners most want to drop.

Opportunity has more leverage than it may think. Under a bare-bones deal, every ordinary bill would need extra support. Edwards calculates that if Opportunity voted with Labour, the Greens and Te Pāti Māori, a government bill would fail 65 votes to 65. A party in that position does not need to accept a vague promise of "working together". It can ask for written commitments on the things it campaigned on, with dates attached.

The question for Opportunity is simple. If Labour was ready to concede all five bottom lines in writing, why accept fewer than five from National in exchange for letting it govern? A tougher Commerce Commission and a donations cap cost the taxpayer very little. A real health plan and a credible climate plan are the kind of long-term thinking Opportunity told voters it stood for. These should be the floor of any deal, not opening offers that disappear in the final week before Christmas.

There is also a lesson here for Labour, the Greens and Te Pāti Māori. They did the preparation, Hipkins said, while the coalition parties only started serious work in recent weeks. That readiness should continue. If talks falter, or if a minority government struggles to pass its laws, a centre-left bloc that has already shown it can agree with Opportunity is the natural alternative. Hipkins also argued the result was "not proportionate, and it is not representative" because of the ten-seat overhang. Whatever one thinks of his idea of weighted voting in Parliament, the fact that a bloc can win the most seats through overhangs is a question the next Parliament should look at honestly, across parties.

The government's case

National and its partners have a reasonable argument too. They are the largest bloc, one seat short of a majority, and Opportunity itself promised to talk first with the party that won the most seats. National says it wants a stable government quickly, and an abstention arrangement would deliver that without forcing any party to sign up to policies it campaigned against. ACT argues that donation caps can limit free political expression, and NZ First has long defended the fishing industry and the jobs it supports. Some Opportunity voters may also prefer that the party keeps its independence rather than joining a formal coalition: a Horizon Research poll cited by Edwards found 49% of Opportunity voters favoured an abstention arrangement, though that was from a small sample of 68 people.

Those are fair points. Stability matters, and nobody wants a second election. But stability without substance is just a quieter way of ignoring what voters asked for. Opportunity won its seats by promising to make politics work differently. The test of that promise is not whether a government forms by Christmas, but what is written into the agreement when it does.

Labour showed it was ready to meet Opportunity's terms in full. National should be asked to do the same. If it will not, Opportunity's voters deserve to know which of their bottom lines were traded away, and why.

Sources: 1News, "Hipkins had letter ready – conceding all of Opportunity's bottom lines", 10 December 2026; 1News, "Opportunity outlines its five bottom lines", 29 September 2026; 1News, "'Difficult' issues raised as Opportunity holds meetings with National", 10 December 2026; Otago Daily Times, "Big step forward for coalition talks", 10 December 2026; The Democracy Project (Bryce Edwards), "Democracy Briefing: The signs point to a bare-bones coalition government forming", 10 December 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/hipkins-letter-opportunity-bottom-lines-dont-settle-for-abstention-2026',
    author: 'Downunder Voices Opinion'
  },
  {
    slug: 'middle-aged-overdose-deaths-harm-reduction-not-just-for-young-2026',
    publishedAt: '2026-12-10T21:25:00.000Z',
    category: 'editorial-view',
    title: `Opinion: Middle-aged New Zealanders are dying of overdoses at the highest rate. Harm reduction has to reach them too`,
    summary: `New Drug Foundation analysis shows New Zealanders aged 45 to 54 die of accidental overdoses at twice the rate of people a decade or more younger. The next government should fund a national overdose prevention programme and get naloxone into many more hands.`,
    body: `When New Zealand talks about drug harm, it usually pictures teenagers at festivals. The numbers released this week point somewhere else entirely: to people in their forties and fifties, often at home, often taking several medicines at once.

What the numbers show

According to an NZ Drug Foundation analysis of coronial and Health NZ data, reported by 1News on 11 December, 375 New Zealanders aged 45 to 64 died of accidental overdoses between 2016 and 2025, about a quarter of all such deaths in that decade. The rate for people aged 45 to 54 was twice that of people roughly ten to twenty years younger, and nearly five times the rate among 15 to 24-year-olds.

Health survey data suggest this age group is no more likely to use illicit drugs than younger adults, the Foundation said. The difference lies in what happens when they do, or when prescription and other drugs mix. Opioids were the main substance in almost half of the deaths among 45 to 64-year-olds, and in more than a quarter of closed coronial cases for 45 to 54-year-olds, five or more medicines were involved, the highest share of any age group. Māori had disproportionately high rates across nearly every age group.

The Foundation's executive director Sarah Helm put it plainly: harm reduction measures are "not just for our kids".

Why this is a policy failure, not a personal one

These are not deaths that come out of nowhere. They are the predictable result of a health system that prescribes more medicines as people age, does too little to check how those medicines interact, and offers almost no overdose advice aimed at middle-aged people. International research cited in the 1News report suggests older people are more likely to use drugs alone, which is strongly linked to fatal overdoses because nobody is there to call for help.

The Foundation's recommendations are practical and affordable: a comprehensive overdose prevention programme with advice tailored to middle-aged people and Māori; much wider access to naloxone, the medicine that reverses opioid overdoses; peer-led services that check in with people after they leave hospital following an overdose, because survivors are more likely to die from a later one; and a closer look at full coronial reports.

None of this is expensive next to the cost of a single preventable death. Naloxone kits cost a fraction of an emergency admission. Follow-up visits after an overdose are cheaper than a funeral, and they keep parents, workers and grandparents alive.

What the next government should do

This is an area where Labour, the Greens and Opportunity should find easy common ground with each other, and should press whoever forms the next government. Treat drug harm first and foremost as a health issue. Fund naloxone so that it is as easy to get as a first-aid kit, in pharmacies, GP clinics, marae and workplaces. Make a medicines review standard for anyone on five or more prescriptions. And give Health NZ a target for cutting accidental overdose deaths, reported publicly every year.

The 1News report also noted that the Drug Foundation has backed a Good Samaritan bill that would remove the fear of prosecution for people who call for help during an overdose. That is a change that costs nothing and could save lives, and Parliament should pass it.

The other side

Critics of harm reduction argue that the focus should be on preventing drug use and enforcing the law, and that programmes like widespread naloxone distribution risk signalling that drug use is acceptable. With Health NZ under pressure to control spending, others will ask whether new programmes are affordable, and point out that prescribing decisions belong to doctors rather than politicians. Those concerns deserve answers. But the evidence in this report is that many of these deaths involve prescribed medicines and ordinary people, not a lawless fringe. Prevention and enforcement alone have not stopped hundreds of accidental overdose deaths over the past decade.

Middle-aged New Zealanders are parents, workers and carers. Keeping them alive is not a soft option. It is basic public health, and the next government should treat it that way.

Sources: 1News, "Gen X dying of drug overdoses at higher rate than other age groups", 11 December 2026; NZ Drug Foundation analysis as reported by 1News, 11 December 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/middle-aged-overdose-deaths-harm-reduction-not-just-for-young-2026',
    author: 'Downunder Voices Opinion'
  },
  {
    slug: 'labor-mp-breaks-ranks-gas-export-tax-time-to-listen-2026',
    publishedAt: '2026-12-10T21:20:00.000Z',
    category: 'editorial-view',
    title: `Opinion: A Labor MP has broken ranks on a gas export tax. Albanese should listen before the next budget`,
    summary: `Central Coast Labor MP Gordon Reid says gas exporters should pay their fair share, joining the ACTU and Labor's own think tank. With a tough budget update full of savings, the government should look again at where the money is.`,
    body: `On the same week the federal government prepared to announce more than 100 savings measures, one of its own backbenchers asked a simple question: why are gas exporters not on the list?

What happened

Gordon Reid, the Labor MP for Robertson on the NSW Central Coast and a former doctor, used social media this week to call for a tax on gas exports, saying big gas companies should "pay their fair share", the ABC reported on 10 December. He did not sign up to the 25 per cent rate championed by independent senator David Pocock, saying he was open to options, and he described the government's recently legislated gas reservation scheme as an excellent start. But he argued an export tax should not be shelved.

He is not alone. According to the ABC, six unnamed Labor MPs have told Guardian Australia they are open to an export tax or to changes to the Petroleum Resource Rent Tax, and both the ACTU and Labor's own think tank, the John Curtin Research Centre, have backed the idea. The ABC said Reid is the third Labor MP in recent months to publicly differ from the Prime Minister, after the party's heavy loss in Victoria.

Why the case is strong

Australia is one of the world's biggest gas exporters, yet households and manufacturers here have spent years paying prices set by overseas demand. The gas belongs to the Australian people; companies are granted the right to extract and sell it. When those companies earn large profits on world markets, it is reasonable for the public to receive a fair return.

That matters more this month than ever. Treasurer Jim Chalmers has called his mid-year update a "mini-budget when it comes to new savings", with more than 100 savings measures and little cost-of-living relief, the ABC reported. Treasury has downgraded its forecasts for growth and jobs. When a government is asking ordinary people to accept cuts and reviews of infrastructure projects, it should first ask whether it is collecting enough from those who can most afford to pay.

A well-designed export tax could fund things that make a real difference: energy bill relief, support for manufacturing jobs that depend on affordable gas, and investment in the renewable energy that will eventually replace it. It would not touch gas sold to Australian users, which the reservation scheme is designed to protect.

The government's case

The government has a serious argument. The ABC reported that Anthony Albanese shelved the export tax before the budget because LNG exports were needed as leverage to secure extra petrol, diesel and fertiliser during the Middle East war, and that the government chose the domestic gas reservation scheme instead. Gas companies and the Coalition have long argued that a new tax would discourage investment and damage Australia's reputation as a reliable supplier, and that the existing resource rent tax already captures a share of profits. Those concerns should shape how any tax is designed and phased in.

But "not now" should not mean "never". Fuel security is a reason to manage timing carefully, not a permanent shield for one of the country's most profitable industries. Treasury and the Prime Minister's department had already worked up options before the budget, the ABC said. Those options should come back out of the drawer.

Albanese has prized caucus unity, and for good reason. But unity does not require silence on a policy that much of the labour movement supports. Gordon Reid spoke for a lot of Australians this week. The government would be wise to listen before it asks those same Australians to carry the weight of another round of savings.

Sources: ABC News, "Albanese cannot escape gas tax pressure as Labor MP breaks ranks", 10 December 2026; ABC News, federal politics live blog, 10 December 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/labor-mp-breaks-ranks-gas-export-tax-time-to-listen-2026',
    author: 'Downunder Voices Opinion'
  },
  {
    slug: 'sport-today-news-roundup-11-december-2026',
    publishedAt: '2026-12-10T21:07:00.000Z',
    category: 'sports',
    title: `Sport today, 11 December: Black Caps fight back in Perth, domestic netball league saved`,
    summary: `Devon Conway and Henry Nicholls put on 139 to leave New Zealand 148-2 in reply to Australia's 379 after day two in Perth. A seven-figure gift from businessman Andrew Barnes has secured a New Zealand netball premiership for 2027.`,
    body: `New Zealand's batters dug in on a flat Perth pitch, a philanthropist has rescued top-level netball in Aotearoa, and two big names have settled their rugby league futures.

Clayton reaches 144, then the Black Caps hit back

Australia's debutant Jack Clayton turned his overnight century into 144 on day two of the first Test at Perth Stadium on Thursday, 1News reported, batting about eight hours and facing 339 balls before being caught at gully off Nathan Smith. Captain Pat Cummins, booed by sections of the home crowd on day one, made 51 and was given a standing ovation when he was out, according to the ABC. Australia were all out for 379 around lunch.

New Zealand lost Tom Latham to Mitchell Starc in the first over of their reply, but Devon Conway (68) and Henry Nicholls (74 not out) then added 139 for the second wicket. Stuff described it as a rare century stand for a New Zealand pair on Australian soil. Debutant spinner Corey Rocchiccioli finally claimed his first Test wicket when he trapped Conway lbw late in the day. New Zealand reached stumps on 148-2, 231 runs behind, 1News reported. The ABC's analysis suggested the Black Caps' patience offered Australia a preview of a tough summer, with three more Tests to come in the series.

Henry injury worry and a technology glitch

New Zealand's bowling plans may be stretched after paceman Matt Henry left the field on day one with lower back pain, the ABC reported. Henry is the attack leader and was man of the series on the last tour of Australia. All-rounder Rachin Ravindra said the part-time bowlers would have to do more, adding: "Fingers crossed that Matt Henry will be OK."

The ABC also reported a technology problem late on day two. When a ball struck Conway's helmet and Australia appealed, Conway reviewed, but the Echo edge-detection system was not working at the time, leaving the Australian players puzzled. Henry's fitness will be one of the key questions as the Test moves into day three.

Gift secures New Zealand's netball premiership

New Zealand will have a top-level domestic netball competition in 2027 after businessman Andrew Barnes, founder of Perpetual Guardian, made a seven-figure donation, 1News and Stuff reported on 11 December. Stuff described it as a "significant seven-figure philanthropic gift".

According to 1News, the 13-week season will run from May to July with five teams: the Mystics, Magic, Steel, Pulse and Tactix, which will be owned independently of Netball New Zealand. The Stars will not take part. The competition had been in doubt since a proposed private league backed by Anna Mowbray and Ali Williams fell through at the end of October. The gift gives Netball New Zealand time to find long-term commercial partners, and it matters to players, fans and grassroots clubs who feared there would be no elite pathway next year.

Big NRL contract moves

Parramatta has signed New South Wales and Australian centre Bradman Best from Newcastle on a four-year deal starting in 2028, the ABC reported on Thursday. Eels coach Jason Ryles called him "an exceptional talent". The ABC also reported that Tom and Ben Trbojevic have re-signed with Manly until the end of 2029.

In a separate move, the ABC reported that Melbourne Storm star Cameron Munster will leave the club at the end of 2027 and is headed to South Sydney. Zero Tackle, citing the Sydney Morning Herald, said the deal is for two seasons, 2028 and 2029. Munster has won two premierships with the Storm, and his departure will reshape one of the competition's most successful clubs.

Sources: 1News, "Black Caps steady at 148-2 after early Starc strike on day two", 11 December 2026; Stuff, "Rare century stand on Australian soil boosts Black Caps on day two of first test", 10 December 2026; ABC News, day-two live coverage, quick hits and analysis, 10 December 2026; ABC News, "Danger signs for New Zealand as paceman Henry left sore", 10 December 2026; 1News, "Netball NZ domestic league confirmed for 2027 after seven-figure gift", 11 December 2026; Stuff, "Businessman backs new Netball NZ premiership competition for 2027", 11 December 2026; ABC News, "Bradman Best signs with Parramatta for 2028 NRL season", 10 December 2026; ABC News, sport headlines, 10 December 2026; Zero Tackle, "Cameron Munster locks in future, decides on Storm exit", 8 December 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/sport-today-news-roundup-11-december-2026',
    author: 'Downunder Voices Desk'
  },
  {
    slug: 'community-today-news-roundup-11-december-2026',
    publishedAt: '2026-12-10T21:06:00.000Z',
    category: 'community',
    title: `Community today, 11 December: Tuatapere runs short of water as southern lakes rise, Bondi prepares to remember`,
    summary: `Flooding on the Waiau River cut power to Tuatapere's water treatment plant, leaving the Southland town short of drinking water, while Queenstown Lakes kept rising. In Sydney, Bondi is preparing for Monday's commemoration one year after the attack.`,
    body: `Flood trouble in the deep south of New Zealand, Bondi's plans to mark a painful anniversary and a run of regional Australian community stories lead today's round-up.

Tuatapere short of water as the Waiau rises

The Southland town of Tuatapere has been left short of drinking water after the rising Waiau River flooded its water treatment plant and cut the power, the Otago Daily Times reported. Southland District Council described the situation as critical, asked residents to conserve water and sent water tankers, while the local domain was underwater and sandbags were set out at the rugby club. Environment Southland measured the river at about 3.5 metres above normal and still rising, according to the ODT.

Later on Thursday the council restored water for a short window, urging people to fill containers while they could, Newstalk ZB reported via NZCity, warning the arrangement "will be temporary" because the river was rising again. For a small rural community heading into the holidays, a lack of safe water is a serious disruption.

Southern lakes still climbing

The flood watch around Queenstown and Wānaka continued, building on the emergency response reported earlier this week. Queenstown Lakes District Council said Lake Whakatipu was at about 311.15 metres and rising slowly, with flooding expected in low-lying parts of Queenstown, Kingston and Glenorchy, while Lake Wānaka was beginning to stabilise but could rise again after more rain. Mount Aspiring Road was closed by flooding, and the Routeburn, Greenstone and Caples tracks were closed by DOC, the council said. MetService had an orange heavy rain warning for Otago lakes and rivers until 1pm Friday and a strong wind watch for the district on Friday. Free sand and sandbags have been set out in Queenstown, Kingston and Wānaka.

Bondi prepares to mark one year

Waverley Council has published plans for "A Moment for Bondi", a free gathering at Dolphin Court near Bondi Pavilion on Monday 14 December, one year after the attack at a Hanukkah celebration on the beach. A minute's silence will be held at 6.42pm, and communities across NSW are invited to pause at the same time, according to the council and Multicultural NSW. Visitors will go through security screening with NSW Police present, and organisers ask people not to leave flowers but to give to the Unite for Bondi appeal instead. A dawn commemoration for surf lifesaving members is also planned that morning.

Longwarry flood fixes carry a $17 million price tag

In Gippsland, Baw Baw Shire Council has endorsed a draft plan listing eight possible ways to reduce flooding in Longwarry, from upgrading pipes and drains to new basins, the ABC reported. The proposals would cost more than $17 million combined, and councillor Jess Hamilton said: "Council cannot be expected to fund these solutions alone." Melbourne Water has asked that no new residential growth areas be planned until the town's flood risk is dealt with. Residents will be asked for feedback early next year.

CFA studies harvest fires after a busy start

The Country Fire Authority is starting a two-year research project on fire risk on farms and during harvest, after more than 60 harvest fires across Victoria since early November, the ABC reported. The project is being run with Natural Hazards Research Australia and Alluvium Consulting, and the CFA says the results will shape its future advice to farmers.

Meningie left without a petrol pump

In South Australia, a car crash on Monday knocked out the fuel pump at Meningie, leaving the Coorong town without unleaded petrol, the ABC reported. No one was hurt, but drivers are being sent to Tailem Bend or Coonalpyn, and Coonalpyn's only unleaded pump has itself been broken for almost two weeks. Locals told the ABC they are worried about running short over the school holidays and Christmas.

Sources: Otago Daily Times, "Otago areas brace for possible flooding, snow for Milford Road", 9–10 December 2026; Newstalk ZB via NZCity, Tuatapere water and South Island weather reports, 10 December 2026; Queenstown Lakes District Council, December 2026 weather event update, 10 December 2026; Waverley Council, "A Moment for Bondi" event page, December 2026; Multicultural NSW, "NSW to honour victims of Bondi Beach attack one year on", December 2026; ABC News, Gippsland local news briefing, 10 December 2026; ABC News, South East SA local news briefing, 10 December 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/community-today-news-roundup-11-december-2026',
    author: 'Downunder Voices Desk'
  },
  {
    slug: 'social-issues-today-news-roundup-11-december-2026',
    publishedAt: '2026-12-10T21:05:00.000Z',
    category: 'social-issues',
    title: `Social issues today, 11 December: Nearly 4,000 older Australians stranded in hospital, hackers target health providers`,
    summary: `Almost 3,900 older Australians who are ready to leave hospital have nowhere suitable to go, as state health ministers meet in Adelaide. Hackers are threatening to publish patient data from Monash IVF and other health providers, and new research shows middle-aged New Zealanders are most at risk of fatal overdoses.`,
    body: `Older people stuck in hospital beds, a wave of cyber attacks on health providers and the daily struggle of low-income families lead today's social issues round-up.

Nearly 4,000 older Australians stranded in hospital

About 3,894 older Australians are stuck in public hospitals even though they are medically ready to leave, because there is no aged care place or other suitable home for them, the ABC reported on Friday. That is more than 60% higher than the roughly 2,400 recorded in September 2025. Every such bed is one less for someone arriving at the emergency department.

Queensland Health Minister Tim Nicholls said his state had more than 1,300 such patients and called it "ground zero", while NSW Health Minister Ryan Park described the problem as one of the biggest crises facing state health systems, according to the ABC. A federal spokesperson said Commonwealth hospital funding would total $220 billion over five years and argued the states, which run public hospitals, needed to do more. State and territory health ministers were meeting in Adelaide on Friday, where they were also expected to discuss mental health funding after a Productivity Commission inquiry found the national mental health agreement had not worked.

Hackers threaten to release IVF patients' data

A hacking group calling itself 2027 Dataleaks says it has stolen data on more than 18,000 clients of Monash IVF, Australia's second-largest fertility provider, and has threatened to publish it on Sunday unless a ransom is paid, the ABC reported. The group claims the files include contact details, partners' names and pregnancy results, as well as more than 2,000 donor records. Monash IVF had disclosed a breach earlier in December but had not confirmed its scale.

The same group lists at least 13 Australian victims, including 10 health or aged care providers such as Cabrini Health, Regis Healthcare, Estia Health, Albury Wodonga Health and Mind Australia, according to the ABC. Cyber forensics specialist Evan Vougdis told the ABC the concentration of attacks on Australian healthcare was unprecedented. For patients, fertility and mental health records are among the most sensitive information there is, and anyone who has used these services should watch for official notices and be wary of scam calls.

Low-income Queensland families skipping meals

A new report from the Queensland Council of Social Service has found that many low-income renting households on income support cannot cover basic weekly costs, the ABC reported. Of five households QCOSS modelled, a single parent with two children came up $265 a week short, a couple with two children $148 short and a single adult on JobSeeker $89 short.

In a survey of 1,000 people, more than 80% were spending over 30% of their income on rent, the usual benchmark for rental stress, and many said they were skipping meals. The share of households spending more on health care and medicines rose to 64%, up from 47% in 2025. "No one in Queensland should have to choose between a meal and their medication," QCOSS chief executive Aimee McVeigh said.

SA public housing tenants left in limbo after fires

South Australian public housing tenants have described confusion and long delays after fires damaged their homes, the ABC reported. After a fire in Semaphore Park in November, one tenant said she was told to find her own accommodation, and in Port Adelaide an elderly woman lived for about five weeks next to a burnt-out unit. Housing Minister Nick Champion acknowledged the communication could have been clearer and said affected tenants had been offered emergency accommodation and storage. The ABC also reported that the state Ombudsman had found the SA Housing Trust failed to make sure a home with repeated reports of black mould met reasonable health and safety standards.

Middle-aged New Zealanders most at risk of fatal overdose

New Zealanders aged 45 to 64 die from accidental overdoses at higher rates than other age groups, even though they are no more likely to use illicit drugs, according to NZ Drug Foundation analysis reported by 1News. Between 2016 and 2025, 375 people in that age group died this way, about a quarter of all such deaths. The death rate for 45 to 54-year-olds was roughly double that of adults in their late twenties and early thirties, and nearly five times that of 15 to 24-year-olds. Opioids were the main drug in almost half of these deaths, and many cases involved five or more medicines, while Māori had disproportionately high rates across nearly all age groups.

The Drug Foundation is calling for a national overdose prevention programme, wider access to the overdose-reversal medicine naloxone and targeted advice for middle-aged people. Executive director Sarah Helm said harm reduction is "not just for our kids".

Sources: ABC News, "Doctors warn of struggle to stay afloat as 4000 aged care patients stranded", 11 December 2026; ABC News, "Hackers demand Monash IVF pay ransom by Sunday or patient data will be released", 10 December 2026; ABC News, "Low-income Qld households missing meals as weekly budgets face extreme pressure", 10 December 2026; ABC News, "SA Housing Trust under fire as tenants receive emergency accommodation", 10 December 2026; 1News, "Gen X dying of drug overdoses at higher rate than other age groups", 11 December 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/social-issues-today-news-roundup-11-december-2026',
    author: 'Downunder Voices Desk'
  },
  {
    slug: 'trade-logistics-today-news-roundup-11-december-2026',
    publishedAt: '2026-12-10T21:04:00.000Z',
    category: 'trade-logistics',
    title: `Trade and logistics today, 11 December: NZ Post's Europe parcel pause runs past Christmas, shipping lines briefed on Hormuz`,
    summary: `NZ Post's pause on small-business parcels to 13 EU countries will last into the new year because of new EU customs data rules. In London, US officials met oil traders and shipping firms to encourage Gulf shipments, as freight rates to Australia and New Zealand ease slightly.`,
    body: `Parcels stuck on the way to Europe, efforts to get ships moving through the Strait of Hormuz and higher port charges in the new year lead today's trade and logistics round-up.

Europe parcel pause stretches past Christmas

NZ Post's pause on parcels sent by small businesses to 13 European Union countries will continue past Christmas, with no restart date before the new year, B2B News reported, following RNZ coverage. The affected countries, listed on NZ Post's website, include Austria, Ireland, Italy, Greece and Poland. The cause is a new EU requirement, from 1 November, for product identifier data on low-value parcels. NZ Post says there is not yet an accepted way to send that data to countries that require the receiver to pay duties on delivery.

Small-business senders have been able to reach the other 14 EU countries since 9 December, but only after setting up an account with a customs platform and cataloguing their products, according to NZ Post. A Dunedin maker of mountain bike suspension parts estimates the EU makes up about 15 per cent of its revenue, B2B News reported. Australia Post has also partly suspended parcel services to Italy since 18 November because of customs clearance problems there, according to its service updates. Anyone sending gifts or orders to Europe should check before posting.

US briefs shipping firms on Hormuz

US defence and energy officials held a two-day meeting in London with oil traders and shipping executives, ending on Thursday, aimed at encouraging oil and gas shipments out of the Gulf, The National reported. US Central Command said about 4,500 vessels had crossed the Strait of Hormuz with US naval protection. Admiral Bradley Cooper said the main transit routes "remain clear of sea mines", according to The National.

The risks remain high. The United Nations maritime agency has recorded 150 confirmed attacks on ships since the conflict began, The National reported, and Safety4Sea reported that a seafarer was reportedly killed in renewed tanker attacks off the UAE in recent days. High insurance costs are pushing many firms to other routes. For Australia and New Zealand, which import most of their fuel, the Gulf remains a key factor in pump prices and freight costs.

Suez return and easing rates to Oceania

Some shipping lines are starting to return to the Suez Canal. Maersk has begun a phased return for three Asia to Europe services, the first from 4 December, and Hapag-Lloyd expects to complete its return in the first quarter of 2027, freight forwarder Seabridge reported in its final market update of the year. Seabridge said the Shanghai index for China to Australia and New Zealand fell 3.3 per cent in the week to 4 December, though rates into Western Australia and New Zealand have fallen less.

Australian ports remain busy before Christmas. Seabridge reported ship waiting times of about 48 hours in Melbourne and 36 hours in Brisbane in early December, and Kuehne+Nagel reported that some carriers have started skipping Sydney because of congestion, with average waits of about a day and a half. Delays like these can hold up Christmas stock and add costs for importers.

Higher charges coming in the new year

Importers and exporters on both sides of the Tasman face higher landside costs from 1 January. Terminal access and other charges will rise at DP World, Patrick and VICT in Australia, according to Seabridge, and Port of Auckland's vehicle booking charges also rise on 1 January, freight forwarder Oceanbridge reported. In New Zealand, Maersk lifted its intermodal fuel fee by 23 per cent from 1 December until 31 January, citing fuel costs linked to the Middle East, DataPortuaria reported. Such charges are usually passed on to businesses and, eventually, shoppers.

Sources: B2B News, "NZ Post Europe parcel pause: 13 EU countries still shut", 11 December 2026; NZ Post, international delivery updates, December 2026; Australia Post, international service updates, 18 November 2026; The National, "US officials brief shipping industry on security in Strait of Hormuz", 10 December 2026; Safety4Sea, 7 December 2026; Seabridge, Global Logistics Market Update, 7 December 2026 (updated 10 December); Kuehne+Nagel, port operational updates, 2 to 8 December 2026; Oceanbridge, View from the Bridge, 2 December 2026; DataPortuaria, 24 November 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/trade-logistics-today-news-roundup-11-december-2026',
    author: 'Downunder Voices Desk'
  },
  {
    slug: 'business-cost-of-living-today-news-roundup-11-december-2026',
    publishedAt: '2026-12-10T21:03:00.000Z',
    category: 'small-business',
    title: `Business and cost of living today, 11 December: NZ company wind-ups hit a record, Westpac tips a 13% house price fall`,
    summary: `Applications to wind up New Zealand companies hit a monthly record in November, driven by Inland Revenue chasing tax debt. Westpac now expects Australian house prices to fall 13 per cent from peak to trough.`,
    body: `A record run of company failures in New Zealand, a gloomier outlook for Australian house prices and a big payout for fast-food workers lead today's business and cost of living round-up.

Westpac tips a 13 per cent house price fall

Westpac now expects Australian home prices to fall 13 per cent from peak to trough, with the number of sales down 28 per cent, the ABC reported. Westpac's Matthew Hassan said the market was "still some way from stabilisation" and expected an uneasy first half of 2027, with rate cuts possibly from August. For buyers, falling prices may improve affordability; for recent buyers with big loans, they add to pressure.

The strain is also showing in shops. Myer told its annual meeting that comparable sales fell 2.8 per cent in the first 19 weeks of its financial year, blaming inflation, high borrowing costs and a weak Black Friday, according to the ABC.

KFC workers win $28.8 million

The Federal Court has approved a $28.8 million settlement of a class action over unpaid 10-minute rest breaks for KFC workers in Australia between October 2017 and December 2023, the ABC reported. More than 153,000 current and former staff are covered, many of them young people, and payments are expected next year. Separately, Queensland caravan maker Australian Off Road is being liquidated after no buyer was found, leaving customers and suppliers out of pocket by millions of dollars, the ABC reported.

Record company wind-ups in New Zealand

A record 175 applications to wind up New Zealand companies were advertised in November, beating the previous monthly high of 167 a year earlier, according to figures from insolvency firm McDonald Vague reported by B2B News, following RNZ coverage. Inland Revenue filed 145 of them, about 83 per cent. The year-to-date total of 1,410 has already passed last year's full-year record. McDonald Vague's Keaton Pronk said the tax department was "much less flexible once recovery action begins". For small business owners, it is a sign that tax debts are now being pursued hard through the courts.

Farmers end the year confident

New Zealand farmers are more upbeat than at any time this year, interest.co.nz reported on Rabobank's latest rural confidence survey. Net confidence in the wider farm economy rose to +29 per cent, from +14 per cent, marking ten straight positive quarters, the longest run in the survey's 23-year history. Dairy farmers are now the most optimistic, helped by Fonterra's $10.10 milk price forecast, although rising input costs remain the main worry. In Australia, Rabobank said milk production rose 3.1 per cent in October from a year earlier, the ABC reported. Strong farm incomes help regional towns and businesses that rely on farm spending.

Sources: ABC News markets live blog, 10 December 2026; B2B News, "IRD behind 145 of 175 record wind-up applications", 11 December 2026; interest.co.nz, Rabobank fourth-quarter rural confidence survey, 10 December 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/business-cost-of-living-today-news-roundup-11-december-2026',
    author: 'Downunder Voices Desk'
  },
  {
    slug: 'world-today-news-roundup-11-december-2026',
    publishedAt: '2026-12-10T21:02:00.000Z',
    category: 'world',
    title: `World today, 11 December: Eisenkot replaces Netanyahu in Israel, US to extend China trade truce`,
    summary: `Gadi Eisenkot has been sworn in as Israel's prime minister after winning a confidence vote in the Knesset, ending Benjamin Netanyahu's long hold on the job. Donald Trump says the US will extend its trade truce with China, a deal that matters to Australian and New Zealand exporters.`,
    body: `A change of leader in Israel, a reprieve in the US-China trade dispute and fresh manoeuvring over the war in Ukraine lead today's world round-up.

Netanyahu out as Eisenkot wins Knesset vote

Israel has a new prime minister. Al Jazeera reported that former military chief Gadi Eisenkot, 66, won a confidence vote in the 120-seat Knesset on Thursday, 10 December, with 58 votes for, 50 against and 12 abstentions, and was sworn in straight after. The Times of Israel also reported that the parliament had approved his coalition and that Benjamin Netanyahu had been ousted.

Netanyahu, Israel's longest-serving prime minister, moves to the opposition benches. According to Al Jazeera, he accused the new government of being built on lies. Eisenkot, who leads the Yashar party, said his priorities include national unity, condemning attacks on Arab citizens of Israel and setting up an official commission of inquiry into the 7 October 2023 Hamas attacks. Al Jazeera reported that Avigdor Lieberman will be defence minister and Yair Lapid foreign minister. The change ends a long era in Israeli politics, and governments around the world, including in Canberra and Wellington, will be watching how the new government handles the war in Gaza and relations with its neighbours.

US says it will extend its trade truce with China

President Donald Trump said on Thursday that the United States will extend its trade understanding with China, which had been due to expire on 10 January, Al Jazeera reported. The arrangement, first reached in Busan, South Korea, covers tariffs, critical minerals and advanced computer chips. Asked about it, Trump said: "We'll extend it, yeah, we'll do better." He did not say how long the extension would last.

Al Jazeera noted that Trump and Chinese leader Xi Jinping are expected to meet at the G20 summit in Miami on Monday. China and the US are both major trading partners for Australia and New Zealand, so any calm between the two giants lowers the risk of disruption to commodity prices, shipping and supply chains.

Ukraine, US and Europe line up for more peace talks

Officials from Ukraine, the United States, Europe and NATO agreed on shared positions for the next rounds of talks on ending Russia's war, according to Al Jazeera, drawing on Reuters and AFP reports. Ukraine's chief negotiator Rustem Umerov said the weekly online meeting also covered security guarantees and a reconstruction plan for after the war. The report said US Secretary of State Marco Rubio had criticised a remark by President Volodymyr Zelenskyy as ungrateful and warned the war was not close to an end.

In Moscow, President Vladimir Putin used his year-end news conference to say Russia will strengthen its military presence in the Baltic exclave of Kaliningrad, Al Jazeera and Reuters reported. He framed the move as a deterrent and said Russia had no plans to attack Europe, while claiming major territorial gains in Ukraine's east this year. NATO says it is a defensive alliance. Putin also said Russia was ready to sign security guarantees as part of a settlement but gave no timetable.

Iran shuts schools as fuel shortages bite

Iran is closing schools and universities in at least five provinces to save energy as fuel and gas shortages worsen, Al Jazeera reported, citing an AFP tally. Classes in West Azerbaijan province are moving online until 21 December. The shortages have grown since US and Israeli strikes on Iranian infrastructure, including gas facilities, earlier this year.

At a year-end news conference, Rubio said economic pressure on Iran is now Washington's priority and declined to give a date for ending the US naval blockade, according to the same report. An Iranian army spokesman said a deal with Washington looked unlikely. Tension in the region remains a factor in world energy markets, which feed through to fuel prices in Australia and New Zealand.

Sources: Al Jazeera, "Gadi Eisenkot becomes Israel's new prime minister, replacing Netanyahu", 10 December 2026; The Times of Israel, live blog, 10 December 2026; RNZ, "Netanyahu calls for protests as Eisenkot nears vote on new govt", 9 December 2026; Al Jazeera, "Trump says US will extend trade truce with China", 10 December 2026; Al Jazeera (with Reuters, AFP), "Ukraine, US and Europe weigh peace talks with Russia", 10 December 2026; Al Jazeera (with Reuters), "Russia to deploy upgraded military 'assets' in Kaliningrad: Putin", 10 December 2026; Al Jazeera (with AFP), "Iran closes some schools to save energy as Rubio defends US pressure", 10 December 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/world-today-news-roundup-11-december-2026',
    author: 'Downunder Voices Desk'
  },
  {
    slug: 'new-zealand-today-news-roundup-11-december-2026',
    publishedAt: '2026-12-10T21:01:00.000Z',
    category: 'new-zealand',
    title: `New Zealand today, 11 December: Coalition talks take a big step, Hipkins reveals unsent letter to Opportunity`,
    summary: `National has held long policy sessions with ACT and NZ First while Opportunity reports progress in its own talks with National. Labour leader Chris Hipkins says he had a signed letter ready that would have accepted all of Opportunity's bottom lines.`,
    body: `More than a month after the 7 November election, the parties trying to form a government had their busiest week of talks yet. Meanwhile, the losing side has begun explaining what it would have offered, and a government legal agency has confirmed it was hacked.

Coalition talks take a big step

National held separate, lengthy policy meetings with ACT and New Zealand First in Wellington this week, the Otago Daily Times reported on Thursday. Christopher Luxon and ACT leader David Seymour worked through areas of disagreement on Monday and Tuesday, and NZ First MPs and staff met their National counterparts on Wednesday and Thursday, with Winston Peters overseeing. One source told the paper the NZ First sessions ran longer than the ACT ones.

The talks were busy enough that Luxon and Peters both pulled out of speaking slots at a post-election conference run by Victoria University, with their spokespeople saying forming a government came first, according to the ODT. The three parties together hold 65 of Parliament's 130 seats, one short of a majority, so they still need Opportunity's support or abstention. As of Thursday, all four parties had not met together in one room. Writing in his Democracy Briefing, commentator Bryce Edwards noted that Seymour had floated a Christmas timetable, with deals signed by 21 December and Parliament opened just before Christmas, though no party has confirmed that.

Opportunity reports "constructive" meetings with National

Opportunity leader Qiulae Wong said in a statement on Thursday morning that her MPs and staff had met National several times this week, 1News reported. The meetings covered some difficult issues, she said, but the two parties were building a working relationship, and she was keeping her promise to negotiate first with the largest party. "New Zealanders expect us all to be making progress and we are," Wong said. Luxon has said he will not give a running commentary on the talks. Edwards, citing The Post, reported that Opportunity has not yet met NZ First, and 1News noted Seymour had so far spoken only with National and NZ First since negotiations began.

Hipkins says he had a letter ready for Opportunity

Labour leader Chris Hipkins told the post-election conference at Parliament that he had a signed letter ready to send to Wong that would have accepted all of Opportunity's core demands as a starting point for talks, 1News reported. The letter was never sent, because after special votes were counted the left-leaning bloc finished one seat short. "I had a signed letter sitting beside me on my desk," Hipkins said. He also argued that the overhang had produced a result that was not proportional, and suggested weighted voting in Parliament as a possible fix.

At the same event, National's party secretary Jo de Joux said National had kept 63% of its 2023 voters, and that twice as many of the voters it lost went to ACT and NZ First as to Labour, according to 1News. She acknowledged the party may have been slow to respond to split-voting campaigns.

Te Pāti Māori referred to police over advertising

The Electoral Commission has referred Te Pāti Māori to police over election advertising, 1News reported on Wednesday. The commission said the matter concerns advertising that promoted parties without their prior written authorisation, which is required under section 204H of the Electoral Act 1993. Police confirmed they had received the referral and that enquiries were under way. A referral is not a finding of wrongdoing, and 1News said it had asked Te Pāti Māori for comment.

Crown Law confirms it was hacked

Crown Law, the government agency that gives legal advice to ministers and represents the Crown in court, has confirmed that one of its IT systems was accessed without authorisation, 1News reported. A spokesperson for Acting Attorney-General Simeon Brown said the incident happened in November and that he was being kept informed. Crown Law said the breach was contained quickly, that outside specialists had been brought in and that it had notified the relevant authorities. Its investigation is at an early stage, and it said it would notify anyone affected.

Would another election change anything?

With a hung Parliament still possible, The Spinoff asked five political observers what a second election might bring. Former Labour leader Phil Goff said no one could really know, because New Zealand has never held two elections in a row under MMP, and he doubted one would happen. Pollster David Farrar expected tactical voting that could push National's party vote down sharply. Victoria University's Lara Greaves expected lower turnout, which she said usually hurts the left, while former minister Peter Dunne said a second election was unlikely to produce a very different result.

Sources: Otago Daily Times, "Big step forward for coalition talks", 10 December 2026; 1News, "'Difficult' issues raised as Opportunity holds meetings with National", 10 December 2026; The Democracy Project (Bryce Edwards), "Democracy Briefing: The signs point to a bare-bones coalition government forming", 10 December 2026; 1News, "Hipkins had letter ready – conceding all of Opportunity's bottom lines", 10 December 2026; 1News, "Te Pāti Māori referred to police over election advertising", 10 December 2026; 1News, "'Unauthorised access': Crown Law confirms it was hacked", 10 December 2026; The Spinoff, "Could another election make things better or worse?", 10 December 2026; The Democracy Project, "News Briefing: 10 December 2026".

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/new-zealand-today-news-roundup-11-december-2026',
    author: 'Downunder Voices Desk'
  },
  {
    slug: 'australia-today-news-roundup-11-december-2026',
    publishedAt: '2026-12-10T21:00:00.000Z',
    category: 'australia',
    title: `Australia today, 11 December: Record savings in budget update, cyber attack wave widens`,
    summary: `Treasurer Jim Chalmers is due to release a mid-year budget update promising $13.2 billion in net savings, though only a small slice arrives this year. Meanwhile the wave of cyber attacks has spread to a big bank and Queensland's justice department.`,
    body: `A mid-year budget update built on savings, a widening run of cyber attacks and a new buyer for the Whyalla steelworks lead today's Australia round-up.

Budget update promises record savings, but slowly

Treasurer Jim Chalmers is due to release the Mid-Year Economic and Fiscal Outlook (MYEFO) on Friday morning, and has flagged net savings of about $13.2 billion over four years, according to reporting by The Age republished by CathNews. The Age said this would be the biggest net saving in any mid-year update on record, but only around $300 million of it lands in the current financial year, with larger amounts of $1.8 billion, $5.5 billion and $5.6 billion in the following three years.

The Nightly reported the package includes more than 100 measures, and that economists at AMP had called for much deeper savings of about $20 billion a year. Chalmers has not confirmed where the cuts fall, though speculation has centred on the NDIS and the home battery rebate. Prime Minister Anthony Albanese said the update would include difficult decisions, while Opposition Leader Angus Taylor argued the government's own spending had added to cost-of-living pressure, The Age reported. The update matters to households because it sets the government's spending path while the Reserve Bank's cash rate sits at 4.85 per cent.

Cyber attack wave spreads

The string of cyber attacks covered earlier this week has widened. NAB's internet and app banking went down on Wednesday in what the bank confirmed was a distributed denial-of-service attack, and the ABC understands two other major banks fought off similar attacks. NAB said customer data and money were not affected. On Thursday the banking regulator APRA and the corporate watchdog ASIC called banks, super funds and insurers to an emergency briefing with the Australian Signals Directorate, the ABC reported.

In Queensland, the government confirmed its Department of Justice had been hit, and early signs suggest a "malicious actor" may have obtained information, the ABC reported. Minister Steve Minnikin blamed a phishing scam and human error. The ABC also reported FBI agents joined federal and Victorian police in searching a home in Morwell on Wednesday; the AFP did not say what the investigation concerned.

Whyalla steelworks gets a preferred buyer

Brisbane-based M Resources has been named preferred bidder for the Whyalla steelworks in South Australia, which has been in administration since it was taken from Sanjeev Gupta's GFG Alliance, the ABC reported. Mr Albanese said about 70 expressions of interest had been received. BlueScope still holds a right of last offer, and exclusive negotiations will follow. Founder Matt Latimore told workers, "I'm not here to make empty promises or be a knight in shining armour," according to the ABC. For Whyalla families the decision is a step towards certainty after nearly two years of limbo.

Labor MP breaks ranks on gas tax

Central Coast Labor MP Gordon Reid has publicly backed a tax on gas exports, saying gas companies should pay their fair share, the ABC reported. He did not endorse the 25 per cent rate championed by independent senator David Pocock. The government has ruled out an export tax and points to its new domestic gas reservation scheme, which Dr Reid called an excellent start. The ABC said the ACTU also supports an export tax, and the ABC said six unnamed Labor MPs had told Guardian Australia they were open to an export tax or changes to the Petroleum Resource Rent Tax.

Sources: The Age via CathNews, "Chalmers' big budget savings begin with modest cut", 11 December 2026; The Nightly, Australian politics live (MYEFO), 11 December 2026; ABC News, "Banks, super funds and insurers called to emergency briefing on cyber attacks", 10 December 2026; ABC News, "Investigation underway into Queensland justice department cyber attack", 11 December 2026; ABC News, "FBI agents wearing cyber taskforce uniforms raid house in Victoria's east", 10 December 2026; ABC News, "Anthony Albanese confirms M Resources as Whyalla steelworks preferred bidder", 10 December 2026; ABC News, "Albanese cannot escape gas tax pressure as Labor MP breaks ranks", 10 December 2026; ABC News, federal politics live blog, 10 December 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/australia-today-news-roundup-11-december-2026',
    author: 'Downunder Voices Desk'
  },
  {
    slug: 'high-court-climate-plan-unlawful-next-government-must-write-a-real-one-2026',
    publishedAt: '2026-12-09T21:30:00.000Z',
    category: 'editorial-view',
    title: `Opinion: The High Court says the climate plan is unlawful. The next government must write one that actually works`,
    summary: `A High Court judge has ruled that the outgoing government's emissions reduction plan does not give enough confidence that New Zealand will stay within its legal carbon budget. Whoever governs next has to replace it, and the Greens, Labour and Opportunity should make sure the new plan cuts emissions rather than promising to.`,
    body: `New Zealand has a climate law with teeth, and this week it bit.

This week the High Court ruled that the government's second emissions reduction plan, the official roadmap for cutting climate pollution between 2026 and 2030, is unlawful. Justice David Boldt found there was a material risk that New Zealand would exceed its emissions budget of 305 million tonnes for that period, the Otago Daily Times reported. The plan, in other words, did not do the one thing the law requires of it: give the public real confidence that the country will meet its own legally binding limit.

The case was brought by Lawyers for Climate Action NZ and the Environmental Law Initiative against Climate Change Minister Simon Watts. According to Lawyers for Climate Action, the court ordered the minister to reconsider and reissue a lawful plan, and said additional measures may be needed. The judge also found that the way the government changed the previous plan, the first one, adopted in 2022, was unlawful. Lawyers for Climate Action said the court described that consultation as "hopelessly flawed", because policies were scrapped before the public was asked about them.

Mr Watts said he would take time to consider the decision and understand it fully, The Brief reported. That is reasonable. But the country cannot afford for "considering it" to become another year of drift.

What the ruling means

It is worth being clear about what the court did and did not decide. It did not tell the government which policies to adopt. It accepted that the law allows ministers to rely on planting forests to offset emissions, rather than prioritising cuts to gross emissions. It did not treat the risk of missing the 2030 methane target as a separate ground of unlawfulness, and it found that consultation on the second plan was adequate.

What it did decide is simple and important. Under the Zero Carbon Act, an emissions reduction plan is not a press release. It is a legal document that has to contain policies credible enough to keep the country inside its carbon budget. A plan that relies on hope, on optimistic projections or on assurances that things will probably be fine does not meet that test. As Lawyers for Climate Action put it, the next plan must be credible and effective, not built on assertions that targets will be met.

That should not be controversial. The Zero Carbon Act passed in 2019 with support from across Parliament, including National. Its whole design is to take the short-term politics out of climate policy by setting budgets in advance and requiring every government to show its working. The High Court has simply held a government to the rules Parliament wrote.

How we got here

The problem started in late 2023. The incoming National-led coalition removed a long list of climate policies, from the Clean Car Discount to the Government Investment in Decarbonising Industry fund, and then went back and rewrote the first emissions plan to match. The court has now found that the way it did that broke the law. The second plan, released in late 2024, leaned heavily on the emissions trading scheme and on forestry, and the court has found that it did not provide enough confidence that the 2026 to 2030 budget will be met.

There is a pattern here. Climate policy under the outgoing government has been about removing things: subsidies, regulations, programmes that were working. What replaced them was a promise that the market would sort it out. The court's finding is a polite way of saying that promise was not good enough.

The costs of getting this wrong are not abstract. If New Zealand overshoots its budgets, it will have to buy offshore credits to meet its international commitments, sending money overseas instead of investing it in jobs and cleaner industry at home. And every year of delay makes the cuts needed later steeper and more expensive. Farmers, councils and households facing more frequent floods, from Otago this week to Tairāwhiti and Auckland in recent years, already know what unchecked warming costs.

The test for coalition talks

This ruling lands in the middle of government formation, and that is an opportunity.

Opportunity has made recommitting to the Paris Agreement and restoring New Zealand's climate credibility a bottom line in its talks with National. Its MP Kayla Kingdon-Bebb said that means "more than the status quo as we see it right now", the ODT reported, and the party has argued that, unless there is an appeal, the next government will have to reconsider the plan. That is the right instinct. Opportunity should use its leverage to insist that the replacement plan contains measurable policies with clear numbers attached, not just a fresh set of projections.

The Greens have criticised Opportunity's bottom line as too weak. Green associate climate spokesperson Francisco Hernandez said it "beggars belief" that the status quo could be treated as sufficient, and Stuff reported that the party has offered to help write a new one. Labour, which put the first emissions plan in place in 2022, has the experience to contribute too. Even from opposition, Labour and the Greens can set out in detail what a lawful, credible plan would contain, and invite Opportunity and any willing National MPs to back it.

A credible plan does not have to be radical. It should include a few things most New Zealanders already support:

First, make it cheaper to choose clean options. Help households switch to heat pumps, solar and electric vehicles, and bring back targeted support for low-income families so the transition is not something only the well-off can afford.

Second, back clean industry. Large industrial users that want to get off coal and gas need co-investment and certainty. That creates jobs in the regions and cuts emissions at the same time.

Third, stop relying on pine trees as the main answer. Forests have a role, but planting exotic forest to offset ongoing pollution only delays the problem, swallows productive farmland and leaves communities exposed to slash in storms. Real cuts in transport, energy and industry must do most of the work.

Fourth, publish the numbers. Every policy in the plan should come with an estimate of how many tonnes it will cut and by when, and progress should be reported every year so the public can see whether it is working.

The government's case

National and its partners argue that the emissions trading scheme is the most efficient way to cut emissions, because it puts a price on carbon and lets businesses and households find the cheapest reductions themselves. They say the subsidies they removed were expensive and poorly targeted, and that forestry is a legitimate, lawful way to meet the budgets, a point the court accepted. The ministry's own central projection showed New Zealand narrowly inside the 2026 to 2030 budget. The government may yet decide to appeal.

Those arguments deserve a hearing, and a well-designed emissions trading scheme can do a lot of the work. But a narrow projected margin is exactly the kind of thin assurance the court found wanting. A plan that only works if every forecast comes true is not a plan; it is a gamble with the country's legal obligations and with the climate our children will inherit.

The ruling gives the next government a clean starting point. It should take it, and write a plan that would survive the scrutiny of a judge, of the Climate Change Commission and of the voters who will live with the results.

Sources: Lawyers for Climate Action NZ, "Win: Court declares Climate Plan Unlawful", 9 December 2026; Otago Daily Times (RNZ), "Greens critical of Opportunity's climate bottom line", 9 December 2026; The Brief, "High Court rules government's emissions plan changes unlawful", 9 December 2026; Stuff, Greens offer to help after High Court ruling, 9 December 2026; The Democracy Project news briefing summarising RNZ's report on the ruling, 10 December 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/high-court-climate-plan-unlawful-next-government-must-write-a-real-one-2026',
    author: 'Downunder Voices Opinion',
  },
  {
    slug: 'acc-surgery-cuts-pushing-injured-kiwis-onto-public-waitlists-2026',
    publishedAt: '2026-12-09T21:25:00.000Z',
    category: 'editorial-view',
    title: `Opinion: ACC's cost cuts are pushing injured New Zealanders onto public waiting lists. That is not saving money, just moving the bill`,
    summary: `ACC paid for more than 5,000 fewer private operations last year and declined far more surgery requests, according to private hospitals. When ACC says no, injured people end up in an already overloaded public health system, and the next government should look again at ACC's turnaround plan.`,
    body: `ACC is one of New Zealand's best ideas. In exchange for giving up the right to sue, everyone who is injured, whatever the cause, gets their treatment and rehabilitation paid for. It is a social contract, and it only works if people can trust that ACC will be there when they need it.

New figures suggest that trust is being tested.

What has changed

ACC-funded operations in private hospitals fell by more than 13% in 2025/26, a drop of 5,372 surgeries, according to the Private Surgical Hospitals Association, RNZ reported in a story republished by the Otago Daily Times. ACC declined nearly 50% more surgery requests in 2025 than in 2024, and the number of approved requests fell by 14.8%. ACC spent $616 million on about 44,000 elective operations last year, down just over 8% on the year before.

The year 2025/26 was the first of ACC's "turnaround plan", which aims to improve rehabilitation and cut costs, The Brief reported. The association expects surgery numbers to stay around the lower level this year.

Here is the part that should worry everyone. ACC does not routinely track whether people whose surgery was declined were treated somewhere else. Over the same period, Health New Zealand increased the number of operations it sends to private hospitals by 54%. The private hospitals' view is plain: patients ACC no longer pays for are ending up on public waiting lists instead.

Moving the bill is not saving money

If that is right, the government has not saved money. It has moved costs from one public body to another, and in the process made injured people wait longer. Public elective surgery lists are already long. A tradesperson with a torn shoulder or a nurse with a damaged knee who would once have been treated quickly through ACC may now wait months. While they wait, many cannot work, which costs them income and costs the country productivity and, often, more weekly compensation.

That is the opposite of what ACC is supposed to do. The scheme exists to get people back on their feet quickly, because fast treatment is better for the person and usually cheaper in the long run.

There is also a fairness problem. People with private health insurance can go around the queue. People without it, who are disproportionately on lower incomes, cannot. A quiet tightening of ACC approvals widens the gap between those who can pay and those who can't.

Where ACC has a point

To be fair, the association's figures also point to waste ACC should fix. It says ACC pays 20% to 25% more for the same surgical implants than Health New Zealand does, and ACC spent $101 million on implants last year. ACC's deputy chief executive Lisa Williams said the agency has started talks with other government agencies and industry groups and that better prices may be possible. That is exactly where savings should come from: better purchasing, not fewer operations.

What should happen

The next government, whoever leads it, should do three things.

First, require ACC to track what happens to people whose surgery is declined. If they end up in the public system anyway, the public deserves to know the real cost of the turnaround plan.

Second, make ACC and Health New Zealand buy together. There is no reason two public agencies should pay different prices for the same implant.

Third, review the turnaround plan's targets. Labour built and defended ACC as a universal, no-fault scheme. The Greens and Opportunity both campaign on evidence-based policy. All three should press for a review of whether the plan is improving recovery, as it claims, or simply rationing care.

The other side

ACC says its elective surgery spending grew substantially over the past decade, rising 63% between 2022 and 2025 to $671 million, and that the issue is not simply that more treatment is being delivered. It says lower spending reflects a stronger focus on funding operations that meet the scheme's legal requirements and actually help recovery, and it points to past approvals where the condition may not have been a personal injury at all. Those are fair points: ACC should not pay for conditions that fall outside the scheme, and levy payers deserve value for money.

But "scheme boundaries" can become a comfortable phrase for saying no more often. Until ACC can show what happens to the people it turns away, New Zealanders are entitled to suspect that the savings are being paid for in pain and lost work.

Sources: Otago Daily Times (RNZ), "ACC cuts pushing patients onto public wait lists, private provider says", 9 December 2026; The Brief, "ACC-funded private surgery down more than 13 percent, hospital group says", 9 December 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/acc-surgery-cuts-pushing-injured-kiwis-onto-public-waitlists-2026',
    author: 'Downunder Voices Opinion',
  },
  {
    slug: 'queensland-families-265-dollars-short-every-week-lift-income-support-2026',
    publishedAt: '2026-12-09T21:20:00.000Z',
    category: 'editorial-view',
    title: `Opinion: Queensland single parents are $265 short every week. Lifting income support can't wait for another budget`,
    summary: `A new QCOSS report finds that most low-income Queensland households it modelled cannot cover the basics, with a single parent of two falling $265 behind each week. Canberra and Brisbane both have levers to pull, and neither should wait until the next budget to pull them.`,
    body: `Every year the Queensland Council of Social Service works out what it actually costs a low-income household to live in Queensland, and every year the answer gets harder to read. This year's report, released this week, makes grim reading.

QCOSS modelled five low-income households, all renting and all receiving some form of income support. Three of them are going backwards every week, the ABC reported. A single parent with two children is $265 short. A couple with two children is $148 short. A single adult on JobSeeker is $89 short. A part-time student is just $2 ahead. Only a senior couple on the age pension has anything left over, about $84 a week.

To put that in context, last year QCOSS found a single parent with two children was $227 short each week. The gap for those families has widened.

The real-life version of the numbers

Behind the modelling is a survey of 1,000 Queenslanders. More than 80% of respondents were spending more than 30% of their income on rent, the usual benchmark for rental stress. Groceries were the next biggest cost, with some people spending up to a fifth of their budget on food and still saying they skip meals or cannot afford a healthy diet. And 64% said they had spent more on health services and medicines this year, up from 47% in 2025.

QCOSS chief executive Aimee McVeigh called the findings a "wake-up call", and said no one in Queensland should have to choose between a meal and their medication. Some parents told researchers they go without meals so their children can eat.

This is happening in one of the wealthiest countries on earth, in a state with a booming population and an Olympics on the way.

Two governments, two sets of levers

The biggest single lever sits in Canberra. Income support payments such as JobSeeker and Parenting Payment are set federally, and QCOSS has repeatedly called on the federal government to raise them to a liveable level. Labor has made modest increases, and they helped. But when a single adult on JobSeeker is $89 short every week before anything goes wrong, the rate is still too low to live on. The mid-year budget update is due on Friday, and the ABC's federal politics coverage says it is expected to contain more than 100 savings measures and no further cost-of-living relief. That is the wrong balance. Targeted help for the lowest-income households costs relatively little and goes straight into local shops, rent and groceries.

The second lever sits in Brisbane. Rent is the biggest cost for every household QCOSS modelled. The Queensland Government can build more social and affordable housing, strengthen protections for renters against large rent rises, and fund energy bill relief aimed at those who need it most. The ABC noted that the most recent state budget did not offer broad cost-of-living relief, and the LNP government instead chose smaller targeted measures such as rebates for back-to-school and sport costs. Those help at the margins, but they do not touch the rent bill.

What a serious response looks like

A serious response would have four parts. Lift the base rate of income support so that people looking for work are not going hungry while they do it. Increase Commonwealth Rent Assistance in step with actual rents. Build social housing at scale in Queensland, so that families on low incomes are not left to compete for private rentals they cannot afford. And bring back broad, targeted energy relief for concession card holders through the coming year.

The Greens and community groups have argued for these steps for years. Labor in Canberra has the parliamentary numbers to act, and a budget update on Friday in which to do it.

The other side

The federal government argues that it has already lifted JobSeeker and Rent Assistance, cut income taxes for every taxpayer and provided energy bill relief, and that it must keep spending under control so that it does not add to inflation and keep interest rates high. Those are real constraints, and higher rates hurt struggling households too. The Queensland Government says its targeted rebates direct help where it is most needed without adding to state debt.

But spending restraint is a choice about who carries the load. When the families with the least are the ones being asked to wait, a "responsible" budget is not responsible at all. A few dollars a week, well targeted, is the difference between a child eating dinner or not.

Sources: ABC News, "Low-income Qld households missing meals as weekly budgets face extreme pressure", 10 December 2026; QCOSS, "New report shows Queensland families face a bleak Christmas", December 2025; ABC News, federal politics live blog, 9 December 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/queensland-families-265-dollars-short-every-week-lift-income-support-2026',
    author: 'Downunder Voices Opinion',
  },
  {
    slug: 'sport-today-news-roundup-10-december-2026',
    publishedAt: '2026-12-09T21:07:00.000Z',
    category: 'sports',
    title: `Sport today, 10 December: Clayton's debut century in Perth, Emirates to sponsor the All Blacks`,
    summary: `Jack Clayton scored an unbeaten century on Test debut as Australia reached 6-294 on day one against New Zealand in Perth. Emirates will sponsor the All Blacks' jersey from 2028, and Jacob Oram has been named White Ferns coach.`,
    body: `A debut hundred in the Perth heat, a big new jersey deal for New Zealand rugby and a new coach for the White Ferns lead today's sport round-up.

Clayton makes his mark in Perth

Jack Clayton marked his Test debut with an unbeaten 109 as Australia reached 6-294 at stumps on the first day of the four-Test series against New Zealand at Perth Stadium, AP reported. The 27-year-old batted for 267 balls, battling cramps late in the day in temperatures above 39°C, and became the first Australian since Greg Blewett in 1995 to make a century on debut in a home Test. He survived a close lbw appeal from Kyle Jamieson off his very first ball. Clayton called the day "pretty surreal".

The Black Caps fought back after Australia had moved to 3-208. Rachin Ravindra took 2-13 from 14 overs, removing Cameron Green for 59 and Josh Inglis, while Matt Henry dismissed Travis Head early, AP said. Henry left the field with an apparent back injury, a worry for New Zealand on day two.

Cummins booed on his return

Australian captain Pat Cummins finished unbeaten on 34, but he was greeted with a smattering of boos at the toss and when he came out to bat, mixed with cheers, Sky Sports reported. The reaction follows claims in Usman Khawaja's autobiography that the whole team knew about the 2018 ball-tampering plan in South Africa, which Cummins has strongly rejected. Former coach Justin Langer called the booing "really disappointing". RNZ also reported that the controversy has overshadowed the start of the series.

Emirates to sponsor the All Blacks

New Zealand Rugby has signed Emirates as the main jersey sponsor for the All Blacks from 2028, in an eight-year deal that is the longest initial term it has agreed with a sponsor, the Otago Daily Times reported. The value was not disclosed. Emirates will also become the official airline partner for the Black Ferns and other national teams. Current sponsor Altrad leaves the role at the end of 2027.

Oram takes over the White Ferns

Former Black Caps all-rounder Jacob Oram has been appointed head coach of the White Ferns on a two-year deal, 1News reported. He replaces Ben Sawyer, who left after this year's T20 World Cup, and will start in January after his commitments with the Black Caps' Test tour of Australia. His first major assignment is the inaugural women's Champions Trophy in India, where New Zealand open against Australia on 15 February.

Lawson to race at home in January

Formula One driver Liam Lawson will race in front of a home crowd at the Race of Champions in Wellington on 9 and 10 January, MotorSport New Zealand announced. He joins a line-up that includes four-time world champion Sebastian Vettel, Valtteri Bottas and Kiwi drivers Brendon Hartley and Hayden Paddon.

Netball shootouts despite player opposition

Netball Australia has confirmed rule changes for the 2027 Super Netball season, including a five-shot shootout to settle tied games instead of extra time and stopping the clock after every goal in the final two minutes, NZCity reported. A "centre-pass heist" will be trialled in the reserves competition. The players' association and umpires had issued a joint statement opposing the shootout and the heist.

Sources: AP via ABC News (US), 9 December 2026; Sky Sports, 9 December 2026; RNZ sport, 9 December 2026; Otago Daily Times, 9 December 2026; 1News, 8 December 2026; MotorSport New Zealand, 9 December 2026; NZCity, 9 December 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/sport-today-news-roundup-10-december-2026',
    author: 'Downunder Voices Desk',
  },
  {
    slug: 'community-today-news-roundup-10-december-2026',
    publishedAt: '2026-12-09T21:06:00.000Z',
    category: 'community',
    title: `Community today, 10 December: Queenstown and Wānaka brace for lake flooding, Melbourne's Australia Day row`,
    summary: `Queenstown Lakes District Council activated its emergency centre as lakes Wakatipu and Wānaka rose towards flood levels. In Melbourne, the state government attacked the lord mayor over Australia Day, and the Murray-Darling Basin Plan review was released.`,
    body: `Rising lakes in Central Otago, a council row over Australia Day and pressure on regional councils lead today's community round-up.

Lakes rise in Queenstown and Wānaka

Queenstown Lakes District Council activated its emergency operations centre after a week of heavy rain, with Lake Wakatipu and Lake Wānaka forecast to rise above flood levels, 1News reported. The Otago Daily Times said Lake Wakatipu was expected to peak between 311.7 and 311.9 metres, above the level at which water reaches Queenstown's Steamer Wharf deck, with streets including Beach, Rees and Church streets at risk. Water could spill over Ardmore Street in Wānaka, and Glenorchy Lagoon was expected to overtop its floodbank. Sandbags were made available in Queenstown, Kingston and Wānaka, and residents were asked to bring their own shovels. Mayor John Glover warned that some low-lying areas "might see some flooding".

The Milford Road (State Highway 94) was closed overnight between Cascade Creek and The Chasm, and Hollyford Road remains closed after flooding damaged a bridge, 1News said. MetService had orange heavy rain warnings for the Otago lakes and headwaters and strong wind warnings stretching from Canterbury to Wellington, with gusts of up to 140km/h forecast in the Canterbury high country.

Melbourne's Australia Day row

Victoria's Attorney-General James Newbury said Melbourne Lord Mayor Nick Reece is "not fit" for office after Reece used his casting vote to pass a motion supporting a change to the date of Australia Day, the ABC reported. The vote reversed a September council decision to stop advocating for a date change. Premier Jess Wilson said the council was "out of their lane", and Local Government Minister Matthew Guy said councils should focus on services such as rubbish and roads. Reece said events on 26 January will go ahead as usual and that he respects people who disagree. The Victorian Greens backed the lord mayor.

Murray-Darling review lands

The long-awaited review of the Murray-Darling Basin Plan has been released with 43 recommendations covering water rules, native fish, climate resilience and environmental water, the ABC's Central Victoria briefing reported. It also proposes tougher compliance and a bigger role for First Nations people. The basin plan affects irrigation towns, farmers and river communities across four states and the ACT, so its recommendations will be closely watched in the bush.

Regional councils feel the squeeze

In central Victoria, a Loddon Shire Council report warns the shire cannot continue with "business as usual" because costs are rising faster than income, the ABC reported. The council relies heavily on rates and grants and will consider applying to exceed Victoria's rate cap. On the Gold Coast, the city missed out on a share of a $36 million fund for recycling organic waste in south-east Queensland, because only members of the South East Queensland Council of Mayors were eligible and the Gold Coast left that group in 2021, the ABC's Gold Coast briefing said.

Doctors call for e-bike standard before Christmas

The Australian Medical Association wants a national e-bike safety standard in place before the bikes are given as Christmas presents, and has written to the ACCC, the ABC reported. Queensland already requires e-bike riders to be at least 16 and hold a learner licence.

Sources: 1News, 9 December 2026; Otago Daily Times, 9 December 2026; ABC News, 9 December 2026 (Melbourne Australia Day report); ABC Central Victoria local news briefing, 9 December 2026; ABC Gold Coast local news briefing, 9 December 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/community-today-news-roundup-10-december-2026',
    author: 'Downunder Voices Desk',
  },
  {
    slug: 'social-issues-today-news-roundup-10-december-2026',
    publishedAt: '2026-12-09T21:05:00.000Z',
    category: 'social-issues',
    title: `Social issues today, 10 December: Record deaths in custody, TikTok fined under the teen social media ban`,
    summary: `Australia recorded its highest number of deaths in custody, including a record 39 First Nations people. TikTok became the first company fined under the under-16 social media law, and new research finds girls face a higher concussion risk in rugby league.`,
    body: `Deaths in custody, the first fine under Australia's teen social media law and new evidence on concussion in young female players lead today's social issues round-up.

Deaths in custody hit a record

A record 147 people died in prison or police custody in Australia last financial year, a 30% rise and the highest number since reporting began in 1979-80, according to Australian Institute of Criminology figures reported by the ABC. Thirty-nine were Aboriginal and Torres Strait Islander people, also a record and more than double the historical annual average. Nearly 40% of the Indigenous prisoners who died had not been sentenced. First Nations people make up 37% of the prison population but less than 4% of all Australians.

Indigenous Australians Minister Malarndirri McCarthy said the figures represented "lives lost", and in Parliament this week said health care for First Nations prisoners must improve, the ABC's federal politics coverage reported. The National Aboriginal and Torres Strait Islander Legal Services described the numbers as "devastating but tragically unsurprising".

TikTok fined under the under-16 ban

eSafety has issued TikTok with a $364,000 infringement notice, the maximum, for allegedly failing to hand over documents, the first fine under Australia's social media minimum age law, the ABC reported. The regulator is investigating whether Meta, Snapchat, TikTok and YouTube are taking reasonable steps to keep under-16s off their platforms. Communications Minister Anika Wells said refusing to hand over documents "is not an option". The government has also registered a Children's Online Privacy Code, which takes effect in a year and will stop online services collecting children's data by default. The BBC also reported the fine.

Girls face higher concussion risk in rugby league

Girls under 17 playing rugby league suffered twice the average number of concussions of older players of either sex, according to James Cook University research on 258 sub-elite Queensland matches, the ABC reported. Girls in the under-19 grade also had more concussions than boys of the same age. Researchers noted that most concussion research has focused on males, and that recovery for under-18s typically takes four to six weeks, compared with about two weeks for adults. RNZ also reported the study, which is relevant for the growing number of girls playing league on both sides of the Tasman.

Families removed from a Canberra allergy waitlist

Canberra Health Services wrote to 1,016 patients telling them they were no longer eligible to see a public paediatric immunologist, cutting the waiting list from 1,001 to 38, the ABC reported. One mother, a registered nurse, said her daughter had waited three years before being removed, and it took three reviews to get her back on the list. Health Minister Marisa Paterson said the old list would have taken six and a half years to clear and that the new criteria meet best practice. An independent MLA has raised concern about children removed without seeking a review.

Sources: ABC News, "Australia logs highest number of deaths in custody on record", 7 December 2026; ABC News, federal politics live blog, 9 December 2026; ABC News, "eSafety issues TikTok $364,000 fine", 9 December 2026; BBC News via Just Security, 9 December 2026; ABC News, "Rugby league concussion risk in girls double the rate of adults", 9 December 2026; RNZ health, 9 December 2026; ABC News, Canberra allergy waitlist report, 9 December 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/social-issues-today-news-roundup-10-december-2026',
    author: 'Downunder Voices Desk',
  },
  {
    slug: 'trade-logistics-today-news-roundup-10-december-2026',
    publishedAt: '2026-12-09T21:04:00.000Z',
    category: 'trade-logistics',
    title: `Trade and logistics today, 10 December: Food and fibre exports forecast to hit $68 billion, Gulf shipping threat level raised`,
    summary: `New Zealand's food and fibre exports are forecast to reach a record $68.3 billion this year. In the Gulf of Oman, the shipping threat level has been raised after a run of attacks, and Australian beef exporters prepare for China's new quota year.`,
    body: `Record farm export forecasts, rising risks for Gulf shipping and an Air New Zealand safety warning with global reach lead today's trade and logistics round-up.

Food and fibre exports forecast to hit a record

New Zealand's food and fibre exports are forecast to earn a record $68.3 billion this year, up 28% from $53.3 billion three years ago, Agriculture Minister Todd McClay said, releasing the Ministry for Primary Industries' latest outlook. Dairy is forecast at $29.7 billion, meat and wool at $16.1 billion, and horticulture at just under $10 billion, with kiwifruit alone expected to reach $5.1 billion. The sector made up 81.2% of the country's goods exports in the year to June and employs 354,000 people. RNZ also reported the record. For exporters, the strong forecast comes with a weaker New Zealand dollar, which lifts returns but makes imported fuel, fertiliser and machinery more expensive.

Gulf of Oman threat level raised

The Joint Maritime Information Centre has raised its threat level for shipping in the Gulf of Oman from moderate to substantial after six vessels were attacked there in two weeks, Bloomberg reported in a story republished by gCaptain. The attacks threaten the ship-to-ship transfers that Gulf producers have been using to move oil around the Strait of Hormuz. A Qatari LNG carrier was set on fire, and Qatar's gas shipments this month are running at about two-thirds of pre-war levels, according to the analytics firm Kpler. Separately, Iran's armed forces said three more tankers had hit naval mines and caught fire in the Strait of Hormuz, Xinhua reported. Brent crude was near US$90 a barrel, well below its peak of more than US$125, but any further disruption would feed straight into fuel and freight costs in Australia and New Zealand.

Air NZ incident exposes Airbus switch flaw

An Air New Zealand jet carrying 148 people suffered an unexpected engine shutdown 40 minutes into a flight to Sydney, and investigators warn that potentially defective cockpit switches could still be in service around the world, Stuff reported. RNZ reported that New Zealand's Transport Accident Investigation Commission wants European regulators to require Airbus to replace the faulty switches. TAIC has previously found that a switch in the engine fire panel, fitted to all A320-family aircraft, activated by itself after the part was damaged in handling, and the European regulator has ordered worldwide inspections and replacement of affected parts by November 2027. A320-family jets fly many domestic and trans-Tasman routes in both countries.

China beef quota resets in January

Seven more Australian beef plants, six of them in Victoria and NSW, have been listed for export to China for the first time, Beef Central reported. Australia's 2026 quota of 206,000 tonnes ran out in mid-June, after which exporters faced a 55% tariff for the rest of the year. The new quota year starts on 1 January with the same limit, and an analyst told Beef Central competition for tonnage could be "even more congested" early next year, which may mean a rush of shipments in January.

Sources: Beehive (Hon Todd McClay), "Primary sector New Zealand's export rock star", 10 December 2026; RNZ country, 10 December 2026; Bloomberg via gCaptain, 8 December 2026; Xinhua daily world briefing, 9 December 2026; Stuff, 10 December 2026; RNZ business, 9 December 2026; Transport Accident Investigation Commission, A320 switch report; Beef Central, 3 December 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/trade-logistics-today-news-roundup-10-december-2026',
    author: 'Downunder Voices Desk',
  },
  {
    slug: 'business-cost-of-living-today-news-roundup-10-december-2026',
    publishedAt: '2026-12-09T21:03:00.000Z',
    category: 'small-business',
    title: `Business and cost of living today, 10 December: NZ cash rate rises to 3%, US Federal Reserve hikes too`,
    summary: `The Reserve Bank of New Zealand lifted the official cash rate to 3% and signalled more rises, and Kiwibank moved its floating mortgage rate up within hours. The US Federal Reserve also raised rates, and ASIC has put debt collectors on notice.`,
    body: `Higher interest rates on both sides of the Pacific, a pre-Christmas budget update in Canberra and a crackdown on debt collectors lead today's business and cost of living round-up.

NZ cash rate rises to 3%

The Reserve Bank of New Zealand raised the official cash rate by 0.25 percentage points to 3% in its last decision of the year and said "further increases in the OCR are likely to be required", interest.co.nz reported. It was the third rise since the Middle East conflict disrupted energy markets. Annual inflation was 3.7% in the September quarter, and the bank expects it to reach 4.3% in the December quarter before returning to the 1% to 3% target range by mid-2027. The bank described unemployment as elevated and said the job market was likely to stay weak in the near term. The Post reported that the bank now expects the cash rate to peak higher, at 3.5%.

Caretaker Prime Minister Christopher Luxon welcomed what he described as a "resilient" economy, 1News reported.

Mortgage rates start moving

Kiwibank was first to respond, lifting its floating home loan rate by 0.25 points to 6.50%, effective 14 December for new customers and 29 December for existing ones, interest.co.nz reported. Other banks were expected to follow. Retail NZ warned the rise could put off Christmas shoppers, RNZ reported.

US Federal Reserve raises rates

The US Federal Reserve unanimously lifted its key rate by a quarter of a percentage point to a range of 4% to 4.25%, its second rise this year, the ABC reported. Eight of 18 Fed officials expect a further 0.75 points of tightening next year. The Australian dollar slipped to about 65.7 US cents, and the ABC noted that higher US rates add pressure on the dollar, which makes the Reserve Bank of Australia's job harder.

Mid-year budget update on Friday

Treasurer Jim Chalmers will release the mid-year economic and fiscal outlook on Friday, the ABC reported. It is expected to include more than 100 savings measures and no further cost-of-living relief. The opposition's deputy leader Jane Hume said the government needed to deliver "a proper net savings".

ASIC puts debt collectors on notice

A year-long ASIC review of debt collection found conduct including calling a debtor more than 40 times in a month, unaffordable repayment plans, disregard for financial hardship, and contacting people's family or colleagues, the ABC reported. Five of the six lenders reviewed referred almost 500,000 accounts to collectors in a year, and the five debt buyers examined owned 1.2 million accounts. ASIC chair Sarah Court said the regulator is putting the sector on notice. The National Debt Helpline received more than 50,000 calls and chats in the September quarter, up 16% on a year earlier.

NAB hit by cyber attack

NAB's internet and app banking went down on Wednesday afternoon after a distributed denial-of-service attack, which floods online services with traffic, the ABC reported. NAB said it was not a hack to steal data and there was no evidence customer accounts or data were compromised. Two other big four banks fended off similar attacks without disruption.

Sources: interest.co.nz, 9 December 2026 (OCR decision and floating rate changes); The Post, 9 December 2026; 1News, 9 December 2026; RNZ business, 9 December 2026; ABC News markets blog, 10 December 2026; ABC News, federal politics live blog, 9 December 2026; ABC News, "Millions of borrowers exposed to 'disturbing' debt tactics", 10 December 2026; ABC News, NAB outage report, 9 December 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/business-cost-of-living-today-news-roundup-10-december-2026',
    author: 'Downunder Voices Desk',
  },
  {
    slug: 'world-today-news-roundup-10-december-2026',
    publishedAt: '2026-12-09T21:02:00.000Z',
    category: 'world',
    title: `World today, 10 December: Israel's parliament to vote on Eisenkot government, far-right AfD takes power in a German state`,
    summary: `Israel's parliament is due to vote on a new government led by Gadi Eisenkot that would end Benjamin Netanyahu's time in office. In Germany, the AfD's Ulrich Siegmund became the first far-right state leader since the Second World War.`,
    body: `A possible change of government in Israel, a historic moment for Germany's far right and Russia's claims of advances in Ukraine lead today's world round-up.

Israel set to vote on a new government

Israel's parliament is set to vote on a new government led by prime minister-designate Gadi Eisenkot, Reuters reported, with the vote scheduled for 2pm local time pending committee approval. If it passes, it would end the time in office of caretaker Prime Minister Benjamin Netanyahu. Netanyahu urged supporters to rally outside the Knesset on Wednesday evening, calling the proposed government a "national disaster", Xinhua reported. The Times of Israel reported that coalition talks were continuing, with the ultra-Orthodox United Torah Judaism party possibly close to a deal with Eisenkot's Yashar party, while Naftali Bennett's party has ruled out sitting with ultra-Orthodox parties.

Far-right AfD takes power in Saxony-Anhalt

Ulrich Siegmund of the Alternative for Germany was elected premier of the eastern state of Saxony-Anhalt, the first time a far-right party has led a German state government since the Second World War, Al Jazeera reported. He won 44 votes in the 83-seat state parliament in a second round, five more than the AfD holds, meaning some members of other parties backed him in the secret ballot. The state's intelligence agency classifies the local AfD branch as right-wing extremist. Chancellor Friedrich Merz called it a "profound turning point for our country", and hundreds of people protested in Magdeburg. The New York Times also reported the vote.

Russia claims it is near Zaporizhzhia

Russia's top general, Valery Gerasimov, told President Vladimir Putin that Russian troops were within about two kilometres of the outskirts of the Ukrainian city of Zaporizhzhia, home to about 700,000 people, AP reported. AP could not verify the claim. Russia also launched what its defence ministry called a "massive" air attack on the Zaporizhzhia and Kyiv regions. US envoys are trying to broker a large prisoner exchange before Christmas, but a senior Russian diplomat said there was no agreement on when talks would resume.

Houthi attack hits Riyadh tower

Saudi authorities confirmed that an aerial attack by Yemen's Houthis struck the base of the Kingdom Tower in Riyadh, injuring 13 people, the New York Times reported. The Houthis had threatened the tower in retaliation for Saudi strikes in Yemen. The attack is a sign of how the wider conflict involving Iran keeps spreading across the region, with knock-on effects for oil prices and shipping.

Kenyan court strikes down US health deal

Kenya's High Court has declared a US$2.5 billion health funding deal with the United States unconstitutional, BBC News reported. The ruling throws doubt over how the US-funded health programmes covered by the deal will continue.

Sources: Reuters via Just Security Early Edition, 9 December 2026; Xinhua daily world briefing, 9 December 2026; Times of Israel live blog, 9 December 2026; Al Jazeera, 8 December 2026; New York Times via Just Security, 9 December 2026; AP via ABC News (US), 9 December 2026; BBC News via Just Security, 9 December 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/world-today-news-roundup-10-december-2026',
    author: 'Downunder Voices Desk',
  },
  {
    slug: 'new-zealand-today-news-roundup-10-december-2026',
    publishedAt: '2026-12-09T21:01:00.000Z',
    category: 'new-zealand',
    title: `New Zealand today, 10 December: Luxon calls MPs' family travel rules tone deaf, US border data deal would break NZ law`,
    summary: `Christopher Luxon has criticised the scrapping of the cap on MPs' family travel, and officials warn a US border data deal would breach New Zealand's privacy law. Coalition talks appear to be making progress, and a Cabinet paper calls New Zealand's cyber ranking unacceptable.`,
    body: `A row over MPs' perks, a warning about a US border deal and signs of movement in coalition talks lead today's New Zealand round-up.

Luxon: family travel decision "tone deaf"

Caretaker Prime Minister Christopher Luxon has called the Remuneration Authority's decision to remove the cap on taxpayer-funded travel for MPs' families "tone deaf", the Otago Daily Times reported. The authority scrapped the limit of 20 trips a year last month. Luxon said he had been "pretty comfortable" with the old rules and that it was up to the authority to explain itself. ACT leader David Seymour called the change "excessive", while Te Pāti Māori supported it but promised to publish its MPs' family travel costs. Labour, NZ First and the Greens had not responded to RNZ's questions, and Opportunity said its caucus had not discussed it. Because Parliamentary Service is outside the Official Information Act, the total cost does not have to be made public.

US border data deal would breach NZ law, officials say

A Ministry of Foreign Affairs and Trade briefing, released under the Official Information Act and first reported by RNZ, warns that a proposed US border data-sharing arrangement would conflict with New Zealand law and breach the Privacy Act, NewsWire reported. The US wants all Visa Waiver Program countries to sign up to the Enhanced Border Security Partnership by 31 December. Officials say New Zealand could not technically comply until at least 2028, and that about 250,000 New Zealanders a year could lose visa-free travel to the United States if the deadline is missed. The Privacy Foundation warned of an "unprecedented loss of data sovereignty".

Coalition talks show signs of progress

Christopher Luxon said "good progress" was being made in talks with ACT, NZ First and Opportunity, but would not say when the four leaders would meet together, the ODT reported. According to a summary of reporting by The Post's Henry Cooke, some sources now think a government by Christmas is achievable and the chance of a second election has fallen. Opportunity is working with National and has met ACT staff, but not NZ First. David Seymour said NZ First and Opportunity appeared to be choosing not to talk to each other, and that he would prefer all four parties to talk directly rather than through National.

Split voting rose at the election

An estimated 43.6% of voters split their party and electorate votes at the election, up from 36.7% in 2023, according to Vote Compass research reported by 1News. Of those who gave reasons, about half said they preferred a local candidate, while 20.6% said they wanted to help a party win extra seats. The new Parliament has 130 seats, including a 10-seat overhang. ACT voters were the most likely to split their vote, at 87.4%. 1News noted the survey is self-reported and weighted.

Cyber ranking "unacceptable", Cabinet told

A Cabinet paper released this week said New Zealand's international cyber security ranking was "unacceptable", the NZ Herald reported. New Zealand was placed in the third tier of the UN's 2024 Global Cybersecurity Index, the only developed economy there, alongside Botswana, Cuba and Mongolia. Officials warned that a new action plan would not be enough on its own. The Spinoff reported that cyber security incidents reached a two-year high in the July to September quarter, with financial losses up 118%.

Sources: Otago Daily Times (RNZ), 9 December 2026; NewsWire, 10 December 2026 (RNZ report on MFAT briefing); Otago Daily Times, 8 December 2026; The Democracy Project news briefing, 10 December 2026; 1News, 10 December 2026; NZ Herald via News Minimalist, 9 December 2026; The Spinoff, 9 December 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/new-zealand-today-news-roundup-10-december-2026',
    author: 'Downunder Voices Desk',
  },
  {
    slug: 'australia-today-news-roundup-10-december-2026',
    publishedAt: '2026-12-09T21:00:00.000Z',
    category: 'australia',
    title: `Australia today, 10 December: Emergency meeting with supermarkets over cyber attacks, fresh fraud claims hit battery rebate`,
    summary: `The federal government convened an emergency meeting with supermarkets after cyber attacks on Woolworths and Australia Post. Fresh fraud claims have hit the home battery rebate, and a Sydney man has been charged with foreign interference.`,
    body: `A wave of cyber attacks, questions over a popular energy rebate and a foreign interference charge lead today's Australia round-up.

Government meets supermarkets after cyber attacks

Home Affairs Minister Tony Burke held an emergency meeting with Woolworths, Coles, Aldi and Metcash, government agencies and the states, and convened the National Security Committee, after a series of cyber attacks, the ABC reported. Woolworths shut its online shopping after a "further cybersecurity incident", days after a database of 14 million customers was breached, and its website and app had been down for three days by Thursday morning. Chief executive Amanda Bardwell apologised and the incident is subject to a criminal investigation, the ABC said. Australia Post disclosed a breach affecting about 5 million customers and more than 300,000 staff. Burke said the most important thing was that "the stores remain open", and urged people to use passphrases and multi-factor authentication.

Attorney-General Michelle Rowland said the government is considering legislation to penalise executives who fail to tell customers about attacks. Opposition Leader Angus Taylor said Labor had been "asleep at the wheel" on cyber security.

Fresh fraud claims hit battery rebate

Documents released under freedom of information show 85 referrals about solar battery and panel systems were sent to the Clean Energy Regulator over two periods this year, the ABC reported. More than 640,000 batteries have been installed with a rebate since July last year. The regulator's inspections found fewer than 1% of more than 4,300 systems were unsafe, though almost 60% were substandard. A spokesperson for Energy Minister Chris Bowen said the government had "zero tolerance" for fraud. The opposition wants a parliamentary inquiry, and independent senator David Pocock said he would support a Senate inquiry focused on improving the scheme. There is speculation the program could be cut in Friday's budget update.

Sydney man charged with foreign interference

A 40-year-old Sydney accountant has been charged with intentional foreign interference and supporting a foreign intelligence agency, the ABC reported. Police allege he compiled dossiers on Hong Kong democracy activists, religious leaders and officials. The allegations have not been tested in court.

Tougher car emissions targets floated

The federal government is reviewing its vehicle efficiency standard for the years after 2030, with options ranging from keeping the 2029 limit to matching the national goal of cutting emissions by at least 62% by 2035, the ABC reported. Electric vehicles and hybrids made up more than half of new car sales in the three months to September. Climate Change Minister Chris Bowen said that when more drivers can choose cars that use less fuel, Australia needs less petrol and diesel. Toyota said targets should be "ambitious but pragmatic" and warned of price pressure on its utes and vans.

Sources: ABC News, federal politics live blog, 9 December 2026; ABC News markets blog, 10 December 2026; ABC News, "Fresh fraud claims hit Albanese government's solar home battery program", 10 December 2026; ABC News, "Government floats aggressive fuel efficiency targets for cars after 2030", 9 December 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/australia-today-news-roundup-10-december-2026',
    author: 'Downunder Voices Desk',
  },
  {
    slug: 'nz-rates-rising-unemployment-11-year-high-protect-households-2026',
    publishedAt: '2026-12-08T21:30:00.000Z',
    category: 'editorial-view',
    title: `Opinion: Interest rates are going up while unemployment sits at an 11-year high. The next government must protect households`,
    summary: `The Reserve Bank is widely expected to lift the official cash rate today, just as joblessness reaches its highest level in 11 years and real wages go backwards. Monetary policy can only do one job, so the parties forming the next government need a plan to shield the families who will pay for it.`,
    body: `This afternoon the Reserve Bank of New Zealand announces its last interest rate decision of the year. Almost every bank economist in the country expects it to lift the official cash rate from 2.75% to 3%. ANZ says financial markets put the chance of a rise at more than 85%, according to interest.co.nz. Whatever the bank decides, the direction of travel is clear: the cost of borrowing for ordinary households is going up, not down.

That would be hard enough in a strong economy. It is much harder in this one. Unemployment was 5.7% in the September quarter, which NZ Adviser described as an 11-year high. The same report noted that incomes are rising by about 3% a year while inflation runs closer to 4%, which means most working people are going backwards in real terms. Families are being squeezed from both ends at once: their wages buy less, and their mortgage payments are about to take a bigger share of what is left.

What the numbers mean at the kitchen table

The Reserve Bank's own November Financial Stability Report expects the average mortgage rate that borrowers actually pay to rise from about 4.8% to about 5.4% over the next year, NZ Adviser reported. That is before any further rise in the cash rate. Depending on whose figures you use, somewhere between 55% and 64% of mortgages are due to be refixed within 12 months. Many of those households locked in when rates were falling. They are now about to roll off onto higher rates at the same time as job security is weakening.

Renters will not escape either. When landlords' interest bills rise, they look to pass the cost on, and in a market with too few homes they usually can. People already on the edge, including the growing number of New Zealanders who have lost work this year, are the least able to absorb that.

Why the bank is doing it

It is worth being fair to the Reserve Bank. Annual inflation rose to 3.7% in the September quarter, and the bank expected it to reach 4.4% in the December quarter. Fuel prices have been pushed up by the war in the Gulf. The New Zealand dollar has fallen, which makes everything we import dearer. Kiwibank's chief economist Jarrod Kerr summed up the mood among bank economists bluntly: "So yeah, go on, get it done." BNZ's Stephen Toplis argued the bank needs to win back credibility with investors after it surprised markets by holding in October on a 4-3 vote.

The point is not that the Reserve Bank is wrong to worry about inflation. It is that the cash rate is a blunt tool. It works by slowing spending, and in practice that means it works by making some people poorer and pushing some people out of work. Westpac's own analysis of the debate inside the bank put the dovish case plainly: "3% might be justified now, but we should be cautious around signalling more than that." With unemployment already where it is, that caution deserves weight.

The job for the next government

This is where politics comes in, and where the outgoing government's record is weakest. For three years National and its partners told New Zealanders that tight budgets and tax cuts weighted towards higher earners would fix the cost of living. Instead, the country now has rising unemployment, falling real wages, inflation back above the target band and a central bank forced to raise rates into a weak economy. If fiscal policy had done more to tackle the causes of high living costs, from housing supply to energy prices, the Reserve Bank would have less heavy lifting to do now.

There is also an awkward fact about who is running the economy this week. With Nicola Willis gone from Parliament after the election, Christopher Luxon has made himself acting Minister of Finance from today, 1News reported. The Spinoff noted that acting ministers in a caretaker government cannot make significant decisions or change policy. That is the right convention, but it means that at the moment families most need a plan, nobody is in a position to offer one.

Labour, the Greens and Opportunity should use the weeks before Parliament sits to set out what a fairer response looks like. A few principles would go a long way.

First, protect jobs. When the Reserve Bank is deliberately slowing the economy, the government should not be making it worse with cuts that put people out of work. Infrastructure projects that are ready to go, especially housing, should be brought forward, not shelved.

Second, help people who lose their jobs keep their homes. A short-term income support scheme for people made redundant, of the kind Labour has argued for in the past, would stop a lost job turning into a lost house.

Third, go after the costs government can actually influence. Building more public and affordable homes, pushing harder on competition in supermarkets and banking, and lowering power prices through more renewable generation all reduce pressure on prices without throwing people out of work.

Fourth, ask those who have done best to contribute more. Opportunity has long argued for taxing land and wealth more fairly and income less. The Greens have argued for an income guarantee for those on the lowest incomes. These ideas differ, but they share a sound principle: the burden of fighting inflation should not fall hardest on the people least able to bear it.

The government's case

National and its supporters argue that the Reserve Bank is independent and that higher rates are its call, not the government's. They say restraint in government spending has helped the bank, not hurt it, and that the global fuel shock and the weaker dollar are beyond any minister's control. They also point out that inflation hurts low-income families most, so bringing it down quickly is in everyone's interest. Bank economists such as Mr Kerr argue that acting firmly now will mean fewer rate rises later.

Those are serious arguments, and the Reserve Bank's independence should be respected. But independence does not mean the government gets to stand back. The bank can only pull one lever. Whoever forms the next government holds all the others, and New Zealanders facing higher mortgage bills and shakier jobs this Christmas will judge them by whether they use them.

Sources: interest.co.nz, "Hawkish tidings: bank economists urge RBNZ to get it done", 6 December 2026; NZ Adviser (MPA), "Westpac tips OCR hike to 3% next week but 2027 path remains unclear", 3 December 2026 (updated 5 December); 1News, "Luxon steps in as acting finance minister as five ministers depart", 6 December 2026; The Spinoff, caretaker appointments report, 7 December 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/nz-rates-rising-unemployment-11-year-high-protect-households-2026',
    author: 'Downunder Voices Opinion',
  },
  {
    slug: 'mps-family-travel-cap-scrapped-put-parliamentary-service-under-oia-2026',
    publishedAt: '2026-12-08T21:25:00.000Z',
    category: 'editorial-view',
    title: `Opinion: MPs' families can now travel without limit. Fine, but the public deserves to see the bill`,
    summary: `The Remuneration Authority has scrapped the 20-trip cap on taxpayer-funded travel for MPs' families. There is a fair case for a family-friendly Parliament, but the cost will stay secret because Parliamentary Service sits outside the Official Information Act, and that needs to change.`,
    body: `There is a good argument for helping MPs keep their families together. Being an MP for a big rural electorate, or for anywhere outside Wellington, can mean weeks away from home. If Parliament only works for people who can afford nannies and second homes, it will end up full of people who can afford nannies and second homes.

So the Remuneration Authority's decision to scrap the cap on taxpayer-funded travel for MPs' families is not outrageous in itself. What is wrong is that New Zealanders will never be told what it costs.

What has changed

RNZ reported this week that the authority, which sets MPs' pay and allowances, has removed the limit of 20 family trips a year that had been in place for about 12 years. Spouses and partners, children and dependent adults, plus a caregiver where one is needed, can now travel with an MP on work-related trips within New Zealand with no annual limit. The new rules took effect last month.

The authority says the change supports Parliament's aim of being a family-friendly workplace, and that consultation showed the cap disadvantaged MPs in large or mostly rural electorates. Its chair, Dallas Welch, told 1News that family travel is not a perk, can only be claimed for parliamentary or ministerial purposes, and that the authority had no expectation families would join every trip.

Green co-leader Marama Davidson backed the change on Breakfast, while acknowledging many people would see it as out of step with the times. Without that support, she warned, we risk a Parliament made up only of people "who already have enough wealth and resources." She is right, and she also said she supports more transparency on itemised trips. That second point is the one that matters most.

The transparency gap

Here is the problem. Parliamentary Service, which administers MPs' travel, is not covered by the Official Information Act. As RNZ put it, that means the total cost of the newly unlimited family travel will never be revealed to the public. The authority itself said in 2014 that open-ended arrangements were inappropriate. Now we have one, and no way to check how it is used.

This is not about suspecting any individual MP of misusing the scheme. Most will use it sensibly. It is about a basic principle: when public money is spent on politicians, the public should be able to see it. The current exemption is a historical quirk. Parliament wrote the Official Information Act for everyone else and left its own administration largely outside it.

Bringing Parliamentary Service under the OIA, with sensible protections for MPs' work with constituents and for family privacy, has been recommended before, and successive governments have let it slide. The new Parliament that must meet by mid-January has the chance to fix that. Labour, the Greens and Te Pāti Māori should commit to it from opposition, and Opportunity, which talks a great deal about evidence and trust in institutions, should put it on the table in its negotiations with National.

At the very least, Parliamentary Service should publish total family travel spending each quarter, broken down by party, as it already does for some other expenses. If the authority is right that this is about fairness, not perks, the numbers will show it.

The other side

Defenders of the current approach say MPs' expenses are already reported in summary form, that publishing details of family trips could expose children and partners to harassment, and that the cost is small compared with the value of a Parliament that people with young families can serve in. They also argue that the Remuneration Authority is independent and that politicians should not be setting their own terms. Those are reasonable points, and privacy can be protected by publishing totals rather than itineraries. But "trust us" is not good enough when the cost of a newly open-ended entitlement is, by design, unknowable.

Sources: RNZ via 1News, "MPs' families get unlimited taxpayer-funded work-related travel", 8 December 2026; 1News, "Travel benefit for MP families helps keep parliament representative", 9 December 2026; 1News, Parliament sitting date report, 7 December 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/mps-family-travel-cap-scrapped-put-parliamentary-service-under-oia-2026',
    author: 'Downunder Voices Opinion',
  },
  {
    slug: 'nsw-social-housing-waitlist-record-build-public-homes-faster-2026',
    publishedAt: '2026-12-08T21:20:00.000Z',
    category: 'editorial-view',
    title: `Opinion: 73,000 households are waiting for a social home in NSW. Building 1,757 a year will never catch up`,
    summary: `The NSW social housing waiting list has hit a record, growing faster than new homes are being built. The state's $6.6 billion plan is a real start, but governments in Sydney and Canberra need to build public homes at a scale not seen in decades, including in the regions.`,
    body: `In October, 73,121 households were waiting for social housing in New South Wales, a record, the ABC reported last weekend. About three years ago the list was under 55,000. Over that time the state built some new homes, but the queue kept growing.

Last financial year NSW built 1,757 new social homes. At that pace it would take more than 40 years to house everyone already on the list, even if not a single new family joined it. That is not a housing system. It is a waiting room.

The human cost

The ABC told the story of Sarah Macrae, a 47-year-old woman in Dubbo who was made homeless in October when the community housing she rented was vacated for repairs. She now lives in a women's refuge with a curfew, cannot keep her dogs and cannot have her teenage son to stay at weekends. "I don't want to spend the rest of my life proving I can be homeless," she told the ABC.

In Dubbo alone 640 households are on the list. In Wagga Wagga, the ABC reported separately, the list grew from 679 to 722 between April and October, with expected waits of five to ten years, and the state has spent more than $2.3 million putting homeless people up in motels in the region. Homelessness NSW says one in two people seeking help are turned away.

How we got here

The deeper problem is decades old. According to figures cited by the ABC, the public sector built about 10% of new homes in NSW in the mid-1980s. By June this year it was about 1.5%. Nationally, the public share of new dwellings has fallen from around 15% in the 1950s to around 2% today. Governments of both colours stopped building, sold off stock and left the gap to the private rental market. Rents rose, and the people who could least afford it ended up on a list that never moves.

Credit where it is due: the NSW Minns government has committed $6.6 billion to build 8,400 new public homes and repair about 33,500 more, which Housing Minister Rose Jackson calls "the single largest investment in social housing in the state's history". She has also been frank about previous neglect and underinvestment. That honesty is welcome, and Labor deserves credit for reversing the long slide. But the scale is still not enough when the list grows by thousands every year.

What should happen next

First, NSW and the Commonwealth should set a target that actually shrinks the list, not one that only slows its growth. That means public and community housing built at a rate of many thousands a year, sustained for a decade, and a public share of new building closer to the 10% of the 1980s than the 1.5% of today.

Second, the regions need a fair share. The ABC reported that more than 80% of homes funded in the first round of the federal Housing Australia Future Fund were in metropolitan areas, and close to 90% in NSW. Towns like Dubbo and Wagga Wagga have long waits too, and fewer private rentals to fall back on.

Third, people should not lose their homes because of repairs. When a social or community home has to be vacated for maintenance, the tenant should be guaranteed a place to go, not a refuge bed and a weekly reapplication.

The Greens and housing advocates have long argued for a much bigger public building program, funded in part by winding back tax concessions for investors. Federal Labor has started to rebuild with the Future Fund. Both should push further and faster.

The other side

The Coalition and some economists argue that the best way to help renters is to boost overall supply by cutting planning delays and red tape, letting private builders deliver more homes of every kind, rather than relying on government construction. They also point to high building costs and labour shortages, which make big public programs slow and expensive. Those constraints are real. But private supply alone has never housed people on the lowest incomes, and 73,000 waiting households are the proof.

Sources: ABC News, "Social housing waiting list hits record in NSW", 5 December 2026; ABC News, Wagga Wagga homelessness report, 7 December 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/nsw-social-housing-waitlist-record-build-public-homes-faster-2026',
    author: 'Downunder Voices Opinion',
  },
  {
    slug: 'sport-today-news-roundup-9-december-2026',
    publishedAt: '2026-12-08T21:07:00.000Z',
    category: 'sports',
    title: `Sport today, 9 December: Perth Test gets under way, Black Ferns Sevens thrash Australia for 50th title`,
    summary: `Australia and New Zealand begin their four-Test series at Perth Stadium today, with Travis Head asking home fans not to boo. The Black Ferns Sevens won in Cape Town and the All Blacks have locked in their 2027 home Tests.`,
    body: `It is the first morning of the trans-Tasman Test summer, and the build-up has been as much about an old scandal as about the cricket. In rugby, New Zealand teams have had a strong few days.

First Test starts in Perth

The first of four Tests between Australia and New Zealand starts today at Perth Stadium and runs until Sunday, cricket.com.au reported. The series then moves to Adelaide from 17 December, the MCG for the Boxing Day Test and the SCG from 4 January. Queensland's Jack Clayton is set to be presented with his baggy green this morning, and Western Australian off-spinner Corey Rocchiccioli, who has taken more than 100 first-class wickets at Perth venues, is in line for a debut on his home ground. Cameron Green has trained fully after an abdominal problem and a concussion last month and could be used as a fifth bowler. Wicketkeeper Josh Inglis is batting with a splint on a finger he broke in September.

Head asks fans not to boo

The 2018 ball-tampering affair has resurfaced in the lead-up, with former players publicly disputing who knew what at the time, AAP reported via 1News. Some of those claims are contested by people named in them, including captain Pat Cummins. Cameron Bancroft, who scored a Sheffield Shield century this season, was passed over as reserve batter, and coach Andrew McDonald and selector George Bailey have denied that the affair counted against him, according to AFP. Travis Head said he was worried booing could spoil what should be a special day for a debutant. "We have been here before where that (booing) has happened, so I guess we're prepared," he said.

Black Caps lean on pace

New Zealand have picked a 16-man squad captained by Tom Latham, with Tom Blundell keeping wicket and seven fast bowlers to choose from, cricket.com.au reported. Will O'Rourke is back from hamstring and calf injuries, which Latham said adds another dimension to the attack. Spinner Mitchell Santner (fractured hand) and seamer Blair Tickner (hamstring) miss the start of the series but could join later.

Black Ferns Sevens claim 50th title

New Zealand's women's sevens team beat defending champions Australia 41-10 in the Cape Town final, 1News reported. It was their second tournament win in a row this season and New Zealand's 50th World Series title. Kelsey Teneti scored two tries and was named player of the final, and Kavanah Lene also scored twice.

All Blacks 2027 home Tests confirmed

New Zealand Rugby has confirmed the All Blacks' home Tests for 2027, according to 1News. South Africa will play at Eden Park on 10 July and in Christchurch on 17 July, Australia come to Eden Park for a Bledisloe Cup Test on 7 August, and Scotland play in Dunedin on 17 September, their first Test in New Zealand since 2000. Wellington misses out on a Test, and RNZ reported that bars in the capital are lamenting the snub.

Sources: cricket.com.au, 28 November, 4 and 5 December 2026; 1News/AAP, 7 December 2026; Al Jazeera/AFP, 5 December 2026; 1News, 7 December 2026 (two reports); RNZ, 7 December 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/sport-today-news-roundup-9-december-2026',
    author: 'Downunder Voices Desk',
  },
  {
    slug: 'community-today-news-roundup-9-december-2026',
    publishedAt: '2026-12-08T21:06:00.000Z',
    category: 'community',
    title: `Community today, 9 December: Gales batter the South Island, Auckland caught in ticketing standoff`,
    summary: `Severe gales swept the South Island and central New Zealand at the start of the week as a costly weather year continues. Auckland commuters face a fare rise while the transport agency and Auckland Transport argue over the national ticketing system.`,
    body: `Wild weather, public transport and the pressure that big projects put on local communities lead today's community round-up.

Gales sweep the South and centre

MetService warned of severe north-westerly gales across the South Island on Monday and central New Zealand on Tuesday, with gusts of up to 120km/h in Wellington, Wairarapa and the south and east of the South Island, and up to 140km/h in the Canterbury High Country, 1News reported. Rain warnings covered the West Coast, western Southland and the Tararua Range, and drivers were told to avoid alpine passes, especially in campervans and on motorbikes.

The storms add to a costly year. Insurance Business NZ reported that insured weather losses had reached $264.8 million across four events by early November, according to Insurance Council figures It also noted that El Niño conditions are setting in.

Auckland ticketing standoff

The NZ Transport Agency told Auckland Transport it would stop helping fund the city's HOP card unless Auckland signed up to the national ticketing system, Motu Move, 1News reported. The agency normally pays up to 51% of eligible costs. Running HOP until mid-2029 would cost $84.1 million, with $15.6 million of Auckland's share unfunded, and the agency has offered an extra $40 million. The $1.4 billion national system still had 122 critical or major defects in April. Auckland fares are due to rise by about 5% on average from February.

Brisbane Olympic boom squeezes low-income locals

Housing approvals near venues for the 2032 Brisbane Olympics have jumped, and housing advocates fear people on low incomes will be pushed out, the ABC reported. The number of people seeking help from homelessness services in the area rose 36%, most of them in Moreton Bay and on the Sunshine Coast, and boarding houses have about 200 fewer beds than two years ago. Fiona Caniglia of Q Shelter warned growth could "bump some of those people on low incomes out of the region."

Pest seaweed found on a clean boat in Northland

Northland Regional Council divers found 11 plants of the marine pest Undaria, also known as Asian kelp, on the rudder of a boat at Marsden Cove Marina that had come from Wellington, Inside Government NZ reported. The plants were removed and the risk of spread was rated low. The council is reminding boaties heading out for summer to check rudders, propeller shafts and intakes, and to report any sightings of the invasive seaweed Caulerpa, which has been found in Whangārei Harbour, to the Ministry for Primary Industries. RNZ also reported the find this week.

Sources: 1News, 6 December 2026; Insurance Business NZ, 4 December 2026; 1News, 8 December 2026; ABC News, 8 December 2026; Inside Government NZ, 1 December 2026; RNZ, 7 December 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/community-today-news-roundup-9-december-2026',
    author: 'Downunder Voices Desk',
  },
  {
    slug: 'social-issues-today-news-roundup-9-december-2026',
    publishedAt: '2026-12-08T21:05:00.000Z',
    category: 'social-issues',
    title: `Social issues today, 9 December: Youth homelessness up by almost a third, social media ban turns one`,
    summary: `New figures show 28,400 children and young people sought homelessness help on their own in Australia last year. The under-16 social media ban marks its first anniversary tomorrow, and a gynaecologist facing misconduct allegations in Victoria was once registered in New Zealand.`,
    body: `Young people without a safe home, the first year of Australia's social media ban for children and a health story that crosses the Tasman lead today's social issues round-up.

Youth homelessness up almost a third

The Australian Institute of Health and Welfare's latest specialist homelessness services report shows 28,400 children and young people were homeless, up almost a third since 2018-19, The Nightly reported. Only 853 were placed in long-term housing, and more than 21,200 were neither housed nor referred elsewhere. About 46% of young people aged 10 to 24 who came to services alone had a current mental health issue. The Home Time coalition is calling for a national pool of 15,000 tenancies set aside for young people. Its spokesperson Shorna Moore said "more young people are stuck in long-term homelessness than ever."

The National Indigenous Times reported that in Victoria 14,709 Aboriginal people used homelessness services in 2025-26, up 4.8%, and that two in three Aboriginal children using services did so because of family violence.

Social media ban turns one

Australia's ban on under-16s holding accounts on major social media platforms marks its first year tomorrow. More than 5 million accounts belonging to under-16s have been removed or restricted, SBS reported, but the eSafety Commissioner's own evaluation found the share of 10 to 15-year-olds using restricted platforms fell only from 85.9% to 81.5%. eSafety is investigating Facebook, Instagram, Snapchat, TikTok and YouTube, though no fines have yet been issued, and two High Court challenges are under way. Communications Minister Anika Wells described the fight with the platforms as "a David and Goliath battle."

Gynaecologist was registered in New Zealand

Dr Simon Gordon, a Victorian gynaecologist accused of performing unnecessary surgery, was registered in New Zealand from 1988 to 2001, RNZ reported via 1News. The Medical Council said his removal from the register was not a disciplinary decision, and the Health and Disability Commissioner has no complaints about him on record. In Australia the Medical Board has referred him to a Victorian tribunal alleging professional misconduct, and a law firm represents 295 former patients in civil claims. The allegations have not been proven and Dr Gordon denies wrongdoing.

Gastro bug sweeps Waikato school camp

About 90 of roughly 420 people at a Marian Catholic School camp in Waikato fell ill with rotavirus, 1News reported. Health New Zealand says the outbreak is under control and found no link to the camp venue.

Sources: The Nightly, 3 December 2026; National Indigenous Times, 3 December 2026; SBS News, 7 December 2026; RNZ via 1News, 9 December 2026; 1News, 8 December 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/social-issues-today-news-roundup-9-december-2026',
    author: 'Downunder Voices Desk',
  },
  {
    slug: 'trade-logistics-today-news-roundup-9-december-2026',
    publishedAt: '2026-12-08T21:04:00.000Z',
    category: 'trade-logistics',
    title: `Trade and logistics today, 9 December: MPs call for a national ports plan, lamb exporters wait on Trump`,
    summary: `A New Zealand select committee says the country's scattered ports are holding back productivity and wants a national strategy. Australian and New Zealand lamb exporters are lobbying Washington before a US safeguard decision due by 11 January.`,
    body: `Ports, lamb and the cost of getting farm goods to market lead today's trade and logistics round-up.

Call for a national ports strategy

A parliamentary select committee report has found that New Zealand's fragmented network of ports and freight links is holding back productivity, RNZ reported. It recommends a national ports strategy and Commerce Commission monitoring of port pricing. Ports of New Zealand executive director Ian Bonnar discussed the findings on RNZ's Nine to Noon, and RNZ's coverage noted the incoming transport minister will have to make choices about which ports get investment. For exporters and importers, port costs and congestion feed straight into the price of goods on the shelf.

Lamb exporters wait on a US safeguard decision

The US International Trade Commission split 3-3 last month on whether imports of Australian and New Zealand lamb are hurting American producers, and has held a hearing on possible remedies, the ABC reported. Commissioners must report to President Trump by 11 January, and options include quotas or a lamb-specific tariff on top of existing tariffs. Australia's ambassador Greg Moriarty told the hearing that imported lamb fills demand US producers cannot meet. New Zealand's Trade Minister Todd McClay, MFAT and Beef+Lamb NZ oppose the complaint, and former agricultural trade envoy Mike Petersen warned Rural News that "these political decisions may not always be based on the rationale presented."

Strong farm prices, but freight still bites

Rabobank's 2027 outlook expects tight global supply to keep prices strong for beef, sheepmeat and venison, and dairy to start the year with supportive farmgate prices, Rural News reported. But energy, fertiliser, feed, freight and finance costs are set to stay high, with Middle East disruption pushing up fuel and freight. RaboResearch expects the New Zealand dollar to fall to about 53 US cents within a year, which helps exporters but makes imported inputs dearer. "Margins will determine how conditions feel on the ground," said RaboResearch's Emma Higgins.

EU trade deal set to pass Australia's Senate

The Greens will support Australia's free trade agreement with the European Union, giving the government the Senate votes it needs without the Coalition, the ABC reported. Ratification is expected in the new year. The deal is expected to add about $10 billion a year by cutting tariffs on some exports and widening access to European markets. The Nationals oppose it over farm access and its climate clause, while 83% of businesses surveyed by the Australian Chamber of Commerce and Industry wanted it in force.

Higher port dues in Tauranga

Shipping line Maersk's revised port dues at Tauranga took effect on 1 December: NZ$55 for each 20-foot container and NZ$105 for each 40 or 45-foot container, for both exports and imports, according to a Maersk customer advisory. Tauranga is New Zealand's largest export port, and charges like these are usually passed on to importers and exporters.

Sources: RNZ, 7 December 2026; ABC News, 2 December 2026; Rural News, 1 and 4 December 2026; ABC News, 1 December 2026; Maersk customer advisory, 2 November 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/trade-logistics-today-news-roundup-9-december-2026',
    author: 'Downunder Voices Desk',
  },
  {
    slug: 'business-cost-of-living-today-news-roundup-9-december-2026',
    publishedAt: '2026-12-08T21:03:00.000Z',
    category: 'small-business',
    title: `Business and cost of living today, 9 December: Reserve Bank decision day, NZ house values down 2.2% this year`,
    summary: `The Reserve Bank of New Zealand announces its final cash rate decision of 2026 this afternoon, with economists expecting a rise to 3%. QV says average New Zealand home values have fallen 2.2% this year, and Australia's economy is splitting into winners and strugglers.`,
    body: `Interest rates, house prices and household budgets dominate today's business and cost of living round-up.

Rate decision this afternoon

The Reserve Bank of New Zealand announces its last official cash rate decision of the year at 2pm today, alongside its December Monetary Policy Statement. The rate is 2.75%, and bank economists widely expect a rise of a quarter of a percentage point to 3%, interest.co.nz reported, with ANZ saying markets put the chance of a rise above 85%. ANZ and ASB see the rate peaking at 3.5% next year. Annual inflation was 3.7% in the September quarter. Westpac also expects a rise but says unemployment at 5.7%, an 11-year high, argues against signalling many more, NZ Adviser reported. The Reserve Bank expects the average mortgage rate borrowers pay to climb from about 4.8% to about 5.4% over the next year.

Kiwibank chief economist Jarrod Kerr was blunt about what he wanted: "So yeah, go on, get it done."

NZ house values down 2.2% this year

The average New Zealand home was worth $889,796 at the end of November, down 2.2% or about $20,500 since January, according to QV figures reported by interest.co.nz. Values fell 4.8% in Wellington and 4.3% in Auckland, while Canterbury rose 1.8%. "It's been a languid sort of year for the housing market," said QV's Simon Petersen. Falling values help first-home buyers but leave some recent buyers owing more than their homes are worth, especially as mortgage rates rise.

Australia's widening divide

Australia's economy grew 0.3% in the September quarter and 1.9% over the year, but discretionary household spending fell 0.1% while business investment rose 6.6%, CommBank's economists noted after the national accounts. The household saving rate is 5.1%. CBA's Belinda Allen said "the divergences in the Australian economy are large and getting larger," with households carrying higher mortgages feeling the squeeze most after five Reserve Bank of Australia rate rises this year took the cash rate to 4.85%, the highest in 18 years.

Consumers still gloomy

The ANZ-Roy Morgan consumer confidence index rose 2.8 points to 69.5 in the week to 1 December, and weekly inflation expectations eased to 5.4%, ANZ said. Confidence remains very low by historical standards: the Westpac-Melbourne Institute index fell to 78.2 in November, its lowest since November 2022, according to Trading Economics. Retailers are watching closely as the Christmas trading season begins.

Sources: interest.co.nz, 6 and 7 December 2026; NZ Adviser (MPA), 3 December 2026; CommBank Newsroom, 3 December 2026; savings.com.au, 4 December 2026; ANZ, 1 December 2026; Trading Economics, 10 November 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/business-cost-of-living-today-news-roundup-9-december-2026',
    author: 'Downunder Voices Desk',
  },
  {
    slug: 'world-today-news-roundup-9-december-2026',
    publishedAt: '2026-12-08T21:02:00.000Z',
    category: 'world',
    title: `World today, 9 December: Gambia's president wins a disputed third term, dozens killed in Nigeria attacks`,
    summary: `Adama Barrow has won a third term as Gambia's president despite an earlier pledge to serve only two. In Nigeria, gunmen killed at least 72 people in coordinated attacks in Plateau state, and Hezbollah supporters kept up protests in Beirut.`,
    body: `An election in West Africa, deadly violence in Nigeria and a political crisis in Lebanon lead today's world round-up.

Barrow wins a third term in Gambia

Gambia's President Adama Barrow has won a third term with about 39% of the vote, ahead of opposition leader Ousainou Darboe of the United Democratic Party on about 34%, AP reported. Turnout was about 69% of roughly 1.15 million registered voters, and observers described the vote as peaceful. The result is contentious because Barrow had once pledged to serve only two terms, and attempts to write a two-term limit into the constitution failed in parliament in 2020 and 2025. Voters told reporters their main worries were food prices, power cuts and youth unemployment. Barrow said he would devote "every resource at my disposal in consolidating our democracy".

At least 72 killed in Nigeria's Plateau state

Gunmen carried out a series of coordinated attacks over three days in the Barkin-Ladi area of Plateau state in north-central Nigeria, AP reported. Amnesty International Nigeria counted at least 72 dead, a local youth group said 80, and more than 1,000 homes were destroyed. No group has claimed responsibility. Plateau's governor Caleb Mutfwang said the attackers came from neighbouring states. The region has suffered years of deadly conflict between farming communities and herders over land.

Hezbollah protests continue in Beirut

Supporters of Hezbollah protested in Beirut for a sixth night against the Lebanese government's ban on the group's military wing, Al Jazeera and Reuters reported, and the government refused to back down. Hezbollah leader Naim Qassem promised a political campaign and more protests. Reuters reported earlier that the government's tougher stance on disarming Hezbollah followed pressure from the United States and Saudi Arabia, and that parliament Speaker Nabih Berri, a long-time Hezbollah ally, had distanced himself from the group. The standoff matters well beyond Lebanon because of the wider war in the Gulf region involving Iran, Hezbollah's main backer.

Sources: AP via the Atlanta Journal-Constitution, 6 December 2026; Reuters world news summary via Devdiscourse, 4 and 6 December 2026; AP via Korea Times, 6 December 2026; Al Jazeera, 6 December 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/world-today-news-roundup-9-december-2026',
    author: 'Downunder Voices Desk',
  },
  {
    slug: 'new-zealand-today-news-roundup-9-december-2026',
    publishedAt: '2026-12-08T21:01:00.000Z',
    category: 'new-zealand',
    title: `New Zealand today, 9 December: Caretaker reshuffle takes effect, Seymour says talks are at the start line`,
    summary: `Five ministers have left office and Christopher Luxon is now acting finance minister while coalition talks continue. ACT's David Seymour says negotiations are only at the start line, and Parliament must sit by mid-January.`,
    body: `New Zealand still has no new government more than a month after the election. Here is where things stand.

Caretaker reshuffle takes effect

Five ministers, Nicola Willis, Chris Bishop, Paul Goldsmith, Brooke van Velden and Mike Butterick, lost their warrants at the end of Tuesday, and their 22 portfolios have been handed to other ministers from today, 1News and The Spinoff reported. National's overhang meant there were no list places for Willis, Bishop, Goldsmith or Butterick, while van Velden did not stand again. Christopher Luxon is acting Minister of Finance, Louise Upston takes economic growth, Simeon Brown becomes acting Attorney-General, Tama Potaka takes housing and Treaty negotiations, and James Meager takes transport. The Spinoff noted that each portfolio stays with the same party and that acting ministers cannot make significant decisions or change policy. "This ensures every portfolio is covered until a new government is sworn in," Luxon said.

Seymour: talks at the start line

Luxon has dismissed reports that coalition talks are slow as "utter rubbish", 1News and RNZ reported, and says he would love a deal by Christmas, though the timing is tight. ACT leader David Seymour gave a more cautious account, saying talks are at the start line and that some leaders had been more forthcoming than others when he contacted them. Opportunity said it had been ready to meet National every day this week. National, ACT and New Zealand First together hold 65 seats, one short of the 66 needed for a majority, which makes Opportunity's seven seats decisive.

Parliament must sit by 14 January

With the writ returned, Parliament must meet by 14 January, 1News reported. The final seat count is National 40, Labour 36, Greens 17, ACT 13, NZ First 12, Opportunity 7 and Te Pāti Māori 5. Recounts confirmed Labour held Wairarapa, by 71 votes, and Hamilton East. Writing for The Conversation, republished by 1News, Massey University's Richard Shaw explained that New Zealand has no formal deadline or rules for forming a government, and that a caretaker prime minister would be expected to consult other parties before calling a fresh election, which he called unlikely but not impossible.

Wave of cyber attacks on media

A run of cyber attacks has hit New Zealand news organisations, 1News reported. Allied Media, which owns the Otago Daily Times, was hit on 24 November, including bank and subscriber files, and RNZ was hit the next day, affecting bulletins and automated programming. NZME's subscriber systems were also accessed, though it believes payment details are safe, and The Spinoff said about 2% of its accounts were affected. The attacks do not appear to be linked. The National Cyber Security Centre says AI-assisted attacks are growing fast and urges everyone to use multi-factor authentication.

Sources: 1News, 6, 7 and 8 December 2026; The Spinoff, 7 December 2026; Otago Daily Times/RNZ, 6 December 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/new-zealand-today-news-roundup-9-december-2026',
    author: 'Downunder Voices Desk',
  },
  {
    slug: 'australia-today-news-roundup-9-december-2026',
    publishedAt: '2026-12-08T21:00:00.000Z',
    category: 'australia',
    title: `Australia today, 9 December: Woolworths shuts online shopping after cyber attack, Jewish community prepares for royal commission report`,
    summary: `Woolworths has shut online shopping and its Everyday Rewards program in Australia and New Zealand after finding more suspicious activity on its systems. Jewish communities are celebrating Hanukkah publicly under tight security ahead of the antisemitism royal commission's report on 18 December.`,
    body: `A widening cyber attack on the country's biggest supermarket and a tense, hopeful week for Jewish Australians lead today's Australia round-up.

Woolworths shuts online shopping

Woolworths has shut down online shopping and its Everyday Rewards program in Australia and New Zealand, along with Big W and the Milkrun delivery service, after finding what it called potential unauthorised activity on more of its systems, 1News reported on Tuesday. Stores remain open. The shutdown follows the breach disclosed last week, in which a database holding about 14 million Australian customer records was accessed, including names, dates of birth, addresses, email addresses, phone numbers and Rewards card numbers, SBS and iTnews reported. The company says no credit card, bank or password details were taken and it has received no ransom demand. Woolworths is working with the Australian Signals Directorate and has not yet said whether New Zealand customers' data was affected.

Chief executive Amanda Bardwell has warned customers to watch for scams. "The primary risk is targeted phishing emails, texts or scam calls," she said. Shoppers should not click links in messages claiming to be from Woolworths and should contact the company directly if in doubt.

Hanukkah under heavy security

Jewish communities around Australia began celebrating Hanukkah last Friday with public events under heightened security, SBS reported. ASIO has warned of the risk of copycat attacks around Hanukkah, the 14 December anniversary of the Bondi attack and the release of the royal commission's final report. Community leaders say they will not be driven indoors. "The worst thing that we can do is hide in fear," said Naomi Levin of the Jewish Community Council of Victoria. The man accused of the Bondi attack faces 78 charges and has not entered a plea.

Royal commission report due 18 December

The royal commission into antisemitism will hand down its final report on 18 December, after its date was moved back from 14 December, SBS reported. It heard from 348 witnesses over 62 days of hearings and received more than 20,000 submissions.

Sources: 1News, 8 December 2026; SBS News, 4 December 2026 (two reports) and 3 September 2026; iTnews, 4 December 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/australia-today-news-roundup-9-december-2026',
    author: 'Downunder Voices Desk',
  },
  {
    slug: 'abuse-in-care-redress-serious-offender-exclusion-next-government-should-drop-it-2026',
    publishedAt: '2026-12-07T21:30:00.000Z',
    category: 'editorial-view',
    title: `Opinion: Abuse survivors with criminal records were failed twice. The next government should drop the redress exclusion`,
    summary: `Newly released briefings show officials offered the government a fairer way to handle redress claims from survivors with serious convictions, and it kept the default exclusion anyway. Whoever forms the next government should follow the Royal Commission and open redress to every survivor.`,
    body: `New Zealand spent six years listening to people who were abused in state and faith-based care. The Royal Commission of Inquiry heard how children taken into care were beaten, sexually abused, isolated and stripped of their culture, and how many of them went on to lives marked by trauma, addiction and prison. Then, when it came time to build a redress system, the outgoing government decided that some of those same survivors should be shut out by default.

Briefings released by the Crown Response Office on 2 December, and reported by RNZ this week, show the government was given a fairer option and chose not to take it. That decision should not survive the change of government that is now being negotiated.

What the rule does

Under the Redress System for Abuse in Care Bill, a survivor who was convicted of a serious violent or sexual offence and sentenced to five years or more in prison is presumed ineligible for a redress payment. They can still receive an apology, their records and support services, but to get any money they must persuade an independent decision-maker, such as a retired judge or senior lawyer, that paying them would not bring the scheme into disrepute.

The Cabinet papers behind the rule, published on the Crown's abuse in care response website, are candid about what it is for. The stated aim is to avoid bringing the system into disrepute and to protect public confidence, because some people would find payments to serious offenders repugnant. Officials estimated that about 5% of claimants would fall into the serious-offender group, or roughly 600 claims over four years out of about 12,000.

The same papers record that officials did not recommend this option. Their preferred approach was to deduct any unpaid court-ordered reparation from a redress payment, which they described as the lower-cost and lower-risk choice. Cabinet chose the presumption instead.

The advice that was set aside

According to RNZ's report on the newly released briefings, officials went back to the minister responsible, Erica Stanford, early this year after the select committee had heard from the public. The Brief, summarising that report, said 144 submitters opposed the bill. Officials set out a neutral starting point modelled on Scotland's redress scheme, in which a survivor's convictions are weighed case by case rather than counting against them from the start.

The presumption stayed. Ms Stanford's response, as reported, is that the rule was a Cabinet decision made while the bill was being developed, and that seeking further advice after submissions is normal. She did make one change: survivors who are presumed ineligible can now ask for reconsideration more than once, rather than only once after three years. That is welcome, but it leaves the basic unfairness in place.

Why this matters

The Royal Commission was clear. Its redress recommendations said the scheme should be open to all survivors, including those in prison or with a criminal record, and its final report, Whanaketia, said survivors should not be unduly penalised for previous convictions, especially where their offending followed abuse in care. The government's own Cabinet paper acknowledges that its approach departs from the first of those recommendations.

This is not an abstract point. The commission's work showed a direct line, for many survivors, from what was done to them as children to what they later did as adults. A boy sent to a boys' home, abused by the adults responsible for him, and released with no education and no family support was set up to fail. The state that did that to him is now telling him that his later crimes make him less deserving of an apology backed by money.

Nobody is arguing that serious crimes do not matter. Victims of those crimes deserve justice and support too. But redress is not a reward for good behaviour. It is the state paying for harm it caused, to children it was supposed to protect. A government that sued a negligent company would not accept the defence that the injured party later broke the law. The Crown should not give itself that defence either.

There is also a practical argument. Every survivor already has to declare their criminal history and have it checked, which is why officials said a neutral starting point would make little practical difference to outcomes. What it would change is the message. A presumption tells hundreds of survivors that they start out as unworthy and must prove otherwise to a lawyer. For people whose trust in the state was broken in childhood, that is a reason not to apply at all.

What the next government should do

The talks now under way between National, ACT, New Zealand First and Opportunity will decide who governs, and the Labour, Green and Te Pāti Māori benches will hold that government to account. Either way, this is an issue that the next Parliament can and should fix quickly.

First, drop the default exclusion and replace it with a neutral, case-by-case approach of the kind officials described. Decision-makers would still be able to take serious offending into account where it genuinely matters, but survivors would not start from a position of being shut out.

Second, if the concern is that victims of crime should not be left out of pocket, use the option officials originally preferred: deduct unpaid reparation from a redress payment so that victims are paid first.

Third, publish the reasons ministers rejected the neutral model. Those reasons were withheld when the briefings were released. Survivors are entitled to know why their government went against both the Royal Commission and its own officials.

Opportunity has built its brand on evidence-based policy. Here the evidence, the official advice and the Royal Commission all point the same way. It should raise this in its negotiations. Labour, the Greens and Te Pāti Māori should make clear from opposition that they will support a fix.

The government's case

Supporters of the presumption say public money is limited and that many New Zealanders, including victims of serious crime, would be upset to see taxpayer-funded payments go to people who committed grave offences. They point out that the rule is not an absolute ban, because an independent officer can still approve payment, and that Australia's national redress scheme also restricts payments to some people with serious convictions. Ms Stanford has also noted that survivors in this group still receive apologies, records and support.

Those are real concerns, and they deserve a respectful answer. But the answer the Royal Commission gave, after hearing thousands of survivors, was that the state's duty to repair the harm it caused does not depend on how the survivor's life turned out. The Crown apologised to survivors in Parliament in 2024. Redress that quietly excludes some of them by default makes that apology smaller than it should be.

Sources: RNZ, "Serious criminals excluded from default abuse in care redress despite opposing advice", 7–8 December 2026; The Brief, summary of the RNZ report, 7 December 2026; Crown Response to the Abuse in Care Inquiry, Cabinet papers on serious offenders and redress (proactive release), 2025; Royal Commission of Inquiry into Abuse in Care, redress recommendations and Whanaketia final report.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/abuse-in-care-redress-serious-offender-exclusion-next-government-should-drop-it-2026',
    author: 'Downunder Voices Opinion',
  },
  {
    slug: 'lng-import-terminal-treasury-panel-case-thin-opportunity-should-scrap-it-2026',
    publishedAt: '2026-12-07T21:25:00.000Z',
    category: 'editorial-view',
    title: `Opinion: Treasury's own panel found the LNG terminal case thin. Scrapping it should be part of any coalition deal`,
    summary: `Documents released under the Official Information Act show a Treasury panel found the early case for a $1 billion-plus gas import terminal lacked information in every area it tested. Labour, the Greens and Opportunity all oppose the project, and Opportunity is now at the negotiating table.`,
    body: `When a government asks power users to pay for a billion-dollar piece of infrastructure, the least it owes them is a solid case. On the evidence released so far, the case for a liquefied natural gas (LNG) import terminal at Port Taranaki is anything but solid.

What the documents show

B2B News reported on 6 December that the Ministry of Business, Innovation and Employment had released, under the Official Information Act, a Treasury Investment Panel review dated 29 April 2026. The panel found the project's strategic assessment had insufficient information in all three categories it tested. Under "key dependencies", the answer recorded was simply "Nil". The reasons behind the panel's high and very high risk ratings were blacked out, and a June Gateway review and the detailed business case were withheld in full. MBIE says the business case will be released soon, without giving a date.

The same report noted that the Ombudsman had found MBIE wrongly withheld a summary suggesting LNG imports were unlikely to shift average power prices, and that Lawyers for Climate Action had raised concerns about whether Treasury's earlier answers to it were complete.

A big bill with unclear benefits

The Spinoff, in its October explainer, reported that a market study put construction at upwards of $1 billion, plus up to $210 million a year to operate. The government first proposed recovering the cost through a levy of about $2 to $4 per megawatt hour, which Consumer NZ estimated would add $15 to $30 a year to most household power bills. Energy Minister Simeon Brown dropped the levy in June but said the electricity sector would still pay, which in practice means customers.

The supposed benefit is lower prices in dry years, when hydro lakes run low and gas becomes scarce. But the experts are far from agreed. The Parliamentary Commissioner for the Environment, Simon Upton, said the plan "most likely won't reduce electricity prices overall", according to The Spinoff. Meridian Energy has told Parliament an LNG terminal is not necessary from an electricity perspective, and Frontier Economics and Sapere have both pointed to cheaper alternatives. The Sustainable Energy Association says there is no empirical evidence that access to LNG reduces the risk premium built into wholesale prices.

A better way to keep the lights on

Dry-year security is a real problem. The winter of 2024, when wholesale prices spiked, hurt households and closed some factories. But the answer should be the cheapest, cleanest reserve the country can buy: more grid-scale batteries, demand response that pays big users to cut back when supply is tight, better use of existing hydro storage and faster consenting of wind and solar. Locking in a new fossil-fuel import facility, paid for by power users for decades, runs against New Zealand's climate commitments and against the interests of the households who would carry the cost.

The negotiations

Labour, the Greens and Opportunity all opposed the terminal before the election. Labour leader Chris Hipkins said his party would "not proceed with an LNG import facility if there is any way to stop it", The Spinoff reported. Opportunity's published bottom lines include upholding climate commitments.

Opportunity is now in talks with National, ACT and New Zealand First, and its votes are needed to form a government. It should insist that no contract is signed until the full business case, the Gateway review and the Cabinet papers are published and independently tested. If the case is as thin as the Treasury panel suggests, the project should be dropped and the money put into cheaper options.

The other side

The government and supporters such as Gas Industry Co and some large energy users argue that New Zealand's gas supply is falling fast, that a terminal would provide insurance against a dry year, and that firms need certainty to plan. The Major Electricity Users' Group has backed it, and Contact Energy has argued for a "right-sized" terminal as one part of a wider set of reserves. Those concerns about security of supply are fair. But insurance is only worth buying if it pays out, and so far the government has not shown that this policy will.

Sources: B2B News, "LNG terminal OIA: Treasury review found case lacking", 6 December 2026; The Spinoff, "The government's controversial plan to build an LNG terminal in Taranaki, explained", 21 October 2026; Otago Daily Times (RNZ), "Here's what to expect from coalition talks", 27 November 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/lng-import-terminal-treasury-panel-case-thin-opportunity-should-scrap-it-2026',
    author: 'Downunder Voices Opinion',
  },
  {
    slug: 'woolworths-data-breach-loyalty-schemes-collect-less-keep-it-shorter-2026',
    publishedAt: '2026-12-07T21:20:00.000Z',
    category: 'editorial-view',
    title: `Opinion: Woolworths held data on 14 million shoppers. Loyalty schemes should collect less and keep it for less time`,
    summary: `Personal details from Woolworths' breached customer database are now being offered for sale on the dark web. Australians should not have to hand over their birthdays and home addresses to get a few cents off their groceries.`,
    body: `Most people who signed up for a supermarket rewards card did it to save a few dollars on the weekly shop. They did not expect their name, date of birth, home address, email and phone number to end up on a criminal marketplace. For millions of Woolworths customers, that is now the risk.

What happened

Woolworths told the ASX on Friday that a database holding details of about 14 million customers had been breached. On Monday the ABC reported that a seller calling itself "KrimCo" had listed data said to cover 10.3 million customers on the dark web, asking between US$100,000 and US$200,000. According to the ABC, the listing includes full names, dates of birth, home addresses, emails, phone numbers and Everyday Rewards card numbers. Woolworths says credit card and bank details and passwords were not affected, and it has not verified the data.

Chief executive Amanda Bardwell said the company was "deeply sorry that this has occurred". Everyday Rewards accounts were logged out and access to the app and website restricted while the company worked with cybersecurity experts and government authorities. The ABC ranked the breach among the largest in Australia's history, alongside Latitude Financial in 2023 and ahead of MediSecure and Optus.

Honey pots for criminals

The most telling comment came from the Privacy Commissioner, Carly Kind, who warned that in the current threat environment loyalty programs "take on the appearance of honey pots for cyber criminals". Her office has renewed its call for organisations to collect and keep less personal information.

That is the heart of the problem. A supermarket does not need your date of birth to give you points on a carton of milk. It does not need to keep your home address for years after you stopped shopping online. Every extra field collected and every year it is stored adds to the size of the prize when, not if, a system is breached. The same pattern was seen in the Optus and Medibank breaches in 2022: companies held far more data, for far longer, than their customers would have expected.

Consumers have noticed. The ABC cited CHOICE research showing concern about data collection rising from 58% to 68%, while only 6% now trust companies to use their data responsibly.

What should change

Australia's privacy rules have improved since 2022, when penalties for serious breaches were increased. But penalties after the event do not stop the next breach. The focus should shift to collecting less in the first place.

First, the federal government should finish the job on privacy reform with a clear, enforceable duty on businesses to collect only the data they genuinely need and delete it when it is no longer needed, with the Privacy Commissioner properly funded to check.

Second, loyalty schemes should be made to offer a minimal-data option. If a shopper wants points and nothing else, they should not have to hand over their birthday and address.

Third, when a breach happens, customers should be told quickly and plainly what was taken and given practical help, such as free identity protection, without having to chase it.

Big retailers make a great deal of money from customer data. Australian households are entitled to expect that those who profit from their information are also made responsible for keeping it to a minimum and keeping it safe.

The other side

Woolworths and other retailers argue that loyalty data lets them offer personalised discounts that save customers money, and that they invest heavily in cybersecurity against well-resourced criminal groups. Business groups have also warned that new privacy duties add compliance costs, especially for smaller firms. Those points deserve weight, and rules should be workable for small business. But the biggest data holders can afford to do better, and the cost of failure is borne by ordinary people who now have to watch for scams.

Sources: ABC News, "Woolworths customer data listed on dark web", 7 December 2026; iTWire, Woolworths statement on dark web data, 7 December 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/woolworths-data-breach-loyalty-schemes-collect-less-keep-it-shorter-2026',
    author: 'Downunder Voices Opinion',
  },
  {
    slug: 'sport-today-news-roundup-8-december-2026',
    publishedAt: '2026-12-07T21:07:00.000Z',
    category: 'sports',
    title: `Sport today, 8 December: Clayton to debut in Perth Test, Meninga charged with drink driving`,
    summary: `Queensland batter Jack Clayton will make his Test debut when Australia meet New Zealand in Perth on Wednesday. Perth Bears coach Mal Meninga has apologised after being charged with drink driving, and two NRL clubs have lost players to knee injuries.`,
    body: `The Test summer starts in Perth tomorrow, with a debutant confirmed at the top of Australia's order and a depleted New Zealand side. Away from the cricket, rugby league has had a rough start to the week.

Clayton confirmed for Test debut

Australian coach Andrew McDonald has confirmed that Queensland batter Jack Clayton will make his Test debut in the first Test against New Zealand at Perth Stadium, starting on Wednesday, cricket.com.au reported. McDonald said Clayton was "a certainty to start". Jake Weatherald, the leading run-scorer in the Sheffield Shield this season with four centuries in six innings, has been added to the squad as reserve batter, ahead of Sam Konstas and Cameron Bancroft, according to the ABC.

Home-town off-spinner Corey Rocchiccioli, who replaced Nathan Lyon in the squad, is also in line for a debut. New Zealand will be without spinner Mitchell Santner, who has a fractured hand, and fast bowler Blair Tickner, who has a hamstring injury. Tom Latham is expected to lead the side. Play starts at 10.20am Perth time.

Meninga charged with drink driving

Perth Bears coach Mal Meninga has been charged with drink driving after returning a reading of 0.081 in a roadside breath test on Saturday, the ABC and Yahoo News reported. Meninga told the club straight away and the NRL integrity unit has been informed. The Bears board is due to meet him in the coming days. In a statement Meninga said he had made a poor decision and took full responsibility. The Bears are preparing for their first NRL season.

Knee blows for Storm and Tigers

Melbourne Storm centre Bronson Xerri has torn the anterior cruciate ligament in his knee in a non-contact incident at training on Monday, the club confirmed, according to Zero Tackle. The injury could rule him out of his first season with the Storm. Wests Tigers winger Taylan May suffered a suspected ACL injury at training the same day, which could also cost him the 2027 season, while Tigers second-rower Samuela Fainu has had back surgery and is expected to miss up to 10 weeks.

Teenage spinner stars as WA beat NSW

Nineteen-year-old leg-spinner Will Malajczuk took 5-47 on his first-class debut, including the wicket of Nathan Lyon, as Western Australia beat New South Wales by nine wickets at the SCG in the Sheffield Shield, AAP reported. Malajczuk also made 50 with the bat. WA chased down 91 for the loss of one wicket. Coach Beau Casson called it "an incredibly emotional moment" for the young player.

New coach for NSW women's Origin side

The NSW Rugby League has appointed Steve Georgallis as coach of the NSW Blues Women for the next two seasons. He replaces John Strange, who stepped down after two years in charge that included a 3-0 series win this year. Georgallis has coached Parramatta's NRLW team since 2024 and took Greece to their first Rugby League World Cup in 2019, according to the NSWRL.

Sources: cricket.com.au, 5 and 7 December 2026; ABC News, 6 December 2026 (two reports); Yahoo News Australia, 6 December 2026; Zero Tackle, 7 December 2026; Sydney Morning Herald, 7 December 2026; AAP via Yahoo News Australia, 6 December 2026; NSWRL, 7 December 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/sport-today-news-roundup-8-december-2026',
    author: 'Downunder Voices Desk',
  },
  {
    slug: 'community-today-news-roundup-8-december-2026',
    publishedAt: '2026-12-07T21:06:00.000Z',
    category: 'community',
    title: `Community today, 8 December: Slips cut the only road to Milford Sound, flood alarm system for Warmun`,
    summary: `Slips have closed the road to Milford Sound after severe gales in the South Island. In the Kimberley, the community of Warmun now has its own flood warning system built with local rangers.`,
    body: `Wild weather in the South Island, a new flood warning system in the Kimberley and a dispute over vehicles on a Hawke's Bay beach lead today's community news from both sides of the Tasman.

Milford Sound cut off by slips

Slips have closed State Highway 94 between Te Anau and Milford Sound near Lake Gunn, the only road in and out of Milford Sound, the Otago Daily Times reported. Gusts reached 140km/h in parts of the South Island on Monday. State Highway 7 between Hanmer Springs and Springs Junction, including Lewis Pass, was also closed by slips and wind after already being shut on Sunday night because of a wildfire. NZTA said crews were working to reopen roads. Travellers should check road conditions before setting out.

Flood warnings for Warmun

The Aboriginal community of Warmun in the East Kimberley now has an early warning system for floods, the ABC reported. Known as Warrambam-Booroo, meaning "bad floodwaters", it is a network of rain and river gauges on the Turkey Creek catchment that alerts the Department of Fire and Emergency Services, which can then issue warnings through Emergency WA. DFES spent five years building it with elders and the Kija Rangers, who help maintain it. A flood in 2011 displaced 500 people and destroyed about 80% of the town's buildings, and the community had three floods last wet season.

Hapū warn over beach driving

Hastings District Council received more than 2,500 submissions on banning vehicles from Waimārama Beach in Hawke's Bay, with views almost evenly split, 1News reported. Councillors rejected tighter rules, including a permit plan from a working group. Days later an all-terrain vehicle rolled on the beach and one person was taken to hospital. Ngāti Kahungunu chair Bayden Barber said local hapū may "take matters into their own hands again" if nothing changes.

Mauao to stay closed over summer

Mauao, the mountain at Mount Maunganui, will not reopen before Christmas, the Mauao Trust says, nearly a year after the 22 January landslide that killed six people at the Beachside Holiday Park, 1News reported. The government inquiry's report has been delayed from December to February. Tauranga City Council has halved its remediation budget to about $13.1 million and set aside $500,000 to carry out a review's 10 recommendations.

Battery fire warning for Christmas

Queensland's fire service is urging families to take care with lithium-ion batteries in Christmas gifts such as e-scooters and e-bikes, the ABC reported. The batteries have caused more than 280 fires in the state this year. Fire investigators advise never charging devices on beds or couches, using the original charger and checking for the Australian standards mark.

Sources: Otago Daily Times, 7 December 2026; ABC News, 7 and 8 December 2026; 1News, 7 December 2026 (two reports).

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/community-today-news-roundup-8-december-2026',
    author: 'Downunder Voices Desk',
  },
  {
    slug: 'social-issues-today-news-roundup-8-december-2026',
    publishedAt: '2026-12-07T21:05:00.000Z',
    category: 'social-issues',
    title: `Social issues today, 8 December: Covid rises on both sides of the Tasman, abuse survivors' redress rule kept`,
    summary: `Covid case numbers are climbing in Australia and New Zealand as a new subvariant spreads. In New Zealand, briefings show the government kept a rule excluding survivors with serious convictions from redress by default despite advice on an alternative.`,
    body: `Covid is rising again ahead of Christmas, a rule on abuse in care redress is back under scrutiny, and legal services in regional Victoria say they are turning away family violence victims.

Covid rising across the Tasman

Covid cases in Australia rose by about half between October and November, from roughly 6,000 to more than 9,000, according to national surveillance figures reported by the ABC. People aged 75 and over have had the most cases this year, but only about 11% of them are up to date with vaccination. A highly mutated subvariant, PJ.2.1, makes up about a fifth of recent Australian samples and was New Zealand's most common subvariant in wastewater in late November, 1News reported. New Zealand's Ministry of Health says there is no sign it causes more severe illness. Stuff reported an outbreak at a rest home in Te Atatū, Auckland, that has infected 22 residents and staff. Epidemiologist Michael Baker said vaccination has "fallen to very low levels".

Redress rule for serious offenders kept

Briefings released by the Crown Response Office show officials set out a neutral, case-by-case approach for abuse in care survivors with serious criminal convictions, modelled on Scotland's scheme, RNZ reported. The government kept its rule that survivors convicted of serious offences and sentenced to five years or more are presumed ineligible for redress payments unless an independent officer decides otherwise. The Brief, summarising RNZ's report, said 144 select committee submitters opposed the bill. Minister Erica Stanford said the presumption was a Cabinet decision. Survivors who are excluded can now seek reconsideration more than once.

Family violence victims turned away

Women's Legal Service Victoria says early-career lawyers placed in community legal centres through its Emerging Lawyers Program have helped about 3,500 people, but regional victims of family violence are still being turned away for lack of lawyers, the ABC reported. The service is asking the new state government for $17.1 million over four years to train 60 more specialist lawyers and reach about 12,000 more people. East Gippsland has the highest rate of family violence incidents of Victoria's 79 local government areas.

NSW Ebola scare ends with malaria diagnosis

A traveller who had worked in the Democratic Republic of the Congo and was moved to Westmead Hospital's biocontainment unit has tested negative for Ebola but positive for malaria, which will be treated, NSW Health said, according to The Nightly. Household contacts had been monitored. Chief Health Officer Kerry Chant said the case was unusual but "not unexpected". Australia has never recorded an Ebola case.

Sources: ABC News, 7 and 8 December 2026; 1News, 8 December 2026; Stuff, 7 December 2026; RNZ, 7–8 December 2026; The Brief, 7 December 2026; The Nightly, 8 December 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/social-issues-today-news-roundup-8-december-2026',
    author: 'Downunder Voices Desk',
  },
  {
    slug: 'trade-logistics-today-news-roundup-8-december-2026',
    publishedAt: '2026-12-07T21:04:00.000Z',
    category: 'trade-logistics',
    title: `Trade and logistics today, 8 December: Tanker attacks spread beyond Hormuz, truck road charge frozen again`,
    summary: `Tankers have been hit off the UAE coast outside the Strait of Hormuz, pushing oil prices higher. Canberra has frozen the heavy vehicle road user charge for another six months.`,
    body: `Shipping risk in the Gulf is spreading, Australian truck operators get more relief on road charges, and a global deal to cut shipping emissions has been pushed back again.

Tanker attacks spread outside Hormuz

Tankers anchored off Fujairah and Dibba on the UAE's east coast, outside the Strait of Hormuz, were struck on 4 and 5 December, Shipping and Freight Resource reported, and three crew from the vessel near Fujairah were taken to hospital. On Sunday Iran said four tankers were on fire after hitting mines in the strait, according to AFP via the Khaleej Times; that claim has not been independently confirmed. The UK's maritime trade agency separately reported a tanker hit by an unknown projectile inside the strait, and oil rose more than US$1 a barrel. Higher fuel and insurance costs flow through to freight rates and petrol prices in Australia and New Zealand.

Heavy vehicle road charge frozen again

The federal government has paused for another six months the 3% increase in the heavy vehicle road user charge that was due on 1 January, Yahoo News Australia reported. The charge is 32.4 cents a litre for vehicles over 4.5 tonnes. The government estimates the freeze will save operators and small businesses about $90 million. Transport Minister Catherine King said the freight sector "keeps Australia moving". The first deferral was made because of high fuel prices after the Middle East conflict began.

Treasury panel doubted LNG terminal case

Documents released under the Official Information Act show a Treasury panel found the early case for a liquefied natural gas import terminal at Port Taranaki had insufficient information in all three areas it tested, B2B News reported. The panel's review was dated 29 April. A later Gateway review and the full business case were withheld, and MBIE says the business case will be published soon. The government wants a terminal operating by mid-2028.

Shipping climate deal delayed again

The International Maritime Organization's environment committee, meeting in London last week, pushed its Net-Zero Framework for shipping into 2027, Mongabay reported. On the fastest timeline it would be approved early next year, adopted later in 2027 and start with a first compliance period in 2030. Shipping produces about 3% of global emissions. For Australia and New Zealand, which depend on long sea routes for almost all trade, the rules will shape future freight costs.

Container rates climb

The Drewry World Container Index rose 7% to US$4,308 per 40-foot container in the week to 3 December, Shipping and Freight Resource reported, led by Asia–Europe routes. Drewry expects Asia–Europe rates to keep rising and trans-Pacific rates to ease.

Sources: Shipping and Freight Resource, 7 December 2026; Khaleej Times, 7 December 2026; Yahoo News Australia, 6 December 2026; B2B News, 6 December 2026; Mongabay, 7 December 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/trade-logistics-today-news-roundup-8-december-2026',
    author: 'Downunder Voices Desk',
  },
  {
    slug: 'business-cost-of-living-today-news-roundup-8-december-2026',
    publishedAt: '2026-12-07T21:03:00.000Z',
    category: 'small-business',
    title: `Business and cost of living today, 8 December: Banks tip NZ rate rise to 3%, Woolworths data offered for sale`,
    summary: `All four big New Zealand banks expect the Reserve Bank to lift the official cash rate to 3% on Wednesday. Woolworths customer data has appeared for sale on the dark web, and Metcash has cut its dividend.`,
    body: `Interest rates, a major data breach and a weaker result from a key supplier to independent grocers lead today's business news.

Banks expect NZ rate rise on Wednesday

Economists at Kiwibank, ANZ, ASB and Westpac all expect the Reserve Bank of New Zealand to raise the official cash rate by a quarter of a percentage point to 3% on Wednesday, interest.co.nz reported. The rate has been 2.75% since a split 4-3 decision to hold in October, and annual inflation was 3.7% in the September quarter. ANZ and ASB see the rate peaking at 3.5% next year. Kiwibank has already lifted its term deposit rates, with its one-year rate now 4.20%. Floating mortgage rates would be likely to rise after a hike. The Reserve Bank of Australia also announces its decision today.

Woolworths data listed on dark web

Data said to cover 10.3 million Woolworths customers has been listed for sale on the dark web for US$100,000 to US$200,000, the ABC reported, days after the company disclosed that a database of about 14 million customers had been breached. The listing includes names, dates of birth, addresses, emails, phone numbers and Everyday Rewards card numbers; Woolworths says payment details and passwords were not affected and it has not verified the data. Customers should be alert to scam calls and messages.

Metcash cuts dividend

Metcash, which supplies IGA supermarkets, hardware and liquor stores, cut its interim dividend to 8 cents after a lower half-year profit, the ABC reported. Revenue rose 4.5% to $10 billion but underlying profit fell to $120.7 million. Shares fell about 9%. Independent grocers rely on Metcash for supplies, so its results are watched closely by small retailers.

Job ads fall

ANZ-Indeed job ads fell 3.2% in November, though they remain about 12% higher than a year earlier, the ABC reported. Indeed's Callam Pickering said the fall was concentrated in New South Wales and Victoria. Australia's unemployment rate was 4.9% in October.

Christmas flight disruption risk

About 250 QantasLink pilots employed by National Jet Systems, a Qantas subsidiary, are threatening industrial action over pay, the ABC reported. Unions are seeking a 60% rise over four years. The pilots fly 17 Airbus A220 aircraft, about 12% of Qantas domestic flying; no start date has been set, and Qantas says it has contingency plans. A planned strike by Virgin Australia cabin crew was called off.

Sources: interest.co.nz, 6 and 7 December 2026; ABC News, 7 December 2026 (four reports); The Motley Fool, 7 December 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/business-cost-of-living-today-news-roundup-8-december-2026',
    author: 'Downunder Voices Desk',
  },
  {
    slug: 'world-today-news-roundup-8-december-2026',
    publishedAt: '2026-12-07T21:02:00.000Z',
    category: 'world',
    title: `World today, 8 December: Israel kills Hamas military chief, Zelenskyy in London`,
    summary: `Israel says it has killed the head of Hamas's armed wing in a Gaza City strike. Volodymyr Zelenskyy visited London, where Britain announced more long-range missiles for Ukraine.`,
    body: `The Middle East, Ukraine and the repatriation of an Australian killed in Pakistan lead today's world news.

Australian's body to be repatriated from Pakistan

The body of Shane Hudson, an Australian army veteran who was security manager at the Reko Diq copper and gold mine in Pakistan's Balochistan province, is being prepared for repatriation, the ABC reported. Pakistan's government says three foreigners, five Pakistani civilians and a soldier were killed in a weekend attack by separatist militants, and that all seven attackers died. The militant group has blamed Pakistani forces for the foreigners' deaths, which Pakistan denies. Mine co-owner Barrick has suspended operations. Foreign Minister Penny Wong said Australia wanted "a full investigation, full transparency".

Israel kills Hamas military chief

Israel says an overnight air strike on a Gaza City high-rise on 6 December killed Nafez Sabih, the head of Hamas's armed wing, the Times of Israel reported. Hamas confirmed his death. Reports of the death toll vary: Gaza's health ministry and Reuters said six people were killed, including two children. The strike came despite the ceasefire in place since October 2025; Israel says the men were rebuilding Hamas capabilities in breach of the truce. Israelis vote in an election next week.

Houthi drone hits Riyadh tower

A drone struck Riyadh's Al Faisaliah Tower on Sunday evening, causing limited damage and no injuries, Saudi civil defence said, according to The National. Yemen's Houthis claimed the attack a day after threatening the tower. It was the fifth Houthi strike on an office tower in the Saudi capital since November, Reuters reported via Al-Monitor.

Zelenskyy in London

Ukraine's President Volodymyr Zelenskyy met UK Prime Minister Andy Burnham in London, where Britain announced a new batch of Storm Shadow long-range missiles, the ABC and Reuters reported. The Netherlands announced a US$577 million package. Zelenskyy warned that Russia may target Britain's financial markets with hybrid attacks and urged the United States to send more air defence and impose tougher sanctions on Moscow. No date has been set for further talks between the US, Russia and Ukraine.

US executes Fort Hood gunman

The US Army executed former Army major Nidal Hasan by firing squad at Fort Hood, Texas, on Saturday, Al Jazeera reported. Hasan killed 13 people in a shooting at the base in 2009. It was the first US military execution since 1961 and the first by firing squad since 1945. The Supreme Court refused a last-minute appeal.

Sources: ABC News, 8 December 2026 (two reports); Arab News Pakistan, 5 December 2026; Times of Israel, 6 December 2026; Reuters via Devdiscourse, 7 December 2026; The National, 6 December 2026; Al-Monitor/Reuters, 6 December 2026; Reuters via AOL, 6 December 2026; Kyiv Independent, 6 December 2026; Al Jazeera, 5 December 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/world-today-news-roundup-8-december-2026',
    author: 'Downunder Voices Desk',
  },
  {
    slug: 'new-zealand-today-news-roundup-8-december-2026',
    publishedAt: '2026-12-07T21:01:00.000Z',
    category: 'new-zealand',
    title: `New Zealand today, 8 December: Writ returned and final seats confirmed, Luxon and Seymour finally meet`,
    summary: `The Electoral Commission has returned the writ, formally confirming the make-up of the new Parliament. National and ACT leaders held their first formal face-to-face meeting since the official result.`,
    body: `The 2026 election result is now formally final, and the parties trying to form a government have stepped up their meetings. Labour says it is preparing for the chance of an early election.

Final result confirmed

The Electoral Commission returned the writ to the Clerk of the House on Monday and declared the successful list candidates, formally closing the 2026 election. In the 130-seat House, National has 40 seats, ACT 13, New Zealand First 12 and Opportunity, in Parliament for the first time, 7, while Labour has 36, the Greens 17 and Te Pāti Māori 5. The return was delayed from 3 December by recounts in Wairarapa and Hamilton East, both held by Labour. The new Parliament must meet by 14 January, and the caretaker government stays in place until a new one is formed.

Luxon and Seymour meet

National leader Christopher Luxon and ACT leader David Seymour held their first formal face-to-face meeting at the Beehive since the official results, the Otago Daily Times reported, republishing RNZ. They had previously spoken only by phone. An ACT spokesperson described the meeting as constructive. Each leader has met New Zealand First's Winston Peters separately, but the three parties have not yet met together. Opportunity's votes are needed for any government on the right.

Labour readies for possible early election

Labour's campaign chair Kieran McAnulty says the party accepts it will be in opposition but is getting ready in case the four-party talks fail or a deal quickly collapses, RNZ reported via the ODT. "We are getting ready for the prospect of an early election," he said. Chris Hipkins remains leader for now and will consider his future once a government is formed.

Te Pāti Māori presses Potaka on settlements

Te Pāti Māori has urged acting Treaty Negotiations Minister Tama Potaka, who took over the role after Paul Goldsmith left Parliament, to stop the government blocking settlements over disagreements about sovereignty, The Brief reported, citing RNZ. The dispute centres on Te Whānau-ā-Apanui's unsettled claim. The party also asked that no settlement decisions be made before a new government is formed.

Union wants backing for Kaitāia mill buyer

First Union wants the government to back a new operator for Juken's Kaitāia Triboard Mill, which is due to close by March with the loss of about 160 jobs, The Brief reported, citing RNZ. The union said Auckland mayor Wayne Brown and business leaders could take over the mill with a government loan. Mr Brown confirmed he was working on a bid but would not comment further. Caretaker Forestry Minister Todd McClay is due to meet those involved in the coming weeks.

Sources: Electoral Commission, 7 December 2026; The Brief (RNZ), 7 December 2026 (three reports); Otago Daily Times (RNZ), 7 December 2026 (two reports); 1News, 1 December 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/new-zealand-today-news-roundup-8-december-2026',
    author: 'Downunder Voices Desk',
  },
  {
    slug: 'australia-today-news-roundup-8-december-2026',
    publishedAt: '2026-12-07T21:00:00.000Z',
    category: 'australia',
    title: `Australia today, 8 December: Bondi gathers a year on, Senator Price loses defamation case`,
    summary: `Thousands gathered at Bondi Beach for a "We Are One" event ahead of the first anniversary of last year's attack. Senator Jacinta Nampijinpa Price has been ordered to pay damages to the head of the Central Land Council.`,
    body: `A sombre gathering at Bondi, a Federal Court ruling against a senior Coalition senator and a national inquiry into racist violence lead today's Australian news.

Bondi gathers a year on

Thousands of people attended the "We Are One – From Darkness to Light" event at Bondi Beach on Sunday, the third night of Hanukkah, a week before the first anniversary of the attack on a Chanukah by the Sea celebration on 14 December last year, AAP reported via 1News. Prime Minister Anthony Albanese, NSW Premier Chris Minns, Opposition Leader Angus Taylor and Governor-General Sam Mostyn were among those present. Police used foot patrols, drones and rooftop marksmen; one man was arrested during the afternoon and bomb squad officers found a car and a fridge nearby were safe. The royal commission into antisemitism is due to deliver its final report on 18 December.

Senator Price loses defamation case

Federal Court Justice Michael Wheelahan found that a July 2024 press release from Senator Jacinta Nampijinpa Price's office defamed Central Land Council chief executive Lesley Turner, the ABC reported. The release was sent to more than 1,000 journalists. The judge found Senator Price did not act with malice but that publishing was unreasonable. The Nightly reported damages of $150,000 plus interest. Senator Price said she was disappointed and has until 27 January to decide whether to appeal. Costs will be argued on Friday.

Inquiry into violence against First Nations people

The final report of the federal inquiry into racism, hatred and violence against First Nations people, chaired by Senator Jana Stewart, is due to be released today, the ABC reported. The inquiry was set up after an attempted terror attack on Perth's Invasion Day rally. Research cited by the ABC found almost a quarter of far-right attacks in Australia between 1991 and 2019 targeted Indigenous people, more than any other group.

Data centre boom lacks guardrails, report says

A university report has found Australia's rapid growth in AI data centres is "seriously lacking in safeguards", the ABC reported. It counted about 165 data centres operating and 225 more proposed, mostly in Melbourne and western Sydney, with investment forecast to reach $150 billion by 2030. Data centres could use 13% of the nation's electricity by 2035, and there is no national law governing how they operate.

Budget update and polls

The federal government's mid-year budget update is due on Friday, with about 100 savings measures expected, six of them worth more than $1 billion each, according to the ABC. A new AFR poll has Labor and the Coalition tied on 25% of the primary vote, Labor's lowest result in that survey.

Sources: 1News (AAP), 7 December 2026; SBS News, 7 December 2026; ABC News, 7 December 2026 (three reports) and 8 December 2026; The Nightly, 7 December 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/australia-today-news-roundup-8-december-2026',
    author: 'Downunder Voices Desk',
  },
  {
    slug: 'rates-cap-library-pool-closures-councils-need-funding-not-a-straitjacket-2026',
    publishedAt: '2026-12-06T21:30:00.000Z',
    category: 'editorial-view',
    title: `Opinion: A 4% rates cap is already closing libraries and pools. Councils need a funding fix, not a straitjacket`,
    summary: `From Hutt City to Palmerston North, councils are drawing up lists of libraries, pools and community services to cut so they can live within a proposed 4% cap on rates rises. The cap should be rethought before it becomes law.`,
    body: `A rates cap sounds like a gift to every household. Nobody enjoys opening a rates bill that has jumped by ten per cent. But the plan to limit council rates rises to 4% a year is starting to show its real price, and it is being paid in library hours, swimming pools and community halls.

What has been proposed

In August the Local Government Minister, Simon Watts, announced a target range of 2% to 4% for annual rates rises, with 4% as the hard limit. According to the Otago Daily Times and interest.co.nz, the cap would apply from 1 July 2029 if the next Parliament passes it, though councils must already take the range into account when they prepare long-term plans. Spending on water services, and fees and charges, would sit outside it. An independent regulator would oversee the system, councils could seek exemptions after disasters or where there is a "justified need", and the range would be reviewed every six years. The bill passed its first reading before the election and now waits for whoever forms the next government.

Mr Watts described the cap as "a brake on excessive increases". He has said the average household would save around $34 a year.

Thirty-four dollars. Keep that number in mind.

What councils are now proposing

In November, 1News reported on the options in Hutt City Council's draft long-term plan. Under the option that keeps rates rises to 4%, the council would close all of its summer pools and reduce its community hubs and libraries from eight to five, selling the sites in Naenae, Eastbourne and Petone. Options that keep all eight communities served needed rates rises of around 7% to 8%, and even then with fewer opening days. The mayor, Fauono Ken Laban, put it simply: "Nobody wants to close a pool, nobody wants to close a library."

This month Palmerston North became the latest council reported to be looking at closing libraries. The Post has reported that the city council is searching for about $16 million in savings as its projected rates rise tops 10%, and RNZ reported that closing libraries is among the options being considered.

These are not isolated cases. Earlier this year Tauranga City Council stopped Sunday opening at Greerton and Pāpāmoa libraries and at Ōtūmoetai Pool to save, according to 1News, roughly $140,000 a year between them. Whangārei closed its central library on Sundays, prompting one resident to call it "cultural vandalism". Those decisions were made before any cap was in force. A hard legal limit will make them routine.

Why the maths does not work

Local Government New Zealand's president, Rehette Stoltz, warned when the cap was announced that "the maths just doesn't add up and something will have to give." She was right, and we can now see what gives first.

Councils are not running up costs for fun. They are paying for roads, pipes, flood protection and resilience after years of storms, for insurance premiums that have soared, and for construction costs that rose sharply after the pandemic. Their main source of income is rates. Unlike central government, they cannot borrow without limit, cannot tax income or spending, and do not collect a share of GST from the new homes and businesses their infrastructure makes possible.

Put a ceiling on the one revenue tool councils have, without giving them any other, and the result is predictable. The costs that cannot be cut, such as debt servicing, insurance, roading and legal duties, stay put. The services that can be cut, such as libraries, pools, community centres and parks, are the ones that go.

Those are exactly the services that matter most to people without much money. A library is where a child without a laptop does homework, where a pensioner reads the paper, where a new migrant gets help with a CV, and where people come in out of the heat or the cold. A public pool is where kids learn to swim in a country surrounded by water. Swapping those for a saving of about $34 a year on an average bill is a bad trade for most families.

A better approach

Wanting rates kept under control is reasonable. Ratepayers deserve value for money, and councils should be pushed to justify every increase. But the answer is a funding partnership, not a straitjacket.

First, the next Parliament should not pass the cap in its current form. A limit set in Wellington without any new funding for councils simply moves the pain from the rates bill to the library door.

Second, councils need a fairer share of the growth they enable. When a council builds the pipes and roads for a new subdivision, the Crown collects GST, income tax and company tax from the activity that follows, while the council is left with the debt. Sharing some of that revenue back would ease pressure on rates without cutting services.

Third, central government should stop handing councils new duties without the money to carry them out, and should take a bigger share of the cost of climate resilience. Flood protection for a small district is a national problem, not one for a few thousand ratepayers to fund alone.

Fourth, if a cap of some kind survives, core community services such as libraries and pools should be protected, so that councils are not pushed into closing them first because they are the easiest line to cut.

The parties now negotiating

The bill's future now sits with the parties forming the next government. Opportunity, which is in talks with National, has long argued for evidence-based policy and fairer ways to fund public services. It has a real chance to insist that any rates reform comes with proper funding tools rather than closures. Labour and the Greens, from opposition, should keep making the case that local services are part of the social fabric, not optional extras.

The government's case

Supporters of the cap argue that rates have risen far faster than incomes in recent years and that households, especially retired people on fixed incomes, cannot keep absorbing double-digit increases. They say councils have too often spent on vanity projects and bloated back offices, and that a firm limit will force better discipline. Mr Watts has also said that how councils prioritise their spending is a matter for them.

There is something in that. Some councils have spent poorly, and every ratepayer has a story about a project that went over budget. But the first wave of proposals tells its own story. When councils are given a hard limit and no new tools, they reach for the services people use every day.

What happens next

Hutt City, Palmerston North and many other councils will consult on their plans over the summer. Anyone who values a local library or pool should make a submission. And the parties now deciding the shape of the next government should be honest with voters: a 4% cap without a funding fix is not a free saving. It is a decision to close things.

Sources: Otago Daily Times, "Govt puts 4% cap on council rates rises", 25 August 2026; interest.co.nz, "Government moves to cap council rates increases as 'a brake on excessive increases'", 25 August 2026; 1News, "'Nobody wants to close a pool' - councils struggle with proposed rates cap", 23 November 2026; The Post, "Palmerston North council seeks $16m in savings as rates rise tops 10%", December 2026; RNZ, "Palmerston North becomes latest city to consider closing libraries to cut costs", December 2026; 1News, "'Shocking situation': Two Tauranga libraries, pool lose Sunday hours", 13 May 2026; 1News, "'Cultural vandalism': Whangārei residents fume over Sunday library closure", 19 March 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/rates-cap-library-pool-closures-councils-need-funding-not-a-straitjacket-2026',
    author: 'Downunder Voices Opinion',
  },
  {
    slug: 'nicotine-pouches-pause-legalisation-protect-young-people-2026',
    publishedAt: '2026-12-06T21:25:00.000Z',
    category: 'editorial-view',
    title: `Opinion: Nicotine pouches are spreading fast. Pause the plan to legalise them and protect young people first`,
    summary: `Use of oral nicotine pouches among New Zealand smokers has jumped in a year, and most users buy them from shops where sale is illegal. Health experts say the plan to open up the market should wait for the evidence.`,
    body: `New Zealand has seen this film before. A new nicotine product arrives, it is sold in bright packs and sweet flavours, adults are told it will help smokers quit, and within a few years teenagers are hooked. That was vaping. Health experts are now warning that nicotine pouches could be the sequel, and the country should listen before the law is changed to open up the market.

What the numbers show

Oral nicotine pouches are small sachets placed under the lip. Under current law, according to the Ministry of Health, it is illegal to import them for distribution or retail sale unless they are approved as a medicine or psychoactive substance. People may import tobacco-based pouches for their own use.

Yet pouches are clearly being sold here. In October, Health Coalition Aotearoa and the Public Health Communication Centre published survey findings from adults who smoke. Awareness of pouches rose from 22% in 2025 to 37% in 2026. Current use rose from 1% to 14%. Of current users, 68% said they bought pouches from a dairy, petrol station, vape shop or tobacco store, and 95% said promotions were available. Both the sales and the promotions, the researchers noted, are illegal.

That is a market growing in plain sight, ahead of the law and ahead of enforcement.

The plan to legalise

The coalition government has been working to change that law. Reform of vaping, smokeless tobacco and oral nicotine products was part of the 2023 coalition agreement, and according to the Public Health Communication Centre in November, Cabinet material shows legislation is being prepared to allow commercial sale of oral nicotine products, with over-the-counter sales targeted for 2027. The centre says the Cabinet paper offered no supporting evidence and left out earlier Ministry of Health advice warning of harm, dependence and uptake by children and adolescents.

Calvin Cochran, a University of Otago researcher, has warned that New Zealand "risks repeating the experience of youth vaping" if pouches are widely marketed. Professor Janet Hoek of Health Coalition Aotearoa has urged the incoming government to pause legalisation until independent research shows the products are safe and effective, and warned that the change could open the door to other new tobacco products.

The World Health Organization warned in May that pouches are being aggressively marketed to young people. Australia has banned personal importation, and other countries have added safeguards.

A record that should worry us

This is the same government that, in February 2024, repealed under urgency Labour's world-leading smokefree generation law, the cut in the number of tobacco retailers, and the plan to lower nicotine in cigarettes. Polling at the time found most New Zealanders opposed the repeal. Those measures were built on evidence and aimed at ending smoking for good. Replacing them with a looser market for new nicotine products is the wrong direction.

The centre-left approach is straightforward. If a product genuinely helps adults quit smoking, prove it. As Calvin Cochran has pointed out, companies already have a path: seek approval as a cessation medicine through Medsafe. That route puts the burden of proof where it belongs, on the companies selling the product.

What should happen now

First, enforce the law that exists. If pouches are being sold in dairies and petrol stations, the Ministry of Health needs the resources to stop it, and fines should be large enough to bite.

Second, the incoming government should pause the legalisation plan until there is independent evidence on harms, benefits and youth uptake.

Third, if pouches are ever allowed, they must come with strict limits on flavours, nicotine strength, advertising and where they can be sold, set in law before the first legal pack goes on a shelf, not years later.

The other side

Supporters of legal pouches argue that regulated sale is better than an unregulated grey market, and that pouches are far less harmful than cigarettes. They point to Sweden, where use of oral nicotine products is common and smoking rates are very low. They say setting clear rules now is the best way to avoid a repeat of the unregulated arrival of vapes.

Those are fair points, and nobody disputes that a pouch is less dangerous than a cigarette. But the lesson from vaping is that harm reduction for adult smokers can quickly become a new addiction for young people who never smoked. New Zealand should get the evidence and the safeguards first.

Sources: Ministry of Health, "Overview of tobacco-based and synthetic-based oral nicotine products" (accessed 7 December 2026); Health Coalition Aotearoa, "Awareness and use of nicotine pouches rising in New Zealand", 7 October 2026; Public Health Communication Centre, "Rapid rise in oral nicotine pouch use highlights need for vigilance", 7 October 2026; Public Health Communication Centre, "Government moves to legalise nicotine pouches despite health warnings", 5 November 2026; Health Coalition Aotearoa, "Legalising oral nicotine products could open door to new tobacco products", 12 November 2026; 1News, "Smokefree laws: Govt to repeal legislation under urgency", 27 February 2024.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/nicotine-pouches-pause-legalisation-protect-young-people-2026',
    author: 'Downunder Voices Opinion',
  },
  {
    slug: 'victoria-mental-health-supported-housing-fund-the-support-now-2026',
    publishedAt: '2026-12-06T21:20:00.000Z',
    category: 'editorial-view',
    title: `Opinion: Victoria promised homes with support for people with mental illness. Fund the support now`,
    summary: `Documents show promised support funding for mental health housing in Victoria was quietly pushed back to 2028-29. Homes built on that promise are at risk of standing half-empty, and the money should be restored without delay.`,
    body: `Housing alone does not keep someone with serious mental illness well. A home with the right support around it can. That was the simple, powerful idea behind one of the key recommendations of Victoria's Royal Commission into the Mental Health System, and it is now at risk because the support money did not arrive.

What happened

According to documents obtained by the ABC under freedom of information, funding for the wraparound support attached to new social housing for Victorians living with mental illness was deferred to 2028-29. The decision sat inside the 2024-25 state budget and was not announced.

The royal commission had recommended 2,000 homes with tailored support, with the first 500 expected by 2026-27. The ABC reports that about $40 million that had been set aside for support was never delivered. Community housing providers built and financed homes on the understanding that support funding would follow. Some homes are now harder to fill, partly because people's NDIS plans have been reduced.

Professor Patrick McGorry, one of the country's best-known mental health experts, told the ABC: "Reading those documents, I believe we were deceived."

Why this matters

People living with serious mental illness are far more likely than others to cycle between hospital, unstable housing and homelessness. Every time that happens it costs them their health and it costs the public in emergency department visits, inpatient beds, police time and crisis services. Supported housing breaks that cycle. A tenant has a secure home, and a support worker helps with medication, appointments, budgeting and connection to the community.

Without the support, a new unit is just a unit. Providers cannot safely house people with complex needs without staff, so homes sit empty or go to other tenants while the people the royal commission was meant to help keep waiting.

The deferral was a mistake. A progressive government should be judged on whether it keeps its word to the most vulnerable people, and it is fair to say this decision fell short. Those who believe in strong public services should say so plainly when a promise is broken, whoever breaks it.

What should happen now

Victoria's new Coalition government has promised to review how the royal commission's recommendations are being put into practice. That review should not become another reason to wait. Three steps would make a difference quickly.

First, restore the deferred support funding in the next budget update, so homes already built can be filled with the people they were designed for.

Second, give community housing providers a firm, multi-year funding commitment, so they can hire and keep skilled staff instead of operating year to year.

Third, Canberra and the states should settle who pays for psychosocial support for people outside the NDIS, a gap that has been left open for too long and that this case shows clearly.

The other side

Defenders of the former government can point out that it faced heavy budget pressure, high debt and competing demands across health and housing, and that it had already funded a large mental health reform program, including a dedicated levy on large employers. Some will also say that reforms on this scale take time and that timelines often shift.

Budgets are hard, and no government can do everything at once. But this was a specific promise made in response to a royal commission, homes were built on the strength of it, and the support was the part that made the policy work. Restoring it is the least that people with mental illness, and the organisations that trusted the commitment, should expect.

Sources: ABC News, "Former Labor government quietly deferred promised mental health support funding", 7 December 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/victoria-mental-health-supported-housing-fund-the-support-now-2026',
    author: 'Downunder Voices Opinion',
  },
  {
    slug: 'sport-today-news-roundup-7-december-2026',
    publishedAt: '2026-12-06T21:07:00.000Z',
    category: 'sports',
    title: `Sport today, 7 December: Piastri second in Abu Dhabi finale, Niemann wins Australian Open in playoff`,
    summary: `Oscar Piastri finished second to Max Verstappen in the last Formula 1 race of the season as Kimi Antonelli took the world title. Joaquin Niemann won the Australian Open golf in a playoff, and the Black Ferns Sevens thrashed Australia in Cape Town.`,
    body: `A big weekend of sport ended with an Australian on the podium in Abu Dhabi, a playoff finish at Kingston Heath and another title for New Zealand's women's sevens side. Attention now turns to Perth, where Australia and New Zealand open a four-Test series on Wednesday.

Piastri second as Antonelli takes the title

Oscar Piastri finished second in the Abu Dhabi Grand Prix, the last race of the 2026 Formula 1 season, 1.672 seconds behind Red Bull's Max Verstappen, according to Sky Sports. Mercedes driver Kimi Antonelli finished third and was crowned world champion.

Piastri started fifth and was leading his McLaren teammate Lando Norris at half distance, the ABC reported, but lost time when the team let Norris pit first, and Verstappen passed him with under two laps left. Norris was later given a five-second penalty for gaining a lasting advantage at Turn 6, dropping him to fifth. Sky Sports reported that the penalty left Red Bull third in the constructors' standings, one point ahead of McLaren.

Niemann wins Australian Open in a playoff

Chile's Joaquin Niemann won his second Australian Open at Kingston Heath in Melbourne, the ABC reported. He three-putted the 72nd hole to fall into a playoff with Japan's Ryo Hisatsune at 14 under par, then birdied the first extra hole. Hisatsune had shot a course-record 63 in the final round.

Min Woo Lee finished third at 13 under after a bogey-free 65. Marc Leishman, at 12 under, earned a place in next year's Open Championship at St Andrews, and Elvis Smylie finished tied fifth. Niemann told the ABC: "It's an amazing feeling."

Australia brace for a tough Perth crowd

Australia's cricketers have been preparing for the possibility of boos from their own fans when the first Test against New Zealand starts at Perth Stadium on Wednesday, The Independent reported. The ball-tampering affair of 2018 is back in the news after former coach Darren Lehmann claimed the whole team knew of the plan; Pat Cummins and the bowlers from that Cape Town Test deny any wrongdoing.

Travis Head recalled West Australian crowds booing the team after Justin Langer's departure as coach in 2022, and urged fans to get behind the side, including likely debutant Corey Rocchiccioli. Cricket Australia confirmed last month that veteran spinner Nathan Lyon had been left out of the squad. The four-Test series ends at the SCG in early January.

Black Ferns Sevens claim 50th title

The Black Ferns Sevens beat Australia 41-10 in the final in Cape Town to win their 50th World Series tournament, 1News reported. It was New Zealand's second straight title of the season after Dubai. Kelsey Teneti and Kavanah Lene each scored two tries, and Teneti was named player of the final for the second tournament in a row.

The All Blacks Sevens finished fifth, beating Australia 17-12 in their play-off, while Argentina won the men's title. The series moves to Singapore at the end of January.

Adesanya reveals foot injury after fifth straight loss

New Zealand's Israel Adesanya lost a unanimous decision to Roman Kopylov in the main event of UFC Saudi Arabia in Riyadh, Yahoo Sports reported. Kopylov took the fight on three days' notice after Shara Magomedov withdrew through illness. Adesanya said he hurt his foot early in the fight, adding: "But I kept on throwing it." It was his fifth defeat in a row.

Phoenix bounce back

In the A-League Men, Wellington Phoenix came from behind to beat Adelaide United 2-1 at home, according to the club. Corban Piper and Rafael Durán scored after Juan Muñiz had given Adelaide an early lead. The win follows the Phoenix's first loss of the season and sets up a top-of-the-table clash with Western Sydney.

Sources: Sky Sports, 6 December 2026; ABC News, 6 December 2026 (two reports); The Independent via Yahoo Sports, 6 December 2026; cricket.com.au, 27 November 2026; 1News, 7 December 2026; Yahoo Sports, 6 December 2026; Wellington Phoenix, 6 December 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/sport-today-news-roundup-7-december-2026',
    author: 'Downunder Voices Desk',
  },
  {
    slug: 'community-today-news-roundup-7-december-2026',
    publishedAt: '2026-12-06T21:06:00.000Z',
    category: 'community',
    title: `Community today, 7 December: Gales up to 140km/h for the South Island, memorial for Auckland's forgotten ashes`,
    summary: `A fast-moving front is bringing severe gales and heavy rain to the South Island and lower North Island. In Auckland, a memorial now marks the grave of nearly 2,000 people whose ashes were moved without their families knowing.`,
    body: `Wild weather is the main concern for many New Zealand communities this week, while in Australia crews are still fighting fires in Tasmania. Here are the community stories that matter today.

Severe gales and heavy rain sweep in

A fast-moving front is reaching the south of the South Island today and central New Zealand on Tuesday, 1News reported. MetService has forecast gusts of up to 120km/h across the south and east of the South Island and in Wellington and Wairarapa, and up to 140km/h in exposed parts of the Canterbury High Country, where there is a moderate chance of a red warning.

Orange wind warnings cover a large area, from Fiordland and Southland to Otago, Canterbury High Country, Marlborough and Wellington, with heavy rain warnings for the West Coast, western Southland and the Tararua Range. Strong winds are the main risk on Arthur's Pass and Lewis Pass, and drivers are being told to check NZTA updates. On Saturday slips closed State Highway 6 between Makarora and Haast for several hours. MetService meteorologist Gerard Bellam said: "I wouldn't be travelling myself in those sort of conditions."

Memorial for nearly 2,000 forgotten people

A memorial has been unveiled at Auckland's Waikumete Cemetery for almost 2,000 people whose ashes were moved in 1978, mostly without their families' knowledge, 1News reported. Families had paid for individual vaults in the crematorium between 1920 and 1970. When the ashes were later sealed in underground vaults, the council of the day relied on newspaper notices rather than contacting next of kin.

Surveyors found the grave about 15 metres from where records said it was. A QR code linking to the names will be added and families can order individual plaques. Campaigner Terry Fergusson-Hughes said: "These people were searched for, spoken for and remembered."

Health agencies warn on HIV tests for Pacific travellers

The World Health Organization and UNAIDS have warned Pacific countries against mandatory HIV testing linked to travel, after Nauru introduced a law requiring people travelling from Fiji to be tested, the Fiji Sun and UNAIDS reported. The agencies say forced testing does not work as public health policy and can increase stigma and discourage people from getting tested. Their joint statement said: "People living with HIV do not pose a public health threat simply because they cross borders." The issue matters for Pacific families and workers who travel regularly between the islands, New Zealand and Australia.

Tasmania's fire crews battle the wind

On Tasmania's East Coast, an uncontrolled fire near Triabunna had burnt about 2,125 hectares by Sunday, the ABC reported. Around 70 firefighters from the Tasmania Fire Service, Parks and Wildlife and Sustainable Timber Tasmania were working on it, but winds gusting to around 100km/h disrupted back-burning. A smoke alert covered Triabunna and Maria Island.

On Flinders Island, a fire that has burned since 19 November caused no new property losses, and thermal imaging aircraft are due to arrive on Tuesday. Incident controller Aaron Blizzard urged residents: "Stay informed, please don't be alarmed, but monitor conditions."

Fire truck catches fire inside Melbourne station

A 21-year-old fire truck caught fire inside Clayton fire station in Melbourne's south-east late on Saturday, the ABC reported. Crews put it out in about ten minutes; one firefighter suffered smoke inhalation but did not need hospital treatment. The firefighters' union said the incident showed the state of the fleet. An auditor-general report in October found almost 60% of Fire Rescue Victoria's 184 trucks were more than 15 years old, and the new state government has promised $160 million over four years.

Sources: 1News, 5, 6 and 7 December 2026; UNAIDS Asia-Pacific, 4 December 2026; Fiji Sun, 5 December 2026; ABC News, 6 December 2026 (two reports).

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/community-today-news-roundup-7-december-2026',
    author: 'Downunder Voices Desk',
  },
  {
    slug: 'social-issues-today-news-roundup-7-december-2026',
    publishedAt: '2026-12-06T21:05:00.000Z',
    category: 'social-issues',
    title: `Social issues today, 7 December: Lower Hutt protest over state home sales, Meta removes 750,000 more teen accounts`,
    summary: `Residents in Lower Hutt are protesting against the sale of 29 Kāinga Ora homes while hundreds of local households wait for social housing. Meta has removed another 750,000 accounts belonging to Australians under 16.`,
    body: `Housing, children's safety online and family violence lead today's social issues news on both sides of the Tasman.

Lower Hutt residents protest state home sales

Residents of Fairfield in Lower Hutt have held their second protest in two weeks against Kāinga Ora's plan to sell 29 state homes, 1News reported. They want the sale paused until a new government is formed. There are 339 Lower Hutt households on the social housing waitlist, and Labour leader Chris Hipkins has written to Kāinga Ora asking for the sale to be put on hold.

Kāinga Ora's Wellington regional director, Sarah Wilson, said the sale is part of a national review of older homes that are expensive to maintain, that redeveloping the site did not offer good value, and that every home sold will be replaced with a new one in the region. The Reverend Martin Robinson said: "To sell off prime public land where great houses could be built, it's a tragedy."

Meta removes 750,000 more under-16 accounts

Meta has removed another 750,000 accounts belonging to Australians under 16, taking its total to 1.5 million as the social media minimum age law nears its first anniversary, the ABC reported. More than a million of those were on Instagram.

The eSafety Commissioner opened investigations into Meta, Snapchat, TikTok and YouTube in March, but nine months later no findings or penalties have been announced. Parliament has doubled the maximum fine to $109 million. An eSafety survey found 81% of under-16s were still using at least one restricted platform in March, only slightly down from before the law. Communications Minister Anika Wells said: "We know there are still far too many kids on social media."

Domestic violence programs reaching boys as young as 12

Programs that work with domestic violence offenders in Queensland are now seeing boys as young as 12 who are struggling with hostility towards women, the ABC reported. The Domestic Violence Action Centre in Ipswich and Toowoomba supported more than 9,000 victims last year, and nearly half had experienced non-lethal strangulation. University of Melbourne research cited by the ABC found boys aged 13 to 17 are the group most likely to hold hostile attitudes towards women, yet fewer than 2% of men who use violence against partners take part in behaviour change programs.

The centre's Amie Carrington said: "The prevalence of the use of non-lethal strangulation is increasing year on year."

Health NZ keeps review of troubled GP operator secret

Health New Zealand has refused to release a review of Omnihealth, the operator of about 15 medical practices, including the troubled Tararua Health Group, the Otago Daily Times reported, republishing RNZ. Health NZ and the primary health organisation that commissioned the desktop review withheld it under the Official Information Act, citing confidentiality and commercial sensitivity.

Health NZ took over Dannevirke Community Hospital in October after safety concerns. In Pahīatua the medical centre was sold after seven staff resigned, and another practice lost its last onsite GP in November and now relies on telehealth. For Tararua residents, it means less local access to doctors and few answers about what went wrong.

Sources: 1News, 7 December 2026; ABC News, 6 December 2026; ABC News, 7 December 2026; Otago Daily Times (RNZ), 5 December 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/social-issues-today-news-roundup-7-december-2026',
    author: 'Downunder Voices Desk',
  },
  {
    slug: 'trade-logistics-today-news-roundup-7-december-2026',
    publishedAt: '2026-12-06T21:04:00.000Z',
    category: 'trade-logistics',
    title: `Trade and logistics today, 7 December: US disables tanker in Gulf of Oman, Fonterra admits milk-dumping wording was wrong`,
    summary: `US forces disabled an Angola-flagged tanker trying to get around the blockade of Iranian oil, keeping pressure on fuel and freight costs. Fonterra's chief executive says its application to dispose of up to 22 million litres of milk was poorly worded.`,
    body: `Conflict in the Gulf continues to shape shipping and fuel costs for Australia and New Zealand, while closer to home Fonterra has moved to calm a row over milk disposal and Western Australia has finished the first stage of a major port upgrade.

US disables tanker in the Gulf of Oman

A US military aircraft disabled the Angola-flagged tanker Fogas in the Gulf of Oman on Sunday after warning its crew, Anadolu Agency reported, citing US Central Command. CENTCOM said the vessel had left an Iranian port, ignored directions and repeatedly tried to evade US forces. No injuries to the crew were reported.

Since July, US forces have redirected 166 ships and disabled seven as part of the blockade on Iranian oil, according to CENTCOM. With the Strait of Hormuz effectively shut, Brent crude was about US$91.63 a barrel, the ABC reported on Monday. Both countries import nearly all their refined fuel, so the conflict keeps pressure on petrol, diesel and freight prices.

Fonterra says milk-dumping wording was "not quite right"

Fonterra chief executive Richard Allen has conceded the co-operative got the wording wrong in its application to Canterbury's regional council to dispose of up to 22 million litres of raw milk, 1News reported. The application's technical memo had said surplus milk would require disposal during the peak of the 2027 financial year because of South Island processing limits.

On TVNZ's Q+A, Mr Allen said the consent was intended only as a last resort for floods, storms or major mechanical failures, and that Fonterra would fix the wording. "We just weren't consistent in our language," he said.

Australia and New Zealand back shadow fleet crackdown

Australia and New Zealand were among about 40 countries that signed a statement in Paris on Friday promising a tougher crackdown on Russia's "shadow fleet" of ageing tankers, Al Jazeera reported. The measures include more boarding and inspections in line with international law, sanctions on more vessels, closing loopholes around false flags, and targeting companies that provide flags, insurance and port services. Uninsured, poorly maintained tankers pose a pollution and safety risk for shipping lanes worldwide.

Dampier port upgrade reaches first milestone

Pilbara Ports has finished building the Dampier Bulk Handling Facility, the first of three stages of the Dampier Cargo Wharf projects, Daily Cargo News reported. The Australian and Western Australian governments are jointly funding the work with $494 million, and the Northern Australia Infrastructure Facility committed $160 million to this stage. Perdaman, which is building a urea plant nearby, is the foundation customer and plans to start exporting next year. WA Ports Minister Stephen Dawson called it "a significant milestone for the Port of Dampier". Work has started on the next stage, a link bridge.

Panama Canal cuts ship draught after record dry month

The Panama Canal will reduce the maximum draught at its largest locks from 15.24 metres to 14.94 metres from 27 December, after the driest November on record in its watershed, Splash247 reported. Daily capacity stays at 34 ships, but heavier vessels will need to carry less. Combined with the disruption in the Gulf, it adds to pressure on global shipping costs that flow through to goods arriving in Australian and New Zealand ports.

Sources: Anadolu Agency, 6 December 2026; ABC News, 7 December 2026; 1News, 6 December 2026 and 24 November 2026; Al Jazeera, 4 December 2026; Daily Cargo News, 4 December 2026; Splash247, December 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/trade-logistics-today-news-roundup-7-december-2026',
    author: 'Downunder Voices Desk',
  },
  {
    slug: 'business-cost-of-living-today-news-roundup-7-december-2026',
    publishedAt: '2026-12-06T21:03:00.000Z',
    category: 'small-business',
    title: `Business and cost of living today, 7 December: RBA tipped to hold the cash rate, Wall Street slides on AI sell-off`,
    summary: `Most economists expect the Reserve Bank of Australia to hold the cash rate at 4.85% on Tuesday after five increases this year. Wall Street fell sharply on Friday as AI stocks were sold off and US jobs data disappointed.`,
    body: `Mortgage holders on both sides of the Tasman have a big week ahead, with the Reserve Bank of Australia meeting on Tuesday and the Reserve Bank of New Zealand on Wednesday. Here is the rest of the day's business and cost of living news.

RBA expected to hold after five increases

Thirty-five of 37 experts surveyed by Finder expect the Reserve Bank of Australia to leave the cash rate at 4.85% when it meets on Tuesday. The rate has gone up five times this year and is at its highest level in about 18 years. Headline inflation is 4.9% and unemployment is 4.9%.

Finder estimates a borrower with an average loan of about $735,000 is paying around $540 a month more than in January. Six of the experts expect another rise early next year, while 12 expect at least one cut by June. Economist Saul Eslake described policy as in "restrictive territory".

Wall Street slides on AI sell-off and weak US jobs

US shares fell on Friday, with the S&P 500 down 1.5% and the Nasdaq down 2.4% as investors sold artificial intelligence and chip stocks, the ABC reported. US employers cut 6,000 jobs in November when economists had expected growth, Axios reported, though the US Federal Reserve is still expected to lift interest rates this week. The Australian dollar fell 0.6% to about 65.8 US cents, which can push up the price of imported goods. Gold rose and oil eased.

Fletcher Building keeps housing arm, up to 60 jobs at risk

Fletcher Building says a full sale of its residential and development division is unlikely after bids did not offer appropriate value, according to a statement to the NZX. The division will move to a lower-capital model and sell land over time, and up to 60 roles are affected by a proposed restructure. Consultation with staff is starting. Chair Peter Crowley said: "We won't sell the business for less than fair value."

SkyCity to pay A$21 million to settle Adelaide review

SkyCity has signed a binding agreement with South Australia's consumer affairs minister and gambling regulator to settle all outstanding matters from an independent review of its Adelaide casino, the company told the NZX. It will pay a A$21 million penalty in three instalments and has committed to stronger governance and compliance at the casino.

600 Australians lose $160 million in super

About 600 Australians lost a combined $160 million in retirement savings after the collapse of Australian Fiduciaries, the ABC reported. Many were encouraged by advisers and lead-generation firms to move their super out of regulated funds into self-managed funds, which then invested in three schemes run by the company. ASIC cancelled its licence in July and the Federal Court ordered the schemes wound up in October. Investors may be able to seek up to $150,000 each through the Australian Financial Complaints Authority and the Compensation Scheme of Last Resort. One investor told the ABC: "The emotional toll that this takes on you is immense."

The cost of putting your rubbish out

New Zealand councils spent $820 million on rubbish in 2025, more than double the $330 million spent in 2015, according to Stats NZ figures reported by RNZ and published in the Otago Daily Times. Costs vary widely: some Far North households pay just under $770 a year for a private wheelie bin, while five rubbish bags cost $23 in central Christchurch and just over $21 in Wellington. Local Government New Zealand said a truck can empty hundreds of bins on a compact city route, so costs are higher in spread-out rural areas.

Sources: Finder, 4 December 2026; ABC News, 7 December 2026 (two reports); Axios, 4 December 2026; NZX (Fletcher Building), 6 December 2026; NZX (SkyCity), 7 December 2026; Otago Daily Times (RNZ), 6 December 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/business-cost-of-living-today-news-roundup-7-december-2026',
    author: 'Downunder Voices Desk',
  },
  {
    slug: 'world-today-news-roundup-7-december-2026',
    publishedAt: '2026-12-06T21:02:00.000Z',
    category: 'world',
    title: `World today, 7 December: Eisenkot says he has formed a government to unseat Netanyahu, tunnel fire kills 26 in China`,
    summary: `Israeli opposition leader Gadi Eisenkot says he has formed a government that could end Benjamin Netanyahu's time in power, though it still needs a confidence vote. A truck fire in a tunnel in southern China has killed 26 people.`,
    body: `Israel faces a possible change of government, China is counting the cost of a tunnel disaster, and the leader of the US Senate Democrats has announced his retirement plans. Here are the main world stories.

Eisenkot says he has formed a government

Israeli opposition leader Gadi Eisenkot told President Isaac Herzog late on Sunday, just before a midnight deadline, that he had formed a government, Al Jazeera and the Associated Press reported. The new government still needs to win a confidence vote in the 120-seat Knesset, where 61 votes are a majority.

According to AP, Eisenkot's core partners hold 47 seats, and talks with the ultra-Orthodox United Torah Judaism party were unresolved, so he may need Arab-led parties to abstain for a minority government to survive. Benjamin Netanyahu's bloc won 53 seats at the October election. Netanyahu has called any partnership with Arab-led parties a betrayal. Eisenkot said: "I am working to form the broadest possible government." If he fails, Israel could face another election as early as January.

Tunnel fire in China kills 26

A truck fire in the Jikeng tunnel in Ningde, in China's Fujian province, has killed 26 people, the ABC reported, citing Chinese state media. Most of the victims were passengers on a bus trapped behind the burning truck. A preliminary investigation found the truck's tyres caught fire about 600 metres from the exit; the driver unhooked the cab and drove out, leaving the trailer of plastic goods burning and filling the tunnel with thick smoke. The driver has been detained, and ten people were in hospital.

Schumer to retire in 2028

US Senate Democratic leader Chuck Schumer, 76, will not seek re-election in 2028, Reuters reported. He will become majority leader in January after Democrats won a 56-44 majority in the midterm elections, but some in his party want new leadership. Schumer said: "I wanted to do it on my own terms." US politics matters to Australia and New Zealand through trade, security and the AUKUS partnership.

Death toll in Papua unrest reaches 62

At least 62 people have been killed in unrest in Indonesia's Papua region following protests around an independence anniversary, the ABC reported. Thirty-nine of the deaths were in Wamena. The violence was sparked by false rumours that Papuan students had been killed in Sulawesi, and two people have been arrested for spreading them. President Prabowo Subianto has ordered a full investigation. The region is a close neighbour of Australia and the wider Pacific.

Sources: Al Jazeera, 6 December 2026; ABC News (US)/Associated Press, 6 December 2026; ABC News, 5 December 2026; Reuters via Yahoo News, 6 December 2026; ABC News, 4 December 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/world-today-news-roundup-7-december-2026',
    author: 'Downunder Voices Desk',
  },
  {
    slug: 'new-zealand-today-news-roundup-7-december-2026',
    publishedAt: '2026-12-06T21:01:00.000Z',
    category: 'new-zealand',
    title: `New Zealand today, 7 December: Luxon denies talks are stalling, five ministers leave in caretaker reshuffle`,
    summary: `Christopher Luxon has rejected reports that coalition talks are moving slowly and will take over the finance portfolio as five ministers leave office. The election writ is due back today, and a coal rail blockade on the West Coast has ended with an arrest.`,
    body: `The race to form New Zealand's next government enters a more serious phase this week, as caretaker ministers change and the official election result is formally confirmed. Here are the main national stories.

Luxon rejects reports of slow talks

National leader Christopher Luxon has dismissed reports that coalition negotiations are moving slowly, calling them "utter rubbish and total fabrication", 1News reported. Four parties are in the talks. Luxon said negotiators will work through the harder issues this week with ministers involved, and that he would love to have a deal done by Christmas, although that would be tight.

Luxon and ACT leader David Seymour are due to meet in person in Wellington today, their first sit-down since the final result. Seymour told 1News the parties were "right on the start line", and said NZ First leader Winston Peters had been clear his party would go with the right. Late last week the Opportunity Party said its staff had met National "when National was available", a remark 1News described as a veiled dig.

Luxon takes finance as five ministers depart

Five ministers lose their warrants at the end of Tuesday, 1News and The Spinoff reported. Nicola Willis, Chris Bishop, Paul Goldsmith and Mike Butterick are leaving Parliament because National's large overhang left no list places for them, and Brooke van Velden did not seek re-election. Between them they held 22 portfolios, according to The Spinoff.

Luxon will be acting Finance Minister from Wednesday. Tama Potaka takes housing and Treaty negotiations, Simon Watts takes infrastructure and resource management reform, James Meager takes transport, and Todd McClay takes defence and the security agencies, among other changes. The government said the moves are interim and do not signal who will hold portfolios in the next government, and caretaker rules still apply.

Writ due back, Parliament clock starts

The Electoral Commission expects to return the writ for the general election today, 1News and the Otago Daily Times reported. The return was delayed by National's requests for judicial recounts in Wairarapa and Hamilton East, which confirmed Labour wins in both seats. Kieran McAnulty kept Wairarapa by 71 votes and Georgie Dansey won Hamilton East by 189.

The official result, released by the Electoral Commission on 27 November, gives National 40 seats, Labour 36, the Greens 17, ACT 13, NZ First 12, Opportunity 7 and Te Pāti Māori 5, in a 130-seat Parliament with an overhang of ten. Parliament must meet within six weeks of the writ being returned.

Arrest ends West Coast coal rail blockade

Police have removed a climate protester who spent four days in a tree blocking the rail line that carries coal from the Stockton mine on the West Coast, the Otago Daily Times reported, republishing RNZ. The man, from the group Climate Liberation Aotearoa, was taken into custody on Sunday and was due in court today. Police said the operation put people, including the protester, at risk. The group said: "We do not take this kind of action lightly." Bathurst Resources' plan to mine 20 million tonnes of coal over 25 years on the Denniston and Stockton plateaux was recently accepted into the fast-track consent process.

Jones says mine opponents must accept it

Caretaker Resources Minister Shane Jones says opponents of Santana Minerals' provisionally approved Bendigo-Ophir gold mine near Cromwell need to accept it as necessary, the Otago Daily Times reported. He suggested the next government could review how fast-track panel members are appointed. Opponents say the mine could pollute waterways and harm vineyards and tourism. The approval is still provisional, with a final decision due in January.

Sources: 1News, 6 and 7 December 2026 (three reports); The Spinoff, 7 December 2026; Electoral Commission, 27 November 2026; Otago Daily Times (RNZ), 5, 6 December 2026 (three reports).

Photo: Wellington city, February 2019, by Bengt Nyman via Wikimedia Commons (CC BY 2.0).`,
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Wellington_NZ7_3367.jpg?width=1280',
    author: 'Downunder Voices Desk',
  },
  {
    slug: 'australia-today-news-roundup-7-december-2026',
    publishedAt: '2026-12-06T21:00:00.000Z',
    category: 'australia',
    title: `Australia today, 7 December: Albanese to lead Labor to 2028 election, Australian killed in Pakistan mine attack`,
    summary: `Anthony Albanese says he will lead Labor to the next federal election, expected in 2028, after a difficult year. An Australian army veteran was among the hostages killed in an attack on a mine in Pakistan.`,
    body: `Federal politics, a death overseas and two tragedies on the coast lead today's Australian news.

Albanese says he will lead Labor into 2028

Prime Minister Anthony Albanese has said he will lead Labor to the next federal election, which he expects to be held in May 2028, and ruled out an early poll next year, the ABC reported. Speaking on Insiders, he described his government as "good" but not "perfect" and flagged a cabinet reshuffle next year because of likely retirements. He said Labor had taken lessons from its heavy defeat in the Victorian election.

It has been a hard year for the government, with an inflation surge and five interest rate rises. Treasurer Jim Chalmers will release the mid-year budget update on Friday, and the ABC reported it will include more than 100 savings measures and little new cost of living relief. The federal government may also claw back some of its funding for Melbourne's Suburban Rail Loop after the new Victorian government paused the project.

One Nation wants a free speech referendum

One Nation has proposed a referendum to write protection for free speech into the Constitution, the ABC reported. Barnaby Joyce defended the idea, saying of online content laws: "This concerns people because it closes down the public square." He was also questioned about One Nation barring some journalists from its press conferences. Social Services Minister Tanya Plibersek called the plan a "complete distraction" and questioned spending about half a billion dollars on a referendum.

Australian veteran killed in Pakistan mine attack

An Australian army veteran, Shane Hudson, was among hostages killed after militants attacked the Reko Diq copper and gold mine in Pakistan's Balochistan province, where he worked as security manager, the ABC reported. The Balochistan Liberation Front claimed the attack, which began late on Friday and led to a siege lasting about a day. Prime Minister Anthony Albanese said: "Australia unequivocally condemns this terrorist attack."

A spokesman for Pakistan's prime minister said his government was "profoundly sad and sorry" and promised a full investigation and a review of security at the mine. The Australian government is helping other Australians caught up in the attack and advises against all travel to the province.

Two dead after charter boat capsizes off Barwon Heads

Two people have died after a charter boat carrying eight people capsized off Thirteenth Beach at Barwon Heads, on Victoria's Bellarine Peninsula, on Sunday morning, the ABC reported. One person was rescued by a member of the public on a jet ski and five others by police. Six people were taken to hospital in Geelong in a stable condition. Victoria Police's marine investigation unit is investigating and will prepare a report for the coroner.

Surfer killed in suspected shark attack at Narooma

A man in his 20s has died in a suspected shark attack at Handkerchief Beach near Narooma on the NSW south coast, the ABC reported. Friends saw the attack from the beach early on Sunday. Scientists believe a white shark of about three metres was responsible. Beaches from Dalmeny to Bermagui were closed. Acting Inspector Clinton Oxenbridge said: "Our thoughts are with the family, friends and everyone affected by this tragic incident."

Sources: ABC News, 6 December 2026 (four reports); ABC News, 7 December 2026 (two reports).

Photo: Parliament House and Old Parliament House, Canberra, by Dietmar Rabich via Wikimedia Commons (CC BY-SA 4.0).`,
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Canberra_%28AU%29%2C_Parliament_House_and_Old_Parliament_House_--_2019_--_1767.jpg?width=1280',
    author: 'Downunder Voices Desk',
  },
  {
    slug: 'bendigo-ophir-gold-mine-fast-track-otago-water-treaty-fix-the-law-2026',
    publishedAt: '2026-12-05T21:30:00.000Z',
    category: 'editorial-view',
    title: `Opinion: Fast-track has said yes to a giant Otago gold mine. The law that got it there needs fixing`,
    summary: `A fast-track panel has given draft approval to Santana Minerals' Bendigo-Ophir gold mine near Cromwell. The jobs case is real, but local people, Ngāi Tahu rūnanga and the environment deserve a fairer process than the one this law offers.`,
    body: `Central Otago is about to become the test case for how New Zealand weighs a quick economic win against water, landscape and promises made under Treaty settlements. On the evidence so far, the fast-track law is weighing them badly.

An expert panel set up under the fast-track consenting regime has given draft approval to Santana Minerals' Bendigo-Ophir gold mine near Cromwell, 1News and the Otago Daily Times reported on 5 December. The panel backed the main application by five votes to two, under strict conditions, while turning down two smaller exploration and access requests in a 526-page draft decision. The draft is now open for comment, and a final decision is expected on 20 January, according to the ODT.

The caretaker Resources Minister, Shane Jones, called it a "Goldzilla" moment, 1News reported. That tells you a lot about how the outgoing coalition sees this project: as a trophy. It should be seen as what it is, a huge and permanent change to a much-loved landscape, decided through a process built to say yes.

The jobs case deserves a fair hearing

Let us start with what supporters get right. The company estimates the mine would add $5.8 billion to GDP and support 814 jobs, the ODT reported. In a slow economy, with household budgets stretched and regional towns needing work, those numbers matter. Nobody on the centre-left should pretend that good, well-paid jobs in the regions are unimportant. They are exactly what a fair economy needs.

But those figures are the company's own estimates. They have not been tested in the way a full, open hearing would test them. And a fair economy is one where the costs are counted as carefully as the benefits.

What locals and mana whenua are saying

The costs here are not small. Local group Sustainable Tarras says the environmental harm is well documented, and the ODT reported that it is weighing its options, including legal action. Opponents have raised the risks of a large tailings dam, the effects on waterways, and possible harm to the district's vineyards and tourism, 1News reported.

Then there is the Treaty. Kā Rūnaka, a group of four Ngāi Tahu rūnanga, opposes the mine and says a lack of consultation breached the requirements of the Ngāi Tahu Treaty settlement, according to the ODT. That is a serious claim. Treaty settlements were hard-won, full and final agreements between the Crown and iwi, negotiated over decades. If a fast-track process can move ahead while mana whenua say their settlement rights have not been honoured, every settlement in the country is weaker for it.

A two-vote dissent on the expert panel is also worth noticing. This was not a unanimous view that the mine stacks up. It was a split decision on a project that will reshape the land for generations.

A law built for speed, not trust

The Fast-track Approvals Act was passed in December 2024 by the National, ACT and NZ First coalition. Labour, the Greens and Te Pāti Māori voted against it. The law was sold as a way to cut red tape for nationally significant projects. In practice it narrows the voices that are heard, shortens the time to hear them, and tilts the scales towards development from the start.

The problem is not that big projects should never be approved. Some should. The problem is that a good decision on a project like this needs time, full evidence and the confidence of the community that has to live with it. A process that leaves local residents talking about court action, and iwi talking about breaches of their settlement, has not built that confidence. Projects that are rushed through on a narrow process are more likely to end up in long legal fights, which is the very delay the law was meant to avoid.

The Greens have called on the next government to scrap fast-track and revoke consents issued under it, and Green co-leader Chlöe Swarbrick has opposed this mine. That is a clear and honest position. At the very least, any new government should reform the law so that:

Treaty settlement obligations are checked and met before a panel can approve a project, not argued about afterwards.

Local communities get a proper chance to test the developer's economic claims, with independent advice paid for by the applicant.

Long-term risks such as tailings dams carry bonds large enough to cover clean-up if a company fails or walks away.

Environmental bottom lines for water and biodiversity cannot be traded away for a headline jobs number.

These are not radical ideas. They are the kind of safeguards that make good projects stronger and bad ones easier to spot.

What a better economic plan looks like

There is a bigger question here too. Labour, the Greens and The Opportunity Party all argue, in different ways, that New Zealand's long-term prosperity depends on a high-value, low-emissions economy that protects the land and water our exports and tourism rely on. Central Otago's wine, food and visitor industries are part of that story. They depend on clean water and a landscape people want to visit.

A short burst of mining activity, however profitable, should not be allowed to put those long-term industries at risk without a full and fair test. If the mine can show it is safe, fair to mana whenua and good for the region, it will survive a tougher process. If it cannot, the country is better off finding out now.

The other side

Supporters of the mine and of fast-track, including the caretaker minister, say the process was thorough, that the expert panel attached strict conditions, and that the mine would bring hundreds of jobs and billions of dollars of activity to the region at a time when the economy needs it. They argue that New Zealand has made it too hard to build anything, that overseas investors watch these decisions closely, and that delays in consenting have cost the country dearly. They also point out that two of the company's requests were declined, which they say shows the panel did not simply rubber-stamp the application.

Those arguments deserve to be heard. But speed is not the same as good judgement.

What happens next

The draft decision is open for comment until the final ruling in January. Anyone with a stake in Central Otago, from orchardists and winemakers to rūnanga and residents, should use that window. And whoever forms the next government should commit, clearly and early, to a consenting law that is fast where it can be and fair where it must be. Otago's water and the Crown's Treaty promises should not be the price of a headline.

Sources: 1News, "Jones hails provisional mine approval as 'Goldzilla' moment for NZ", 5 December 2026; Otago Daily Times, "Santana granted approval, with conditions, for Bendigo-Ophir gold mine", 5 December 2026; New Zealand Parliament, Fast-track Approvals Act 2024 (third reading, December 2024).

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/bendigo-ophir-gold-mine-fast-track-otago-water-treaty-fix-the-law-2026',
    author: 'Downunder Voices Opinion',
  },
  {
    slug: 'nz-tenth-covid-wave-booster-push-before-christmas-2026',
    publishedAt: '2026-12-05T21:25:00.000Z',
    category: 'editorial-view',
    title: `Opinion: A tenth Covid wave is building. A booster push before Christmas would protect those most at risk`,
    summary: `Wastewater shows Covid at its highest level since April, driven by the PJ.2.1 variant. A caretaker period is no excuse for a quiet summer: older people, Māori and Pacific families need a clear booster campaign now.`,
    body: `Most New Zealanders have stopped thinking about Covid-19. The virus has not stopped thinking about us.

University of Otago public health professor Michael Baker told RNZ, in a report republished by the Otago Daily Times on 4 December, that New Zealand may be entering its tenth wave, driven by a variant called PJ.2.1. It now makes up about 30 per cent of the strains found in wastewater, and overall Covid levels are the highest since early April. Baker said the variant has a "growth advantage" over other sub-variants. Stuff reported on 5 December that wastewater levels are climbing sharply across the country.

What the numbers mean

There is no sign that PJ.2.1 causes more severe illness, according to the report. But a variant that spreads more easily still means more people in hospital, more deaths and more long Covid, simply because more people catch it. Hospital admissions usually follow wastewater trends by about two weeks, and the wave could peak in January.

That timing could hardly be worse. Christmas brings families together, older relatives included. January is when GP clinics are short-staffed, many people are on leave and hospitals are already running hot. A wave that peaks then will land on a health system with the least slack of the year.

Who is most at risk

Baker urged people to get boosted before Christmas, especially those aged 65 and over, Māori and Pacific people aged 50 and over, and people with weakened immune systems. Those groups were named for a reason. Through every wave of this pandemic, Māori and Pacific communities have carried a heavier burden of serious illness, often because of higher rates of other health conditions and poorer access to primary care.

Equity is not a slogan here. It is the difference between a family Christmas and a hospital bed.

Don't let caretaker mode mean no plan

New Zealand is in a caretaker period while coalition talks drag on. Caretaker conventions sensibly limit big new policy decisions. They do not stop Health New Zealand from running a clear, well-funded public campaign using the vaccines it already has.

Labour, the Greens and The Opportunity Party have long argued for a public health system that prevents illness rather than just treating it, and for primary care that reaches people where they are. A practical summer plan would include:

A national reminder campaign before Christmas, in te reo Māori, Pacific languages and English, telling eligible people they can get a booster now.

Funding for Māori and Pacific health providers to run pop-up clinics at marae, churches and community events over the holidays.

Clear advice for employers to let sick workers stay home, so the wave does not spread through workplaces and shops.

Regular public updates from the wastewater data, so families can make their own choices about visiting older relatives.

None of this needs new law. It needs leadership, and a decision that preventing illness is worth a modest amount of money now.

The other side

Some argue that New Zealand has moved on from Covid, that the population now has broad immunity from vaccination and past infection, and that public health campaigns should be kept for genuine emergencies. They also say a caretaker administration should avoid new spending, and that people are capable of deciding for themselves whether to get a booster. There is no evidence so far that this variant is more severe.

Those points are fair. But a reminder campaign is not a lockdown, and asking eligible people to get a free booster is not an emergency measure. It is ordinary public health.

The bottom line

A quiet, cheap campaign now could keep thousands of older New Zealanders, and many Māori and Pacific families, out of hospital in January. Whatever government emerges from the talks, it should not inherit a summer wave that could have been softened. The time to act is before Christmas, not after the peak.

Sources: Otago Daily Times (RNZ), "'More infectious' wave of Covid on way, Otago public health expert warns", 4 December 2026; Stuff, "Yes, a lot of people are getting sick right now and yes, there's a lot of Covid out there", 5 December 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/nz-tenth-covid-wave-booster-push-before-christmas-2026',
    author: 'Downunder Voices Opinion',
  },
  {
    slug: 'tasmania-bed-block-worst-in-australia-public-aged-care-beds-2026',
    publishedAt: '2026-12-05T21:20:00.000Z',
    category: 'editorial-view',
    title: `Opinion: Tasmania's bed block is the worst in Australia. Stop passing the buck and build public aged care beds`,
    summary: `A McKell Institute report finds Tasmania's hospital bed block is the worst in the country, with up to 200 beds that could be freed. Hobart and Canberra should stop blaming each other and act on its practical fixes.`,
    body: `Imagine being well enough to leave hospital, but having nowhere safe to go. Now imagine you are the person waiting in an emergency department corridor for the bed that older patient cannot leave. In Tasmania, both of those people are living the same problem, and it is worse there than anywhere else in Australia.

That is the finding of a report by the McKell Institute, a Labor-aligned think tank, ABC News reported on 4 December. Bed block, where patients ready for discharge cannot leave because there is nowhere suitable for them to go, is worse in Tasmania than in any other state or territory.

The scale of the problem

The report's author, Marcus Atkinson, estimated that relatively low-cost changes could free up 150 to 200 hospital beds. He compared that to the size of the North West Regional Hospital. In other words, Tasmania could gain the equivalent of a whole regional hospital without building one.

The state did add 413 public hospital beds in the decade from 2014, the report found, but that has not kept up with admissions. The Tasmanian government told the ABC that 125 patients were bed-blocked on Monday, and that about 150 people were waiting for aged care places.

Those are not abstract numbers. Every blocked bed is an older Tasmanian stuck in a ward that is not designed for them, losing strength and independence by the day, while ambulances wait outside and elective surgery lists grow longer.

Practical fixes, not just more blame

The report makes 25 recommendations. Among them: publicly run aged care homes with about 100 beds in total, more sub-acute facilities for patients who are not quite ready to go home, and expanded regional hospitals that combine aged care and sub-acute care.

The idea of public aged care deserves particular attention. Where the market does not provide enough places, the public sector should. A modest network of publicly run beds, built where the need is greatest, would give hospitals somewhere to send patients and give families confidence about where their parents will be cared for.

The state government's response has been to point at Canberra. Health Minister Nick Duigan said the state would consider the ideas, but added: "We need the Commonwealth to be taking its responsibility seriously." Aged care is indeed mainly a federal responsibility. But patients do not care which level of government signs the cheque. They care that the bed exists.

A job for both governments

This is a chance for the Albanese government and the Tasmanian government to show that federation can work. The Commonwealth funds aged care, and the state runs the hospitals that pay the price when aged care falls short. A joint deal, with federal money for aged care places and state land and staff for public homes and step-down beds, would serve both.

Federal Labor should treat Tasmania's bed block as a test of whether those reforms reach the places that need them most. The state, for its part, should start on the recommendations it controls, such as sub-acute care, rather than waiting for Canberra.

The other side

The Tasmanian government says it will consider the report's ideas, and that the shortage of aged care places is a federal responsibility, according to the ABC. It is also fair to note that the McKell Institute is aligned with Labor, and that its recommendations would cost money that has to be weighed against other health priorities. The report's costings deserve scrutiny.

But the core finding is not in dispute: too many Tasmanians are stuck in hospital beds they no longer need, and the cost falls on everyone waiting behind them.

The bottom line

Tasmania does not need another round of finger-pointing between Hobart and Canberra. It needs the beds. The report offers a practical path to free up the equivalent of a regional hospital. Both governments should sit down, agree who pays for what, and start building.

Sources: ABC News, "Bed block in Tasmanian hospitals worst in Australia, report finds", 4 December 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/tasmania-bed-block-worst-in-australia-public-aged-care-beds-2026',
    author: 'Downunder Voices Opinion',
  },
  {
    slug: 'sport-today-news-roundup-6-december-2026',
    publishedAt: '2026-12-05T21:07:00.000Z',
    category: 'sports',
    title: `Sport today, 6 December: Sixers win WBBL final by one wicket, Piastri starts fifth in Abu Dhabi`,
    summary: `Sydney Sixers beat Perth Scorchers by one wicket with a ball to spare to win a record third WBBL title. Oscar Piastri qualified fifth for the Abu Dhabi Grand Prix, and Marc Leishman and Elvis Smylie trail Joaquin Niemann by four shots going into the last round of the Australian Open.`,
    body: `A last-over finish in the WBBL final, the season-ending Formula 1 grid in Abu Dhabi and a tense build-up to the trans-Tasman Test series lead today's sport.

Sixers win WBBL final with one ball to spare

Sydney Sixers beat Perth Scorchers by one wicket with one ball remaining in the Women's Big Bash League final at North Sydney Oval on Saturday night, the ABC reported. It is the Sixers' third WBBL title and their first since 2018, making them the first team to win three.

Captain Ash Gardner, named player of the final and player of the tournament, took three for 15 as Perth were held to nine for 123, then top-scored with 40 from 34 balls, according to the ABC. Her dismissal sparked a collapse, and the Sixers needed seven from the last over with two wickets in hand. After Courtney Sippel was run out, Lauren Cheatle and Frankie Nicklin scrambled the winning run. "It's hard to put into words," Cheatle said, the ABC reported. It was Perth's second straight final defeat.

Hadjar on pole, Piastri fifth for season finale

Red Bull's Isack Hadjar took his first Formula 1 pole position for the Abu Dhabi Grand Prix, ahead of the Mercedes pair Kimi Antonelli and George Russell, Formula1.com and The Race reported on 5 December. Oscar Piastri qualified fifth, 0.266 seconds off pole, with Lando Norris seventh and New Zealand's Liam Lawson tenth for Racing Bulls.

"We didn't quite have the pace," Piastri said, according to McLaren, which is fighting Red Bull for third in the constructors' championship. Team principal Andrea Stella noted that points are only handed out on race day, McLaren reported. The race, the last of the season, is on Sunday evening Abu Dhabi time.

Niemann four clear at the Australian Open

Chile's Joaquin Niemann leads the Australian Open at Kingston Heath by four shots at 13 under par going into Sunday's final round, ESPN reported on 5 December. Australians Elvis Smylie and Marc Leishman share second at nine under, with Min Woo Lee in a tie for sixth at seven under. Rory McIlroy shot 69 to sit at four under, nine shots back, and said "it could have been lower".

Bancroft still in the Test frame, says McDonald

Australian coach Andrew McDonald said Cameron Bancroft remains a contender for selection, the ABC reported on 5 December. Selectors are deciding this week which reserve batter to add to the squad for the first of four Tests against New Zealand, starting in Perth on Wednesday 9 December. Bancroft, who made a Sheffield Shield century for Western Australia on Friday, is third on this season's Shield run list behind Jake Weatherald and Sam Konstas.

The ABC noted that Bancroft has publicly said the 2018 Test bowling group knew about the sandpaper ball-tampering plan, which the bowlers, including captain Pat Cummins, have repeatedly denied. McDonald said "everything that's happening outside of what we do doesn't factor in", according to the ABC.

Lyon five-for as WA lead NSW

At the SCG, Nathan Lyon took five for 153, his first five-wicket haul since October 2024, but Western Australia made 451 in reply to New South Wales' 405, cricket.com.au reported. Kieran Elliott then took three for 15, including Konstas bowled for five, as NSW slumped to four for 64 at stumps on day three. Debutant Will Malajczuk made 50 for WA. Lyon was left out of the Test squad for the New Zealand series.

Black Caps chase first Test win over Australia since 2011

New Zealand have not beaten Australia in a Test since 2011, a run of five series and 11 matches, Stuff reported on 6 December ahead of the series opener. Fast bowler Will O'Rourke is back from injury, and Stuff reported that he is looking forward to a "bloody exciting" first Test at Optus Stadium. Both sides will be watching how much bounce the Perth pitch offers.

Silver Ferns take netball's top ranking

New Zealand have replaced Australia at the top of the netball world rankings by just 0.75 rating points, ending the Diamonds' 13-year run at number one, the ABC reported on 6 December. The Silver Ferns won the Constellation Cup 3-1 and went unbeaten to take Commonwealth Games gold in Glasgow, beating Jamaica 56-48 in the final. The draw for the 2027 Netball World Cup in Sydney, which starts on 25 August, is due on Monday.

Sources: ABC News, "Sydney Sixers beat Perth Scorchers by one wicket in WBBL final", 5 December 2026; Formula1.com, "Hadjar storms to maiden pole position in Abu Dhabi from Antonelli and Russell", 5 December 2026; The Race, "Hadjar takes commanding first F1 pole in Abu Dhabi GP qualifying", 5 December 2026; McLaren, "2026 Abu Dhabi Grand Prix - Qualifying Report", 5 December 2026; ESPN, "2026 Australian Open: McIlroy's title hopes fade as Niemann takes control at Kingston Heath", 5 December 2026; ABC News, "Cameron Bancroft not ruled out of Test selection, coach Andrew McDonald says", 5 December 2026; cricket.com.au, "WA lead NSW despite Lyon's drought-breaking haul", 5 December 2026; Stuff, "The burning questions as the Black Caps seek an end to their winless run against Australia", 6 December 2026; Stuff, "Towering Black Caps seamer Will O'Rourke primed for 'bloody exciting' first test against Australia in Perth", 2 December 2026; ABC News, "Australia loses number one netball ranking ahead of home World Cup", 6 December 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/sport-today-news-roundup-6-december-2026',
    author: 'Downunder Voices Desk',
  },
  {
    slug: 'community-today-news-roundup-6-december-2026',
    publishedAt: '2026-12-05T21:06:00.000Z',
    category: 'community',
    title: `Community today, 6 December: Extreme fire danger as heat peaks in the south, NZ split between heat and gales`,
    summary: `Sunday brings extreme fire danger to parts of South Australia and western Victoria before a cool change, after a bushfire threatened homes in Perth's south. In New Zealand, the east swelters while the west faces heavy rain, gales and road closures.`,
    body: `The peak of Australia's early-summer heat, a bushfire on Perth's southern fringe, a weekend of extremes in New Zealand and two Canterbury stories about water lead today's community news.

Extreme fire danger as heat spreads south

Sunday is expected to bring temperatures above 40C to parts of inland NSW, Queensland, Victoria, South Australia and Western Australia, ABC News reported on 6 December. Bureau of Meteorology forecaster Angus Hines called it a "baking day" as the heat moves south. Oodnadatta and Marree in SA's far north both passed 44C on Saturday. Fire weather warnings and extreme fire danger ratings cover large parts of South Australia and Victoria's Mallee and Wimmera districts, where spring rain has left heavy grass and crop growth.

A cool change is due to cross SA on Sunday afternoon and reach Victoria on Sunday night, bringing a much cooler Monday to Victoria and southern NSW, the ABC said. Heat is expected to persist next week in inland Queensland, much of the Northern Territory and interior WA. In SA, four teenage boys were fined for allegedly lighting a campfire at Mount Crawford, and the Riverland Regatta has changed its program, with heat restrictions for under-16s. People in fire-prone areas should check local warnings and their bushfire plans today.

Bushfire threatens homes in Perth's south

An emergency warning was issued on Friday afternoon for Bertram and The Spectacles in the City of Kwinana, with residents told to leave if it was safe, ABC News reported on 4 December. The fire, about 20 hectares in thick bushland, started just after 2pm on a 38C day and was burning towards homes, the train line and the Kwinana Freeway. Sections of the freeway and Thomas Road were closed, and Mandurah Line trains were replaced by buses between Cockburn Central and Rockingham.

The incident controller said the aim was to stop the fire at the freeway, and crews were expected to work through the night, the ABC reported. The fire is a reminder that bushfire risk is not limited to the bush: suburbs on the city fringe face it too.

Heat in the east, gales and slips in the west of New Zealand

A hot, humid northwesterly flow brought temperatures of up to 32C to the eastern North Island and 30C to Christchurch on Saturday, 1News reported on 5 December, with Napier under its second heat alert in two days. On the other side of the ranges, MetService issued an orange heavy rain warning for the Tararua Range and an orange strong wind warning for Wairarapa and Tararua District. State Highway 6 between Makarora and Haast was closed after multiple slips. MetService said another active front was expected on Monday.

Dry conditions also kept firefighters busy. Fire and Emergency crews from Sumner and Woolston put out a vegetation fire about 100 metres long above Peacocks Gallop near Sumner in Christchurch on Saturday, Newstalk ZB reported, and continued to monitor the awkward terrain. Stuff said the cliff-top fire prompted multiple calls to emergency services, and the blaze was reported as suspicious.

Concern as Canterbury consents 108,000 more cows

More than 108,000 extra dairy cows were consented in Canterbury between January 2025 and October 2026, an 11 per cent rise on the region's herd, RNZ reported in a story carried by 1News on 5 December. About 80 per cent are in Ashburton and Selwyn, districts with high nitrate levels in groundwater, and only 16 per cent are being milked so far. The change follows the end of a de facto freeze on dairy conversions in January 2025.

Green MP Lan Pham called the figures "staggering", while DairyNZ said not every consent would be used. The issue matters to rural households because Environment Canterbury's own monitoring found nitrate levels worsening at 59 per cent of sites, with 10 per cent breaching the drinking water standard.

Akaroa residents take wastewater fight to court

A Banks Peninsula group, the Children's Bay Protection Society, has raised more than $50,000 for a High Court judicial review of Christchurch City Council's $164.3 million Akaroa wastewater scheme, the Otago Daily Times reported on 5 December. The scheme was approved in 2020 at an expected $63 million. Society chair Bruce McLean said: "The costs just keep increasing." The council will defend the case, and a preliminary hearing is expected before Christmas. The outcome could affect how much ratepayers pay and how treated wastewater is disposed of around Akaroa Harbour.

Sources: ABC News, "Hot weather to cause 'baking' conditions, raise fire danger in parts of Australia", 6 December 2026; ABC News, "Residents in Kwinana urged to leave now as bushfire emergency issued", 4 December 2026; 1News, "Temperatures soar for some parts of NZ as rain warnings issued for others", 5 December 2026; Newstalk ZB via NZCity, "Christchurch fire fighters are monitoring hotspots at a suspicious clifftop blaze, near Sumner", 5 December 2026; Stuff, "Firefighters battling cliff top fire in Christchurch", 5 December 2026; RNZ via 1News, "'Staggering': Concern as Canterbury consents 108,000 more cows", 5 December 2026; Otago Daily Times, "Residents raise $50k for legal challenge over multi-million dollar wastewater scheme", 5 December 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/community-today-news-roundup-6-december-2026',
    author: 'Downunder Voices Desk',
  },
  {
    slug: 'social-issues-today-news-roundup-6-december-2026',
    publishedAt: '2026-12-05T21:05:00.000Z',
    category: 'social-issues',
    title: `Social issues today, 6 December: NZ heads into new Covid wave, Tasmania's hospital bed block worst in nation`,
    summary: `A new Covid-19 variant is driving New Zealand towards a tenth wave, and a report finds Tasmania's hospital bed block is the worst in Australia. A Queensland magistrate has ordered the release of an intellectually disabled teenager, and sport costs are keeping some Kiwi children inactive.`,
    body: `A rising Covid-19 wave in New Zealand, a report on blocked hospital beds in Tasmania, a court ruling on a teenager with an intellectual disability in Queensland and new figures on the cost of children's sport lead today's social issues news.

New Zealand on course for a tenth Covid wave

New Zealand may be entering its tenth wave of Covid-19, driven by a variant called PJ.2.1, University of Otago public health professor Michael Baker told RNZ in a report republished by the Otago Daily Times on 4 December. The variant now makes up about 30 per cent of strains found in wastewater, and overall Covid levels are the highest since early April. Baker said the variant has a "growth advantage" over other sub-variants. It was first identified in Canada in May and has been in New Zealand since September.

There is no sign that PJ.2.1 causes more severe illness, but because it spreads more easily it could still lead to more hospital admissions, deaths and long Covid, according to the report. Admissions usually follow wastewater trends by about two weeks, and the wave could peak in January. Baker urged boosters before Christmas, especially for people aged 65 and over, Māori and Pacific people aged 50 and over, and people with weakened immune systems. Stuff reported on 5 December that wastewater levels are climbing sharply across the country.

Tasmania's hospital bed block worst in Australia

Bed block, where patients who are well enough to leave hospital cannot be discharged because there is nowhere suitable for them to go, is worse in Tasmania than anywhere else in Australia, according to a report by the Labor-aligned McKell Institute, ABC News reported on 4 December. Author Marcus Atkinson estimated that lower-cost changes could free up 150 to 200 beds, which he compared to the size of the North West Regional Hospital. Tasmania added 413 public hospital beds in the decade from 2014, but that has not kept up with admissions, the report found.

Its 25 recommendations include publicly run aged care homes with about 100 beds in total, more sub-acute facilities for patients not ready to go home, and expanded regional hospitals that combine aged care and sub-acute care. The government said 125 patients were bed-blocked on Monday and about 150 were waiting for aged care places, which it says are a federal responsibility. Health Minister Nick Duigan said the state would consider the ideas. "We need the Commonwealth to be taking its responsibility seriously," he told the ABC.

Magistrate orders release of intellectually disabled teen

A Queensland magistrate has ordered the release of a 16-year-old boy with a significant intellectual disability and foetal alcohol spectrum disorder, ABC News reported on 4 December. In a written judgment, Magistrate Eoin Mac Giolla Ri of the Beenleigh Children's Court said jailing him as a deterrent would be "pointless and cruel", because the evidence showed he could not be deterred by prison in the way others might be. The boy, who has spent more than 700 days in custody over three years, is due to be released on a supervised order on 7 December so that care arrangements can be in place before Christmas.

A Queensland government response said it is delivering early intervention and rehabilitation programs and blamed the previous Labor government for not putting suitable services in place, according to the ABC. It said it is also planning a secure care facility for young people with mental health needs.

Sport costs keeping Kiwi kids inactive

Cost is part of the reason many New Zealand children are not getting enough exercise, 1News reported on 5 December, citing the Active NZ survey for 2025/26. It found 42 per cent of children aged 5 to 11 and 46 per cent of those aged 12 to 17 do not meet the recommended 420 minutes of activity a week. The share of young people who want to be more active but say their families cannot afford it has risen to 23 per cent, nearly double the 2022 figure.

Sport New Zealand's Roger Wood told 1News that club fees are only about 10 per cent of the real cost of sport for young people, and that some funding is needed to support families in hardship. New Zealand Football plans to drop junior and youth registration fees from next year, and cricket groups have donated 35,000 items of equipment to schools, 1News reported.

Sources: Otago Daily Times (RNZ), "'More infectious' wave of Covid on way, Otago public health expert warns", 4 December 2026; Stuff, "Yes, a lot of people are getting sick right now and yes, there's a lot of Covid out there", 5 December 2026; ABC News, "Bed block in Tasmanian hospitals worst in Australia, report finds", 4 December 2026; ABC News, "Imprisonment of intellectually disabled teen labelled 'pointless and cruel'", 4 December 2026; 1News, "Sports costs partly to blame for inactivity among Kiwi children", 5 December 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/social-issues-today-news-roundup-6-december-2026',
    author: 'Downunder Voices Desk',
  },
  {
    slug: 'trade-logistics-today-news-roundup-6-december-2026',
    publishedAt: '2026-12-05T21:04:00.000Z',
    category: 'trade-logistics',
    title: `Trade and logistics today, 6 December: Iran says five more tankers ablaze, China opens door to seven Australian beef plants`,
    summary: `Iran's Revolutionary Guards say five tankers caught fire in the Strait of Hormuz, and another ship was hit off the UAE. China has listed seven Australian beef plants for the first time, weeks before a new quota year begins.`,
    body: `Fresh claims of burning tankers near Hormuz, Qatar counting the cost of the shipping disruption, a weekly fall in oil prices, new China access for Australian beef, shifting freight routes and the stink bug season lead today's trade and logistics news.

Iran says five more tankers ablaze

Iran's Revolutionary Guards said on Saturday that five tankers had caught fire after explosions in the Strait of Hormuz, AFP reported via Arab News. The Guards said the ships were carrying crude on what they called an unauthorised southern route and were hit while transferring cargo to supertankers in the eastern part of the waterway. The ships were not named and the claim was not independently confirmed.

Separately, the UK Maritime Trade Operations agency said a vessel was hit by an "unknown projectile" early on Saturday in the Gulf of Oman, according to AFP. The fire was put out and the crew were safe. A security firm said it was an India-flagged ship anchored east of Fujairah in the UAE, a port that lets cargo bypass Hormuz, where another tanker was attacked on Friday, AFP reported. Middle East Eye, citing Iran's IRNA agency, reported that the Guards have warned shipowners that oil exports from the region will stay suspended while the US naval blockade of Iranian ports continues.

Qatar counts the cost

Qatar's energy minister used the Doha Forum on Saturday to call for a ceasefire in the Strait of Hormuz and a ban on attacks on energy infrastructure, International Business Times reported. Euronews reported that he said the disruption had cost Qatar "billions and billions" of dollars. Qatar competes with Australia as one of the world's biggest exporters of liquefied natural gas, so its output problems affect gas prices across Asia, where both countries sell.

Oil eases over the week

Brent crude ended the week at about US$92.79 a barrel, down 3.25 per cent for the week, while iron ore rose 2.1 per cent to about US$92.58 a tonne, according to FNArena's market figures for 5 December. HDFC Sky reported that a larger-than-expected 3.3 million barrel rise in US crude stocks and forecasts of a global supply surplus outweighed the tanker attacks. Brent is still about 52 per cent higher than at the start of the year, FNArena reported, which continues to weigh on fuel and freight costs in both countries.

Seven Australian beef plants gain China access

China's customs agency has listed seven Australian beef processing plants for export for the first time, Beef Central reported on 3 December. They are HW Greenham at Tongala, Kilcoy Global Foods near Kyneton, Midfield at Warrnambool, MC Herd near Corio and GBP Australia near Poowong in Victoria, Australian Meat Group at Cootamundra in New South Wales, and JBS at Rockhampton in Queensland. Two of the plants are approved for frozen beef only.

The timing matters because Australia's 2026 China beef quota of 206,000 tonnes was used up in mid-June, leaving exporters facing a 55 per cent tariff for the rest of the year, according to Beef Central. A new quota year starts on 1 January, and an analyst told the publication that competition for that tonnage is likely to be tighter early in 2027.

Freight routes shift as fuel surcharges rise

Maersk and Hapag-Lloyd moved their AE2 Asia-Europe service back through the Suez Canal from 4 December, gCaptain reported in November, with more services to follow. New Zealand freight forwarder Oceanbridge said in its 2 December update that some New Zealand services are also returning to Suez, cutting transit times by 10 to 14 days, but that carriers are applying emergency fuel surcharges because of higher oil prices. It said space on trans-Tasman sailings from Sydney and Melbourne remained tight. Fracht Australia said in its December update that Maersk had reported higher fuel costs because of the Hormuz disruption.

Stink bug season rules in force

Importers face tighter brown marmorated stink bug rules this summer. Fracht Australia said Australia's measures apply to target goods shipped between 1 September 2026 and 30 April 2027, with changes including a new approved onshore treatment and stricter handling of breakbulk cargo. In New Zealand, a NZ Biosecurity Academy summary of MPI's December border newsletter said the stink bug season was under way and noted a recent giant African snail detection on returning empty containers. The pest can damage fruit and vegetable crops, so a breach at the border is a serious risk for growers in both countries.

Sources: AFP via Arab News, "Iran's Guards say five tankers catch fire in Hormuz Strait", 5 December 2026; Middle East Eye, "Tanker carrying out ship-to-ship transfer of crude explodes in Hormuz, IRGC says", 5 December 2026; International Business Times, "Iran War Dominates Discussion At Doha Forum. Tehran's Foreign Minister Claims Country 'Defeated' U.S.", 5 December 2026; Euronews, "Qatar energy minister wishes he could erase 2026 from his memory as 'billions and billions' lost", 5 December 2026; FNArena, "The Market In Numbers - 5 Dec 2026", 5 December 2026; HDFC Sky, "Brent Crude Falls 4% to $91.39 as 3.3 Million Barrel US Inventory Build Counters Hormuz Attacks", 5 December 2026; Beef Central, "Seven Aussie export beef plants gain China access", 3 December 2026; gCaptain, "Maersk, Hapag-Lloyd Expand Suez Canal Return With Three More Gemini Services", 16 November 2026; Oceanbridge, "View from the Bridge", 2 December 2026; Fracht Group Australia, "Logistics News - December 2026", 1 December 2026; NZ Biosecurity Academy, "Border Space December 2026: Key Biosecurity Updates", 30 November 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/trade-logistics-today-news-roundup-6-december-2026',
    author: 'Downunder Voices Desk',
  },
  {
    slug: 'business-cost-of-living-today-news-roundup-6-december-2026',
    publishedAt: '2026-12-05T21:03:00.000Z',
    category: 'small-business',
    title: `Business and cost of living today, 6 December: Economists tip NZ rate rise, RBA papers flag private credit risk`,
    summary: `Bank economists expect the Reserve Bank of New Zealand to lift the Official Cash Rate to 3 per cent on Wednesday, while internal Reserve Bank of Australia documents warn that risks in private credit are rising. David Jones is set to close its only New Zealand store with the loss of 104 jobs.`,
    body: `A likely interest rate rise in New Zealand, warnings about private credit from inside the Reserve Bank of Australia and fresh signs of strain in the Australian economy lead today's business and cost of living news.

Economists expect a New Zealand rate rise on Wednesday

The Reserve Bank of New Zealand is widely expected to raise the Official Cash Rate by a quarter of a percentage point, from 2.75 to 3 per cent, at its last decision of the year on Wednesday 9 December, interest.co.nz reported on 6 December. ANZ economist Sharon Zollner said markets were pricing in a better than 85 per cent chance of a hike, according to the report.

Economists at Kiwibank, ANZ, ASB and Westpac all expect a rise this week, and several see the rate peaking at 3.5 per cent in 2027. Westpac expects a split vote, and BNZ's Stephen Toplis warned that "nothing can be taken for granted", interest.co.nz reported. Annual inflation was 3.7 per cent in the September quarter, and the Reserve Bank has forecast a higher rate for the December quarter, driven mainly by oil prices. A rise would add to the cost of floating and short-term fixed mortgages for many households.

Reserve Bank of Australia papers warn on private credit

Internal Reserve Bank of Australia research, released to the ABC under Freedom of Information laws, says the risk of a crisis in private credit is rising, although it has not yet turned into one, the ABC reported on 6 December. The heavily redacted 153-page document was prepared before the bank's October Financial Stability Review.

According to the ABC, the bank noted that some private credit funds had limited or stopped investor withdrawals, and that links between non-bank lenders and the wider financial system were growing, while bank exposures appeared contained for now. The documents state that "the extent of risk in the sector is likely under appreciated", the ABC reported. Private credit funds lend to businesses and property developers outside the banks, and many ordinary investors and super funds hold them. The bank holds its final rates meeting of the year next week; Commonwealth Bank economists expect the cash rate to stay at 4.85 per cent.

Australia "flirting" with recession, economist says

Betashares chief economist David Bassanese told the ABC on 4 December: "We are flirting with a potential recession." The ABC reported that unemployment is 4.9 per cent, the highest in five years, and that the Reserve Bank has raised rates five times this year, largely in response to inflation fuelled by higher global oil prices. The ABC said David Jones, Qantas, Bunnings and NAB are among large employers planning job cuts, and spoke to a South Australian cafe owner who closed after costs rose and turnover fell.

Figures released by the Australian Bureau of Statistics on 2 December showed the economy grew just 0.3 per cent in the September quarter, with no growth in GDP per person. Household spending rose 0.5 per cent, but essentials such as rent, power and food drove the increase, while discretionary spending fell 0.1 per cent, the ABS said. Government and Reserve Bank officials maintain a recession can be avoided, the ABC reported.

David Jones to close its only New Zealand store

All 104 staff at David Jones in Newmarket, Auckland, are expected to lose their jobs, with the store due to close by 30 December, 1News reported on 4 December, citing the administrators' report. Administrators McGrathNicol have recommended liquidation, and a creditors' meeting is set for 10 December. The New Zealand business has liabilities of about $20.8 million against assets of $11.4 million, according to 1News and Inside Retail. Inside Retail reported that about $287,000 in gift cards remain unredeemed, so shoppers holding David Jones gift cards may wish to check how and where they can still use them.

Woolworths warns of scams after data breach

Woolworths has warned customers to watch for scam emails, texts and calls after hackers accessed a database of about 14 million Everyday Rewards records, the ABC reported on 5 December. Chief executive Amanda Bardwell emailed customers to apologise. The company said it would never ask for passwords or banking details by phone or message and urged customers to "please be extra vigilant", according to the ABC. New Zealand customers were not affected.

Sources: interest.co.nz, "All economists want for Christmas is a 3% OCR", 6 December 2026; ABC News, "RBA concerned private credit could 'spread contagion' through finance", 6 December 2026; Commonwealth Bank, "Australia's economic divide widens as households feel the squeeze", 3 December 2026; ABC News, "Australia 'flirting with a potential recession' amid pressures of slowing economy", 4 December 2026; Australian Bureau of Statistics, "Australian National Accounts: National Income, Expenditure and Product, September 2026", 2 December 2026; 1News, "Over 100 David Jones NZ staff to lose jobs after Newmarket store closes", 4 December 2026; Inside Retail New Zealand, "David Jones NZ tops $20 million in debts, losing 100 jobs", 4 December 2026; ABC News, "Woolworths warns of scams after data breach that could rank among Australia's largest", 5 December 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/business-cost-of-living-today-news-roundup-6-december-2026',
    author: 'Downunder Voices Desk',
  },
  {
    slug: 'world-today-news-roundup-6-december-2026',
    publishedAt: '2026-12-05T21:02:00.000Z',
    category: 'world',
    title: `World today, 6 December: US jet lost near Hormuz, Russia strikes Kyiv and a Dnipro dam`,
    summary: `A US F-16 went down near the Strait of Hormuz and its pilot was rescued, while Iran's foreign minister told the Doha Forum the war had made his country stronger. Russian ballistic missiles killed at least four people in Ukraine and damaged a dam on the Dnipro River.`,
    body: `A US fighter jet lost near the Strait of Hormuz, a defiant Iranian message at the Doha Forum, fresh Russian missile strikes on Ukraine, street clashes in Lebanon, a deadly tunnel fire in China and a prison sentence for a former White House adviser lead today's world news.

US F-16 lost near Hormuz, pilot rescued

A US F-16 fighter jet went down near the Strait of Hormuz on Friday and its pilot was rescued, Al Jazeera reported on 5 December. President Donald Trump said the pilot was "in good shape" and that it was not yet known whether the jet had been hit or had a technical fault. Citing two sources who spoke to CNN, Al Jazeera said an uncrewed surface vessel, or drone boat, made the first pickup before a US Air Force search and rescue team took over. A US investigation is under way.

Iran's joint military command claimed its air defence data showed the jet was brought down by another US F-16, Al Jazeera reported, after Iran's Mehr news agency first said Iranian air defences had shot it down and then withdrew that report. None of these claims has been independently verified.

Iran's foreign minister defiant at Doha Forum

Iranian Foreign Minister Abbas Araghchi made a surprise appearance at the Doha Forum in Qatar on Saturday and argued that Iran had come out of the war stronger, International Business Times reported. He said Washington had wanted regime change and "it did not happen". IBTimes described some of his claims as dubious and noted that Iran's annual inflation reached 91 per cent in November. No new US-Iran talks were announced. A settlement matters to Australians and New Zealanders because the conflict has driven up the cost of fuel and many goods.

Russian missiles hit Kyiv and a Dnipro dam

Russia launched ballistic missiles at Kyiv and the town of Kaniv from Friday evening into Saturday, Al Jazeera reported, with President Volodymyr Zelenskyy saying at least four people were killed. He said all 25 cruise missiles and most of 123 long-range drones were stopped, but some ballistic missiles got through because Ukraine is short of interceptors, and he called for more Patriot missiles. In Kaniv, in the Cherkasy region, a strike damaged the dam that carries the town's only road across the Dnipro River, and the crossing was closed, the regional governor said.

Russia said it had struck military-industrial, transport and energy targets. Al Jazeera noted that US-led peace efforts remain deadlocked. Australia and New Zealand both support Ukraine and maintain sanctions on Russia.

Hezbollah protests turn violent in Lebanon

Hezbollah leader Naim Qassem has vowed to keep protests against Lebanon's government going indefinitely, AFP reported via Al-Monitor on 5 December. After five days of protests, supporters blocked a major Beirut road and the route to the international airport, burning tyres and throwing fireworks at soldiers, who responded with rubber-tipped bullets and tear gas. Prime Minister Nawaf Salam said more than 80 soldiers and security personnel had been hurt since Tuesday, and said: "This is warfare, not exercising the right to protest."

The protests followed the government's referral of a case over seized Hezbollah-linked explosives to a senior judicial body, AFP reported. Events in Lebanon are followed closely by Australia's large Lebanese community.

Tunnel fire kills 26 in China

At least 26 people died when a truck caught fire shortly before midnight on Friday in the Jikeng tunnel on the Shenyang-Haikou expressway in Fujian province, Euronews reported, citing AFP and state broadcaster CCTV. Most of the dead were on a bus carrying about 40 people that had stopped behind the truck. A preliminary investigation found the truck's tyres caught fire first and the flames spread to its load of woven bags and plastic products, which CCTV said "produced a large amount of thick smoke". Ten people were taken to hospital. UPI, citing Xinhua, reported that the truck driver and four others were taken into custody.

Bolton sentenced to six months

Former US national security adviser John Bolton has been sentenced to six months in prison for mishandling classified information, the Associated Press reported on 4 December, US time. Bolton pleaded guilty in June to one felony count over diary-style notes he shared with his wife and daughter. Prosecutors sought five years. Judge Theodore Chuang said Bolton "should have known better", and counted the hacking of his personal email by an Iran-linked hacker against him, AP reported. Bolton told the court he had been wrong. The case is watched by US allies, including Australia and New Zealand, that share intelligence with Washington.

Sources: Al Jazeera, "Trump says pilot of F-16 jet downed near Strait of Hormuz 'in good shape'", 5 December 2026; Al Jazeera, "Iran war live: IRGC reports tankers ablaze in Hormuz", 5 December 2026; International Business Times, "Iran War Dominates Discussion At Doha Forum. Tehran's Foreign Minister Claims Country 'Defeated' U.S.", 5 December 2026; Al Jazeera, "At least four people killed in Russian missile attacks on Ukraine", 5 December 2026; AFP via Al-Monitor, "Hezbollah vows to protest Lebanon govt 'indefinitely' as violence flares", 5 December 2026; Euronews, "China tunnel fire kills 26 in world's deadliest such blaze in years", 5 December 2026; UPI via Yahoo News, "Chinese highway tunnel fire kills 26, 5 taken into custody", 5 December 2026; Associated Press via PBS NewsHour, "Ex-Trump national security adviser Bolton gets 6 months in prison for mishandling classified information", 4 December 2026.

Photo: The UN flag above the Palais Wilson in Geneva, home of the UN human rights office, by RomanDeckert via Wikimedia Commons (CC BY-SA 4.0).`,
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/UN-Palais-WoodrowWilson_Geneva_15112020.jpg?width=1280',
    author: 'Downunder Voices Desk',
  },
  {
    slug: 'new-zealand-today-news-roundup-6-december-2026',
    publishedAt: '2026-12-05T21:01:00.000Z',
    category: 'new-zealand',
    title: `New Zealand today, 6 December: Labour keeps both seats after recounts, gold mine gets draft approval`,
    summary: `Judicial recounts confirmed Labour's wins in Wairarapa and Hamilton East, clearing the way for the election writ to be returned and coalition talks to move on. A fast-track panel has given draft approval to a large gold mine in Central Otago.`,
    body: `Recounts that confirmed Labour's hold on two close electorates, a careful word from Winston Peters on coalition talks, and draft approval for a contested Central Otago gold mine lead today's New Zealand news.

Recounts confirm Labour in Wairarapa and Hamilton East

Judicial recounts requested by National have confirmed that Labour won both Wairarapa and Hamilton East. In Wairarapa, Labour's Kieran McAnulty finished on 19,683 votes to National's Mike Butterick on 19,612, a margin of 71, down from 81 in the official count, 1News reported on 5 December. Ballots were checked by hand in Masterton on Friday and Saturday in front of District Court Judge K D Kelly, who said the differences were minor and could all be explained. He said New Zealanders "can be confident about the integrity of the vote counting process", according to 1News. Because some differences were found, he ruled the recount application was justified and ordered Butterick's $1,000 deposit returned.

In Hamilton East, Labour's Georgie Dansey increased her lead over National's Ryan Hamilton from 173 to 189 votes, with 16,223 votes to 16,034, Newstalk ZB reported. Stuff also reported that Labour held both seats. National had said beforehand that it did not expect the recounts to change the outcome, 1News reported.

What the result means for the next steps

With both seats settled, the election writ can be returned. The Spinoff reported on 4 December that the recounts had pushed the return back by about a week. Once it is returned, caretaker ministers who lost their seats, including Nicola Willis, Chris Bishop and Paul Goldsmith, can no longer hold their portfolios, and Christopher Luxon is expected to hand their work to other ministers, according to The Spinoff. Parliament must then meet within six weeks, even if no government has been formed by then.

Peters says little as talks continue

NZ First leader Winston Peters gave only a brief hint of his approach when he spoke at a business summit in Auckland, interest.co.nz reported on 4 December. "You're going to find out that experience does matter," Peters said, adding that keeping your own counsel can be a winning card. He left without taking questions from reporters.

The negotiations involve National, ACT, NZ First and Opportunity. Opportunity said its staff and National's had made a constructive start, while interest.co.nz reported that Opportunity and NZ First had not met at all, and that ACT and Opportunity staff had met but had not yet negotiated. National has previously said there had been nearly a dozen meetings. A Stuff review of the first week of talks, published on 4 December, concluded that little visible progress had been made. The Spinoff noted that Labour, the Greens and Te Pāti Māori would not have enough seats for a majority even with Opportunity's support, so a National-led deal or a fresh election remain the main options.

Draft approval for Central Otago gold mine

An expert panel under the fast-track consenting law has given draft approval to Santana Minerals' Bendigo-Ophir gold mine near Cromwell, 1News and the Otago Daily Times reported on 5 December. The panel backed the main application by five votes to two, under strict conditions, but declined two smaller exploration and access requests in its 526-page draft decision. The draft is open for comment, and a final decision is expected on 20 January, according to the ODT. The company estimates the mine would add $5.8 billion to GDP and support 814 jobs.

Resources Minister Shane Jones, who is in a caretaker role, called it a "Goldzilla" moment and said the fast-track process had been thorough, 1News reported. Local group Sustainable Tarras said the environmental harm was well documented and that it is weighing other options, including legal action, the ODT reported. Green co-leader Chlöe Swarbrick opposed the mine, and the Greens called on the next government to scrap fast-track and revoke consents issued under it. Kā Rūnaka, a group of four Ngāi Tahu rūnanga, also opposes the mine, saying a lack of consultation breached Treaty settlement requirements, according to the ODT.

Ihumātao campaigner has no regrets

Pania Newton, who co-founded the campaign to stop a housing development at Ihumātao in Māngere, told 1News she has "absolutely no regrets" about the occupation, seven years after the 2019 stand-off with police. The Government later bought the land from Fletcher Building for about $30 million, and it is now being replanted under a 200-year plan, 1News reported on 5 December.

Sources: 1News, "McAnulty holds Wairarapa after recount trims margin to 71 votes", 5 December 2026; Newstalk ZB (via NZCity), "Labour's Georgie Dansey says she's grateful - after her lead in Hamilton East strengthened", 6 December 2026; Stuff, "Labour holds both seats in recounts requested by National - as judge singles out orange pens", 5 December 2026; The Spinoff, "Wtf is going on and other burning post-election questions, answered", 4 December 2026; interest.co.nz, "Winston Peters says 'experience does matter', with no meetings between Opportunity and NZ First yet", 4 December 2026; Stuff, "Here's what happened in the first week of coalition negotiations", 4 December 2026; 1News, "Jones hails provisional mine approval as 'Goldzilla' moment for NZ", 5 December 2026; Otago Daily Times, "Santana granted approval, with conditions, for Bendigo-Ophir gold mine", 5 December 2026; 1News, "'Absolutely no regrets': Pania Newton reflects on Ihumātao occupation", 5 December 2026.

Photo: Bowen House, the Beehive and Parliament House, Wellington, by Midnighttonight via Wikimedia Commons (CC BY-SA 3.0).`,
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Bowen_House_Beehive_Parliament.JPG?width=1280',
    author: 'Downunder Voices Desk',
  },
  {
    slug: 'australia-today-news-roundup-6-december-2026',
    publishedAt: '2026-12-05T21:00:00.000Z',
    category: 'australia',
    title: `Australia today, 6 December: Bondi remembered under tight security, Great Koala National Park opens`,
    summary: `Sydney's Jewish community has begun Hanukkah with an evening of remembrance for the Bondi victims while thousands of police guard events through to the anniversary on 14 December. NSW has officially opened the Great Koala National Park on the Mid North Coast.`,
    body: `Remembrance and security in Sydney as the Bondi anniversary nears, the opening of a vast new national park in NSW, a fatal shooting in a Sydney pub, and questions over a shelved museum exhibition and a golf course business case lead today's Australian news.

Bondi victims remembered as Hanukkah begins

Sydney's Jewish community marked the start of Hanukkah with an evening of remembrance at Central Synagogue, almost a year after the Bondi terror attack, ABC News reported on 5 December. NSW Premier Chris Minns, Governor Margaret Beazley and former prime minister Malcolm Turnbull attended. The ABC said Michael Britvan, whose 10-year-old daughter Matilda was the youngest victim, embraced Constable Cesar Barraza, the officer who shot dead one of the gunmen. At Archer Park in Bondi, the Sharing Light installation of more than 6,000 clay pots, made by locals, survivors and first responders, is lit up, SBS News reported. A "We Are One" concert is scheduled for Sunday evening and will be broadcast on the ABC.

The events are going ahead under heavy security. The ABC reported on 3 December that NSW Police's Operation Hanukkah runs until 14 December, with more than 2,000 officers deployed and the largest contingents planned for events on 6 and 14 December. Police said they had no specific threat but were taking a deterrent approach. ASIO has separately warned of a heightened risk of copycat attacks around Hanukkah and the anniversary. The royal commission into the attack is due to report on 18 December.

Great Koala National Park officially opens

The Great Koala National Park opened on Saturday on the NSW Mid North Coast, covering about 478,000 hectares between Kempsey and Grafton, ABC News and SBS News reported on 5 December. It joins existing national parks with more than 178,000 hectares of state forest and Crown land, making it the state's second-largest national park after Kosciuszko. Environment Minister Penny Sharpe said the forests protect over 12,000 koalas and 36,000 gliders, according to the ABC.

The opening comes as the timber industry waits for detail on Labor's promise to end public native forest logging by 2030. The ABC said Nationals leader Gurmesh Singh linked the recent closure of a Kyogle mill, which cost nearly 80 families their jobs, to the park decision, and Timber NSW said the lack of an industry plan left workers in doubt. The forestry plan is due after the March state election.

Man shot dead in Canley Heights pub

A man in his 40s was shot dead inside the Canley Hotel in Canley Heights, in Sydney's south-west, at about 11:45am on Friday, ABC News reported. Superintendent Craig Middleton described it as a targeted attack with "all the hallmarks of organised crime", the ABC said, adding that the man was about to sit down to eat when he was shot. SBS News also reported that police believe the attack was targeted, and the ABC said the homicide squad is working to identify those involved. Local federal MP Dai Le said the area needs more policing.

Queensland Museum shelves frontier violence exhibition

The Queensland Museum has put on hold an exhibition about the Native Mounted Police that was due to open in September, ABC News reported on 5 December. The show followed about six years of work and $2.5 million in research. The museum said the exhibition was paused until traditional owners could be properly consulted. Lead archaeologist Professor Lynley Wallis and historian Henry Reynolds criticised the decision.

The ABC reported that Professor Wallis said she had been told the show was politically unpalatable, which the museum denies. The ABC said it found no evidence of political pressure, and a former board chair said there was none.

Questions over North Adelaide golf course advice

Documents released to the South Australian parliament show the Department of the Premier and Cabinet hired 54, a firm with a small shareholding in LIV Golf, to prepare the business case for the $45 million North Adelaide Golf Course redevelopment, ABC News reported on 5 December. Liberal upper house leader Nicola Centofanti said the arrangement did not pass the pub test and called for the full business case to be published.

State Development Minister Chris Picton said LIV Golf and the redevelopment were separate projects and that KPMG had reviewed the business case, according to the ABC. LIV Golf's planned Adelaide event was cancelled in November, but the government says the redevelopment will go ahead.

Sources: ABC News, "Father of youngest Bondi terror attack victim embraces police officer as Jewish seniors to be honoured", 5 December 2026; SBS News, "Jewish leaders embrace Hanukkah light amid dark warnings", Saturday Bulletin, 5 December 2026; ABC News, "Police presence heightened during Hanukkah and Bondi terror attack anniversary", 3 December 2026; ABC News, "Great Koala National Park opens on NSW mid north coast as timber industry faces uncertain future", 5 December 2026; SBS News, "NSW opens Great Koala National Park in major conservation milestone", 5 December 2026; ABC News, "Man shot dead in targeted attack at Canley Heights pub in south-west Sydney", 4 December 2026; ABC News, "Queensland Museum 'pause' on frontier violence exhibition labelled 'censorship'", 5 December 2026; ABC News, "Opposition questions LIV Golf backer's involvement in North Adelaide Golf Course re-development", 5 December 2026.

Photo: Parliament House, Brisbane, historical photograph from the State Library of Queensland via Wikimedia Commons (no known copyright restrictions).`,
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Parliament_House_Brisbane_1891_%287960199232%29.jpg?width=1280',
    author: 'Downunder Voices Desk',
  },
  {
    slug: 'nz-fresh-election-poll-opportunity-hold-bottom-lines-2026',
    publishedAt: '2026-12-04T21:30:00.000Z',
    category: 'editorial-view',
    title: `Opinion: Nearly half the country would back a fresh election. Opportunity should not be afraid of one`,
    summary: `A Horizon poll found 47 per cent support for a new election, and the Electoral Commission says one could be run in six weeks. Opportunity should hold to its bottom lines rather than sign a fragile one-seat deal.`,
    body: `A month after New Zealand voted, and more than a week after the official count, the country still has no new government. What it does have is a clear message from voters about how much patience they have left.

A Horizon Research poll of 1,127 adults, taken on 1 and 2 December and published by The Spinoff on 4 December, found 47 per cent of respondents support holding a fresh election. Among Green voters the figure was 74 per cent. Among Labour voters it was 70 per cent. Even 52 per cent of ACT voters and 57 per cent of NZ First voters said yes. Only National voters, at 35 per cent, and Opportunity voters, at 29 per cent from a small sample of 68, were clearly against.

That is not a fringe view. It is close to half the country saying that if the deal on offer is a bad one, they would rather be asked again.

A deal made in the slow lane

The talks themselves have done little to build confidence. The Spinoff reported that insiders describe the negotiations as slow-paced and lethargic, with very little contact between leaders. Stuff's live coverage on 4 December carried claims from unnamed sources that the Prime Minister had "gone to ground" and that the talks had stalled. National has disputed the picture of inactivity, telling RNZ there have been nearly a dozen meetings.

Opportunity, for its part, has said publicly that it was ready to meet National every day of the week, according to RNZ's reporting republished by the Otago Daily Times. NZ First and Opportunity have not held talks at all, The Spinoff reported. And the formal process is on hold while National's requested recounts in Wairarapa, which it lost by 81 votes, and Hamilton East, which it lost by 173, are completed. The Spinoff reported that National itself concedes the recounts are unlikely to change the result.

So the arrangement being discussed would rely on four parties, two of which are not speaking to each other, to hold together a one-seat majority. Commentator Matthew Hooton has pointed out, as The Spinoff noted, that a 66 to 64 split would leave any such government exposed to a single defection, a by-election or a falling-out.

That is not stable government. It is a government one bad week away from collapse.

A second election is not the disaster it is made out to be

For years, the threat of a second election has been used to push smaller parties into deals they did not want. The argument goes that voters will punish whoever forces them back to the polls, that it will cost a fortune and that the country will drift for months.

The facts are now different. Electoral Commission chair Simon Moore has said a fresh election could be organised in about six weeks rather than the 14 weeks some had assumed, The Spinoff reported, citing The Post. On that timetable, an election called in early February could be held by 20 March, with advance voting included. The Spinoff reported that the commission is preparing for that possibility, at a cost of up to $180 million.

That is real money. But set it against the cost of a fragile government that spends three years managing its own divisions, passes rushed laws to keep partners happy and then falls apart anyway. Set it against coalition clauses on wages, the Treaty or the environment that no voter was ever asked to approve. A second election is the safety valve MMP gives us when the numbers do not produce a workable, honest deal. It should be treated as a legitimate option, not a punishment.

What Opportunity should do

The Opportunity Party now holds the balance of power, and with it a responsibility to the people who voted for it. Those voters chose a party that promised evidence-based policy, fairness between generations and a new way of doing politics. They did not vote to prop up the same coalition arrangements that many of them were voting against.

The Spinoff reported that Opportunity regards its five bottom lines as a floor, not a ceiling, that leader Qiulae Wong has described a commitment to Te Tiriti as a foundational condition, and that the party is prepared to walk away. That is the right stance. It should hold to it.

The Horizon poll gives Opportunity useful guidance. Only 12 per cent of all respondents wanted it to enter a formal coalition, and nearly half of Opportunity's own voters preferred a crossbench role. Confidence and supply, or voting issue by issue from the crossbench, would let Opportunity back good policy on its merits without signing up to the full programme of ACT and NZ First. If National will not accept that, and will not meet Opportunity's conditions, the honest course is to go back to the voters.

Labour and the Greens are ready

The centre-left has also shown it can be grown-up about this moment. Green co-leader Chlöe Swarbrick has said her party is prepared for a second election, and reminded everyone that "a conversation is not a coalition", The Spinoff reported. Any Green deal would need a vote of its members. Co-leader Marama Davidson described working with NZ First as a long shot.

That realism matters. Labour, the Greens and Opportunity share a great deal: a commitment to Te Tiriti, serious action on climate change, a fairer tax system and a public health system that is properly funded. If this election did not produce a stable centre-right government, the conversation between those parties should not stop. A second election would give voters the chance to give a clearer answer, one way or the other.

Confidence in the result is already fragile

There is a deeper reason to take the poll seriously. Asked whether the result was legitimate, only 32 per cent of Horizon's respondents said completely, and 29 per cent said mostly. Fourteen per cent said partly and 11 per cent said not very much. Just 9 per cent wanted MMP kept exactly as it is.

When trust in the outcome is that soft, a government stitched together in private, with a one-seat majority and promises nobody campaigned on, will struggle to earn the public's confidence. Openness would help. Every party in the talks should publish its bottom lines, say what it has been offered and explain what it will not trade away.

The government's case

National argues that New Zealand voted for change from the centre-right, that the recounts must run their course before the writ is returned, and that a stable four-party arrangement is achievable with patience. It says talks are under way and that the meetings have been more frequent than critics suggest. Supporters of a deal also point out that most Opportunity voters in the Horizon poll did not want a new election, that a second campaign would delay decisions on the economy and cost up to $180 million, and that there is no legal deadline for forming a government. The longest negotiation under MMP, in 1996, took 59 days.

Those are fair points. Patience is reasonable. But patience is not the same as accepting any deal at any price.

What to watch

The recounts will finish within days. Once the writ is returned, Parliament must meet within six weeks. That gives the parties a natural deadline. If National cannot offer Opportunity a deal that respects its bottom lines by then, nobody should be afraid to let the voters decide. Nearly half of them are already saying they would welcome the chance.

Sources: The Spinoff, "New poll reveals appetite for a second election", 4 December 2026; The Spinoff, "How are coalition talks going? And who wants a second election?", 4 December 2026; The Spinoff, "Wtf is going on and other burning post-election questions, answered", 4 December 2026; Stuff, "Live: Luxon's 'gone to ground', negotiations have stalled", 4 December 2026; RNZ (via Otago Daily Times), "National says there's been nearly dozen meetings, as Opportunity takes a dig", 3–4 December 2026.

Photo: central Wellington at night from Mount Victoria, by Donovan Govan via Wikimedia Commons (CC BY-SA 3.0).`,
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Wellington_City_Night.jpg?width=1280',
    author: 'Downunder Voices Opinion',
  },
  {
    slug: 'ocr-rise-households-need-government-cost-of-living-plan-2026',
    publishedAt: '2026-12-04T21:25:00.000Z',
    category: 'editorial-view',
    title: `Opinion: A rate rise is due on Wednesday. Households need a cost of living plan, not months of limbo`,
    summary: `Banks expect the Reserve Bank to lift the OCR to 3 per cent on 9 December as fuel-driven inflation bites. The parties negotiating a government should put a paid-for plan to lower everyday costs first.`,
    body: `On Wednesday the Reserve Bank is widely expected to raise the official cash rate again. For thousands of families already stretched by petrol, power and grocery bills, that will mean higher mortgage repayments in the new year. And right now, there is no new government in place to do anything about the other side of the ledger.

What is coming

The OCR sits at 2.75 per cent after a split decision at the last review. ASB and Westpac both expect a quarter-point rise to 3 per cent at the Monetary Policy Statement on 9 December, and markets were pricing odds of better than 85 per cent of a hike, the trade publication MPA NZ reported on 30 November. ASB expects two more increases in 2027.

The reason is inflation, and much of it is not made in New Zealand. Westpac economists warned in October that sharply higher global fuel prices and a weaker New Zealand dollar would push annual inflation to a three-year high of 4.2 per cent by the end of this year, interest.co.nz reported. Chief economist Kelly Eckhold summed up the outlook as "all gas, no brakes". Petrol had risen about 50 cents a litre in a month, with 91 reaching a record average price.

The dollar has not recovered. interest.co.nz reported on 4 December that the kiwi was trading near 17-year lows at under 54 US cents. A weak dollar makes every imported litre of fuel, every container of goods and every piece of farm machinery dearer.

Households are already pulling back

The pain is visible in the spending figures. ANZ data showed card spending in November was up just 3.2 per cent on a year earlier, which interest.co.nz noted is below the rate of inflation, meaning people are buying less in real terms. New home lending in October was down 18.6 per cent on a year earlier. ASB's Mark Smith has pointed to what he called "the lack of oomph in the NZ economy".

Put simply, families are being squeezed from both ends. Prices driven by a fuel shock overseas are rising, and the Reserve Bank's only tool is to make borrowing dearer too. That tool works by slowing spending. It does nothing to lower the price of petrol, and it hits mortgage holders and, through rents, tenants hardest.

This is where fiscal policy matters

The Reserve Bank is right to guard against inflation becoming entrenched. But it should not have to do the job alone. A government can lower everyday costs directly, in targeted ways that ease pressure on households rather than pouring fuel on the fire.

Labour went into the election with a fully costed plan built around exactly that idea, 1News reported in October. It included capping weekly public transport fares at $20 in Auckland, Wellington and Christchurch and $10 elsewhere, bringing back free prescriptions, freezing fuel tax for three years and offering three free GP visits a year, paid for by a targeted capital gains tax on investment property rather than new borrowing. Cheaper buses and trains are one of the few ways to give people a real choice when petrol prices spike.

The Greens and Opportunity bring their own tax and housing ideas to the table. Whatever the next government looks like, a serious, paid-for plan to lower household costs deserves a place in its first 100 days.

The problem with limbo

Instead, the country is in a caretaker period, with coalition talks moving slowly and few new decisions likely until a government is formed. A rate rise lands in that vacuum. Every week without a government is a week without any new help for the households carrying the cost of the Reserve Bank's medicine.

The parties negotiating a deal should make the cost of living their first item of business, not their last. Mortgage holders and renters cannot wait until the new year to find out whether anyone in Wellington has a plan.

The other side

Supporters of the outgoing government argue that restraint in public spending is itself the best help a government can give the Reserve Bank, and that new spending programmes risk adding to inflation at the worst possible time. They also point out that the Reserve Bank is independent, that its decisions are rightly kept separate from coalition politics, and that two-year inflation expectations have eased to 3.9 per cent, the lowest since early 2025, which suggests the bank's approach is working. Those are serious points. But spending that lowers people's costs directly, and is paid for, is not the same as spending that fuels demand.

Sources: MPA NZ, "Banks tip December OCR hike, but split on how far rates go next", 30 November 2026; interest.co.nz, "'All gas, no brakes': Westpac NZ now expects annual inflation to hit 4.2% by end of 2026", 9 October 2026; interest.co.nz, "What happened today", 4 December 2026; 1News, "Labour reveals much-vaunted fiscal plan - here's the key details", 4 October 2026.

Photo: Mount Eden Road, Auckland, by russellstreet via Wikimedia Commons (CC BY-SA 2.0).`,
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Mount_Eden_Road.jpg?width=1280',
    author: 'Downunder Voices Opinion',
  },
  {
    slug: 'nsw-end-native-forest-logging-right-call-job-guarantee-must-be-real-2026',
    publishedAt: '2026-12-04T21:20:00.000Z',
    category: 'editorial-view',
    title: `Opinion: NSW is right to end native forest logging. Now the job guarantee has to be real`,
    summary: `NSW Labor will end public native forest logging by 2030 if re-elected, protecting 1.56 million hectares. The policy is right, but its success depends on how the 800 to 1,000 affected workers are treated.`,
    body: `New South Wales has finally made the call that Western Australia and Victoria made two years ago. If re-elected in March, the Minns Labor government will end logging in public native forests by July 2030. It is the right decision, for nature, for taxpayers and, if it is done properly, for timber workers too.

What has been promised

Under the plan announced on 4 December, the state will not renew the wood supply agreements between Forestry Corporation of NSW and mill operators, the ABC reported. Most of them, 85 per cent, run out at the end of 2028, including every agreement on the North Coast. Logging on the South Coast around Eden and in the Riverina red gum country would stop by 30 June 2030.

About 1.56 million hectares of native forest would move into the national reserve system, the ABC reported. The government says a $310 million package will fund a Forestry Transition Office, better redundancy payments, retraining and Free TAFE places, help for mills to retool, and a guarantee that every affected Forestry Corporation worker is offered another job, first within the corporation and then across other government agencies. A further $500 million would expand publicly owned softwood plantations and local timber manufacturing, according to the government's release.

The numbers never added up

Native forest logging in NSW has been losing public money for years. Forestry Corporation's latest annual report shows an $18 million loss from its native forests division, and over six years the native side lost $123 million while softwood plantations made $184 million, the ABC reported. A 2024 review by the independent pricing regulator, IPART, found native logging was not economically viable and suggested shutting it down after 2028.

Premier Chris Minns has acknowledged this, saying the hardwood industry is heavily subsidised by taxpayers. In other words, the people of NSW have been paying to cut down forests that are home to koalas and other wildlife, while getting a loss in return.

Plantations already supply about 90 per cent of Australia's harvested timber by volume, according to both the ABC and the government's release. The future of the industry is already there. This decision simply stops pretending otherwise.

The test is how workers are treated

The ABC reported that 800 to 1,000 jobs in mills, harvesting and haulage are affected. Those are real jobs in real towns, often in regions with few other options. For a worker in Eden or on the Mid North Coast, a promise made in Sydney is not worth much unless it turns into a job, a pay packet and a future for their family.

That is why the job guarantee and the transition office matter more than any headline about hectares. The lesson from Victoria, where native logging ended in 2024, is that transitions go badly when workers feel they are an afterthought. NSW has given itself a longer runway. It should use it to sit down with workers, unions and mill owners now, not in 2029, and to put new plantation jobs in the same regions that lose native forest work.

This is also the right model for the wider fight over climate and jobs, from coal to forestry. Workers should not be asked to carry the cost of change alone. A fair transition is not a cost of protecting the environment. It is the reason people will support it.

The other side

The timber industry is angry. Timber NSW president Andrew Hurford told the ABC the industry was blindsided and that the decision reverses an earlier government commitment to a sustainable hardwood industry, describing it as an attempt to win inner-city seats under pressure from the Greens. There are also fair questions about how the forests will be looked after once logging stops; the government says they will still be managed for bushfire prevention, conservation and public access. From the other direction, the Greens have welcomed the goal but questioned the timing, with NSW Greens spokesperson Sue Higginson accusing Labor of holding forests hostage to win preferences.

Those concerns, particularly on jobs and fire management, deserve clear answers before March. But the direction is right. Conservation groups have called it the biggest nature commitment in the state's history. Nature Conservation Council chief executive Jacqui Mumford called it "an extraordinary gift to future generations".

It will be, as long as the people who work in the bush are not left behind.

Sources: ABC News, "NSW Labor commits to end native forest logging by 2030", 4 December 2026; NSW Government, "Minns Labor Government to phase out public native forest logging by 2030 and invest in the future of NSW's softwood timber industry", 4 December 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/nsw-end-native-forest-logging-right-call-job-guarantee-must-be-real-2026',
    author: 'Downunder Voices Opinion',
  },
  {
    slug: 'sport-today-news-roundup-5-december-2026',
    publishedAt: '2026-12-04T21:07:00.000Z',
    category: 'sports',
    title: `Sport today, 5 December: Sixers host Scorchers in WBBL final, Piastri sees 'potential' in Abu Dhabi`,
    summary: `Sydney Sixers and Perth Scorchers meet in the WBBL final at North Sydney Oval on Saturday night, while Lando Norris topped Friday practice in Abu Dhabi and Oscar Piastri finished seventh. Cameron Bancroft's Shield century comes as Australia prepare to add a 14th player for the Perth Test.`,
    body: `A WBBL final in Sydney, a strong Friday for McLaren in Abu Dhabi and a Test hopeful's century lead today's sport from both sides of the Tasman.

Sixers and Scorchers meet in WBBL final

Sydney Sixers host Perth Scorchers in the Women's Big Bash League final at North Sydney Oval on Saturday night, with the first ball due at 7.20pm AEDT, according to cricket.com.au. Sunday is a reserve day. The Sixers are chasing a third title and their first since WBBL|03, while the Scorchers are bidding for a second crown after their WBBL|07 win.

The Sixers have won nine of their last ten games, cricket.com.au reported, while Perth reached the final through a super over win against Brisbane Heat. Ellyse Perry has scored 861 runs against Perth over the years, while Beth Mooney leads the Scorchers. New Zealand all-rounder Sophie Devine, a star of the Challenger win, is also in Perth's line-up. The forecast is for a partly cloudy evening of about 24 degrees at the start of play.

Norris quickest as McLaren push for third

Lando Norris topped second practice for Sunday's Abu Dhabi Grand Prix, 0.141 seconds ahead of Red Bull's Max Verstappen, Formula1.com and RaceFans reported on 4 December. Oscar Piastri finished seventh after a lap fast enough for third was deleted for exceeding track limits. RaceFans reported that he also had to take to the run-off area late in the session to avoid Lance Stroll's Aston Martin, and that stewards would investigate.

Piastri said "the potential is definitely there", Formula1.com reported. McLaren and Red Bull went into the weekend level on points in the fight for third in the constructors' championship, a place worth millions in prize money.

Bancroft century as Australia weigh a 14th Test player

Cameron Bancroft made 100 for Western Australia against New South Wales at the SCG on Friday, the ABC and AAP reported, his second Sheffield Shield century of the summer. He and Nathan Lyon had a frosty exchange before Lyon dismissed him and finished with three for 74. WA were four for 227 at stumps on day two, replying to 410.

The innings comes as Australia prepare to add a 14th player, most likely a spare batter, for the first Test against the Black Caps in Perth from 9 December once this Shield round ends, the ABC reported. AAP said Bancroft has 490 runs at 54.44 this season. Lyon, left out of the squad for the New Zealand series, remains in contention for next year's tour of India, according to chief selector George Bailey.

Leishman one shot off the lead at the Australian Open

Marc Leishman is second at the Australian Open at Kingston Heath, one shot behind Chile's Joaquin Niemann after two rounds, the ABC reported on 4 December. Rory McIlroy is six shots back in a tie for 17th. New Zealand's Ryan Fox slipped into the same group after a 73, while Cameron Smith made the cut on one over. Leishman said simply: "It was tough out there."

NZ Cricket to hear dispute over NZ20 league

New Zealand Cricket has agreed to investigate a complaint from nine life and honorary members, including Sir Richard Hadlee and Jeremy Coney, over its decision to back a privately funded T20 franchise competition called NZ20, 1News reported on 4 December. The group has threatened to seek a High Court injunction to halt talks with investors.

NZC has proposed former Solicitor-General Michael Heron KC to hear the dispute but will keep negotiating, 1News reported. The board said pausing talks "would put that work at risk and cause unjustifiable delay". The outcome will shape where New Zealand's best players compete in the summer.

Team New Zealand start last home training block

Emirates Team New Zealand have begun their final training block on Auckland's Waitematā Harbour before defending the America's Cup in Naples, 1News reported. The match starts on 11 July, after the Louis Vuitton Challenger Cup in late May. Skipper Nathan Outteridge said the crew had learned "a lot about dealing with adversity" in a season in which they finished second to Luna Rossa at both preliminary regattas.

Sources: cricket.com.au, "Sixers v Scorchers, WBBL|12 Final: All you need to know", December 2026; Formula1.com, "'The potential is definitely there': Piastri encouraged by McLaren's pace in Abu Dhabi as Norris tops FP2", 4 December 2026; RaceFans, "Norris leads second practice as Piastri narrowly avoids crash with Stroll", 4 December 2026; ABC News, "Cam Bancroft scores Sheffield Shield ton in tense battle with Nathan Lyon", 4 December 2026; AAP, "Bancroft makes statement in battle with Blues spinner", 4 December 2026; ABC News, "Marc Leishman stays in Australian Open hunt as Rory McIlroy looks to his Masters wins", 4 December 2026; 1News, "NZ Cricket to investigate dispute but stands up to court threat", 4 December 2026; 1News, "Team NZ in crucial final home training ahead of America's Cup defence", 4 December 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/sport-today-news-roundup-5-december-2026',
    author: 'Downunder Voices Desk',
  },
  {
    slug: 'community-today-news-roundup-5-december-2026',
    publishedAt: '2026-12-04T21:06:00.000Z',
    category: 'community',
    title: `Community today, 5 December: Worst of Australian heat still to come, NZ fire risk rises`,
    summary: `Australia's heatwave is set to peak in southern states on Sunday with extreme fire danger before a sharp cold change, while New Zealand's east coast faces heat alerts and rising wildfire risk. Wellington's rail network charge could jump 42 per cent.`,
    body: `Heat on both sides of the Tasman, a big rise in the cost of running Wellington's trains, a reversal for student-visa families in Queensland and a new way to borrow library books in Canberra lead today's community news.

Worst of Australia's heat still to come

The heatwave gripping Australia is set to intensify, with outback temperatures forecast to reach 47C, ABC meteorologist Tom Saunders wrote on 5 December. A heat dome over the interior is expected to stay put until at least the middle of next week. Sydney was the hottest capital this week, with Sydney Airport reaching 41.7C on Friday, and Bellambi near Wollongong set a December record of 39.8C.

Saturday brings relief to the NSW coast, but the ABC said Sunday is likely to be the hottest day of the week in much of southern Australia, with mid-40s in northern South Australia, the low 40s in northern Victoria and 35C to 39C in western Sydney and Adelaide's suburbs. Extreme fire danger is forecast for parts of South Australia and north-west Victoria on Sunday, ahead of a cold change that could cut temperatures by up to 15C in a day. Residents in fire-prone areas should check their bushfire plans and local warnings this weekend.

Hot weekend and rising fire risk in New Zealand

MetService has put Christchurch on a heat alert, and Napier was forecast to reach 31C on Friday and 32C over the weekend, 1News reported on 3 December. Warm, muggy nights of 18C to 20C were expected around Wellington, Kāpiti, Manawatū and Wairarapa. MetService meteorologist Madeline Neal told Newstalk ZB that above a certain threshold "the heat can become dangerous".

Fire and Emergency New Zealand warned on 3 December that eastern parts of both islands could face higher wildfire risk for the next two to three weeks. Restricted fire seasons are in place in coastal Hawke's Bay, Wairarapa, South Marlborough, inland Otago and on all conservation land, with a prohibited season on Auckland's Hauraki Gulf islands. Wildfire manager Tim Mitchell said the weather was "the first part of what El Niño has in store". People should check checkitsalright.nz before lighting any outdoor fire.

Wellington faces 42 per cent rise in rail network charge

KiwiRail has proposed a 42 per cent increase in the track access charge that Metlink pays to use and maintain Wellington's rail network, Local Democracy Reporting said on 4 December, in a story also carried by RNZ. The first proposal for 2027 to 2030 is about $211 million, up from about $149 million for 2023 to 2026. KiwiRail pointed to higher renewal, electricity and insurance costs, and talks are continuing.

Greater Wellington councillors said the rise came with no promise of better service. Councillor Tom James said: "We don't have an independent regulator to check these prices are fair." Committee chair Ros Connelly contrasted the government's 4 per cent rates cap with a 42 per cent rise in the council's own costs. How the final figure is met could affect fares, rates or services for commuters.

Queensland reverses kindy change for student-visa families

Queensland's Department of Education has reversed a planned change that would have removed free kindergarten for children of parents on student visas, ABC News reported on 4 December. Providers had been told such children would not be eligible for Free Kindy in 2027. One Brisbane kindergarten director said families could have faced fees of up to $8,000 a year and about a third of her enrolments would have been affected.

After questions from the ABC, the department said the letter was an "administrative error" and that nothing had changed for student visa holders. Greens MP Michael Berkman welcomed the reversal but said the notice should never have been sent. The episode matters for international student families, many of whom rely on free kindy while studying.

Canberra libraries trial 24/7 book lockers

From Monday 7 December, Canberra residents can collect reserved library items around the clock from lockers at Civic, Erindale, Gungahlin, Kippax and Woden libraries, the ABC reported on 5 December. Members get an email when items are ready and have 48 hours to collect them. Some lockers will also hold books that can be borrowed straight away.

Libraries ACT's Emily Springett said the lockers do not replace staff or opening hours, according to the ABC. Civic Library also reopens on Monday after repairs to water damage in October. The trial follows community concern over cuts to library opening hours earlier this year.

Sources: ABC News, "Worst of summer weather still to come as 40C heat returns to southern states", 5 December 2026; 1News, "Heat alerts: Parts of NZ are going to get very warm this weekend", 3 December 2026; NZCity/Newstalk ZB, "The first weekend of summer is expected to be a scorcher for several regions", 5 December 2026; Fire and Emergency New Zealand, "Warm weekend means possible fire risk rise, Fire and Emergency warns", 3 December 2026; Local Democracy Reporting via InfrastructureNews and RNZ, "Wellington's Metlink faces fee hike to use rail network", 4 December 2026; ABC News, "Queensland education department backflips on free kindy changes for children of parents on student visas", 4 December 2026; ABC News, "From Monday, book lockers will be located at five libraries across Canberra", 5 December 2026.

Photo: Fire station building in Albury, NSW, via Wikimedia Commons (CC BY-SA 4.0, Thennicke).`,
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Fire_Station_building%2C_Albury_NSW.jpg?width=1280',
    author: 'Downunder Voices Desk',
  },
  {
    slug: 'social-issues-today-news-roundup-5-december-2026',
    publishedAt: '2026-12-04T21:05:00.000Z',
    category: 'social-issues',
    title: `Social issues today, 5 December: Record NSW housing wait list, IVF patient data stolen`,
    summary: `The NSW social housing waiting list has hit a record 73,121 households, and WA has offered grants for granny flats to add rentals. Monash IVF says cybercriminals stole patient health data, and a Stats NZ report gives a new picture of disabled Māori.`,
    body: `A record social housing waiting list in New South Wales, new help for renters in Western Australia, rising youth homelessness, a data breach at a major IVF provider and new figures on disabled Māori lead today's social issues news.

NSW social housing waiting list hits a record

The NSW social housing register reached a record 73,121 households in October, up from fewer than 55,000 three years earlier, ABC News reported on 5 December. In 2025-26, 1,757 new social homes were built in the state while the register grew by more than 4,000 households, according to the ABC. Public construction has fallen from about 10 per cent of new NSW homes in the mid-1980s to about 1.5 per cent.

Martin Kennedy of community housing provider Home In Place told the ABC that falling public investment has left supply unable to keep up with population growth. Housing Minister Rose Jackson said earlier governments had underinvested and the state would keep building and fixing homes. The ABC profiled a Dubbo woman, Sarah Macrae, who has moved between a motel and a women's refuge since losing her community housing rental. "It's not just about losing a house," she said.

WA offers grants for granny flats

The WA government has announced a $9.2 million package that includes grants of $5,000 to $10,000 for owners who build or convert a granny flat to rent out, ABC News reported on 4 December. Together with reopened schemes to bring vacant homes back onto the market, the government expects up to 1,000 extra rentals. It also extended the WA Rent Relief Program for 12 months at a cost of $14.7 million.

Advocates were cautious. Make Renting Fairer WA said the package did not address rent levels or security, and repeated calls for rent caps. Anglicare WA chief executive Mark Glasson told the ABC: "Granny flats will fix a problem today, but they won't be a long-term solution." Planned laws to ban no-grounds evictions remain stalled in the upper house.

Youth homelessness up by a third

The number of young people experiencing homelessness has risen by a third since 2018, ABC's AM program reported on 3 December, drawing on the Australian Institute of Health and Welfare's specialist homelessness services report. Advocates from the Home Time campaign and Upstream Australia said young people are getting stuck in a system that lacks housing and services built for them. The ABC reported more than 20,000 young people are in long-term homelessness.

IVF patients' medical data stolen

Monash IVF, Australia's second-largest fertility provider, says cybercriminals stole patient data after a breach detected on 1 and 2 December, ABC News reported on 4 December. For some patients, health and treatment records were copied, along with names, contact details, dates of birth, Medicare numbers and bank details. The company has not said how many people were affected. Chief executive Victoria Atkinson apologised, and the company said stored embryos, eggs and sperm were not affected, according to the ABC and SBS News. Current and former patients are being warned to be wary of unexpected emails, calls or texts that claim to come from the company.

New picture of disabled Māori

About 184,000 Māori living in New Zealand households are disabled, including about 38,000 children under 15, according to a Stats NZ report released on 3 December using the 2023 Household Disability Survey. Stuff reported that more than a third of disabled Māori miss out on healthcare or equipment they need. Stats NZ spokesperson Nicolette Edgar said tāngata whaikaha Māori were likely to face difficulties with daily activities and in getting support. She also noted that many have strong connections to te reo Māori and are active in their communities.

Disability agency Whaikaha also highlighted on 3 December survey results showing disabled secondary students are far more likely than their peers to report severe depressive symptoms (30.5 per cent against 9 per cent) and bullying (46.5 per cent against 21.5 per cent). The figures come from the Ministry of Social Development's Youth Health and Wellbeing Survey 2025.

Sources: ABC News, "Record number of households on NSW social housing waiting list", 5 December 2026; ABC News, "WA government moves to ease rental market pressure, but advocates aren't convinced", 4 December 2026; ABC AM, "Sharp rise in youth homelessness", 3 December 2026; ABC News, "Medical data stolen in 'alarming' cyberattack on major fertility provider", 4 December 2026; SBS News, "SBS News in Easy English 4 December 2026", 4 December 2026; Stats NZ (via The National Tribune), "Tāngata whaikaha Māori: Experiences of disabled Māori", 3 December 2026; Stuff, "More than a third of disabled Māori miss out on healthcare or equipment", 3 December 2026; Whaikaha, "Disabled young people experience poorer health and wellbeing", 3 December 2026.

Photo: Bathurst Base Hospital, New South Wales, via Wikimedia Commons (CC BY 2.0, Ian Sutton).`,
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Bathurst_Base_Hospital.jpg?width=1280',
    author: 'Downunder Voices Desk',
  },
  {
    slug: 'trade-logistics-today-news-roundup-5-december-2026',
    publishedAt: '2026-12-04T21:04:00.000Z',
    category: 'trade-logistics',
    title: `Trade and logistics today, 5 December: Iran claims three more tankers hit near Hormuz, Australia's trade surplus narrows`,
    summary: `Iran says three tankers struck mines in the Strait of Hormuz, as the UN chief warns shipping disruption is lifting fuel and food prices. Australia's goods trade surplus nearly halved in October as fuel imports jumped.`,
    body: `More mine claims in the Strait of Hormuz, a narrower Australian trade surplus, New Zealand's new role in the CPTPP and an expanded ironsand mine lead today's trade and logistics news.

Three more tankers reported hit near Hormuz

Iran's Revolutionary Guards navy says three oil tankers struck naval mines in the Strait of Hormuz from Thursday night, causing explosions and fires, Reuters and the Associated Press reported on 4 December. According to Reuters, two were hit north of Oman's Khasab port and a third off Musandam, while two other tankers travelling with them turned back. The ships were not named, and neither agency could independently verify the claims.

At the UN Security Council, Secretary-General António Guterres warned that lasting shipping disruption in the Middle East is pushing up fuel, food and fertiliser prices, The National reported. He said: "Navigational rights and freedoms must be fully restored and fully respected." The International Maritime Organization has confirmed 150 attacks on commercial ships in the region this year, according to The National. Brent crude was around US$92 a barrel on Friday, the ABC reported. Australia and New Zealand import most of their fuel, so prolonged disruption feeds through to pump prices and freight costs.

Australia's goods trade surplus narrows

Australia's goods trade surplus fell to $1.54 billion in October from $2.78 billion in September, the Australian Bureau of Statistics reported on 3 December. Exports fell 0.9 per cent, mainly because of lower metal ore and mineral shipments, while imports rose 1.8 per cent, mainly because of fuel. Reuters reported that iron ore and gold exports fell while fuel imports rose sharply. A higher fuel import bill is one way the Middle East conflict shows up in Australia's national accounts.

New Zealand to lead UAE's bid to join CPTPP

Members of the CPTPP trade pact have agreed to begin membership talks with the United Arab Emirates, Indonesia and the Philippines, and New Zealand will chair the working group on the UAE's bid, Trade Minister Todd McClay announced on 3 December, as reported by Inside Government NZ and The Brief (citing RNZ). McClay called it "a good step forward for CPTPP and for New Zealand exporters."

New Zealand already has a free trade agreement with the UAE, in force since August 2025, under which about 98.5 per cent of New Zealand goods exports enter duty free, rising to 99 per cent in January. Indonesia and the Philippines together have about 400 million people, a large potential market for New Zealand and Australian food exporters.

Ironsand mine expansion fast-tracked

The Government has granted fast-track approval to expand Taharoa Ironsands' mine near Kāwhia in Waikato, Infrastructure Minister Chris Bishop announced on 4 December. The company plans to lift output from about 3 million to 5 million tonnes of titanomagnetite a year within five years, mostly for export to China and Japan for steelmaking. An expert panel estimated the operation would add $125 million to $200 million a year in regional spending, and the approval carries conditions on hydrology and ecology. Bishop said: "New Zealand has a wealth of mineral resources and we need to make better use of them."

Strong farm export prices, but costs bite

Rabobank's 2027 agribusiness outlook expects tight global supply to keep returns firm for beef, sheepmeat, venison and dairy, interest.co.nz reported on 4 December. But energy, fertiliser, feed, freight and finance costs are expected to stay high through 2027, partly because of Middle East disruption. Separately, the ANZ World Commodity Price Index rose 2 per cent in November, led by beef and milk powders, according to interest.co.nz.

Labor pushes EU trade deal

In Australia, Labor is pushing to ratify the free trade agreement with the European Union, with Prime Minister Anthony Albanese criticising Coalition figures who oppose it, the ABC reported on 4 December. Dairy groups remain concerned that European producers will gain more from the deal than Australian farmers.

Sources: gCaptain (Reuters), "Iran's Revolutionary Guards Say Three Oil Tankers Hit Naval Mines in Strait of Hormuz", 4 December 2026; Associated Press via KSAT, "Iran says 3 tankers struck mines in Strait of Hormuz, and other Mideast news", 4 December 2026; The National, "UN chief warns Middle East shipping disruptions could lead to new conflicts", 4 December 2026; ABC News, markets live blog, 4 December 2026; Australian Bureau of Statistics, International Trade in Goods, October 2026, 3 December 2026; Reuters via TradingView, "Australia surplus on goods trade narrows to A$1.5 billion in October", 3 December 2026; Inside Government NZ, "CPTPP opens door to UAE, Indonesia, Philippines", 3 December 2026; The Brief, "New Zealand to chair CPTPP working group on UAE bid to join", 3 December 2026; Beehive.govt.nz, "Expansion of NZ's largest ironsand mine fast-tracked", 4 December 2026; interest.co.nz, "Bright outlook for NZ agriculture, but cost clouds linger over 2027", 4 December 2026; interest.co.nz, "What happened today", 4 December 2026; ABC News, federal politics live blog, 4 December 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/trade-logistics-today-news-roundup-5-december-2026',
    author: 'Downunder Voices Desk',
  },
  {
    slug: 'business-cost-of-living-today-news-roundup-5-december-2026',
    publishedAt: '2026-12-04T21:03:00.000Z',
    category: 'small-business',
    title: `Business and cost of living today, 5 December: Woolworths loses fake discounts case, budget update to bring savings`,
    summary: `The Federal Court has found Woolworths misled shoppers with 'Prices Dropped' discounts, as the supermarket also deals with a breach of up to 14 million rewards records. The Treasurer says the coming budget update will be like a mini-budget for savings.`,
    body: `A court ruling and a data breach at Woolworths, signs of a tougher federal budget update and fresh lending and spending figures from New Zealand lead today's business and cost of living news.

Court finds Woolworths misled shoppers on discounts

The Federal Court has found that Woolworths misled shoppers with its "Prices Dropped" promotions, the ABC and the ACCC reported on 4 December. Justice Michael O'Bryan ruled that all 12 sample products tested at trial carried misleading discount claims, because they had not been sold at the higher "was" price for long enough before the price cut, according to the ABC.

The ACCC said its case covered 266 everyday products, including pasta, pet food and laundry powder, between September 2021 and May 2023. The regulator alleged that prices were briefly raised by at least 15 per cent before being "dropped" to a level equal to or above the original price. Penalties have not yet been set, and the ACCC says it will seek an amount large enough to deter other businesses. ACCC chair Gina Cass-Gottlieb called the ruling "an excellent outcome for consumers", the ABC reported. A similar finding was made against Coles in May, with penalties in that case also still to come.

Everyday Rewards data breach

Woolworths has also restricted access to its Everyday Rewards app and website after hackers gained access to a customer database, the ABC reported on 4 December. Up to 14 million customer records may have been accessed, including names, dates of birth, home addresses, emails, phone numbers and rewards card numbers. Woolworths said payment card details, bank details and passwords were not affected and no ransom demand had been received.

Chief executive Amanda Bardwell said: "I want to begin by offering a sincere apology to our customers." Shoppers can still scan their cards in store. Anyone affected should be alert to scam emails, texts and calls that use their personal details.

Budget update described as a "mini-budget" for savings

Treasurer Jim Chalmers said the mid-year budget update (MYEFO), due before Christmas, would be "a bit like a mini-budget when it comes to new savings", the ABC's federal politics coverage reported on 4 December. Tax collections are expected to be $14 billion lower over the four-year budget estimates than forecast in the May budget, according to the ABC.

Prime Minister Anthony Albanese declined to say what would be cut. Shadow minister James Paterson said Australians were losing living standards through inflation and job losses. The detail of any savings, and whether existing support for households is trimmed, will only be known when the update is released.

RBA expected to hold next week

Financial markets were pricing a 98.4 per cent chance that the Reserve Bank will leave interest rates unchanged at its meeting next week, the ABC's markets coverage reported on 4 December. NAB said combined capital city home prices were about 10 per cent below their recent peak after eight months of falls, and expects a further decline before a low point in the June quarter of 2027, according to the ABC.

New Zealand: business borrowing jumps ahead of rate decision

New lending in New Zealand rose 13.8 per cent in October to $14.1 billion, driven by a 60 per cent jump in business lending, interest.co.nz reported on 4 December, citing Reserve Bank figures. New residential mortgage lending was 18.6 per cent lower than a year earlier.

The Reserve Bank's last monetary policy decision of the year is due next Wednesday, and economists expect a 0.25 percentage point increase in the Official Cash Rate from 2.75 per cent, according to interest.co.nz. A rise would push up floating and short-term fixed mortgage rates for many households.

Spending flat as the kiwi dollar slides

ANZ card spending in New Zealand rose just 0.2 per cent in November from October and 3.2 per cent on a year earlier, which interest.co.nz described as below inflation. The New Zealand dollar was trading at about 53.9 US cents, close to its lowest level in 17 years, according to the same report. A weaker dollar helps exporters but makes imported goods, travel and fuel more expensive.

Sources: ABC News, "Woolworths misled customers with fake discounts, Federal Court finds", 4 December 2026; ACCC, "Woolworths misled customers over 'Prices Dropped' claims, Federal Court rules", 4 December 2026; ABC News, "As it happened: Woolworths boss apologises as Everyday Rewards access limited after hack", 4 December 2026; ABC News, "Federal politics: PM says 'we're not complacent' and lessons to be learnt from Victorian election — as it happened", 4 December 2026; interest.co.nz, "Business borrowing helped drive October lending growth", 4 December 2026; interest.co.nz, "What happened today", 4 December 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/business-cost-of-living-today-news-roundup-5-december-2026',
    author: 'Downunder Voices Desk',
  },
  {
    slug: 'world-today-news-roundup-5-december-2026',
    publishedAt: '2026-12-04T21:02:00.000Z',
    category: 'world',
    title: `World today, 5 December: Five killed at Russian nuclear weapons centre, UK and France reject 'fake' transcript`,
    summary: `Five workers died in an explosion at Russia's main nuclear weapons research centre in Sarov, with officials saying no radiation was released. Britain and France have dismissed a Russian-published transcript of a supposed Macron-Burnham call as fake.`,
    body: `A deadly blast inside Russia's main nuclear weapons research centre, a diplomatic row over a transcript that Britain and France say was faked, and dozens of deaths in Indonesia's Papua region lead today's world news.

Five killed at Russian nuclear weapons centre

Five employees of the Russian Federal Nuclear Centre died after an explosion and fire at a site in the closed city of Sarov, about 400 kilometres southeast of Moscow, Reuters reported on 4 December. According to Reuters, the centre's own investigators concluded that a powder charge had detonated by itself during a routine procedure at a workshop making conventional, non-nuclear ammunition. No nuclear material was stored in the area.

Russia's Emergency Situations Ministry confirmed the deaths, and officials said radiation levels were normal and the public was not at risk. The Associated Press also reported that officials said the blast "released no radiation". Reuters noted that Ukrainian drones hit two industrial sites elsewhere in the Nizhny Novgorod region overnight, but Russian officials did not link those strikes to Sarov. Five Sarov scientists were also killed in a rocket test accident in 2019.

Britain and France reject Russian "transcript"

The British and French leaders have rejected a transcript published by Russia that claimed to record a call between French President Emmanuel Macron and British Prime Minister Andy Burnham, the Associated Press reported on 4 December. The document suggested the two leaders had discussed prolonging the war in Ukraine until 2029 and blockading Kaliningrad and Crimea. It first appeared on a little-known blog with no previous posts.

In a joint statement, Mr Macron and Mr Burnham said they "vehemently deny the existence of this call" and accused Moscow of reaching a new low, AP reported. Kremlin spokesman Dmitry Peskov said Russia had no doubt the transcript was genuine, but no evidence has been offered. Russia summoned the British and French ambassadors on Friday to register its concern. The ABC also covered the row.

Rubio tells NATO that Russia is not serious about peace

US Secretary of State Marco Rubio told a closed meeting of NATO foreign ministers in Brussels that Russia has not been serious about a deal to end the war, Reuters reported, citing four unnamed sources. The sources said Mr Rubio called the invasion a major mistake by Vladimir Putin and said Ukraine needed continued support to strengthen its hand in talks. The State Department did not comment.

Reuters said the assessment contrasts with statements from President Donald Trump and his envoys Jared Kushner and Steve Witkoff that Moscow wants a deal. The comments matter for Australia and New Zealand, which both back Ukraine and have sanctions on Russia, because a stalled peace process means continued pressure for military and humanitarian help.

At least 62 dead in Papua riots

At least 62 people have been killed in riots across Indonesia's Papua region since Tuesday, police said on Friday, according to the ABC and Al Jazeera. The worst violence was in Wamena, in Highland Papua, where police said 39 people died. Buildings were set alight there and in Sorong, and more than 11,000 people were evacuated, Al Jazeera reported. Police said rioters targeted people who were not native Papuans.

The ABC reported that the unrest followed protests marking the anniversary of Papua's 1961 independence declaration, and that rumours that Papuan students had been killed in Sulawesi, which police called a hoax, fuelled the riots. President Prabowo Subianto has ordered a full investigation. Papua shares a border with Papua New Guinea and lies just north of Australia, and Canberra and Wellington watch stability there closely.

Life sentences in Hong Kong murder case

A Hong Kong jury has found the ex-husband, former father-in-law and former brother-in-law of model and influencer Abby Choi guilty of her murder in February 2023, Al Jazeera reported on 4 December, citing AFP and AP. Judge Brian Keith sentenced all three men to life in prison. The three had earlier admitted preventing her lawful burial but denied murder. Prosecutors told the court the killing was linked to a dispute over a luxury property.

Sources: Reuters (via Devdiscourse), "Five dead at Russian nuclear arms research facility after ammunition explosion", 4 December 2026; Associated Press (via Local10), "Blast at Russia's main nuclear arms research center kills 5, but officials say no radiation leaked", 4 December 2026; Associated Press (via PBS NewsHour), "Russia complains to UK and France over alleged Macron-Burnham transcript branded as a fake", 4 December 2026; Reuters (via Daily Maverick), "Rubio says Russia not serious about Ukraine peace deal, sources say", 4 December 2026; ABC News, "At least 62 people killed in Indonesia's Papua region following independence anniversary protests", 4 December 2026; Al Jazeera, "Indonesian police report at least 62 people killed in Papua unrest", 4 December 2026; Al Jazeera, "Hong Kong court convicts ex-husband, in-laws of Abby Choi's gruesome murder", 4 December 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/world-today-news-roundup-5-december-2026',
    author: 'Downunder Voices Desk',
  },
  {
    slug: 'new-zealand-today-news-roundup-5-december-2026',
    publishedAt: '2026-12-04T21:01:00.000Z',
    category: 'new-zealand',
    title: `New Zealand today, 5 December: Poll backs fresh election, recounts begin`,
    summary: `A Horizon poll found 47 per cent of New Zealanders support a fresh election, and the Electoral Commission chair says one could be run in six weeks. Recounts began in Wairarapa and Hamilton East while Opportunity criticised the pace of talks with National.`,
    body: `A poll showing strong public appetite for a fresh election, word that a second vote could be organised within six weeks, the start of recounts in two close seats and a fresh cyber attack on a New Zealand media outlet lead today's New Zealand news.

Nearly half want a fresh election, poll finds

A Horizon Research poll published by The Spinoff on 4 December found 47 per cent of respondents support holding a new election after November's close result. Support was highest among Green voters (74 per cent) and Labour voters (70 per cent), and lowest among Opportunity voters (29 per cent), although that last figure is based on only 68 respondents. The online poll of 1,127 adults was taken on 1 and 2 December and has a maximum margin of error of 2.9 percentage points, The Spinoff reported.

The poll also asked what Opportunity should do. Only 12 per cent wanted the party to join a formal coalition, while 49 per cent of Opportunity's own voters preferred it to work from the crossbench. Asked about the result itself, 32 per cent called it completely legitimate and 29 per cent mostly legitimate, and only 9 per cent wanted MMP kept in its current form. The Spinoff's Toby Manhire noted the poll cannot say whether voters would punish a party blamed for forcing a second election.

Second election could be run in six weeks

Electoral Commission chair Simon Moore told The Post that a second election could be run in six weeks rather than the 14 weeks previously suggested, according to The Spinoff's 4 December politics newsletter. On that timeline, a vote called on Waitangi Day could be held by 20 March. The Spinoff reported that the commission has confirmed it is preparing for the possibility, at a cost of up to $180 million.

A separate Spinoff explainer noted there is no legal deadline for forming a government. The longest MMP negotiation, in 1996, took 59 days. A second election would need the caretaker prime minister to consult the other parties and win their agreement.

Opportunity says it is ready to meet every day

Opportunity has signalled frustration with the pace of talks with National. A spokesperson told RNZ the party had been "ready to meet National every day this week" and that staff from the two parties had met when National was available, in a report republished by the Otago Daily Times and Farmers Weekly. RNZ reported that NZ First had not met Opportunity at any level, and that Christopher Luxon and Opportunity leader Qiulae Wong had not met in person since Sunday. National, for its part, told RNZ there had been nearly a dozen meetings.

The Spinoff and Stuff both reported unnamed sources describing the talks as slow, with Stuff's live blog reporting sources saying Luxon had "gone to ground". Neither National nor Luxon has confirmed that description. Opportunity has said its five bottom lines are a starting point, and that it is prepared to walk away, according to The Spinoff.

Recounts begin in Wairarapa and Hamilton East

Judicial recounts requested by National began on Friday, with Hamilton East starting at 9am and Wairarapa at 10am, according to the District Courts website as reported by RNZ. National's candidates lost Wairarapa by 81 votes and Hamilton East by 173, RNZ reported earlier. The Spinoff reported that National concedes the recounts are unlikely to change the result.

The recounts delay the formal return of the writ, which was due on 3 December. Once it is returned, ministers who have left Parliament lose their warrants and Luxon must reassign their portfolios, including finance, which The Spinoff expects to happen next week. Parliament must then meet within six weeks of the writ's return.

The Spinoff hit by cyber attack

The Spinoff said on 4 December its systems had been accessed without authorisation, making it the latest New Zealand media company hit in a run of attacks. It said Allied Media, which publishes the Otago Daily Times, NZME and RNZ had all been targeted in the previous 10 days. About 2 per cent of Spinoff user accounts were affected. Usernames, email addresses, donation details and the last four digits of card numbers may have been seen, but not full card numbers or passwords. The Spinoff said the risk was low, the problem had been fixed and affected people had been contacted. Readers of any affected outlet should watch for suspicious emails that use their details.

Sources: The Spinoff, "New poll reveals appetite for a second election", 4 December 2026; The Spinoff, "How are coalition talks going? And who wants a second election?", 4 December 2026; The Spinoff, "Wtf is going on and other burning post-election questions, answered", 4 December 2026; RNZ (via Otago Daily Times and Farmers Weekly), "'Ready to meet all week': Opportunity takes dig at National's availability for talks" / "National says there's been nearly dozen meetings, as Opportunity takes a dig", 3-4 December 2026; RNZ (via Otago Daily Times), "Big dates loom in parliamentary timeline", 29 November 2026; Stuff, "Live: Luxon's 'gone to ground', negotiations have stalled", 4 December 2026; The Spinoff, "The Spinoff is latest media company to be hit by cyber attack", 4 December 2026.

Photo: Queen Street, Auckland, early morning, via Wikimedia Commons (CC BY-SA 4.0, Sleeps-Darkly).`,
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Queen_Street%2C_Auckland%2C_2023-05-27.jpg?width=1280',
    author: 'Downunder Voices Desk',
  },
  {
    slug: 'australia-today-news-roundup-5-december-2026',
    publishedAt: '2026-12-04T21:00:00.000Z',
    category: 'australia',
    title: `Australia today, 5 December: NSW to end native forest logging, Victoria's new government sets course`,
    summary: `NSW Labor has promised to end public native forest logging by 2030 if re-elected, and Victoria's new Coalition government is signalling its first big decisions, including Treaty repeal. NDIS price limits for unregistered providers will fall from January.`,
    body: `A landmark decision on native forests in New South Wales, the new Victorian government's early moves and changes to NDIS pricing lead today's Australian news.

NSW Labor promises to end native forest logging by 2030

The Minns government has announced that a re-elected NSW Labor government would end logging in public native forests by July 2030, according to a NSW Government media release and ABC News on 4 December. The ABC reported that wood supply agreements, most of which expire at the end of 2028, will not be renewed, and about 1.56 million hectares of native forest will move into the national reserve system. A $310 million package will support affected mill operators, workers and communities, with a further $500 million for publicly owned plantations and timber manufacturing.

Premier Chris Minns called it "a very difficult call", the ABC reported, arguing the hardwood industry relies heavily on taxpayer support. The Nature Conservation Council welcomed the plan, while Timber NSW said the industry was caught off guard. The ABC said about 800 to 1,000 hardwood jobs are affected. Western Australia and Victoria ended native logging in 2024, leaving Tasmania as the only state with a large native logging industry if the policy goes ahead. The pledge comes ahead of the March state election.

Victoria's new government sets its course

Premier Jess Wilson's first week has begun to show the shape of her government, the ABC reported on 5 December. After initial briefings, Wilson said the previous government had been counting on revenue from a Port of Melbourne lease extension that had not been finalised. Former Liberal leader John Pesutto was not given a ministry and has been nominated as Speaker. The ABC said the biggest pending decision is the Suburban Rail Loop, with an independent review due and scrapping the project reportedly among the options.

The government's promise to repeal Victoria's Treaty within its first 100 days continues to draw a strong response. In a separate report on 5 December, the ABC spoke to Aboriginal elders who lived through the era of missions and child removals. Wilson has said replacing the elected Treaty body with a government department would save about $1 billion over 10 years. Gunditjmara woman Aunty Charmaine Clarke, who helped shape the Treaty, told the ABC: "This won't stop us."

NDIS sets lower prices for unregistered providers

From 1 January 2027, NDIS providers that are not registered with the NDIS Quality and Safeguards Commission will have to charge less than registered providers for some supports, according to a Department of Health release on 4 December and the ABC's federal politics coverage. The price limits will be 20 per cent lower for social, economic and civic participation supports and 6 per cent lower for help with daily living.

NDIS Minister Jenny McAllister said the change recognises the extra regulatory costs registered providers face and is meant to encourage more providers to register, the ABC reported. Several categories are exempt, including supported independent living, disability-related nursing and therapy supports. Participants who use unregistered providers may want to check with them how their charges will change in the new year.

Sources: ABC News, "NSW Labor commits to end native forest logging by 2030", 4 December 2026; NSW Government, "Minns Labor Government to phase out public native forest logging by 2030 and invest in the future of NSW's softwood timber industry", 4 December 2026; ABC News, "Jess Wilson prepares Victorians for potholes as she gets into the driver's seat", 5 December 2026; ABC News, "As Victorian Premier Jess Wilson prepares for Treaty's repeal, elders watch in shock", 5 December 2026; Department of Health (via National Tribune), "Pricing changes to improve quality and accountability in the NDIS", 4 December 2026; ABC News, federal politics live blog, 4 December 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/australia-today-news-roundup-5-december-2026',
    author: 'Downunder Voices Desk',
  },
  {
    slug: 'act-youth-training-wage-minimum-wage-freeze-coalition-talks-2026',
    publishedAt: '2026-12-03T21:30:00.000Z',
    category: 'editorial-view',
    title: `Opinion: Young workers' pay must not become small change in the deal-making`,
    summary: `ACT wants a $14.37 training wage for under-20s and a three-year freeze on the minimum wage. With a deal still being negotiated behind closed doors, Opportunity, and every party that says it cares about fairness, should rule both out.`,
    body: `A week after the special votes were counted, New Zealand still does not know who will govern it. The four parties in talks, National, Opportunity, NZ First and ACT, have said very little in public, and RNZ's Jo Moir wrote in an analysis published by 1News on 4 December that there is little sign of progress. Chiefs of staff have been meeting in Wellington all week. The leaders have mostly kept their heads down.

That silence matters, because coalition agreements are where policies that were never properly tested on the campaign trail quietly become law. One of them should worry every family with a teenager in a first job.

What ACT is asking for

ACT's small business package, released in September, would freeze the adult minimum wage at $23.95 an hour for three years and bring in a "training wage" for workers under 20, NEWS WIRE reported on 15 September. The training wage would be 60 per cent of the adult rate, or $14.37 an hour, for a young person's first 12 months with any employer.

Today a young worker starting out is paid at least $19.16 an hour. ACT's rate would cut that by $4.79 an hour, or $191.60 for a 40-hour week before tax, according to NEWS WIRE's calculations. The Council of Trade Unions worked out that a full-time worker on the training wage would earn $29,889.60 a year, almost $20,000 less than an adult doing exactly the same job.

There is a further catch. Because the training rate would apply to the first year with each new employer, the CTU warned that a young person could be pushed back onto it every time they changed jobs. A 17-year-old who moves from a café to a supermarket to a warehouse could spend years on the lowest legal pay in the country.

ACT leader David Seymour has been open about his aims on the adult rate. Of the freeze, he said: "this time I suspect it might get us zero increases."

Why this is the wrong answer

Supporters will point to youth unemployment, and the problem is real. Unemployment among 15 to 19-year-olds reached 25.3 per cent in the June 2026 quarter, up from 23 per cent a year earlier, NEWS WIRE reported. One in four teenagers looking for work cannot find it.

But a teenager's bus fare, phone bill and share of the rent do not fall by a quarter because they are 18. Many young workers are not earning pocket money. They are paying board, supporting siblings, saving for study or living independently. Cutting their pay does not remove those costs. It moves them onto families, onto food banks and onto the welfare system.

The weakness in the job market for young people comes from a slowing economy, not from a minimum wage that is already low. The CTU says the minimum wage has fallen about 4 per cent in real terms since 2023 and sits around 20 per cent below the Living Wage. A full-time minimum wage worker this year earns about $2,076 less than if the rate had kept up with prices, by the CTU's estimate. A three-year freeze on top of that would leave a full-time worker about $3,877 a year worse off by 2029, using Reserve Bank inflation forecasts, the union calculated.

New Zealand already has a starting-out wage set at 80 per cent of the adult rate. It was designed as a balance: a lower rate for genuinely new workers, without letting employers churn through teenagers indefinitely. ACT's plan throws that balance away. It also hands a cost advantage to businesses that rely on young staff over those that pay properly, which is not a level playing field for the many small employers who do the right thing.

Labour's Kieran McAnulty warned in September that a National-led government with ACT would freeze wages and set back under-20s, NEWS WIRE reported. That warning now has a deadline. Whatever goes into a coalition agreement over the next few weeks will shape the pay packets of many thousands of low-paid workers for years.

Where Opportunity comes in

This is where The Opportunity Party has real power. Opportunity has set out bottom lines for any deal, and The Post reported this week that its list of objections to the outgoing coalition's record goes well beyond them, covering pay equity, smokefree laws, the school lunch model, same-day enrolment and the Treaty Principles Bill, according to the Democracy Project's summary of that report.

Opportunity built its brand on evidence-based policy and fairness between generations, including for young people locked out of home ownership. A wage cut aimed only at teenagers fits badly with that message. If Opportunity is serious about giving young New Zealanders a fair go, it should say clearly, before any agreement is signed, that it will not support a youth training wage at 60 per cent or a multi-year freeze of the minimum wage.

Labour and the Greens should keep this issue in front of voters too, inside Parliament and outside it. Low-paid work is not a side issue in a cost of living crisis. It is the cost of living crisis for the people living it.

The other side

ACT argues that higher pay has to come from businesses that are able to grow, and that a cheaper first job is better for a young person than no job at all. "Truly higher wages require businesses that can grow," ACT's small business spokesperson Laura McClure said when the policy was launched. ACT also points to the rise in youth unemployment as evidence that the current settings are not working, and says small firms need lower costs to take a chance on inexperienced staff.

Those concerns deserve a serious response. That response should be better training, apprenticeships, support for employers who take on young people, and an economy that creates jobs, not a pay cut written into a back-room coalition deal that no young voter was ever asked to approve.

What to watch

The next government's agreement will be published once talks finish, and 1News reported the uncertainty could run into the new year. When it is, the first thing to check is the minimum wage clause. If it contains a youth training wage or a freeze, every party that signed it will own that decision. Young workers will remember it.

Sources: 1News/RNZ, "What we learnt in the first week of 'coalition talks'", 4 December 2026; NEWS WIRE, "ACT's minimum wage freeze and training wage", 15 September 2026; New Zealand Council of Trade Unions release via The National Tribune, "$14.37 an hour: ACT's pay cut for young workers", 15 September 2026; Democracy Project news briefing (summarising The Post, "Beyond the bottom lines"), 4 December 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/act-youth-training-wage-minimum-wage-freeze-coalition-talks-2026',
    author: 'Downunder Voices Opinion',
  },
  {
    slug: 'health-nz-primary-care-underspend-put-money-back-into-gps-2026',
    publishedAt: '2026-12-03T21:25:00.000Z',
    category: 'editorial-view',
    title: `Opinion: Health NZ left $430 million of community care money unspent. Put it back into GPs`,
    summary: `Health NZ's annual report shows primary and community services finished hundreds of millions under budget while hospitals ran far over. That is backwards, and the money should be ring-fenced for family doctors, mental health and outreach.`,
    body: `Ask almost anyone who has tried to book a GP appointment this year and they will tell you the same thing: the wait is too long and the cost is too high. So it is hard to explain why Health New Zealand's own accounts show that money meant for care in the community went unspent.

Health NZ's 2025-26 annual report shows primary and community services finished with a surplus of almost $430 million, while hospital and specialist services ran a deficit of $853 million, RNZ reported this week, as summarised by The Brief on 3 December. The Otago Daily Times put the community underspend at $429 million.

In plain terms, money set aside for family doctors and community health was used to cover hospital overspending.

"Robbing Peter to pay Paul"

GP leaders are angry, and they have a point. Dr Angus Chambers, who chairs GenPro, a group representing more than 500 GP practice owners, said Health NZ was "robbing Peter to pay Paul", according to The Brief's summary of RNZ's report. He dismissed the report's statements about early diagnosis and prevention as "words of wind" until they are backed with action.

Chambers argued that spending on general practice reduces hospital admissions and emergency department visits at a lower overall cost. He named aged care, outreach and mental health as areas that could use more investment. WellSouth, the primary health organisation for Otago and Southland, also criticised what the ODT described as a "money-go-round", according to the Democracy Project's summary of that report.

Why this matters

Hospitals are under real pressure, and nobody wants surgery cancelled to balance a spreadsheet. But a system that keeps raiding community care to plug hospital holes is building tomorrow's hospital queue today.

When people cannot afford or cannot get a GP visit, small problems become big ones. Infections become admissions. Unmanaged diabetes becomes amputations and kidney failure. Mental distress that could have been treated early ends up in an emergency department at 2am. Every one of those outcomes costs far more than the GP visit that would have prevented it.

The burden falls hardest on the people with the least: rural communities with no local doctor, Māori and Pacific families, older people on fixed incomes, and working households who put off care because of the fee.

What should happen next

The answer is simple to state. Money allocated to primary and community care should stay there. The next government should ring-fence it in law or in Health NZ's funding rules, so that unspent community money is carried over to expand GP capacity, extend free and low-cost visits, and fund nurse-led clinics, outreach and mental health services, rather than disappearing into hospital deficits.

That approach is consistent with what Labour and the Greens have long argued: that a strong public health system starts in the community. It is also the approach most health economists would recognise as value for money.

The government's case

Health NZ is required to live within its budget, and hospital demand is relentless. From that point of view, moving money to where patients are waiting is sensible management rather than a raid. Health NZ's report also sets out commitments to prevention and early diagnosis.

But commitments are not care. If the underspend reflects services that could not be bought because there are not enough GPs and nurses, the fix is to train and recruit them, not to let the money slip away. Either way, patients deserve a clear account of why $430 million meant for their local clinic ended up somewhere else.

Sources: The Brief (summarising RNZ), "GP group chair says Health NZ is 'robbing Peter to pay Paul'", 3 December 2026; Democracy Project news briefing (summarising the Otago Daily Times, "HNZ 'money-go-round' slammed by primary care providers"), 4 December 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/health-nz-primary-care-underspend-put-money-back-into-gps-2026',
    author: 'Downunder Voices Opinion',
  },
  {
    slug: 'hunter-valley-coal-extension-2045-wrong-call-in-record-heat-2026',
    publishedAt: '2026-12-03T21:20:00.000Z',
    category: 'editorial-view',
    title: `Opinion: Approving coal until 2045 in the hottest year on record is the wrong call. Workers need a real plan instead`,
    summary: `A massive Hunter Valley coal mine extension has been cleared to run into the 2040s. Hunter jobs matter, but locking in hundreds of millions of tonnes of emissions is not the way to protect them.`,
    body: `As Sydney braced for 40-degree heat this week, the federal government approved a massive coal mine extension in New South Wales.

The new federal Environment Protection Authority has cleared the extension of Hunter Valley Operations near Singleton, owned by Glencore and Yancoal, the ABC reported on 3 December. The approval allows the mine to dig 429 million tonnes of mostly thermal coal, largely for export. Burning that coal is expected to produce more than 800 million tonnes of carbon emissions, more than seven times NSW's average annual emissions.

HVO North, which was due to stop operating this month, can now continue for another 19 years. HVO South, which was scheduled to close in 2030, can run to 2042.

The case being made

Environment Minister Murray Watt said the project would deliver a net economic benefit to NSW of almost $5.7 billion, the ABC reported. It supports about 1,500 existing jobs and 600 construction jobs over five years. The approval comes with conditions: a greenhouse gas mitigation plan, a plan to manage emissions from burning the coal overseas, and a requirement that the operator show it is limiting exports to countries with emissions policies consistent with the Paris Agreement. Watt also noted that the NSW Independent Planning Commission approved the project in September.

The Mining and Energy Union called the decision a major win for its members' job security, and Singleton's mayor welcomed it, according to the ABC.

Why it is still a mistake

Those jobs matter, and the people in them deserve certainty. But the conditions attached to this approval do not survive much scrutiny. As the Climate Council's Ben McLeod pointed out to the ABC, nearly every country on Earth has signed the Paris Agreement. Signing it does not mean a country has a plan consistent with it. A condition that almost every buyer can meet is not a real limit.

The NSW Net Zero Commission said last year that new mine expansions are "not consistent with NSW's legislated emissions reduction targets", the ABC reported. More than 500 academics signed an open letter asking for this one to be stopped.

The timing is hard to ignore. Copernicus reported that global temperatures in November averaged more than 2.05 degrees above pre-industrial levels, according to the ABC. Heatwave warnings have covered much of eastern Australia this week. The decision also came only weeks after Climate Change Minister Chris Bowen's unsuccessful push for consensus at COP31.

Australia cannot ask the world to cut emissions faster while approving decades more coal for export. Other countries notice. So do Pacific neighbours, for whom rising seas and stronger storms are not a debate.

What a better deal looks like

The Greens and climate groups have argued for years that the honest choice is not between coal jobs and no jobs, but between a planned transition and an unplanned collapse when export markets dry up. McLeod told the ABC that Hunter workers deserve "a long-term and serious plan" for that transition.

That means public investment in the industries the Hunter already has the skills for: renewable energy manufacturing, transmission, green metals, hydrogen where it makes sense, and the maintenance and engineering work that comes with them. It means guaranteed retraining, income support and early-retirement options for coal workers, negotiated with their union rather than imposed on them. And it means a clear national rule that no new coal expansions are approved, so that communities and investors can plan.

Labor came to office promising stronger climate action than its predecessors. Approving coal to 2045 is not consistent with that promise. Voters who backed Labor, the Greens and the climate independents expected better.

The other side

Supporters of the decision say Australia's coal exports will simply be replaced by coal from other countries if Australian mines close, so cutting supply here would cost jobs without cutting global emissions. They also point to the billions in royalties and tax that fund schools and hospitals. Those arguments carry weight in the Hunter, and any transition has to take them seriously. But they are arguments for planning the end of thermal coal carefully, not for extending it by two decades.

Sources: ABC News, "Massive Hunter mine extension will allow coal extraction until 2045", 3 December 2026; ABC News, federal politics live blog, 3 December 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/hunter-valley-coal-extension-2045-wrong-call-in-record-heat-2026',
    author: 'Downunder Voices Opinion',
  },
  {
    slug: 'sport-today-news-roundup-4-december-2026',
    publishedAt: '2026-12-03T21:07:00.000Z',
    category: 'sports',
    title: `Sport today, 4 December: Scorchers win super over thriller, Piastri's McLaren eyes $14m F1 decider`,
    summary: `Perth Scorchers are into the WBBL final after beating Brisbane Heat in a super over, and McLaren and Red Bull go into the Abu Dhabi finale level on points. The Black Caps are counting down to the first Test in Perth.`,
    body: `A WBBL classic, a multi-million-dollar Formula One finale and a Test series five days away lead today's sport from both sides of the Tasman.

Scorchers into WBBL final after super over

Perth Scorchers beat Brisbane Heat in a super over to reach the Women's Big Bash League final, 1News reported on 4 December. Captain Beth Mooney made an unbeaten century as Perth posted 199 for two from their 20 overs. Brisbane needed 24 from the last over and got there, with Annie O'Neil hitting five boundaries in a row to tie the match.

New Zealand star Sophie Devine scored 47, took two wickets and bowled the final over. In the super over, Perth needed 11 and Devine hit a six and a four before she was out. Mikayla Hinkley struck the winning runs off the penultimate ball. Perth will play Sydney Sixers in Saturday's final, according to 1News.

McLaren and Red Bull level before Abu Dhabi

Oscar Piastri says he is "feeling good" ahead of Sunday's Abu Dhabi Grand Prix, the ABC reported on 4 December. McLaren and Red Bull are tied on 456 points in the constructors' championship, behind champions Mercedes and second-placed Ferrari. The difference between third and fourth is worth about A$14 million in prize money, based on estimates reported by the ABC.

Piastri has finished third in each of the last two races, in Las Vegas and Qatar, and will end the season seventh in the drivers' standings. The race starts at midnight AEDT on Sunday night.

Black Caps five days from Perth

The Black Caps' four-Test tour of Australia begins at Perth's Optus Stadium on 9 December, followed by Adelaide from 17 December, the Boxing Day Test at the MCG and Sydney from 4 January, Sportnation reported. Tom Latham leads a 16-player squad that welcomes back fast bowlers Will O'Rourke, Matt Fisher and Michael Rae.

Latham is on track to play his 100th Test at the MCG, according to Sportnation. O'Rourke told Stuff he was primed for a "bloody exciting" first Test in Perth. Injuries and a heavy schedule have pushed the selectors deep into their seam-bowling stocks, Stuff reported.

Langer weighs in on Sandpapergate statement

Former Australian coach Justin Langer says a 2021 statement from fast bowlers Pat Cummins, Mitchell Starc and Josh Hazlewood and spinner Nathan Lyon created "angst" in the game, the ABC reported on 3 December. The four players denied knowing about the 2018 ball-tampering plan after Cameron Bancroft suggested the bowling group was aware of it.

Langer said it was unusual that the statement was issued without going through Cricket Australia, but added: "They clearly had their reasons." The comments come as Cricket Australia prepares a forum on the scandal. Former England assistant coach Paul Farbrace told the ABC he doubted it would reach a "definitive truth".

Sources: 1News, "Devine earns Super Over redemption as Scorchers book WBBL final spot", 4 December 2026; ABC News, "Piastri finds form ahead of $14m F1 showdown between McLaren and Red Bull", 4 December 2026; Sportnation, "Three quicks return as Blackcaps name Test tour squad", 28 November 2026; Stuff, "Towering Black Caps seamer Will O'Rourke primed for 'bloody exciting' first test", 2 December 2026; ABC News, "Justin Langer accuses Australian bowlers of causing 'angst' with 2021 statement", 3 December 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/sport-today-news-roundup-4-december-2026',
    author: 'Downunder Voices Desk',
  },
  {
    slug: 'community-today-news-roundup-4-december-2026',
    publishedAt: '2026-12-03T21:06:00.000Z',
    category: 'community',
    title: `Community today, 4 December: Orange warnings and fire risk across NZ, Sydney opens cooling hubs`,
    summary: `MetService has issued orange rain and wind warnings for much of the South Island and Wairarapa, with extreme fire risk in Northland. In Sydney, councils have opened cooling spaces as the heatwave peaks.`,
    body: `Wild weather in New Zealand, a heat peak in Sydney and a setback for Bougainville's independence hopes lead today's community news.

Heavy rain, gales and heat alerts across New Zealand

MetService has issued orange heavy rain warnings for the Westland ranges and the headwaters of Canterbury and Otago lakes and rivers, and orange strong wind warnings for Wairarapa and parts of Canterbury, 1News reported on 4 December. A gust of 166km/h was recorded at Cape Turnagain on the North Island's east coast, and Milford Sound had already had more than 60mm of rain.

At the same time, heat alerts are in place for Christchurch and Napier. Hawke's Bay is forecast to reach 32 degrees on Saturday. MetService meteorologist Heather Keats said Monday was "the biggest concern", with a new system expected to bring stronger winds to Southland. She linked the conditions to El Niño.

Extreme fire risk in Northland

Northland faces extreme fire risk on Saturday, and the risk is very high in Gisborne, Hawke's Bay, Wairarapa, Marlborough and Southland, according to 1News. Keats warned that recent burn-offs could flare up in the wind, saying "any sort of little spark can be a nightmare." People in rural areas should check Fire and Emergency's rules before lighting any outdoor fire and keep an eye on local warnings.

Sydney councils open cooling spaces

Several Sydney councils have opened libraries and community centres as places to cool down, the ABC reported on 4 December, as an extreme heatwave peaked across the city. Western suburbs were forecast to reach about 40 degrees on Friday. A cooling hub in Belmore Park near Central Station is offering fans, shade, cold water and kits with sunscreen and hats. St Vincent's Hospital said people experiencing homelessness are especially vulnerable in extreme heat.

A southerly change late on Friday was expected to bring some relief to the coast, but heat inland is forecast to continue into next week, according to the ABC. Checking on older neighbours and people living alone is one of the simplest ways to prevent heat illness.

PNG parliament rejects Bougainville independence

Papua New Guinea's parliament has rejected Bougainville's bid for independence, SBS News reported on 3 December, even though almost 98 per cent of voters backed independence in the 2019 referendum. The vote needed the support of about three-quarters of PNG's MPs. Prime Minister James Marape has suggested another 15 years of self-government for the region.

Bougainville's leaders say they will push ahead with plans to declare independence themselves next year, according to SBS. Lowy Institute analyst Oliver Nobetau described the result as "a major setback for Bougainville leaders." Bougainvillean communities in Australia and New Zealand will be watching closely.

Sources: 1News, "Warm, windy and wet: Kiwis warned of wild weather ahead", 4 December 2026; ABC News, "Heatwave felt in NSW as people search for ways to keep cool this summer", 4 December 2026; SBS News, "What now for Bougainville after PNG rejects bid for independence", 3 December 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/community-today-news-roundup-4-december-2026',
    author: 'Downunder Voices Desk',
  },
  {
    slug: 'social-issues-today-news-roundup-4-december-2026',
    publishedAt: '2026-12-03T21:05:00.000Z',
    category: 'social-issues',
    title: `Social issues today, 4 December: Diet advice puts fruit juice with soft drinks, COVID's summer bump`,
    summary: `Australia's first update to its dietary guidelines since 2013 groups fruit juice with soft drinks and urges as little processed meat as possible. COVID cases are rising again, and low vaccination among older Australians is a health concern heading into summer.`,
    body: `New national diet advice, a summer rise in COVID and a look at why housing has become unaffordable across the developed world lead today's social issues news.

Fruit juice joins soft drinks in new diet advice

The National Health and Medical Research Council has released draft new dietary guidelines for public consultation, the first update since 2013, SBS News reported on 3 December. The draft groups fruit juice with soft drinks, cordial and energy drinks as drinks to limit, and says people should eat as little processed meat as possible, if any.

Plant foods are described as foods to eat "plenty" of, while dairy, eggs, fish and lean poultry are described as "moderate" and lean red meat as "small". The draft also flags that drinks with non-sugar sweeteners may not help with healthy weight. For the first time, sustainability is built into the guidelines, and there is separate advice for people from age 65, or from 50 for Aboriginal and Torres Strait Islander people, with more emphasis on protein. Tim Gill of the Nutrition Society of Australia told SBS: "What we know we should be eating really hasn't changed a lot."

COVID rising again, but vaccination is low

COVID-19 notifications in Australia rose 12.6 per cent in the fortnight to 1 November, SBS News reported on 3 December, although total notifications for the year are about half last year's. In NSW, the share of positive PCR tests at three labs nearly doubled in the week to 22 November.

Adelaide University epidemiologist Adrian Esterman described the rise as a summer bump. "I wouldn't call it a wave," he told SBS. The bigger concern is protection: only 16.9 per cent of Australians aged 75 and over had a COVID vaccine in the six months to 1 November, according to SBS. Older people and those with health conditions can check with their GP or pharmacist about whether they are due for a booster.

Why homes are unaffordable from Sydney to Toronto

A global look at housing by SBS News on 3 December found that house prices relative to incomes have climbed across much of the world, from 9.3 years of household income in 2010 to 11.2 years in 2023. Australian house prices rose more than 50 per cent over the past decade, SBS reported.

Social housing makes up only about 4 per cent of Australia's housing stock, which the Grattan Institute considers low by international standards, according to SBS. Canada, with a similar share, plans to roughly triple its non-market housing starts. In Vienna, 20 to 30 per cent of homes are in the non-market sector, and Finland cut homelessness by 68 per cent between 2008 and 2022.

The federal government told SBS it is investing $47 billion in housing and aims to deliver 55,000 new social and affordable homes by the end of the decade. Opposition housing spokesperson Cameron Caldwell said the key was unlocking supply, adding: "let's not overcook the population."

Sources: SBS News, "No more fruit juice? What's in and what's out in Australia's diet advice shake-up", 3 December 2026; SBS News, "One virus has had an unusually quiet year in Australia. Here's what summer could bring", 3 December 2026; SBS News, "What do Australia, Canada and much of Europe now have in common?", 3 December 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/social-issues-today-news-roundup-4-december-2026',
    author: 'Downunder Voices Desk',
  },
  {
    slug: 'trade-logistics-today-news-roundup-4-december-2026',
    publishedAt: '2026-12-03T21:04:00.000Z',
    category: 'trade-logistics',
    title: `Trade and logistics today, 4 December: More tanker blasts near Hormuz, critical minerals deal slow to deliver`,
    summary: `Iran says another oil tanker hit a sea mine leaving the Strait of Hormuz, keeping pressure on fuel shipping. A year after the Australia-US critical minerals deal, less than $1 billion of $6 billion in promised finance has flowed.`,
    body: `Danger in the world's most important oil shipping lane, slow progress on critical minerals and attacks on Black Sea cargo ships lead today's trade and logistics news.

Another tanker hit near the Strait of Hormuz

Iran's Revolutionary Guards say an oil tanker exploded and caught fire after hitting a sea mine while leaving the Strait of Hormuz by a southern route that Iran considers unauthorised, Reuters reported on 3 December, as summarised by Just Security. The Guards claimed the ship was under US military aircraft protection.

US Central Command has disputed earlier Iranian claims about mines, saying in an earlier case that a tanker was hit by an Iranian missile and drone instead, the South China Morning Post reported. Whatever the cause, every incident raises insurance costs and risk for ships carrying fuel to Asia. Both Australia and New Zealand rely heavily on refined fuel shipped from Asian refineries, so prolonged disruption flows through to prices at the pump. Brent crude was trading at about US$92.87 a barrel on Friday morning, according to the ABC's markets coverage.

Critical minerals deal: big promises, slow money

A year after Australia and the United States signed their critical minerals deal, the two governments have offered more than $6 billion in conditional financing for Australian projects, the ABC reported on 4 December. But less than $1 billion has actually been delivered, according to UTS researcher Marina Zhang, and none of the seven US Export-Import Bank letters of interest had become signed financing agreements as of November.

Only six of the 58 mining projects promoted by Austrade are producing or under construction, according to the ABC, and processing in Australia costs more than double what it does in China. Projects moving ahead include Alcoa's Wagerup gallium refinery in WA and Arafura's Nolans rare earths project in the NT. Wood Mackenzie's Charles Cooper told the ABC that "public finance is essential to de-risk projects."

Russia strikes cargo ships near Odesa

Russia's Defence Ministry says it struck two cargo vessels south-west of Odesa that it claimed were carrying military equipment for Ukraine, Reuters reported on 3 December, as summarised by Just Security. Attacks on shipping near Ukraine's Black Sea ports add to risks and costs on routes that carry grain and other bulk commodities to world markets, including markets where Australian and New Zealand exporters compete.

US moves against Pakistani bank branches over Iran

The US Treasury has moved to cut the UAE branches of Pakistan's United Bank Limited off from US correspondent banking and dollar access, alleging they helped Iran evade sanctions, Reuters reported on 2 December, according to Just Security. Banks and traders that handle Gulf and South Asian trade, including importers and exporters in Australia and New Zealand, may face tighter checks on payments routed through the region.

Sources: Just Security, "Early Edition: December 3, 2026" (summarising Reuters); South China Morning Post, "Oil tanker has exploded in Strait of Hormuz, says Iran's IRGC", 2026; ABC News, markets live blog, 4 December 2026; ABC News, "China still dominates critical minerals processing a year on from Australia-US deal", 4 December 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/trade-logistics-today-news-roundup-4-december-2026',
    author: 'Downunder Voices Desk',
  },
  {
    slug: 'business-cost-of-living-today-news-roundup-4-december-2026',
    publishedAt: '2026-12-03T21:03:00.000Z',
    category: 'small-business',
    title: `Business and cost of living today, 4 December: Revenue downgrades ahead in MYEFO, row over Labor's tax changes`,
    summary: `Next month's federal budget update will include revenue downgrades as unemployment rises, Mark Butler says. Former Labor figures want a rethink of the tax changes, while the Commonwealth Bank's chief backs them.`,
    body: `A tougher budget update, an argument over tax that has spilled into Labor's own ranks, and uncertainty for New Zealand businesses lead today's business and cost of living news.

Budget update to show revenue downgrades

The mid-year budget update due later this month will include revenue downgrades because unemployment is rising, Health Minister Mark Butler said, according to the ABC's federal politics coverage on 4 December. Butler said the update would not "slash and burn". Treasurer Jim Chalmers said on 3 December that "substantial" savings would be part of the update, the ABC reported.

For households, the key questions are which programs are trimmed and whether cost of living support survives. Liberal MP Simon Kennedy did not rule out supporting delays to some infrastructure spending, according to the ABC.

Labor figures urge a rethink on tax

Former Queensland premier Peter Beattie has urged the government to revisit its budget tax changes, saying they had been a "dampener" on the economy, the ABC reported on 3 December. Union veteran Bill Kelty had earlier called for the changes to discretionary trusts to be scrapped. Chalmers replied: "We don't intend to walk them back."

Chalmers said 1.4 million businesses had been created since Labor took office, according to the ABC on 4 December. Opposition Leader Angus Taylor has promised to repeal the changes if elected.

Commonwealth Bank chief backs tax changes

Commonwealth Bank chief executive Matt Comyn has defended the government's changes to negative gearing, capital gains tax and trusts, the ABC's markets coverage reported on 4 December. He said the fall in house prices had put the market on a "more sustainable footing". For first home buyers, lower prices are welcome. For recent buyers with large mortgages, the slide is a source of stress.

Bitcoin slump and a softer dollar

Bitcoin fell more than 11 per cent in a sharp sell-off linked to security worries about quantum computing and AI, according to the ABC's markets coverage on 4 December. The Australian dollar slipped to about 66.2 US cents. The ASX 200 was expected to open flat after Wall Street finished mixed. Anyone holding crypto through a super fund or online platform should remember how quickly its value can swing.

Supermarket giveaway draws complaints

Woolworths is facing criticism over a container giveaway that some shoppers missed out on, with concerns raised about bait advertising, the ABC reported. Customers who believe they were misled by a promotion can contact the store first and then their state fair trading agency or the ACCC.

New Zealand businesses wait on a government

In New Zealand, businesses are feeling the pinch as nervous consumers hold back while there is no certainty about the next government, 1News and RNZ reported on 4 December. Coalition talks have made little visible progress a week after the official result, and the uncertainty could last into the new year. Retailers heading into the Christmas season will be hoping for a deal sooner.

Sources: ABC News, federal politics live blog, 4 December 2026; ABC News, federal politics live blog, 3 December 2026; ABC News, markets live blog, 4 December 2026; 1News/RNZ, "What we learnt in the first week of 'coalition talks'", 4 December 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/business-cost-of-living-today-news-roundup-4-december-2026',
    author: 'Downunder Voices Desk',
  },
  {
    slug: 'world-today-news-roundup-4-december-2026',
    publishedAt: '2026-12-03T21:02:00.000Z',
    category: 'world',
    title: `World today, 4 December: Russian strikes kill 24 and hit German embassy, Eisenkot back on track in Israel`,
    summary: `Russian drone and missile attacks killed at least 24 people across Ukraine and damaged Germany's embassy in Kyiv. In Israel, Gadi Eisenkot's bid to replace Benjamin Netanyahu is back on track.`,
    body: `War in Ukraine, a change of government in Israel, a push to release more Epstein records and a record El Niño lead today's world news.

At least 24 killed in Russian strikes on Ukraine

Russian drone and missile attacks killed at least 24 people across Ukraine and injured 90, according to Ukraine's interior minister, SBS News reported on 3 December. Ten people died in the Kyiv region and six in a strike on Kharkiv's main bus station. An attack cut power to the whole city of Chernihiv, home to more than 200,000 people.

A drone attack in Kyiv damaged the German embassy and blew out its windows while staff sheltered, SBS reported. Germany summoned Russia's ambassador, Reuters and the BBC reported, according to Just Security. President Volodymyr Zelenskyy said: "'Friendship' with these murderers will not change anything for the better." Prime Minister Anthony Albanese reaffirmed Australia's support for Ukraine in a speech in Canberra, the ABC reported.

Eisenkot's bid to oust Netanyahu back on track

Israel's prime minister-elect Gadi Eisenkot appeared back on track to replace Benjamin Netanyahu after six lawmakers allied with Naftali Bennett agreed to negotiate directly with him, Reuters reported on 3 December, as summarised by Just Security. Bennett had rejected a minority government that would rely on Arab parties, briefly stalling the talks.

US Congress votes to force release of more Epstein files

The US Senate has passed a bill to strengthen the law requiring the release of government records on Jeffrey Epstein, SBS News reported on 3 December, a day after the House passed it 419 to 4. The bill would let Epstein's victims, members of Congress and state prosecutors sue the Justice Department over records they believe were wrongly withheld. It now goes to President Donald Trump, who has not said whether he will sign it. The White House and Justice Department oppose the bill, saying about three million pages have already been released.

Record El Niño expected to last into 2027

The World Meteorological Organization has confirmed this year's El Niño is the strongest since records began in the 1950s and expects it to last until at least March 2027, the BBC and the WMO reported, according to Just Security's 3 December summary. El Niño usually brings hotter, drier conditions to much of eastern Australia and more westerly winds to New Zealand, raising fire risk and drought pressure on farmers.

Nepal flood toll rises above 5,000

Nearly 4,000 people listed as missing after Nepal's August floods are now confirmed dead, bringing the overall death toll to 5,366, the BBC reported, as summarised by Just Security on 3 December.

Sources: SBS News, "German embassy in Kyiv hit as Russian strikes on Ukraine leave 24 dead", 3 December 2026; SBS News, "US Congress passed a bill to force the release of more Epstein files. Will Trump sign it?", 3 December 2026; Just Security, "Early Edition: December 3, 2026" (summarising Reuters, BBC News and the WMO); ABC News, federal politics live blog, 4 December 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/world-today-news-roundup-4-december-2026',
    author: 'Downunder Voices Desk',
  },
  {
    slug: 'new-zealand-today-news-roundup-4-december-2026',
    publishedAt: '2026-12-03T21:01:00.000Z',
    category: 'new-zealand',
    title: `New Zealand today, 4 December: Coalition talks stall, Luxon skips NZ-US summit`,
    summary: `A week after the official result, there is little sign of progress in talks between National, Opportunity, NZ First and ACT. Christopher Luxon sent a recorded video to the NZ-US business summit while Winston Peters spoke in person.`,
    body: `Slow coalition talks, a summit the caretaker prime minister did not attend, and new arguments over who was able to vote lead today's New Zealand news.

Little sign of progress in coalition talks

A week after special votes were counted, there is very little evidence that the four parties negotiating a government, National, Opportunity, NZ First and ACT, are any closer to a deal, RNZ's Jo Moir wrote in an analysis published by 1News on 4 December. Opportunity said on 29 November that its team was ready for "a week of progress" and that updates would follow, but none had been given since.

ACT leader David Seymour and NZ First leader Winston Peters met briefly on 1 December, and Christopher Luxon met Peters on 2 December, according to the analysis. The leaders are in Auckland, while their chiefs of staff have been meeting in Wellington. At the same stage of the 2017 talks, Peters already had full offers from both National and Labour. A Cabinet reshuffle cannot happen until the election writ is returned, which has been delayed by National's requests for recounts in Wairarapa and Hamilton East.

Luxon sends a video to NZ-US summit

Luxon did not attend the NZ-US business summit in Auckland on Friday and gave his opening address by pre-recorded video, 1News reported. NZ First leader Winston Peters spoke to the summit in person, 1News reported, after keeping a low profile since the election.

The analysis noted that Luxon must strike a deal with NZ First, a party he once said he would never work with, and repair relations with Seymour and Peters after a bruising campaign.

Labour wants inquiry into enrolment changes

Labour wants an inquiry into the outgoing coalition's changes to enrolment rules, including the end of same-day enrolment, The Post reported, according to the Democracy Project's 4 December news briefing. A Post report earlier this week said tens of thousands of potential voters may have been affected. ACT and NZ First oppose an inquiry, while Te Pāti Māori is conditionally supportive, according to the summary.

Swarbrick takes Gas Security Fund to Auditor-General

Green co-leader Chlöe Swarbrick has asked the Auditor-General to check whether the $200 million Gas Security Fund followed Cabinet's rules, The Post reported, according to the Democracy Project's summary. The Audit Office is evaluating the complaint. Treasury and the Ministry of Foreign Affairs and Trade had flagged loans to Todd Energy as possible subsidies. The caretaker government paused the fund earlier this week.

Mayors question "voluntary" council mergers

Wellington-region mayors dispute the government's description of its Head Start council amalgamation process as voluntary, The Post reported, according to the Democracy Project. A separate New Zealand Initiative report, covered by the NZ Herald, argues against forced amalgamation and for giving councils more revenue and more power.

Sources: 1News/RNZ, "What we learnt in the first week of 'coalition talks'", 4 December 2026; 1News, "Watch live: Winston Peters makes business speech as negotiations drag on", 4 December 2026; Democracy Project, "News Briefing: 4 December 2026" (summarising The Post and the NZ Herald).

Photo: Bowen House, the Beehive and Parliament House, Wellington, by Midnighttonight via Wikimedia Commons (CC BY-SA 3.0).`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/new-zealand-today-news-roundup-4-december-2026',
    author: 'Downunder Voices Desk',
  },
  {
    slug: 'australia-today-news-roundup-4-december-2026',
    publishedAt: '2026-12-03T21:00:00.000Z',
    category: 'australia',
    title: `Australia today, 4 December: Jess Wilson's Victorian cabinet sworn in, ASIO warns of copycat threat`,
    summary: `Victoria's new Coalition cabinet is being sworn in, with the Greens forming the official opposition for the first time. ASIO has warned Jewish groups of a risk of copycat attacks around the Bondi anniversary and Hanukkah.`,
    body: `A new government in Victoria, a security warning ahead of a painful anniversary, a Victoria Cross and a warning about fake news lead today's Australian news.

Wilson's cabinet sworn in

Premier Jess Wilson's new Victorian cabinet is being sworn in on 4 December after the Coalition's landslide win, the ABC reported. Wilson named a 21-member ministry including herself as Premier and Treasurer, SBS News reported, with Nationals leader Danny O'Brien as Deputy Premier and Minister for Roads and Regional Development, and Matthew Guy as Minister for Transport, Ports and Freight and Local Government.

The new government has abolished the climate action portfolio, which environment groups have criticised, according to the ABC. Farming groups welcomed the appointment of Lowan MP Emma Kealy as Agriculture Minister.

Greens become the first minor party opposition

The Greens won eight lower house seats and 14.5 per cent of the primary vote, enough to become the official opposition, SBS reported. Greens leader Ellen Sandell formally claimed the role after a party room meeting, making the Greens the first minor party to form an opposition in Australian history. Labor, which held office for 12 years, was reduced to a handful of seats.

ASIO warns of copycat attack risk

ASIO has warned Jewish groups of a risk of copycat attacks around the first anniversary of the Bondi Beach mass shooting and the start of Hanukkah, the ABC reported on 4 December. Fifteen people were killed at Bondi on 14 December 2025 and a sixteenth victim died in hospital last month. SBS reported that police are stepping up security for Hanukkah. The antisemitism royal commission is due to report on 18 December.

Victoria Cross for former soldier David Hore

David Hore will receive the Victoria Cross, Australia's highest award for bravery in wartime, for his actions in Afghanistan on 13 August 2010, the ABC reported on 3 December. Trooper Jason Brown was critically wounded and died in that action. It is only the seventh Victoria Cross for Australia. Prime Minister Anthony Albanese said: "Because of what he did, people lived." Hore said he was honoured and humbled. The investiture will take place in 2027.

Fake stories target Helen Haines

Independent MP Helen Haines's office has warned about deepfakes and false stories about her circulating online, the ABC and SBS News reported. Haines was hit by a car outside her electorate office in October, in what police are treating as a targeted attack, and had both legs amputated. Readers who see suspicious posts about public figures should check them against reliable news sources before sharing.

Sources: ABC News, "Victorian election results live updates: Jess Wilson's new cabinet to be sworn in", 4 December 2026; SBS News, "See the full list: Victoria's new premier has named her cabinet", 3 December 2026; ABC News, federal politics live blog, 4 December 2026; SBS News, "Police step up Hanukkah security", 3 December 2026; ABC News, federal politics live blog, 3 December 2026; SBS News, "Fake stories about Helen Haines are circulating online. Here's the reality", December 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/australia-today-news-roundup-4-december-2026',
    author: 'Downunder Voices Desk',
  },
  {
    slug: 'auckland-entrust-power-trust-keep-vector-public-not-one-off-cheque-2026',
    publishedAt: '2026-12-02T21:30:00.000Z',
    category: 'editorial-view',
    title: `Opinion: Auckland's power trust belongs to its people. Don't swap it for a one-off cheque and a fire sale`,
    summary: `Mayor Wayne Brown wants to wind up Entrust decades early and pay households a lump sum of up to $7280. The money is tempting, but Aucklanders should be asked a bigger question: who will own the city's power lines in 20 years?`,
    body: `Every September, hundreds of thousands of households in central, east and south Auckland get a small payment that most people barely think about. This year's Entrust dividend was $377, 1News reported. It comes from the trust's 75.1 per cent stake in Vector, the company that owns the poles and wires carrying electricity to their homes.

Auckland Mayor Wayne Brown now wants to end that arrangement decades early. Under his draft long-term plan, reported by 1News on 30 November, the council would ask the next Government for a law change to wind up Entrust long before its scheduled end in 2073. Eligible households would get a one-off payment instead, and the rest of the value would go into the council's future fund.

This column argues that Aucklanders should look past the size of the cheque. The real question is whether a critical piece of public infrastructure stays in public hands, and the mayor's plan does not yet answer it.

What is on the table

1News set out two payout options. The larger one, $7280 per eligible beneficiary, is based on the present value of projected dividends out to 2073. It would leave about $0.8 billion in the council's future fund. The smaller one, $3770, is ten times this year's dividend and would leave about $2.1 billion in the fund. The council could keep a controlling or blocking stake in Vector through that fund, according to 1News, but the report presents this as a possibility, not a commitment.

The mayor makes a fair point about how the dividend works. 1News quoted him saying that paying out dividends means less is available for Vector to invest. He has framed the whole plan around hard choices, saying: "There's no magic money tree so the choice is simple."

Under Entrust's own rules, the people who get the dividend are Vector electricity customers in the district whose name is on the power bill, and the local authorities of the district become the owners of the trust's assets when it is wound up in 2073. In other words, the long-term owners are meant to be Aucklanders, through their council.

Why the cheque is the wrong place to start

A lump sum of several thousand dollars would be welcome in many homes, especially with the cost of living still squeezing families. Nobody should pretend otherwise. But the payout is the least important part of the decision.

Electricity lines are a natural monopoly. There is only one set of poles and wires running down each street, and every household and business has to pay to use them. When a monopoly like that is owned by its customers, the profits come back to the community. When it is owned by private investors, the profits go to them, and the pressure is to lift returns.

That is why the detail about the council's stake matters so much. A plan that pays households out, then gradually sells down the Vector shares to fund other spending, would turn a community asset into a one-off windfall. The money would be spent once. The asset, and the income it earns, would be gone for good.

Nothing in the 1News report says the mayor intends to sell Vector. But the same draft plan includes an asset sales target of $300 million over the decade. Aucklanders are entitled to a clear, written answer before any law change: will the council promise to keep at least a controlling stake in Vector, and will it rule out selling the lines business?

The jobs question

The Entrust proposal sits inside a wider long-term plan that also leans hard on savings. 1News reported that the savings target would rise by $60 million a year, to $166 million by 2029/30. The Public Service Association says the staffing plan puts more than 360 council jobs at risk, and the mayor himself acknowledged to 1News that cutting that many jobs would affect services.

Those cuts and the Entrust payout should be seen together. A council that pays out a windfall with one hand while cutting library hours, park maintenance and frontline staff with the other is not making a simple choice. It is shifting costs from today's ratepayers onto tomorrow's.

There is plenty in the plan worth backing, including $1.1 billion for more City Rail Link trains, $200 million to plan flood protection and three new public pools, according to 1News. Investment in transport and climate resilience is exactly what a growing city needs. The best way to pay for it over the long term is a steady income from assets Aucklanders already own, not a one-off sale.

What a centre-left approach would look like

Labour, the Greens and The Opportunity Party should treat any request for a law change with care. If the next Government is asked to legislate, it should set conditions that protect the public interest.

First, keep Vector in public hands. Any law winding up Entrust early should require the council to hold a controlling stake in the lines company and should make any future sale subject to a binding public vote.

Second, choose the smaller payout. The 1News figures show the lower option leaves about $1.3 billion more in the future fund. That is money that keeps earning for every Aucklander, including renters who never had their name on a power bill and so never got the dividend.

Third, fix the fairness gap. Under the current rules, a landlord or body corporate that pays the power bill gets the dividend instead of the people living in the home. Any transition should make sure tenants are not left out again.

Fourth, protect services. A long-term plan should not rely on hundreds of job losses while it hands out a windfall. If savings are needed, they should come from better procurement and shared services first.

The mayor's case

There is a serious argument on the other side. Mayor Brown says the dividend model holds back investment in the network and that a smaller payout leaves more money invested to earn income for the whole city. Supporters of winding up Entrust also point out that the current system only benefits people in part of Auckland, and that a council-owned fund could spread the gains across the whole region. They argue that rates rises are painful and that some asset recycling is a responsible way to fund new trains, pools and flood defences. Those points deserve a fair hearing in the consultation.

The test

Councillors are due to settle which options go out for public consultation in December, with a committee decision scheduled for 10 December, 1News reported. That gives Aucklanders a real chance to have their say.

When they do, they should ask one question above all: in 2073, or 2040, or 2030, who will own the wires that power our homes? If the honest answer is still "we do", the plan may be worth considering. If it is "whoever buys them", a few thousand dollars today is a poor trade.

This is an opinion column.

Sources: 1News, "Mayor's plan to end Auckland power dividend moots $7000 lump sum", 30 November 2026; Entrust, "Who qualifies" (2026 dividend eligibility), accessed 3 December 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/auckland-entrust-power-trust-keep-vector-public-not-one-off-cheque-2026',
    author: 'Downunder Voices Opinion',
  },
  {
    slug: 'act-maori-seats-referendum-fix-the-overhang-instead-2026',
    publishedAt: '2026-12-02T21:25:00.000Z',
    category: 'editorial-view',
    title: `Opinion: ACT wants a referendum on the Māori seats. Fix the overhang instead, and leave the seats alone`,
    summary: `As coalition talks continue, ACT and NZ First are pushing a binding referendum on abolishing the Māori electorates. The overhang problem is real, but there are fairer fixes that do not take representation away from Māori voters.`,
    body: `This year's election produced an unusually large overhang. On preliminary results, The Spinoff reported, Parliament would have had 11 overhang seats, six for National and five for Te Pāti Māori, taking the House to 131 MPs instead of the usual 120. That is a real problem for MMP, because it weakens the link between the party vote and the make-up of Parliament.

ACT's answer is to abolish the Māori seats. Leader David Seymour told RNZ, as reported by 1News on 24 November, that a binding referendum would need to be held by November 2027 for any change to apply at the 2029 election. He argued that "the proximal cause of the current overhang is the Māori seats". NZ First also backs a binding referendum, according to 1News. With ACT and NZ First now in talks with National and The Opportunity Party about the next Government, this is no longer an abstract debate.

This column argues that the overhang should be fixed, but that scrapping the Māori seats is the wrong way to do it.

The problem is the rule, not the seats

Overhangs happen when a party wins more electorate seats than its party vote entitles it to. That can happen to any party in any electorate. This year, on preliminary figures, National's overhang was larger than Te Pāti Māori's. Abolishing the Māori seats would not have touched National's six.

The Spinoff's guide to fixing MMP, published on 19 November, sets out ten options. Several deal directly with overhangs: capping Parliament at 120, adding compensation seats for other parties, or letting the party vote take priority over electorate wins. Each has trade-offs. But all of them address the rule that creates the overhang, rather than removing one group of voters' electorates.

The independent review already gave us a path

New Zealand has already done the hard thinking. The 2023 Independent Electoral Review recommended removing the overhang and keeping Parliament at 120 seats, The Spinoff reported. RNZ reported in January 2024 that the same review recommended lowering the party vote threshold to 3.5 per cent and entrenching the Māori seats so they would be harder to repeal.

That is a balanced package. It deals with the distortions in MMP while recognising that the Māori seats have a unique place in our constitution. At the time, RNZ reported, Seymour said ACT would block recommendations including what he called "special protection for Māori interests". That is his right. But it means ACT's current push is not a neutral technical fix. It is a long-standing political goal that has found a new justification.

Why the seats matter

The Māori seats were created in 1867. Te Pāti Māori co-leader Debbie Ngarewa-Packer told 1News that removing them would breach Te Tiriti o Waitangi. Co-leader Rawiri Waititi put the party's position simply: "Fix the overhang rule. Leave our electorates alone."

Whether to keep the seats is a decision Māori themselves have been able to influence, by choosing whether to enrol on the Māori roll. Taking that choice away through a national referendum, where Māori are a minority of voters, would be a poor way to settle a question that goes to the heart of the Treaty partnership.

Labour, the Greens and The Opportunity Party should say clearly that the Māori seats are not a bargaining chip in coalition talks. If The Opportunity Party is asked to agree to a referendum as part of any deal, it should ask for the Independent Electoral Review's package instead: a fix for overhangs, a lower threshold, and protection for the seats.

The other side

ACT's case is not without logic. Seymour points out that Te Pāti Māori deliberately asked supporters to give it only their electorate vote, which helped create its overhang, and 1News noted Te Pāti Māori's party vote fell to about 0.6 per cent. The 1986 Royal Commission that recommended MMP also suggested abolishing the Māori seats, The Spinoff reported. ACT argues that equal citizenship means one roll for everyone. Those are arguments voters can weigh. But an honest debate should start from the evidence that overhangs are a problem with the rules, not with Māori representation.

This is an opinion column.

Sources: 1News, "ACT calls for Māori seats to go as MMP overhang fight heats up", 24 November 2026; The Spinoff, "Ten ways to fix MMP, explained", 19 November 2026; RNZ, "Government rejects four voting changes as review lands", 16 January 2024; ODT/RNZ, NZ First and ACT leaders' talks in Wellington, 1 December 2026.

Photo: Bowen House, the Beehive and Parliament House, Wellington, by Midnighttonight via Wikimedia Commons (CC BY-SA 3.0).`,
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Bowen_House_Beehive_Parliament.JPG?width=1280',
    author: 'Downunder Voices Opinion',
  },
  {
    slug: 'myefo-savings-dont-switch-off-home-batteries-target-ev-perk-2026',
    publishedAt: '2026-12-02T21:20:00.000Z',
    category: 'editorial-view',
    title: `Opinion: Labor's mid-year savings hunt should not switch off home batteries. Trim the EV tax perk for high earners first`,
    summary: `Jim Chalmers has left the door open to scaling back battery and electric car subsidies in next week's budget update. If savings are needed, start with the tax break that mostly helps high earners, not the program cutting power bills.`,
    body: `Jim Chalmers has made it clear that next week's Mid-Year Economic and Fiscal Outlook will be about savings, not new help for households. The ABC reported on 2 December that the Treasurer ruled out any further cost-of-living relief beyond extending the freeze that caps some medicines at $25 until 2030. He also left the door open to scaling back the home battery and electric vehicle subsidies, which have cost more than expected.

This column argues that if the Government has to find savings, it should be careful where it cuts. Home batteries are doing what they were meant to do. The electric car tax break is a more obvious target.

A program that worked too well

The Cheaper Home Batteries Program launched in July 2025. According to Finder, more than 600,000 batteries have been installed since then, and SolarQuotes reported that about 35,000 more are still going in every month. That is a remarkable response from households.

The cost has grown with it. Funding started at $2.3 billion and was lifted to $7.2 billion in December 2025, SolarQuotes reported. Treasury is reportedly looking at options such as lower upfront subsidies or making the discount depend on joining a virtual power plant, which lets the grid draw on stored power at peak times.

The program already has cuts built in. Finder reported that the discount shrinks every six months until 2030, with the next scheduled reduction on 1 January 2027. In May this year the Government also cut the incentive for very large batteries, and SolarQuotes reported the average installed size fell from 36 kWh in April to 23 kWh by June. In other words, the scheme is already being tightened.

Energy Minister Chris Bowen argues that household storage is helping lower electricity costs, including for people who do not own a battery, SolarQuotes reported. That matters. When thousands of homes store solar power during the day and use it in the evening peak, it reduces demand for the most expensive power on the grid.

Where to look instead

The electric car tax break is a different story. Introduced in 2022, it was expected to cost $205 million over four years. A government review found it cost about $2 billion in its first three years, SolarQuotes reported. The same reporting cited an industry study showing about 48 per cent of EV buyers using it earn more than $150,000, compared with only 35 per cent of drivers.

Changes are already scheduled. From April 2027, cars over $75,000 get a smaller discount, and from 2029 all EVs do. If the Government needs more savings now, bringing those dates forward or capping the benefit for the highest earners would be a fairer place to start than cutting the battery discount for a family in the outer suburbs.

Prime Minister Anthony Albanese has declined to rule out means-testing both subsidies, SolarQuotes reported. Means-testing the EV perk makes sense. For batteries, a better reform would be to reward households that join a virtual power plant with a larger discount, rather than simply cutting the subsidy for everyone.

The other side

Critics have a case. Inflation is high, and the Coalition argues that big subsidies are adding to price pressure. Shadow energy minister Dan Tehan has blamed what he calls a "batteries blowout" for inflation pressure, SolarQuotes reported, and the Opposition has said it would scrap both programs if it wins the 2028 election. Rohan Martin of the National Automotive Leasing and Salary Packaging Association argues the EV tax break helps outer-suburban families, not just wealthy city dwellers. Spending discipline matters, and the Government is right to review programs that have run far over budget.

But savings should be judged by who pays and what is lost. Cutting a program that is lowering power bills, while protecting a tax break that mainly helps high earners, would be the wrong trade.

This is an opinion column.

Sources: ABC News, federal politics live blog, 2 December 2026; SolarQuotes, "Showdown over battery rebate and EV incentive cuts", 10 November 2026; Finder, "Is the federal home battery rebate being cut? Here's what we know", 9 November 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/myefo-savings-dont-switch-off-home-batteries-target-ev-perk-2026',
    author: 'Downunder Voices Opinion',
  },
  {
    slug: 'sport-today-news-roundup-3-december-2026',
    publishedAt: '2026-12-02T21:07:00.000Z',
    category: 'sports',
    title: `Sport today, 3 December: TVNZ wins A-League rights, All Blacks limit Super Rugby minutes`,
    summary: `TVNZ has taken New Zealand's A-League rights from Sky for five seasons, and the All Blacks will cap players at five Super Rugby games in a row in World Cup year. The Matildas closed 2026 with a late draw.`,
    body: `A shake-up in football broadcasting, a plan to keep the All Blacks fresh for the World Cup and a frustrating finish for the Matildas lead today's sport news from both sides of the Tasman.

TVNZ takes the A-League from Sky

TVNZ has won exclusive New Zealand rights to the A-Leagues for five seasons, from 2027-28 to 2031-32, 1News reported on 2 December. The deal covers both the men's and women's competitions. Sportcal reported that it ends Sky's run as rights holder, which began with the league's first season in 2005.

Every match will be on TVNZ+ through an Event Pass, with the price still to be set. Two matches each week will be free to air, and both Grand Finals will be free, according to 1News. TVNZ will also produce home games for Wellington Phoenix and Auckland FC. For fans who do not have a Sky subscription, that means far more football they can watch without paying. 1News is TVNZ's own news service.

All Blacks to cap Super Rugby runs at five games

All Blacks coach Dave Rennie says players will be limited to five Super Rugby games in a row next season, not counting playoffs, 1News reported. Speaking in London after the final Test of 2026, he said the aim was to have the best players fresh for the business end of the competition and for the World Cup.

The All Blacks played 13 Tests this year and could play up to 15 in 2027, according to 1News. Super Rugby Pacific starts on 12 February. For fans, it means some star players will sit out games, but the national side hopes it will pay off in Australia next spring.

Matildas end the year with a late draw

The Matildas drew 1-1 with Colombia in Geelong on 2 December, the ABC reported. Amy Sayer scored in the 65th minute before Linda Caicedo equalised in the 90th with a strike from outside the box. Australia had beaten Colombia in Canberra a few days earlier.

Sam Kerr was rested, and Teagan Micah returned in goal after a year away, according to Matildas.com.au. Coach Joe Montemurro was honest after the game, telling reporters it "wasn't one of our best performances". The team's next big target is the 2027 World Cup in Brazil.

Wallaroos still waiting on contracts

The Wallaroos are due to go full-time in early January, but players still do not know what their contracts will look like, the ABC reported on 3 December. Their collective bargaining agreement expired at the end of October and part-time deals end this month.

Rugby Australia says it has offered twice as many professional women's contracts and World Cup bonuses in 2029 matching what the Wallabies get in 2027. The players' union wants higher minimum pay, workload protections and private health insurance, according to the ABC. Each side accuses the other of refusing to negotiate. Professional status was meant to be a big step forward for women's rugby in Australia, so a deal matters to the game's growth.

Black Caps turn to Perth

After their drawn home series against India, the Black Caps now head to Australia for four Tests, starting at Perth Stadium on 9 December, cricket.com.au reported. Tom Latham captains a 16-man squad with fast bowler Will O'Rourke back from injury, while Mitchell Santner and Blair Tickner are out injured. New Zealand have not beaten Australia in a Test in 15 years, giving the series extra edge for fans on both sides of the Tasman.

Sources: 1News, "'Game-changer' - TVNZ secures A-League rights for five years", 2 December 2026; Sportcal, "TVNZ ends Sky's long run as A-League rightsholder with five-year deal", 2 December 2026; 1News, "All Blacks outline player management strategy for World Cup year", 1 December 2026; ABC News, Matildas v Colombia live coverage, 2 December 2026; Matildas.com.au, "CommBank Matildas end 2026 with 1-1 draw against Colombia", 2 December 2026; ABC News, "Wallaroos in the dark over contract expectations with professionalism weeks away", 3 December 2026; cricket.com.au, "New Zealand pick seven quicks for Aussie Test tour", 28 November 2026; cricket.com.au, round six Sheffield Shield squads, December 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/sport-today-news-roundup-3-december-2026',
    author: 'Downunder Voices Desk',
  },
  {
    slug: 'community-today-news-roundup-3-december-2026',
    publishedAt: '2026-12-02T21:06:00.000Z',
    category: 'community',
    title: `Community today, 3 December: Kaiteretere reserve returned, Flinders Island fire flares again`,
    summary: `Legal title to Kaiteretere Recreation Reserve has passed to Te Here-ā-Nuku Trust, while Flinders Island residents were told to leave immediately as a bushfire flared again. A beach blockade in Waikato will stay for summer.`,
    body: `A Treaty settlement milestone in Tasman, a renewed bushfire threat off Tasmania and local arguments over beaches, lakes and rubbish lead today's community news.

Kaiteretere reserve returned to Te Here-ā-Nuku Trust

Legal title to Kaiteretere Recreation Reserve, near Motueka, passed from the Crown to Te Here-ā-Nuku Trust on 1 December, 1News reported. The return comes under the Te Here ā Nuku (Nelson Tenths) Act passed in August, which returns land in Te Tauihu, provides $420 million in compensation and corrects the spelling of the name from Kaiteriteri to Kaiteretere.

For families planning a summer holiday, nothing changes: the reserve stays a public recreation reserve and existing bookings continue, according to 1News. Trust chair Jamie Tuuta said the place has "always remained a site of deep cultural significance" for the trust's people. The settlement addresses a promise made in the 1830s that Māori would keep a tenth of land sold to the New Zealand Company, a promise that was never kept.

Flinders Island told to leave immediately

A bushfire that has burned more than 17,000 hectares on Flinders Island, off Tasmania's north-east coast, flared again on 2 December, the ABC reported. Tasmania Fire Service issued a Leave Immediately warning for Wingaroo and surrounding areas as drier and windier weather returned.

The fire has burned for more than a week and residents were forced from their homes the week before, according to the ABC. An evacuation centre is open at the Flinders Arts and Entertainment Centre, and relocated residents can apply for grants of $250 per adult and $125 per child, up to $1,000 per family. The warning comes as much of mainland Australia faces its first major heatwave of the summer.

Kāwhia beach blockade to stay all summer

A pole barrier stopping vehicles on Kāwhia Beach in Waikato will stay in place over summer after talks failed to reach agreement, 1News reported on 1 December. The Onepū Charitable Trust put up the barrier, saying vehicles damage shellfish beds, dunes and bird habitat.

A meeting with Ōtorohanga District Council, Waikato Regional Council and police ended without a deal, and the next meeting is not until February, according to 1News. Mayor Rodney Dow and a councillor suggested removing some poles or allowing quad bikes, but the trust rejected both and wants a permanent legal ban. The district council is considering a bylaw. The dispute shows how hard it can be to balance beach access with protecting the coast.

Iwi warn Rotorua council over wastewater plan

Te Arawa iwi groups have warned Rotorua Lakes Council that any discharge of treated wastewater into Lake Rotorua or its streams is unacceptable, 1News reported on 2 December. Te Tatau o Te Arawa and Te Arawa Lakes Trust say they are prepared to challenge consents if necessary.

A $60 million upgraded treatment plant is due to start early next year, and the current discharge into Whakarewarewa Forest is ending, according to 1News. Councillors will decide on 15 December which disposal options go out for public consultation. Te Arawa Lakes Trust chair Wallace Haumaha said: "Consultation does not mean consent."

Hamilton's dumping bill passes $200,000

Hamilton City Council has spent $226,884 cleaning up illegal dumping between January and November, up 26.7 per cent on last year, 1News reported on 3 December. Litter fines doubled, from 98 to 201, and the council has hired a full-time enforcement officer.

Councillor Sarah Thomson linked the rise to population growth, the cost of living and higher dump fees, according to 1News. The council's resource recovery manager, Trent Fowles, warned dumpers that "you are now more likely to get caught". For ratepayers, every dollar spent on clean-ups is a dollar not spent on other services.

Sources: 1News, "'Significant day': Kaiteretere reserve returned to Te Here-ā-Nuku Trust", 2 December 2026; ABC News, "Drier weather sees bushfire threat return on Flinders Island, off Tasmania's north-east coast", 2 December 2026; 1News, "Waikato beach blockade to stay for summer as talks hit deadlock", 1 December 2026; 1News, "'Unacceptable': Keep treated wastewater out of Lake Rotorua, iwi warns", 2 December 2026; 1News, "Hamilton's illegal dumping clean-up bill soars past $200k", 3 December 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/community-today-news-roundup-3-december-2026',
    author: 'Downunder Voices Desk',
  },
  {
    slug: 'social-issues-today-news-roundup-3-december-2026',
    publishedAt: '2026-12-02T21:05:00.000Z',
    category: 'social-issues',
    title: `Social issues today, 3 December: Super appeal over "close friends", coroner urges joined-up care for young people`,
    summary: `Two Wellington retirees lost an appeal after claiming they were not a couple for NZ Super, and a coroner found agencies missed warning signs before a teenager's death. In Australia, new school data and a report card on children's fitness were released.`,
    body: `Pension rules, care for vulnerable young people, school results and children's health lead today's social issues news.

Retirees lose NZ Super appeal

Two retirees who said they were "close friends" rather than a couple have lost an appeal over their NZ Super payments, 1News and the ODT reported on 2 December. The Social Security Appeal Authority agreed with the Ministry of Social Development that they were in a de facto relationship.

The difference matters: at the time, a single person sharing accommodation received $466.03 a week before tax, while each member of a couple received $384.46, according to 1News. The authority found the pair were emotionally committed and financially linked beyond ordinary flatmates, even though they largely kept their money separate. MSD urged anyone unsure of their status to contact it. With more older people sharing homes to cope with living costs, the case is a reminder of how the rules are applied.

Coroner finds warning signs were missed

A coroner has found that several agencies missed red flags before the death of a 16-year-old in 2020, 1News reported on 2 December. Coroner Ian Telford said Oranga Tamariki repeatedly closed cases with no further action, sometimes without speaking to the children, and that no agency had a full picture of her situation. Her health records did not follow her when she moved between health districts.

The coroner recommended that a senior leader review every Oranga Tamariki decision to close a report of concern without action, and that Oranga Tamariki and Health NZ build a joint plan for young people who need both care and mental health support, according to 1News. Oranga Tamariki said it had improved its practice and that the teenager and her whānau deserved better care. If this story raises concerns for you, you can free call or text 1737 in New Zealand, or call Lifeline on 13 11 14 in Australia.

School data shows what disadvantaged schools can do

Campsie Public School in Sydney's west, where about 98 per cent of students speak a language other than English at home, rated above or well above similar schools in four of five Year 3 areas in newly released My School data, the ABC reported on 2 December. The ABC noted that in 2025 Geelong Grammar spent $51,682 per student, against $23,515 at Campsie.

The release covers about 10,000 schools. Some writing results were withheld because of a technical outage during testing in March, according to the ABC. National attendance rose slightly to 89.1 per cent but remains below the 2019 level of 91.4 per cent, which is also the 2030 target. Principals have urged parents to use the data responsibly rather than as league tables, EducationHQ reported.

Most children not active enough

About three in four Australian children are not getting the recommended daily physical activity, according to the 2026 Active Healthy Kids Australia Report Card, reported by the ABC on 3 December. The rate has not improved since 2014.

Co-author Sam Cassar of CQUniversity told the ABC that children should be doing an average of 60 minutes of activity a day. The report card looks at active play, fitness, school, the environment and government policy. Low activity in childhood is linked to poorer health later in life, which is why researchers want a stronger national response.

International Day of People with Disability

Today, 3 December, is the International Day of People with Disability. The ABC profiled one of Australia's 2026 ambassadors, 19-year-old Jye Swinson from the Redlands, who is non-verbal, communicates by iPad and signs, and performs in musical theatre. "People with disabilities have dreams, talents and so much to offer," he said. The other ambassadors are author Gayle Kennedy and creator Bill Cooper, according to the ABC.

Sources: 1News, "Pair of retirees claimed they weren't a couple to boost their Super", 2 December 2026; ODT, "Couple living like 'close friends' lose appeal over Super", 2 December 2026; 1News, "Multiple red flags missed in lead-up to teen's death - coroner", 2 December 2026; ABC News, "Underprivileged school celebrates NAPLAN success, beats most expensive in some areas", 2 December 2026; EducationHQ, principals call for responsible use of 2026 My School data, 1 December 2026; ABC News, "Three-quarters of Australian children do not meet daily exercise standards", 3 December 2026; ABC News, International Day of People with Disability ambassador, 1 December 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/social-issues-today-news-roundup-3-december-2026',
    author: 'Downunder Voices Desk',
  },
  {
    slug: 'trade-logistics-today-news-roundup-3-december-2026',
    publishedAt: '2026-12-02T21:04:00.000Z',
    category: 'trade-logistics',
    title: `Trade and logistics today, 3 December: US sheep farmers seek 40% lamb tariff, Tasmanian freight help extended`,
    summary: `American sheep farmers want much higher tariffs on New Zealand and Australian lamb, and Canberra has extended boosted freight assistance for Tasmania to 2028. A mānuka honey product exported to Australia has been recalled.`,
    body: `A tariff threat to lamb exporters, longer freight support for Tasmania, a honey recall and fresh debate over the Australia–EU trade deal lead today's trade and logistics news.

US sheep farmers seek much higher lamb tariffs

American sheep farmers are asking for tariffs of up to 40 per cent on lamb from New Zealand and Australia, Farmers Weekly reported on 3 December. The American Sheep Industry Association wants imports above about 86,000 tonnes a year to face a 40 per cent tariff for 12 months, with 20 per cent on imports within that quota.

Those rates would come on top of the existing 1 per cent standard tariff and a 12.5 per cent tariff already in place, according to Farmers Weekly. The US International Trade Commission has found imports cause serious injury to American producers and is due to make recommendations on 24 December, with a decision by President Trump not expected until March. Greenstone Meats, a US importer owned by New Zealand and Australian exporters, estimates a US$43 million tariff bill on its rack sales alone. For sheep farmers in both countries, the US is a high-value market, so a big tariff rise would hit farm incomes.

Tasmanian freight assistance extended

The Albanese Government has extended a 25 per cent boost to Tasmanian Freight Equalisation Scheme rates until 30 June 2028, a year longer than planned, the ABC and Tasmanian Country reported on 2 December. The scheme helps cover the cost of shipping goods across Bass Strait and cost $183.7 million in 2024-25.

An independent review of the scheme was delivered in July but has not been released, despite a Senate order to table it, according to Tasmanian Country. Prime Minister Anthony Albanese said: "Tasmania has unique transport challenges." For Tasmanian farmers, manufacturers and retailers, the extension provides certainty on costs while the review's findings remain unknown.

Mānuka honey recalled over suspected illegal additive

New Zealand Food Safety has recalled Airborne Manuka Honey Multifloral MGO 50+ in 250g and 500g jars from specific batches because of a suspected illegal additive, MPI and 1News reported on 2 December. Information suggests a synthetic compound, DHA, was added before Airborne received the honey from a supplier.

The honey was sold at Four Square, New World and Pak'nSave, and also exported to Australia and Singapore, according to MPI. Food Safety rates the health risk as low and is working with authorities in those countries. Deputy director-general Vincent Arbuckle said this kind of illegal addition "is very rare". Mānuka honey is a premium export, and its reputation depends on trust in its authenticity.

Nationals keep up pressure on EU deal over dairy

Nationals deputy leader Darren Chester has renewed his criticism of the Australia–EU free trade agreement, saying it threatens dairy farmers, the ABC reported on 2 December. He urged Labor and the Greens to visit dairy farms before telling farmers the deal is good for them.

The ABC noted that the deal is expected to widen access to European markets, but the dairy industry believes EU farmers will gain more than Australian ones. In an earlier statement, Chester said Australia imported $858 million of EU dairy in 2025-26 and exported $28 million. The debate is likely to continue as the deal moves towards coming into force.

Sources: Farmers Weekly, "NZ lamb faces the prospect of a fourfold increase in US tariffs", 3 December 2026; ABC News, federal politics live blog, 2 December 2026; Tasmanian Country, "Tasmanian freight assistance boost extended to 2028", 2 December 2026; MPI, "Airborne mānuka honey recalled due to a possible illegal addition to the product", 2 December 2026; 1News, "Airborne mānuka honey recall over possible illegal addition", 2 December 2026; Darren Chester MP, statement on the EU trade deal, 6 November 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/trade-logistics-today-news-roundup-3-december-2026',
    author: 'Downunder Voices Desk',
  },
  {
    slug: 'business-cost-of-living-today-news-roundup-3-december-2026',
    publishedAt: '2026-12-02T21:03:00.000Z',
    category: 'small-business',
    title: `Business and cost of living today, 3 December: Australian growth slows to 0.3%, Auckland median value dips below $1 million`,
    summary: `Australia's economy grew just 0.3 per cent in the September quarter and the Treasurer says no new cost-of-living relief is coming. In New Zealand, Auckland's median home value fell below $1 million for the first time since 2020.`,
    body: `Slower growth in Australia, a symbolic milestone for Auckland house prices and big decisions for two well-known businesses lead today's business and cost of living news.

Australia's growth slows

Australia's economy grew 0.3 per cent in the September quarter and 1.9 per cent over the year, the Australian Bureau of Statistics reported on 2 December. That was below market expectations, the ABC reported. GDP per person was flat in the quarter.

Household spending rose 0.5 per cent, driven by essentials, while discretionary spending fell slightly and the household saving ratio slipped to 5.1 per cent, according to the ABS. Business investment was strong, led by data centre construction. Treasurer Jim Chalmers said the result was consistent with government forecasts, while Opposition Leader Angus Taylor called it "lacklustre". For households, softer growth may reduce pressure for another interest rate rise, economist Isaac Gross wrote in The Conversation.

No new relief in mid-year update

Jim Chalmers has told Australians not to expect new cost-of-living relief in next week's mid-year budget update, the ABC reported on 2 December. The only new relief will be extending the freeze that caps some medicines at $25 until 2030. He described the update as a savings exercise and left open the possibility of scaling back the home battery and electric vehicle subsidies, which have cost more than expected.

Auckland's median home value falls below $1 million

Auckland's median home value has fallen to $999,787, the first time it has been below $1 million since August 2020, 1News reported on 3 December, citing Cotality's November index. Values fell 0.6 per cent in the month and 4.7 per cent over the year.

Nationally, values fell 0.4 per cent in November, the eighth monthly fall in a row, to a median of $786,669, about 19 per cent below the January 2022 peak, according to 1News and Stuff. Cotality's Kelvin Davidson said, "Prices aren't collapsing." First-home buyers made up about 30 per cent of recent Auckland purchases, a sign that lower prices are helping some people into the market.

David Jones reaches a critical point

Bids for department store chain David Jones closed on 1 December, AAP reported. The company entered voluntary administration on 5 November. Interested parties reportedly include current owner Anchorage Capital, New Zealand's James Pascoe Group, Brett Blundy, Solomon Lew, Myer and Allegro Funds.

Eighteen of the chain's 37 Australian stores will close, along with its only overseas store at Westfield Newmarket in Auckland, and more than 1,700 jobs will go, according to AAP and 1News. Chief executive Erica Berchtold told 2GB there was "a lot of interest" from varied parties.

SkyCity hotel sale goes unconditional

SkyCity has told the NZX that all conditions for the $221 million sale of its five-star Grand hotel in Auckland have been met or waived, 1News reported on 2 December. Settlement is due on 15 December. The proceeds will help pay down debt as SkyCity sells assets.

Home consents up over the year

New Zealand consented 3,159 new homes in October, down 11.5 per cent on September, interest.co.nz reported on 2 December, citing Stats NZ. Over the year to October, 40,730 new homes were consented, up 14.6 per cent and the highest for that period since 2022.

Builders say state rules add billions

Builders say different state, territory and local rules add more than $2.2 billion a year to housing costs, the ABC reported on 3 December, citing a Policy Institute Australia report based on a survey of about 400 builders. One modular builder called the separate accreditation rules "utterly insane". Industry groups want more national standards to make homes cheaper to build.

Sources: Australian Bureau of Statistics, Australian National Accounts, September 2026, 2 December 2026; ABC News, markets live blog, 2 December 2026; ABC News, federal politics live blog, 2 December 2026; The Conversation (Isaac Gross), via Yahoo News Australia, 2 December 2026; 1News, "Entrenched fall takes Auckland median house value below $1 million", 3 December 2026; Stuff, "Auckland home values fall below $1m for first time since 2020", 3 December 2026; AAP, "Critical juncture for Aussie retail icon David Jones", 1 December 2026; 1News, "Buyer snaps up SkyCity's five-star Auckland hotel for $221m", 2 December 2026; interest.co.nz, residential building consents for October, 2 December 2026; ABC News, "Industry frustration at 'utterly insane' regulations making housing more expensive", 3 December 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/business-cost-of-living-today-news-roundup-3-december-2026',
    author: 'Downunder Voices Desk',
  },
  {
    slug: 'world-today-news-roundup-3-december-2026',
    publishedAt: '2026-12-02T21:02:00.000Z',
    category: 'world',
    title: `World today, 3 December: Iran threatens Gulf oil, Warren Buffett and Michael Caine die`,
    summary: `Iran has threatened to block Gulf oil exports if the US naval blockade continues, and two giants of business and film, Warren Buffett and Sir Michael Caine, have died. NATO heard a stark warning about Russia's war.`,
    body: `Rising tension in the Gulf, the deaths of two famous figures and new warnings about the war in Ukraine lead today's world news.

Iran threatens Gulf oil exports

Iran's parliament speaker and chief negotiator, Mohammad Bagher Ghalibaf, said Iran would block oil exports from Gulf countries if the US naval blockade of Iranian ports continues, Al Jazeera and Reuters reported on 2 December. Iran's Revolutionary Guards said three tankers had hit naval mines in the Strait of Hormuz.

US President Donald Trump said he no longer believed an agreement with Iran was needed, according to Al Jazeera. The ABC reported that attacks on shipping in the Strait of Hormuz have been running at record levels. Any disruption to Gulf oil can push up fuel prices in Australia and New Zealand, which rely on imported fuel.

Warren Buffett dies aged 96

Warren Buffett, the American investor who built Berkshire Hathaway into a conglomerate of close to 200 businesses, has died aged 96, the ABC and Al Jazeera reported. Berkshire said he passed away peacefully.

Buffett took control of a failing textile firm in 1965 and turned it into one of the world's most valuable companies, according to the ABC. He gave more than US$76 billion of Berkshire stock to charity and pledged to give away 99 per cent of his fortune. His successor as chief executive, Greg Abel, called him "the greatest investor of all time".

Sir Michael Caine dies aged 93

British actor Sir Michael Caine has died aged 93, the ABC and SBS reported on 2 December. His family said he died peacefully at home, surrounded by loved ones.

Born Maurice Micklewhite in south London in 1933, Caine rose to fame in Zulu and starred in The Ipcress File, Alfie, The Italian Job and Get Carter, according to the ABC. Younger audiences knew him as Alfred in the Dark Knight films. He won two Academy Awards and was knighted in 2000. Prince William called him "a true giant of the big screen".

Nvidia's Jensen Huang questioned by Congress

Nvidia chief executive Jensen Huang spent nearly 11 hours answering questions from two US House committees, the ABC and SBS reported on 2 December. He denied passing sensitive information to a woman US authorities reportedly suspect of links to Chinese intelligence, which Beijing denies. Committee chair Brian Mast called his answers "certainly not satisfactory". Huang is due before a Senate committee later this week. Nvidia's chips power much of the world's artificial intelligence, so the case is being watched closely by markets.

Gaza camps flooded

Heavy rain flooded or damaged about 20,000 tents in Gaza's displacement camps, according to Gaza authorities, the ABC and Reuters reported on 3 December. Nasser Hospital in Khan Younis suspended its emergency and radiology units. The UN humanitarian coordinator said about 150,000 tents were waiting outside Gaza for Israeli approval, while Israel's aid agency COGAT said it had let in more than 103,000.

Rubio warns NATO as Russia strikes Kyiv

US Secretary of State Marco Rubio warned NATO foreign ministers in Brussels that the war in Ukraine risked "metastasising" into NATO territory, the ABC reported on 3 December. On the same day, Russian strikes on central Kyiv damaged the National Opera and hit the entrance of the German embassy. President Zelenskyy said 10 people were killed in Kyiv, and a strike on a bus station in Kharkiv killed at least six more, according to the ABC and Al Jazeera.

Sources: Al Jazeera/Reuters, "Iran threatens Gulf oil exports as Trump says he's not looking for a deal", 2 December 2026; ABC News, "With attacks in the Strait of Hormuz at record highs, could we see a return to war?", 1 December 2026; ABC News, "Investor and philanthropist Warren Buffett dies aged 96", 2 December 2026; Al Jazeera, "Warren Buffett, US investor who built Berkshire Hathaway, dies at 96", 1 December 2026; ABC News, "Michael Caine, British star of The Italian Job and Batman trilogy, dies aged 93", 2 December 2026; SBS News, Michael Caine obituary, 2 December 2026; ABC News, "Nvidia CEO denies sharing sensitive information with alleged Chinese spy", 2 December 2026; SBS News, "Nvidia's Jensen Huang denies leaking 'sensitive' information during affair", 2 December 2026; ABC News/Reuters, "Heavy rain floods tents, hospitals in war-battered Gaza", 3 December 2026; ABC News, "Marco Rubio warns Russia's war on Ukraine risks 'metastasising' into NATO", 3 December 2026; ABC News, "Russia strikes heart of Kyiv, damaging historic opera house and German embassy", 3 December 2026; Al Jazeera, "Russian attacks across Ukraine kill at least 17, including eight in Kyiv", 2 December 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/world-today-news-roundup-3-december-2026',
    author: 'Downunder Voices Desk',
  },
  {
    slug: 'new-zealand-today-news-roundup-3-december-2026',
    publishedAt: '2026-12-02T21:01:00.000Z',
    category: 'new-zealand',
    title: `New Zealand today, 3 December: National seeks recounts in two seats, Gas Security Fund put on hold`,
    summary: `National has asked for judicial recounts in Wairarapa and Hamilton East, delaying the formal return of the election writ. The caretaker Government has also paused its $200 million Gas Security Fund.`,
    body: `Recounts in two close seats, the state of coalition talks and a pause on a controversial fund lead today's New Zealand news.

National seeks recounts in Wairarapa and Hamilton East

National has applied for judicial recounts in Wairarapa and Hamilton East, two seats it led on election night but lost after special votes were counted, 1News reported on 2 December. Labour's Kieran McAnulty won Wairarapa by 81 votes over National's Mike Butterick, and Labour's Georgie Dansey won Hamilton East by 173 votes over Ryan Hamilton.

The Electoral Commission had planned to return the writ on 3 December, but that will now wait until both recounts finish, according to 1News. The commission says no judicial recount in New Zealand has ever changed a result by more than 38 votes, and National said it does not expect the outcome to change. The recounts matter because National, ACT and NZ First hold 65 seats, one short of a majority on their own. McAnulty said he would have done the same "if the shoe was on the other foot".

Coalition talks: Peters signals a centre-right deal

ACT leader David Seymour met NZ First leader Winston Peters and Shane Jones in Wellington on 1 December, the ODT reported, republishing RNZ. Seymour called the meeting "very positive". Peters said on social media that NZ First was working with its coalition partners on a plan for a "stable and lasting centre-right government".

National leader Christopher Luxon was not at the meeting but described "good, constructive conversations" when he arrived in Wellington, according to RNZ. Any centre-right government still needs The Opportunity Party's seven MPs to reach a majority.

Opportunity keeps its options open

Opportunity leader Qiulae Wong says the party has five bottom lines for either a coalition or a confidence and supply deal, and that abstaining remains possible if they are not met, 1News reported on 3 December. She said "all of those options are on the table, including abstaining".

National, ACT and NZ First have 65 seats, Labour, the Greens and Te Pāti Māori have 58, and Opportunity has seven, according to 1News. If no government can be formed, the caretaker prime minister would likely advise the Governor-General to dissolve Parliament and call a fresh election.

$200 million Gas Security Fund put on hold

The caretaker Government has paused its $200 million Gas Security Fund for review, 1News reported. Associate Resources Minister Shane Jones made the decision after officials advised that the fund's investments were likely to be treated as fossil fuel subsidies.

Green co-leader Chlöe Swarbrick cited Parliamentary Library research showing ministers told Parliament at least 21 times that the fund was not a subsidy, according to 1News. Trade Minister Todd McClay said decisions on the fund were consistent with New Zealand's trade obligations.

Chief Archivist finds record-keeping failure in PM's office

The Chief Archivist has found that the Prime Minister's Office did not keep full and accurate records of briefings from Fonterra and Z Energy about a climate lawsuit, 1News reported on 2 December, republishing RNZ. One note proposed a short amendment to climate law before the Government announced it would change the law to block such lawsuits.

Archives New Zealand treated the mishandling of records by a former adviser in 2024 as an isolated incident and is taking no further action, according to the report. The Environmental Law Initiative, which requested the information, says questions remain.

Sources: 1News, "National candidates expect little from recounts in two close seats", 2 December 2026; ODT/RNZ, "NZ First working to ensure 'lasting centre-right government' after 'positive' talks with Seymour", 1 December 2026; 1News, "Opportunity's options decoded: From coalition to the cross-benches", 3 December 2026; 1News, "Govt's $200m Gas Security Fund being put on hold", 1 December 2026; 1News/RNZ, "Prime Minister's Office failed to keep accurate records for official information", 2 December 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/new-zealand-today-news-roundup-3-december-2026',
    author: 'Downunder Voices Desk',
  },
  {
    slug: 'australia-today-news-roundup-3-december-2026',
    publishedAt: '2026-12-02T21:00:00.000Z',
    category: 'australia',
    title: `Australia today, 3 December: Extreme heat warning for Sydney, Labor orders review of Victorian wipe-out`,
    summary: `An extreme heatwave warning is in place for Sydney and the NSW coast as a heat dome settles over the continent, and Labor's national secretary will review the party's Victorian election defeat.`,
    body: `Dangerous heat, Labor's soul-searching after Victoria, and new reports on terrorism laws, organised crime and power bills lead today's Australian news.

Extreme heatwave warning for Sydney and the coast

The Bureau of Meteorology has issued an extreme heatwave warning for Sydney, the Illawarra and the NSW South Coast, according to ABC Emergency. The ABC reported that temperatures could reach 40 degrees in every mainland state, with Penrith, Parramatta and Nowra forecast to hit 41 on Friday and Birdsville up to 46 on the weekend.

A heat dome over central Australia could stay in place for more than a week, the ABC said, with some outback towns not dropping below 30 degrees overnight. Extreme heat is dangerous even for healthy people and especially for older Australians and people with medical conditions, so authorities urge people to stay cool, drink water and check on neighbours.

Labor orders review of its Victorian defeat

Labor's national secretary Paul Erickson will lead a joint review with the Victorian branch into the party's heavy defeat in the Victorian election, the ABC reported on 2 December. State Labor won fewer lower house seats than the Greens.

The result has sparked unusually open criticism inside federal Labor. Senator Michelle Ananda-Rajah described the caucus as "dangerously acquiescent", SBS reported, and Ed Husic said MPs should not fear payback for speaking up. Prime Minister Anthony Albanese rejected claims of a culture of fear, saying: "Anyone who calls me in the caucus gets a call back."

Monitor wants "religion" out of terrorism definition

The Independent National Security Legislation Monitor, Jake Blight, has recommended removing religion from the legal definition of terrorism, SBS and the ABC reported on 2 December. He told the National Press Club that 17 terrorist-act charges have been laid this year, about two-thirds of them against children, far above the historic average of four or five a year.

Blight said the conviction rate for Islamic State-type cases is about 84 per cent, compared with about 50 per cent for other categories, according to the ABC. Attorney-General Michelle Rowland said her department, the AFP and ASIO support the current definition, but the Government will consider the report closely.

Organised crime costing up to $95 billion

Organised crime cost Australia up to $94.9 billion in 2024-25, more than 3 per cent of GDP, according to Australian Institute of Criminology estimates reported by the ABC on 1 December. Financial crime schemes are now the most lucrative source of income for criminal groups, and illicit tobacco alone cost the economy $10.3 billion. Australian Criminal Intelligence Commission chief Heather Cook warned that artificial intelligence is making scams "faster, cheaper, more convincing".

Data centres could push up power bills

A boom in data centres could add hundreds of dollars a year to household power bills by 2030 if new energy supply does not keep up, according to Oxford Economics Australia modelling reported by the ABC on 3 December. The modelling estimates an extra $800 a year for a Queensland family of four. The modelling assumes more data centre demand than the industry body Data Centres Australia expects. The federal government is drafting rules that would require large data centres to supply their own energy, which Queensland opposes.

US eyes Cairns Airport for jet fuel storage

The US Defense Department has sought tenders for military jet fuel storage and refuelling services at Cairns International Airport, the ABC reported on 3 December. The plan involves 11 million litres of storage at a civilian airport. Cairns Airport said it had received no formal approach before the ABC contacted it but would welcome a discussion.

Sources: ABC News, "Mainland swelters as Australian summer begins with severe heatwave", 2 December 2026; ABC Emergency, Bureau of Meteorology heatwave warning, 2 December 2026; ABC News, federal politics live blog, 2 December 2026; SBS News, "'Dangerously aquiescent': Why Labor MPs are suddenly breaking ranks over Albanese's leadership", 2 December 2026; SBS News, "'Deeply disturbing': Surging number of children linked to terrorism prompts rethink", 2 December 2026; ABC News, "New figures suggest organised crime is costing Australians $95b a year", 1 December 2026; ABC News, "Power bills could spike if data centre surge outstrips new energy supply, report says", 3 December 2026; ABC News, "US set to grow military presence in northern Australia, earmarking Cairns Airport", 3 December 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/australia-today-news-roundup-3-december-2026',
    author: 'Downunder Voices Desk',
  },
  {
    slug: 'kaitaia-last-timber-mill-closes-wood-processing-jobs-plan-2026',
    publishedAt: '2026-12-01T21:30:00.000Z',
    category: 'editorial-view',
    title: `Opinion: Kaitāia is losing its last timber mill. New Zealand needs a real plan to process its own wood`,
    summary: `About 160 jobs will go when Juken closes the Triboard mill by mid-March, after a $5 million rescue loan request was left undecided. Kaitāia deserves better, and so does every timber town watching its logs leave on ships.`,
    body: `Kaitāia has had a hard year, and on Tuesday it got the news it had been dreading. Juken New Zealand confirmed it will close all operations at the Triboard mill, the town's last timber mill, with the wind-down to be finished by mid-March 2027, 1News reported.

About 160 people work there, according to RNZ's report republished by Farmers Weekly. In August the company's other Kaitāia site, the Northland veneer mill, closed with the loss of 60 jobs. In a town of roughly 6,000 people, that is not a statistic. It is the wages that keep the bakery, the mechanic, the sports club and the local school roll going.

This column argues that these closures were not inevitable, that the decisions made in Wellington this year made them more likely, and that the next government must treat onshore wood processing as a national priority rather than a problem to be deferred.

What happened

Juken put both Kaitāia mills up for sale in March. Woodcentral reported in July that the company's sale process found no viable buyer for the veneer mill, and that local leaders had asked for public backing for an investor consortium. That plan combined an upgraded timber processing operation with a woody biomass fuel plant that would have kept some of the workforce employed. Northland Regional Council chair Pita Tipene was candid that the model "would require investment by the Government." According to Woodcentral, the then acting Prime Minister, David Seymour, turned it down.

The Triboard mill then became the town's last hope. RNZ reported that a consortium led by Wayne Brown asked for a $5 million loan from the Regional Infrastructure Fund to buy the mill. Ministers reportedly decided the request had come too close to the election and left the decision to the next government, which is still not formed weeks after polling day. A separate request for a $20 to $25 million loan to repurpose the veneer mill also failed.

Mr Brown accused the Government of "dropping the ball", RNZ reported. Northland's regional development agency, Northland NZ, called the failure of the two rescue deals "tragic". The Workers First Union's Marcus Coverdale described the closure as devastating for workers and for the Kaitāia businesses that depend on their wages.

Juken says it is still negotiating with a prospective buyer for the land, buildings and other assets, and that buyer intends to restart the mill if a sale goes ahead, according to 1News. That is a thin thread, but it is the reason the decision on the $5 million loan still matters.

Not one mill, but eight

Kaitāia is not an isolated case. The Workers First Union told RNZ that the two Kaitāia mills are the seventh and eighth wood-processing plants to close in two years. The list includes the paper line at Kinleith in Tokoroa, with about 230 jobs, Eves Valley Sawmill near Nelson with about 140, and the Karioi pulp mill and Tangiwai sawmill in the central North Island with about 200 between them.

When the veneer mill closed, the union's Mr Coverdale told Woodcentral that around two-thirds of the wood arriving at that site would now be sent overseas unprocessed. That is the heart of the problem. New Zealand grows enormous volumes of plantation pine, and increasingly we cut it down, put it on a truck and ship it offshore as raw logs. Other countries then capture the jobs and value that come from turning it into timber, panels, packaging and engineered building products.

A small loan was the cheap option

The striking thing about the Triboard decision is the size of the sum. A $5 million loan, not a grant, was the difference between a credible rescue attempt and a closure notice. Set that against what the region now faces: redundancy, families leaving town, lost spending in local shops, and higher welfare costs. Ministers had a fund designed for exactly this kind of regional investment. They chose to leave the call to whoever governs next, knowing that coalition talks could drag on for weeks.

A government that says it is focused on growth and the regions should be able to make a modest, time-limited decision when a town's biggest employer is at risk. Caution about spending public money in an election period is understandable. Caution that costs 160 jobs is not.

What a centre-left plan would do

The centre-left has already set out pieces of a better approach. The Green Party's 2026 manifesto commits to backing local firms that turn plantation timber into higher-value products such as cross-laminated timber for construction, and solid biofuels made from forestry slash, explicitly to keep jobs and development in the regions. It also commits to partnering with Māori-led forestry organisations on whenua Māori, which matters in Te Tai Tokerau.

The Greens have also argued for public ownership where the private market walks away. In 2025, Woodcentral reported, the party proposed that the Kinleith mill be brought into state ownership and used to make cross-laminated timber and biomass products. The previous Labour-led government had supported a feasibility study by Wood Beca, which found in late 2023 that Kinleith could produce cross-laminated timber after a significant upgrade.

Labour should build on that work and put it at the centre of any agreement it is part of. That means three things.

First, a standing regional processing fund with clear rules, so that a viable rescue bid is assessed in weeks, on its merits, whatever the political calendar says. Loans with conditions on local jobs and wages should be the default tool.

Second, using the state's own building programme to create demand. Public housing, schools and hospitals can specify New Zealand-made engineered timber, giving mills the long-term orders that banks want to see before they lend.

Third, a genuine partnership with iwi and local councils. Northland's councils and iwi leaders brought forward a plan for Kaitāia that combined processing with biomass energy. They were not asking for a handout; they were asking for a partner.

The other side

The case against intervention deserves a fair hearing. Juken has pointed to difficult market conditions, falling demand and rising costs, according to earlier 1News reporting, and those pressures are real. Mr Seymour's refusal of the earlier rescue plan reflected a familiar view on the right: that taxpayers should not prop up businesses that cannot pay their way. And ministers reportedly judged that a loan decision so close to the election should wait for a new government with a fresh mandate. Those are serious arguments. But the alternative to a small, conditional loan is not a free market success story. It is a town that loses its last mill and a country that keeps exporting jobs along with its logs.

The test for the next government

Whoever forms the next government will inherit the $5 million question on its first day. If a buyer is still willing to restart the Triboard mill, ministers should make that decision quickly and transparently. And whatever happens in Kaitāia, Labour, the Greens and The Opportunity Party should make onshore wood processing a test of any new government: fewer raw logs on ships, more skilled jobs in timber towns.

This is an opinion column.

Sources: 1News, "Owners of Kaitāia Triboard mill confirm closure of all operations", 1 December 2026; RNZ, report republished by Farmers Weekly, "Kaitāia loses its last timber mill as 160 jobs face the axe", 1 December 2026; Woodcentral, Northland Mill closure report, 21 July 2026; Otago Daily Times/RNZ, Kaitāia mill closure report, 14 July 2026; Green Party of Aotearoa New Zealand, 2026 manifesto, "Food, fibre and forestry"; Woodcentral, "Kinleith Mill must be state-owned and produce mass timber — Greens", 2 May 2025.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/kaitaia-last-timber-mill-closes-wood-processing-jobs-plan-2026',
    author: 'Downunder Voices Opinion',
  },
  {
    slug: 'acc-ai-claim-suspensions-open-the-black-box-2026',
    publishedAt: '2026-12-01T21:25:00.000Z',
    category: 'editorial-view',
    title: `Opinion: ACC is suspending more claims with help from AI. Injured people deserve to see how it works`,
    summary: `Lawyers and doctors say people are losing ACC cover unfairly as suspensions rise and artificial intelligence helps pick which claims to review. The scheme should publish how its tools work, speed up reviews and keep paying people while disputes are heard.`,
    body: `New Zealand's accident compensation scheme rests on a simple promise: if you are hurt, the community will look after you while you recover, and you give up the right to sue. That promise only holds if people trust the way decisions are made. Right now that trust is being tested.

On Tuesday, RNZ's Morning Report examined a sharp rise in ACC decisions to suspend claims, and the possibility that artificial intelligence is playing a part in identifying which claims to suspend. Lawyers and doctors told the programme they were worried people were losing cover unfairly. ACC disputes much of that criticism. It says the increase reflects changes in reporting, and that decisions involving AI always remain subject to human oversight, RNZ reported.

The numbers behind the worry

This did not come out of nowhere. In October 2025 RNZ reported that nearly 8,000 long-term clients had been removed from ACC's long-term claims pool in the year to June 2025, a 20 per cent increase on the year before. ACC Minister Scott Simpson had asked the agency, in his letter of expectations, to focus on long-term claimants. He described the figures as a "huge result", according to RNZ.

Official Information Act figures reported by Insurance Business NZ in December 2025 show why advocates are uneasy about what that result means. Of 10,682 exits including re-entries, 1,941 people were later reclassified as long-term claimants again. Only 13 per cent of those who left had returned to their pre-injury role, and 3.6 per cent had been retrained for other work. For 5,333 exits, ACC could not accurately determine the main reason without reviewing files by hand.

The same report described how ACC uses AI models to scan long-term claims data and flag cases for closer review by staff. ACC says the tools make recommendations and people make the decisions. Advocate Daniel Wood said independent reviews of disputed decisions could take six to eight months, causing serious financial hardship for clients while they wait.

What should change

Human oversight is necessary, but it is not enough on its own. If a system decides who gets looked at first, it shapes who gets cut off. Injured people, their doctors and their lawyers need to know how that works.

First, ACC should publish a plain-English description of every automated tool it uses in claims management: what data goes in, what the tool flags, and how often staff overrule it. Independent auditors should test those tools for errors and bias, and publish the results.

Second, anyone whose weekly compensation is stopped should be told whether an automated tool was involved in flagging their case, and given the evidence relied on.

Third, payments should continue while a review is under way, with a firm time limit on reviews. When a reviewer overturns a decision months later, a person who has already lost income, or their home, cannot simply be put back where they were.

Fourth, ACC should report every quarter how many people leave the long-term pool and why: returned to work, retrained, recovered, or cut off on causation grounds. A target to reduce numbers is meaningless unless we know whether people are actually better.

Labour, the Greens and The Opportunity Party should make these safeguards a condition of any support for the next government's ACC policy. Transparency costs little, and it protects the scheme's legitimacy as well as the people who depend on it.

The government's case

ACC and the minister have a reasonable case to make. Weekly compensation was never meant to be permanent for people who can work, and ACC says its new case management teams help people return to work and independence. ACC's chief executive, Megan Main, has said decisions are made case by case using clinical evidence, that a review process exists for people who disagree, and that levy-funded treatment has to be limited to injury-related care. The agency says its AI tools only identify cases for a person to assess.

Those are fair points. But a scheme funded by every worker, employer and motorist in the country cannot ask for trust while keeping its methods out of view. Open the black box, and let the evidence show whether the rise in suspensions is about recovery or about cost.

This is an opinion column.

Sources: RNZ Morning Report, "ACC defends growing use of AI in claims decisions", 1 December 2026; RNZ, "ACC stops payments to record numbers of long-term clients", 28 October 2025; Insurance Business NZ, "ACC faces scrutiny over long-term exits and AI use", 10 December 2025.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/acc-ai-claim-suspensions-open-the-black-box-2026',
    author: 'Downunder Voices Opinion',
  },
  {
    slug: 'hobart-council-scraps-short-stay-limits-renters-pay-2026',
    publishedAt: '2026-12-01T21:20:00.000Z',
    category: 'editorial-view',
    title: `Opinion: Hobart has the tightest rental market in Australia. Scrapping its short-stay limits was a mistake`,
    summary: `Hobart City Council has voted 5-4 to drop planned limits on turning whole homes into short-stay rentals, in a city with a 0.4 per cent vacancy rate. Renters will pay for it, and the council should think again.`,
    body: `If any Australian city needed to protect its supply of long-term rental homes, it is Hobart. In October the city's rental vacancy rate was 0.4 per cent, the lowest of any capital, according to SQM Research figures reported by the ABC. Only 114 homes were available to rent across the whole city. A healthy market usually sits at 2 to 3 per cent.

On Monday night, Hobart City Council voted 5-4 to withdraw the previous council's plan to restrict new conversions of whole homes into short-stay accommodation in residential areas outside the CBD, the ABC reported. Existing short-stay properties would not have been affected. The limits had been approved only in August.

Why the limits mattered

Tenants' Union of Tasmania principal solicitor Ben Bartl told the ABC that Hobart lost about two homes every three weeks to short-stay conversions over the past five years, and that the city has one of the highest densities of short-stay accommodation in the country. He said the council had "squibbed" a chance to stop the loss.

That steady drain matters in a city where, according to an SGS Economics and Planning report published in November and cited by the ABC, rental affordability is at a record low. Hobart is now the second least affordable city in Australia, behind Perth. Mr Bartl said the average renting household spends about $36,000 a year on rent.

Every house that becomes a holiday let is one fewer home for a nurse, an apprentice or a family on a waiting list. A cap on new conversions does not take anything away from current owners. It simply stops the problem getting worse while new homes are built.

Shelter Tasmania said it was highly disappointed, and had urged councillors to keep the policy because the market will not look after long-term renters by itself. The Tasmanian Greens called the reversal a step backwards that would mean fewer homes and more pain for renters. They are right.

The other side

Supporters of the reversal made their case openly. The motion's movers, councillors Simon Behrakis and Louise Elliot, argued that short-stay homes house mobile workers, people repairing their own homes, and patients and carers, and called the original decision ideologically motivated. Lord Mayor Charles Wooley said he did not want to force homeowners to use their property in a particular way. Councillor Harvey Lennon, a former head of Hobart City Mission, said the greatest need on the social housing waiting list is for one- and two-bedroom homes, which short-stay limits would not deliver, and argued for converting existing spaces and building medium-density units. The Short Term Accommodation Association Australia called for a balanced, evidence-based approach, and the Tasmanian Chamber of Commerce and Industry said the vote showed Hobart was open for business.

Councillor Lennon's point about building more small homes is a good one. But it is not an argument against protecting the homes Hobart already has. New supply takes years. Losing an existing house to the short-stay market takes a few weeks.

What should happen now

The council should reinstate a cap on new whole-home conversions in residential zones, with sensible exemptions for genuine medical and worker accommodation, and review it after two years against hard data on rents and vacancies.

The Tasmanian Government should also stop leaving this to individual councils. A statewide framework, with a register of short-stay properties, a fair levy on whole-home holiday lets that funds social housing, and consistent rules across council boundaries, would stop the problem simply moving from one suburb to the next.

Labor and the Greens around the country have argued that housing is first a home and only second an investment. Hobart, with the tightest rental market in Australia, is where that principle should be easiest to defend. The council has made the wrong call, and renters will feel it.

This is an opinion column.

Sources: ABC News, "Hobart council reversal of short-stay restrictions draws ire", 2 December 2026, citing SQM Research (October 2026) and SGS Economics and Planning (November 2026).

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/hobart-council-scraps-short-stay-limits-renters-pay-2026',
    author: 'Downunder Voices Opinion',
  },
  {
    slug: 'sport-today-news-roundup-2-december-2026',
    publishedAt: '2026-12-01T21:07:00.000Z',
    category: 'sports',
    title: `Sport today, 2 December: Rain denies Black Caps in Christchurch, Pallister breaks world record`,
    summary: `Rain washed out the final day of the second Test in Christchurch, leaving the Black Caps and India to share a drawn series, while Australian swimmer Lani Pallister set a 400m freestyle world record in Beijing.`,
    body: `Rain in Christchurch, a world record in the pool and a busy week of selection talk in Australian cricket lead today's sport news. Here is what happened, and why it matters to fans on both sides of the Tasman.

Rain ends Black Caps' hopes against India

The Black Caps were denied a chance to win the second Test against India at Hagley Oval when rain wiped out the final day, Al Jazeera and Sky Sports reported on Tuesday. New Zealand made 356 and 307 for five declared, while India replied with 246 and were 150 for one in their second innings, chasing a target of 418, when play was abandoned. With the first Test in Wellington also drawn, the two-match series finished level.

Rachin Ravindra was named player of the match for his second-innings 120, and India's KL Rahul, unbeaten on 62 when the rain came, was player of the series, according to Al Jazeera. Captain Tom Latham called it "Obviously frustrating to finish an exciting series in this fashion." Stuff also reported the draw on Tuesday. Al Jazeera noted both sides had wanted a win to boost their World Test Championship hopes, and that New Zealand now head to Australia for a four-Test series starting in Perth on 9 December.

Pallister breaks world record in Beijing

Australian swimmer Lani Pallister won the women's 400m freestyle at the World Short Course Championships in Beijing in a world record of 3:49.35, the ABC reported. She became the first woman to swim the event in under 3 minutes 50 seconds, beating the mark Summer McIntosh set in 2024 by 0.9 seconds. Jenna Forrester took silver in 3:53.95, giving Australia first and second.

The ABC said Sam Short won the men's 1500m in 14:09.38, an Australian record that broke Grant Hackett's 2001 mark, and the men's 4x100m freestyle relay team won bronze in an Australian record of 3:02.67. Short said: "Winning is so fun; competition is so fun."

Nathan Lyon to play on after Test axing

Nathan Lyon, left out of Australia's squad for the New Zealand series, wants to keep playing and was expected to turn out for New South Wales in the Sheffield Shield against Western Australia this week, AAP reported. Uncapped Western Australian off-spinner Corey Rocchiccioli has taken his place for the first Test.

The 39-year-old has played 145 Tests and is second on Australia's list of Test wicket-takers, according to AAP. Chair of selectors George Bailey said the selectors wanted Lyon to keep playing ahead of a coming tour of India, adding: "I hope it's not the end." The decision affects one of the longest-serving members of the Test side.

Hussey defends young T20 picks

Former Test batter Mike Hussey, now a consultant coach with Australia, has rejected criticism from Allan Border of the national T20 selections, the ABC reported, using AAP copy. Border had said some picks defied belief and questioned choosing players on potential rather than performance.

Hussey said the series against England was a good chance to give emerging players international experience, and that the crowded schedule makes it hard for players to perform in all three formats. "I don't think we are devaluing it," he said. England led the five-match series 3-1 before the final game in Canberra.

Jordie Barrett named world's best player

All Blacks centre Jordie Barrett has been named World Rugby's men's 15s player of the year for 2026, ESPN reported on Monday. He is the seventh All Black to win the award, and he and his brother Beauden, who won in 2016 and 2017, are the only siblings to do so, according to an AFP report published by rugby.com.au.

ESPN said Barrett co-captained the Hurricanes to the Super Rugby title and led the All Blacks for the first time in their final Test of the year, against England. Head coach Dave Rennie said: "Jordie is an incredibly deserving recipient of this award." The rugby.com.au report noted New Zealand No 8 Kaipo Olsen-Baker had already been named women's player of the year in October.

Sources: Al Jazeera, 1 December 2026; Sky Sports, 1 December 2026; Stuff, 1 December 2026; ABC News, 2 December 2026 (swimming); AAP, 30 November 2026; ABC News/AAP, 2 December 2026 (cricket); ESPN, 30 November 2026; rugby.com.au/AFP, 30 November 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/sport-today-news-roundup-2-december-2026',
    author: 'Downunder Voices Desk',
  },
  {
    slug: 'community-today-news-roundup-2-december-2026',
    publishedAt: '2026-12-01T21:06:00.000Z',
    category: 'community',
    title: `Community today, 2 December: Heatwave grips Australia as Kaitāia mill closure confirmed`,
    summary: `An early-summer heatwave is pushing temperatures to 40C in every mainland Australian state, while Kaitāia in Northland is losing its last timber mill and about 160 jobs.`,
    body: `Summer has started hot on both sides of the Tasman. Here are the local and regional stories affecting communities in Australia and New Zealand over the past two days.

Heatwave hits mainland Australia

An early-summer heatwave is set to push temperatures to 40C in every mainland state and as high as 46C in the interior, the ABC reported on 2 December. ABC meteorologist Tom Saunders wrote that the peak would bring temperatures "up to 14 degrees Celsius above average for December".

According to the ABC, Sydney faces a severe to extreme heatwave from Wednesday to Sunday, with 37C forecast in the city and above 40C in the western suburbs on Friday. Western Queensland, northern South Australia, inland Western Australia and the Northern Territory face low-intensity to severe heatwaves lasting into next week, and some outback towns may stay above 30C overnight. The ABC noted that severe heatwaves are hardest on older people and those with medical conditions, and that warm nights make it harder for the body to recover.

Dry summer and fire risk ahead for New Zealand

Earth Sciences New Zealand expects a hotter and drier summer than usual for much of the country, 1News reported on 1 December. The eastern North Island, from Gisborne to Wairarapa, is the biggest drought concern, and wildfire risk is raised in Northland, Auckland, Hawke's Bay and Wairarapa, according to the report.

Chief scientist Chris Brandolino told 1News the El Niño pattern had not yet peaked and its effects could last into autumn. The west and south of the South Island may instead get heavy rain, strong wind and cool spells, 1News reported. Farmers, councils managing water supplies and holidaymakers are all likely to feel the effects.

Kaitāia to lose its last timber mill

Juken New Zealand has confirmed it will close its Triboard mill in Kaitāia, 1News reported on 1 December, with operations to wind down by mid-March 2027. RNZ, in a report republished by Farmers Weekly, said about 160 jobs would go after the company failed to reach a binding deal to sell the site.

According to RNZ, workers are being offered financial advice, wellbeing support and help finding new jobs, and a union described the closure as devastating for the town's businesses as well as for staff. A Juken director told 1News the company's focus was on helping affected employees. RNZ reported that the town's veneer mill closed in August with the loss of 60 jobs.

Bushfire worries in a Margaret River town

Residents of Gracetown, north-west of Margaret River in Western Australia, are increasingly worried about bushfire risk, the ABC reported on 1 December. They told a council meeting that long grass and low town water reserves left the hilltop town exposed.

The Shire of Augusta Margaret River said maintenance had been held up by late spring rain and would be done as soon as possible, and that the water tank at the local brigade shed was full, according to the ABC. The shire also plans to trial a seasonal village this summer for seasonal workers and people caught camping illegally, the ABC reported.

Huntsman spiders likely settled in Napier

Australian grey huntsman spiders have probably established a local population in Napier, an expert told 1News on 1 December, after a hand-sized spider was filmed on a street near the port. Stuff also reported the sighting.

Lincoln University entomologist Cor Vink told 1News the spider was "definitely an invasive species", but said grey huntsmen are not aggressive and people who find one at home should leave it alone. He said the spiders have been recorded in the same parts of Napier for three or four years, according to 1News.

Auckland park could close for years under tunnel plan

Building a new road tunnel under the Waitematā Harbour could close Auckland's Victoria Park for seven years, according to NZTA documents released by the Government, 1News reported on 1 December. The park would be used as a construction laydown area, the report said.

Cost estimates in the released papers remain redacted, 1News reported. Cabinet has not adopted NZTA's tunnel recommendation, has ordered a new business case and has deferred a decision on a second harbour crossing to 2027, according to 1News.

Around the regions

In Queensland, South Burnett Regional Council says vandalism of toilets, memorials and playground equipment in Kingaroy, Murgon and Nanango is costing ratepayers thousands of dollars, the ABC reported on 1 December. Bundaberg Regional Council has started its annual mosquito surveillance and is filling empty shop windows in the city centre with large prints of local artworks, according to the ABC.

Sources: ABC, 1 December 2026 (South West and Great Southern WA briefing; Wide Bay briefing); ABC, 2 December 2026; 1News, 1 December 2026 (three reports); Stuff, 1 December 2026; RNZ via Farmers Weekly, 1 December 2026.

Photo: Stoke Main Road in Stoke, Nelson, by Ulrich Lange via Wikimedia Commons (CC BY 3.0).`,
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Stoke%2C_Stoke_Main_Road.jpg?width=1280',
    author: 'Downunder Voices Desk',
  },
  {
    slug: 'social-issues-today-news-roundup-2-december-2026',
    publishedAt: '2026-12-01T21:05:00.000Z',
    category: 'social-issues',
    title: `Social issues today, 2 December: Week-long emergency wait at Westmead, ACC's use of AI questioned`,
    summary: `A mental health patient waited more than 169 hours in a Sydney emergency department before getting a ward bed, the ABC reported, while RNZ examined a rise in ACC claim suspensions and the agency's use of artificial intelligence.`,
    body: `Mental health care, accident compensation, maternity services and harm reduction lead today's social issues news from both sides of the Tasman. Here is what was reported over the past two days, and why it matters.

Week-long emergency wait at Westmead

The ABC reported on Monday that a mental health patient spent more than 169 hours, about seven days, in the emergency department at Sydney's Westmead Hospital before being admitted to a ward. Western Sydney Local Health District apologised to patients who had faced long waits and said it would formally review the case. According to the ABC, NSW Mental Health Minister Rose Jackson and Health Minister Ryan Park met the district's leaders about waiting times.

The report said the state is building a new Westmead Centre for Mental Health, and that health ministers will meet next month to negotiate the next national mental health and suicide prevention agreement. Giancarlo de Vera of the consumer group BEING told the ABC: "He isn't broken, the system is". For families, the case shows how long people in crisis can wait when there are not enough beds.

ACC's use of AI under scrutiny

RNZ's Morning Report has been looking at a sharp rise in decisions by ACC, New Zealand's accident compensation scheme, to suspend claims, and whether artificial intelligence is helping to identify claims for suspension. RNZ reported that lawyers and doctors are worried people are losing cover unfairly.

ACC disputes much of the criticism and says the rise reflects changes in how claims are reported, RNZ said. According to RNZ, ACC says decisions involving AI always remain subject to human oversight. Deputy chief executive Michael Frampton was interviewed on the programme. Because ACC covers injuries for everyone in New Zealand, how it decides who keeps support matters to many households.

Homebirth insurance change worries regional families

From 1 January 2027, an exemption that let privately practising midwives attend homebirths without indemnity insurance will end, the ABC reported. Only endorsed midwives, about 5 per cent of registered midwives, can use the Commonwealth-backed insurance product, and only two private midwives in Darwin qualify, according to the report.

Darwin midwife Helena Ruane told the ABC that "insurance doesn't ensure safety", and advocates fear more women in regional areas will give birth without professional help. Federal Health Minister Mark Butler has defended the insurance requirement, the ABC said, while the Northern Territory's health minister has asked for the exemption to be extended.

Cheaper medicine for women after repeated miscarriage

From 1 December, the progesterone medicine Utrogestan is listed on the Pharmaceutical Benefits Scheme for women who have had at least three miscarriages and are bleeding in a new pregnancy, the ABC reported. The cost falls from about $200 to $25 a script, and about 1,800 women a year are expected to benefit.

Mr Butler said the listing "offers a new affordable option to help reduce risk", according to the ABC. The Pharmaceutical Benefits Advisory Committee recommended the change in July.

Drug-checking service warns of cuts

The drug-checking charity Know Your Stuff may have to reduce its services unless it secures more funding, RNZ reported on Tuesday. The service tests thousands of substance samples at festivals and clinics and already receives some public money. General manager Casey Spearin discussed the charity's future on Morning Report. The service aims to let people know what is actually in the substances they plan to take.

Sources: ABC News, 30 November 2026; RNZ Morning Report, 1 December 2026; ABC News, 30 November 2026 (homebirth insurance); ABC News, 30 November 2026 (Utrogestan); RNZ Morning Report, 1 December 2026 (Know Your Stuff).

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/social-issues-today-news-roundup-2-december-2026',
    author: 'Downunder Voices Desk',
  },
  {
    slug: 'trade-logistics-today-news-roundup-2-december-2026',
    publishedAt: '2026-12-01T21:04:00.000Z',
    category: 'trade-logistics',
    title: `Trade and logistics today, 2 December: EU trade deal clears Senate hurdle, dairy prices slide`,
    summary: `The Australia–EU free trade agreement is set to be ratified after the Greens agreed to back it in the Senate, while global dairy auction prices fell 3.6 per cent. New figures also show data centre equipment imports drove Australia's current account deficit to $37.7 billion.`,
    body: `A long-awaited trade deal between Australia and the European Union moved closer to ratification this week, New Zealand dairy exporters faced lower prices at the latest global auction, and official figures showed a surge in imports for data centres widening Australia's external deficit. Here are the main trade and logistics stories from the past 48 hours.

Australia–EU free trade deal set to pass parliament

The Australian Greens, who hold the balance of power in the Senate, will support the Australia–EU free trade agreement, clearing the way for it to pass federal parliament, Politico reported on 30 November. Greens trade spokesperson Sarah Hanson-Young said "this is a deal that delivers for Australians", according to SBS News. Politico reported the Coalition opposed the deal, citing its Paris climate commitment and the need for better access for farmers.

According to SBS News, more than 99 per cent of Australian goods will eventually enter the 27-nation EU market duty-free, and tariffs on exports such as wine, seafood and critical minerals will be removed once the deal takes effect. Politico said the share of Australian goods entering the EU tariff-free would rise from 37 per cent to 98 per cent on implementation. Beef, lamb and sugar will get expanding lower-tariff quotas over the next decade, SBS reported, but the National Farmers' Federation told Politico the deal offers little real improvement for beef, dairy and sugar compared with the offer Australia rejected in 2023. SBS said the EU is expected to vote on the agreement in mid to late 2027, meaning it would likely take effect in late 2027 or early 2028. Business groups including the Australian Industry Group and the Business Council of Australia back the deal, Politico said.

Global dairy prices drop 3.6 per cent

Prices at the latest Global Dairy Trade auction fell 3.6 per cent, the largest fall in five months, Farmers Weekly reported. Whole milk powder dropped 5.2 per cent, skim milk powder slipped 0.8 per cent and butter fell 6.1 per cent, according to Farmers Weekly. The fall followed a flat result at the previous auction, FX.co reported.

NZX Dairy Insights head Cristina Alvarado told Farmers Weekly that "reduced seasonal supply alone may not be sufficient to support prices". Auction prices feed into the farmgate milk price paid to New Zealand dairy farmers, so a sustained fall can affect rural incomes and the country's export earnings.

Data centre imports widen Australia's current account deficit

Australia's current account deficit widened to $37.7 billion in the September quarter, the Australian Bureau of Statistics said on Tuesday. The ABS said imports of automated data processing equipment rose a record 84.2 per cent in the quarter, driven by processing units for data centres, while imports of travel services rose 16.9 per cent. ABS head of international statistics Jonathon Khoo said "The current account deficit continued to widen in the September quarter."

AAP reported the deficit was the largest since the 2011 mining boom. The ABS said net trade fell $6.2 billion in volume terms and is expected to subtract 0.9 percentage points from September-quarter economic growth, with the GDP figures due on Wednesday. A wider deficit means Australia is spending more overseas than it earns from exports and income, and the data highlights how quickly investment in artificial intelligence infrastructure is changing the country's import bill.

Sources: Politico via Yahoo News, 30 November 2026; SBS News, 1 December 2026; Farmers Weekly NZ, 1 December 2026; FX.co, 1 December 2026; Australian Bureau of Statistics, 1 December 2026; AAP via Michael West Media, 1–2 December 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/trade-logistics-today-news-roundup-2-december-2026',
    author: 'Downunder Voices Desk',
  },
  {
    slug: 'business-cost-of-living-today-news-roundup-2-december-2026',
    publishedAt: '2026-12-01T21:03:00.000Z',
    category: 'small-business',
    title: `Business and cost of living today, 2 December: house prices' steepest fall in 40 years, RBA governor's inflation warning`,
    summary: `Australian home values fell 1.7 per cent in November, the steepest monthly drop in at least 40 years, while Reserve Bank Governor Michele Bullock warned there is no painless way to bring inflation down. In New Zealand, house values kept easing.`,
    body: `Australia's housing downturn deepened in November, the Reserve Bank governor gave a blunt message on inflation ahead of next week's final rate decision of the year, and shares in both countries rose. Here are the main business and cost-of-living stories from the past 24 hours.

Australian home values post biggest monthly fall in decades

National home values fell 1.7 per cent in November, according to Cotality's Home Value Index, as reported by the ABC on Tuesday. The ABC said values are now 8.5 per cent, or about $81,000, below their April peak, after falling 4.5 per cent over the quarter and 5.8 per cent over the year. Brisbane led the monthly decline with a 3.0 per cent fall, followed by Perth (2.5 per cent), Sydney (2.0 per cent) and Melbourne (0.9 per cent). Cotality's Gerard Burg told the ABC the slump "has hit the economy very, very rapidly", and the firm expects values to fall a further 5 to 9 per cent.

Sales have also dropped sharply. AAP reported that about 113,600 homes sold nationally in the three months to November, 28 per cent fewer than a year earlier, and separate Australian Bureau of Statistics figures showed the total value of residential property fell $397 billion to $12.2 trillion in the three months to September. For home owners, falling values reduce household wealth; for buyers, AAP noted that saving a 20 per cent deposit on a median-priced house still takes an average of 11.9 years.

RBA governor says no painless path on inflation

Speaking at the Australian Business Economists' annual dinner in Sydney on Tuesday night, Reserve Bank Governor Michele Bullock said inflation had been too high for at least five years, AAP reported. According to AAP, she said the bank may need to keep policy tight enough that unemployment rises further, adding: "I've got interest rates, and that's what I'm using."

The Reserve Bank has raised rates five times this year, including in September and November, and AAP said markets fully expect the board to hold rates at its meeting on 7 and 8 December. Crikey reported that Bullock also sought to play down fears of recession or stagflation. September-quarter GDP figures are due from the ABS on Wednesday; Commonwealth Bank economists expect growth of 0.6 per cent for the quarter and 2.3 per cent over the year, AAP said.

Shares rise on bets of a rate pause

The S&P/ASX 200 rose 69.2 points, or 0.78 per cent, to 8,998.2 on Tuesday, its fourth straight daily gain, AAP reported. Reuters said it was the index's highest close in two weeks, as investors bet the housing downturn could persuade the Reserve Bank to stop raising rates; real estate stocks rose 2.1 per cent. Across the Tasman, the S&P/NZX 50 closed 0.6 per cent higher at 14,032.31, according to Reuters. Share market moves feed through to the superannuation and KiwiSaver balances of millions of workers.

New Zealand house values keep sliding

New Zealand's average property value fell 1.8 per cent, or $17,000, over the past year to $945,000, according to the OneRoof-Valocity House Value Index published on Tuesday. OneRoof reported values fell 0.9 per cent over the three months to the end of November, with Auckland down 4.1 per cent ($52,000) over the year and Wellington down 3 per cent ($25,000). OneRoof expects the national average to drop below its previous post-boom low of $943,000 before the New Year, which would help buyers but erode equity for recent purchasers.

Sources: ABC News, 1 December 2026; AAP (aapnews.aap.com.au), 1 December 2026; AAP via Michael West Media, 1–2 December 2026; Starts at 60, 2 December 2026; Crikey, 2 December 2026; Reuters via Business Recorder, 1 December 2026; AAP via CommBank Newsroom, 1 December 2026; OneRoof, 1 December 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/business-cost-of-living-today-news-roundup-2-december-2026',
    author: 'Downunder Voices Desk',
  },
  {
    slug: 'world-today-news-roundup-2-december-2026',
    publishedAt: '2026-12-01T21:02:00.000Z',
    category: 'world',
    title: `World today, 2 December: Israel's coalition talks, Russian strikes on Kyiv`,
    summary: `Israel's opposition leader Gadi Eisenkot is racing to form a government after unity talks with Benjamin Netanyahu failed, while Russian missile and drone strikes killed at least five people in Kyiv. Duterte's ICC trial has opened and Spain's election has handed the far right a path to power.`,
    body: `A government is taking shape in Israel without, for now, Benjamin Netanyahu, Russia has again struck Ukraine's capital, and a former Asian leader is on trial at the International Criminal Court. Here are the main international stories of the past two days and why they matter to Australians and New Zealanders.

Israel: unity talks fail as Eisenkot tries to form a government

A two-hour meeting between Prime Minister Benjamin Netanyahu and opposition leader Gadi Eisenkot ended on Sunday without agreement on a unity government, SBS News reported, citing the Associated Press. Netanyahu had wanted to serve first as prime minister in a rotating arrangement. Eisenkot, who has been asked to form a government, must do so by Friday or seek an extension to 20 December. Neither bloc won the 61 seats needed for a majority in the 120-seat Knesset at the 27 October election.

Hebrew University political scientist Gayil Talshir told AP that "Netanyahu doesn't know how to lose with respect". A change of leader in Israel could reshape the region's diplomacy, including talks over Gaza and tensions with Iran, which Australia and New Zealand watch closely.

Ukraine: Russian strikes kill at least five in Kyiv

Russia launched drones and ballistic missiles at Kyiv and other cities on Tuesday, killing at least five people and injuring more than 30, according to preliminary figures reported by Radio Free Europe/Radio Liberty. Debris hit a 25-storey apartment building and a hospital was among buildings damaged in the city's north, Kyiv's mayor said. A bridge in the Cherkasy region was also hit, and Kyiv briefly suspended traffic on all of its bridges. Russia had not commented, and it denies deliberately targeting civilians.

The strikes came as Ukraine continued talks on security guarantees. Euronews reported that President Volodymyr Zelenskyy discussed options with the commander of US forces in Europe, who was making his first visit to Kyiv, and said any peace deal must include guarantees from the United States and Europe. Zelenskyy also said a shortage of air defences was leaving gaps that Russia was exploiting.

Philippines: Duterte pleads not guilty as ICC trial opens

Former Philippine president Rodrigo Duterte pleaded not guilty to three counts of crimes against humanity as his trial opened in The Hague on Monday, SBS News reported, citing AFP. He is the first former Asian leader to face the court. The charges relate to killings during his anti-drugs campaign, first as mayor of Davao City and later as president. Prosecutors have chosen 84 alleged murders to illustrate what they call a systematic attack. The defence argues the killings do not meet the legal threshold and questions whether Duterte, 81, can reliably recall the period. The trial could run for months or years. It will be followed closely by the large Filipino communities in Australia and New Zealand.

Spain: far right gains a route to national power

Spain's conservative People's Party appears to have won the most seats in Sunday's snap election, but the far-right Vox party won 52 of 350 seats, giving it a possible path into national government for the first time since the death of Francisco Franco, SBS News reported, citing Reuters. Prime Minister Pedro Sánchez's gamble on an early poll failed, ending his eight years in power. Analysts told Reuters a coalition between the two parties would most likely bring tighter immigration rules and a harder line towards Morocco. Overseas votes are still to be counted.

Mexico: strong earthquake rattles the south

A magnitude 6.8 earthquake struck Chiapas state in southern Mexico on Monday and was felt as far away as Mexico City and Guatemala, the Associated Press reported. Officials said there were no early reports of deaths or major damage, though parts of at least one church fell and the state oil company briefly halted a refinery. The quake followed a magnitude 7.4 earthquake in Alaska the evening before. All lie on the Pacific Ring of Fire, the same seismic belt that runs through New Zealand.

Sources: SBS News/AP, 30 November 2026; Radio Free Europe/Radio Liberty, 1 December 2026; Euronews, 1 December 2026; SBS News/AFP, 30 November 2026; SBS News/Reuters, 30 November 2026; Associated Press via Boston 25 News, 30 November 2026.

Photo: United Nations headquarters, New York, by USAID via Wikimedia Commons (public domain).`,
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/United_Nations_Headquarters_%285012419941%29.jpg?width=1280',
    author: 'Downunder Voices Desk',
  },
  {
    slug: 'new-zealand-today-news-roundup-2-december-2026',
    publishedAt: '2026-12-01T21:01:00.000Z',
    category: 'new-zealand',
    title: `New Zealand today, 2 December: Coalition talks grind on as Labour backs Hipkins for now`,
    summary: `Caretaker Prime Minister Christopher Luxon says talks to form a government are going well and he expects to meet Winston Peters soon, while Labour's caucus has kept Chris Hipkins as leader until a government is formed.`,
    body: `More than three weeks after the 7 November election, New Zealand still has no new government. Here is where things stood on Wednesday, plus the other national stories of the past 48 hours.

Luxon expects to meet Peters soon

Caretaker Prime Minister Christopher Luxon said negotiations were going well and that he expected to meet NZ First leader Winston Peters soon, 1News reported on 2 December. Luxon met Opportunity leader Qiulae Wong on Sunday 29 November, and his office described that meeting as constructive, according to 1News.

The Spinoff reported on 1 December that Luxon's chief of staff had also met his counterparts from ACT and NZ First. According to The Spinoff, Opportunity wants to negotiate with National first, while ACT leader David Seymour would prefer one agreement signed by all four parties. The Spinoff also reported that Opportunity wants the Waitangi Tribunal left alone, which conflicts with ACT's campaign pledge to wind it up. For voters, the outcome will decide who governs for the next three years, and whether the country goes back to the polls.

Peters breaks his silence

Winston Peters made his first public comment since the final results in a social media post, The Spinoff reported on 2 December. He said NZ First was working with its coalition partners on a "stable and lasting centre-right government". The Spinoff noted that the post named National and ACT but not Opportunity, whose votes a right-leaning government would need, and reported that Peters and Wong had not met. 1News reported that Peters declined to comment further to RNZ.

Labour caucus keeps Hipkins, for now

Labour's caucus confirmed its support for Chris Hipkins as leader after a meeting of about three hours on Tuesday 1 December, according to The Spinoff and 1News. No vote was taken. Hipkins said he would consider his future once a government had been formed.

1News, citing RNZ, reported that Hipkins had been prepared to step down and that caucus asked him to stay while it settled on a successor. Under party rules, a leadership vote must be held within three months of an election, according to both outlets. Wairarapa MP Kieran McAnulty has ruled himself out of the leadership, The Spinoff reported.

Iwi leaders urge NZ First to talk to Labour

The National Iwi Chairs Forum, which represents 94 tribal entities, released an open letter urging NZ First to open formal negotiations with Labour, Te Ao Māori News reported on 30 November. The letter praised Peters' record in government and was strongly critical of ACT, according to the report.

Labour MP Willie Jackson took the letter to Tuesday's caucus, but caucus upheld its pre-election decision not to work with NZ First, 1News reported. Earlier that day Hipkins told 1News "There's nothing to rule out", adding that Labour's position had not changed. Luxon also dismissed the idea of a Labour-NZ First arrangement, according to 1News. The episode shows how much pressure smaller groups are putting on the parties while no deal is in place.

Electoral Commission readies for a possible new election

The Electoral Commission is not taking its usual steps to wind down after an election, Stuff reported on 30 November. The chief electoral officer told Stuff "We are in new territory." Stuff reported the commission might not need the 14 weeks that had been estimated for a re-run.

1News reported that Chief Electoral Officer Karl Le Quesne said the arrangements already in place from November could speed up a new vote. Hipkins told 1News that another election was the most likely result if the four negotiating parties could not reach a deal. A second election would mean more months without a fully formed government and further cost to taxpayers.

Four men charged over alleged money-laundering syndicate

Police allege a transnational syndicate set up fake New Zealand companies and bank accounts and sold them to money launderers and organised crime groups, 1News and Stuff reported on 1 December. According to 1News, police allege the scheme helped move hundreds of millions of dollars and exploited migrant workers paid in cash.

Four men have appeared in the Auckland District Court on charges that include money laundering, fraud and taking part in an organised criminal group, 1News reported. The charges have not been tested in court. The investigation, called Operation Wainwright, involved police, the Companies Office, Immigration New Zealand, Customs and Inland Revenue, according to 1News, and police have not ruled out further arrests.

Sources: 1News, 30 November 2026; Te Ao Māori News, 30 November 2026; Stuff, 30 November 2026; 1News, 1 December 2026 (two reports); Stuff, 1 December 2026; The Spinoff, 1 December 2026; The Spinoff, 2 December 2026; 1News, 2 December 2026 (two reports).

Photo: Wellington city, February 2019, by Bengt Nyman via Wikimedia Commons (CC BY 2.0).`,
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Wellington_NZ7_3367.jpg?width=1280',
    author: 'Downunder Voices Desk',
  },
  {
    slug: 'australia-today-news-roundup-2-december-2026',
    publishedAt: '2026-12-01T21:00:00.000Z',
    category: 'australia',
    title: `Australia today, 2 December: Victoria's new government, charges over Dezi Freeman`,
    summary: `Victoria's new Coalition government has been sworn in after Labor's heaviest state defeat, and the result is reverberating in Canberra and Sydney. Police have also charged eight people in three states accused of helping Dezi Freeman while he was on the run.`,
    body: `Victoria's change of government continues to dominate national politics this week, with new questions about who will form the state Opposition and what the result means for Labor elsewhere. Police have charged eight people over alleged help given to Dezi Freeman, and a new visa charge has started to bite for some migrant families. Here is a summary of the main national stories.

Jess Wilson sworn in as Victorian premier

Liberal leader Jess Wilson was sworn in as Victoria's 51st premier on Monday, days after the Coalition won Saturday's state election in a landslide, SBS News reported. Wilson, 36, is the state's first female Liberal premier and its youngest leader since Federation. She will also serve as treasurer, and Nationals leader Danny O'Brien becomes deputy premier.

According to SBS, the Coalition had won at least 58 of the 88 lower house seats, with Labor holding three seats called so far. One Nation took about 20 per cent of the primary vote, ahead of Labor on 18 per cent, but had not won a lower house seat. It could win up to eight upper house seats, which may give it real influence over the new government. Monash University's Zareh Ghazarian told SBS that Labor had "essentially gone from being an irresistible political force to being decimated". Wilson plans to recall parliament before Christmas to bring in tougher bail and sentencing laws. The Victorian Electoral Commission says confirming every lower house result could take up to two weeks, and upper house results are expected from 16 December.

Greens could become the official Opposition

Because the Greens may finish with more lower house seats than Labor, they could become the official Opposition in an Australian parliament for the first time, SBS News reported. That status brings extra staff, funding, speaking time and questions in parliament. Political scientists told SBS it would lift the party's profile but could also expose it to criticism if it broadens its pitch.

Federal and NSW Labor weigh the damage

Federal Labor figures disagreed on what the result means for the Albanese government, SBS News reported. Deputy Prime Minister Richard Marles and other Victorian MPs blamed state issues, while Tanya Plibersek pointed to the perception that the state government was slow to act on alleged corruption in the construction sector. Opposition Leader Angus Taylor said voters would turn to the federal government next, while former NSW premier Bob Carr rejected predictions of the government's demise. NSW Premier Chris Minns, who faces an election in March, called One Nation's success an "important warning" and said "the bill came due yesterday in Victoria". NSW uses optional preferential voting, which can change how minor-party votes flow.

Eight charged over alleged help to Dezi Freeman

Police arrested five people in Victoria, two in Western Australia and one in New South Wales on Tuesday, and all eight have been charged, SBS News reported. Seven face charges including assisting an offender and attempting to pervert the course of justice. Victoria Police Commissioner Mike Bush said the group was associated with the sovereign citizen movement and said "obviously there was a relationship" with Freeman. The allegations have not been tested in court. Police say Freeman shot dead two officers at Porepunkah in August 2025; he was killed by police in March after seven months on the run, SBS reported. One of those charged was granted extradition from NSW and was due before a magistrate in Wodonga on Wednesday.

Treaty's future in doubt

The new government has promised to repeal Victoria's Statewide Treaty Act within its first 100 days, SBS's NITV reported. The law set up Gellung Warl, a permanent First Peoples' body. Its co-chair said she had asked to meet the new government early, pointing to shared goals in health, education and jobs. The Coalition says repeal would save almost $1 billion over ten years. One Nation, likely to hold the balance of power in the upper house, wants a broader rollback, while the Greens have pledged to oppose repeal.

New $1,500 charge on some onshore visa applications

A new $1,500 Onshore Application Charge applies from 28 November to some visa applications lodged inside Australia, including partner, parent, child, student and Temporary Graduate visas, SBS News reported. The charge can apply to each family member in an application. The Department of Home Affairs told SBS it aims to encourage offshore applications and reduce long stays on bridging visas. Migration agents warned it could keep families apart and weigh most on lower-income households. One former graduate visa holder told SBS: "People will have to think much more carefully before making a decision."

Sources: SBS News, 30 November 2026 (Jess Wilson sworn in); SBS News, 30 November 2026 (Labor figures on the Victorian result); SBS News, 30 November 2026 (Chris Minns on One Nation); SBS News, 30 November 2026 (Greens and the Opposition role); SBS News, 1 December 2026 (Dezi Freeman arrests); SBS NITV, 1 December 2026 (Victorian Treaty); SBS News, 1 December 2026 (onshore visa charge).

Photo: Parliament House and Old Parliament House, Canberra, by Dietmar Rabich via Wikimedia Commons (CC BY-SA 4.0).`,
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Canberra_%28AU%29%2C_Parliament_House_and_Old_Parliament_House_--_2019_--_1767.jpg?width=1280',
    author: 'Downunder Voices Desk',
  },
  {
    slug: 'iwi-chairs-labour-should-open-conversation-nz-first-treaty-2026',
    publishedAt: '2026-11-30T21:20:00.000Z',
    category: 'editorial-view',
    title: `Opinion: 94 iwi have asked NZ First to talk to Labour. Labour should open the conversation`,
    summary: `The National Iwi Chairs Forum warns that ACT's agenda puts durable Treaty settlements at risk. Willie Jackson is right that Labour should at least pick up the phone, with the Greens and Te Pāti Māori at the table and the Treaty off limits.`,
    body: `Ninety-four iwi organisations have now said out loud what many people on the centre-left have been thinking since the final count. The country does not have to accept a government that depends on ACT. There may be another way, and Labour should at least find out whether it exists.

On Monday 30 November the National Iwi Chairs Forum published an open letter calling on New Zealand First to begin formal negotiations with Labour, Te Ao Māori News reported. The forum, which speaks for 94 tribal entities across Aotearoa and Wharekauri Rēkohu, made its case bluntly: "We cannot afford another three years by the hard-right extremists from the ACT Party."

That same day, as RNZ's Craig McCulloch reported in a story carried by the Otago Daily Times, Labour MP Willie Jackson broke ranks with his leadership and urged the party at least to start a conversation with Winston Peters. Labour Māori caucus MP Willow-Jean Prime backed him, saying the party should take the forum's letter seriously.

They are right. Labour does not need to promise anything yet. But refusing even to talk, while National negotiates with everyone it once ruled out, would be a failure of nerve at exactly the wrong moment.

Why iwi are worried

The forum's central argument is about the Treaty. Its letter warns that any coalition involving ACT risks undermining durable Treaty settlements and escalating unnecessary legal action, according to Te Ao Māori News. The forum also claims that 170 pieces of legislation and policy affecting Māori were erased over the past three years. That figure is the forum's own claim, and Te Ao reported it as such, but the direction of travel is not in dispute.

Treaty settlements were built over decades, by governments led by both major parties, through slow negotiation and hard compromise. They are meant to be final and durable. Iwi have invested settlement assets in farms, fisheries, housing and businesses that employ thousands of people, Māori and Pākehā alike. A government that treats those agreements as open for relitigation is not just a problem for Māori. It is a problem for every business partner, council and community that relies on iwi as a stable long-term investor.

NZ Herald political editor Audrey Young has reported that promises from ACT and New Zealand First to abolish the Waitangi Tribunal are among the things Opportunity has said it would not accept, according to a summary by the Democracy Project's Bryce Edwards on 29 November. In other words, even inside the right-leaning talks, the Treaty agenda is a fault line.

The case for picking up the phone

Jackson's argument to reporters was simple. Labour ruled out New Zealand First before the election, he said, but "We ruled out New Zealand First in a normal type situation," and this result is unprecedented. He was careful to say no negotiations were under way and that Chris Hipkins should stay on as leader.

That is the right tone. Labour has every reason to be wary of Peters, who ruled out working with Hipkins before the election and whose party campaigned on rolling back Treaty institutions. But the forum's letter also reminds readers of the policies Peters has championed in past governments with Labour: the Provincial Growth Fund, free doctors' visits for children under 14, better care for older people, and the SuperGold Card, Te Ao Māori News reported. Those were real gains for regional and older New Zealanders, and they were won in a Labour-led government.

Tuku Morgan of the Iwi Chairs Forum, a former New Zealand First MP, described a Labour-New Zealand First arrangement as an obvious choice, according to the same RNZ report, and suggested Shane Jones and Willie Jackson should start talking. Whether or not that proves true, the conversation costs nothing and might reveal common ground on regional investment, health and keeping state assets in public hands.

The numbers are not settled either. The Democracy Project's Bryce Edwards noted on 29 November that recount applications close on 2 December and that Labour's margin in Wairarapa was just 81 votes. He calculated that the left and Opportunity together would hold 61 of 120 seats under a standard allocation, against 59 for the right. Stuff columnist Verity Johnson has floated a much larger arrangement involving Labour, the Greens, Te Pāti Māori and New Zealand First, Edwards reported, and Stuff's Jenna Lynch reported that Te Pāti Māori co-leader Kiri Tamihere-Waititi shared a post making the same point.

What Labour must insist on

Opening a conversation is not the same as signing up to anything. If Labour talks to New Zealand First, it should do so with clear bottom lines that protect the people who voted for it.

First, the Treaty is not up for trade. No abolition of the Waitangi Tribunal, no rerun of the Treaty Principles Bill, and a firm commitment to honour settlements in full. The iwi chairs have asked for that, and any Labour-led arrangement should deliver it.

Second, the Greens and Te Pāti Māori must be at the table from the start. Any alternative would need their votes, and both parties represent voters who were badly let down over the last three years. Talks that sideline them would repeat the mistakes of the right.

Third, the deal must be published in full. Voters deserve to know what has been agreed and what each party gave up. That is a standard Labour should apply to itself as firmly as it applies it to National.

Fourth, keep the focus on the cost of living, health and housing. Those are the issues that decided this election, and they are where a centre-left arrangement can make the biggest difference.

The government's case

The other side deserves a fair hearing. National, ACT and New Zealand First argue that they were the governing parties and that voters returned them as the largest bloc, so they should be given the first chance to form a government with Opportunity's support. Labour's own campaign chair Kieran McAnulty ruled out working with New Zealand First the day before Jackson spoke, repeating Hipkins' pre-election position, RNZ reported. Critics of Jackson's idea, including some on the left, will say that dealing with Peters after ruling him out would be the same kind of U-turn Labour attacked Christopher Luxon for making with Opportunity. And New Zealand First's own record on Treaty institutions is a genuine obstacle that the iwi chairs' letter does not resolve.

Those are fair points. Jackson's answer, that an unprecedented result calls for unprecedented flexibility, is the stronger one, but Labour will only be credible if it is open about what has changed and why.

Leadership means listening

Edwards also summarised reporting by Stuff's Jenna Lynch that Hipkins came close to resigning on Friday before senior colleagues persuaded him to stay. Whatever happens next, Labour's caucus now has a choice. It can stay quiet and let the right decide the next government on its own terms, or it can listen to 94 iwi, to its own Māori caucus and to voters who want a different direction.

The forum put the stakes clearly. Labour does not have to agree to everything the iwi chairs propose. But it should not refuse to have the conversation. Pick up the phone, bring the Greens and Te Pāti Māori in, set firm bottom lines on the Treaty, and let the public see the result.

This is an opinion column.

Sources: Te Ao Māori News (Whatitiri Te Wake), "Iwi chairs urge NZ First to open talks with Labour", 30 November 2026; RNZ (Craig McCulloch), "Willie Jackson breaks ranks, urges Labour to talk with NZ First", published by the Otago Daily Times, 30 November 2026; The Democracy Project (Bryce Edwards), "News Briefing: 30 November 2026", 29 November 2026, summarising reporting by Audrey Young (NZ Herald), Jenna Lynch (Stuff) and Verity Johnson (Stuff).

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/iwi-chairs-labour-should-open-conversation-nz-first-treaty-2026',
    author: 'Downunder Voices Opinion',
  },
  {
    slug: 'radiology-inquiry-severe-harm-train-radiologists-tell-patients-2026',
    publishedAt: '2026-11-30T21:15:00.000Z',
    category: 'editorial-view',
    title: `Opinion: The radiology inquiry found real harm and slow fixes. Train more radiologists and tell patients the truth`,
    summary: `An independent inquiry found no cover-up at Health NZ, but it confirmed that some patients suffered severe harm from scanning problems. The bigger story is a shortage of radiologists and ageing systems, and that needs a funded plan.`,
    body: `The headline from Monday's radiology inquiry was that there was no cover-up at Health New Zealand. That matters, and the agency deserves credit for it. But it is not the most important finding. The most important finding is that the problems were real, that some patients suffered severe harm, and that the response was slower than it should have been.

What the inquiry found

The independent inquiry, led by Michael Heron KC, was sparked by a whistleblower's concerns about radiology services, with a focus on Hawke's Bay. RNZ reported on 30 November that the inquiry found the radiology problems were real and that Health NZ's responses to them were sometimes delayed. It found no serious wrongdoing and no attempt to hide the problems, but confirmed that some patients experienced severe harm. It judged the likelihood of severe harm across the country to be lower than the whistleblower had feared.

The inquiry pointed to two big pressures: a shortage of radiologists, and technology problems in the systems that move scan images and reports between hospitals and clinics. RNZ reported that a national programme to upgrade radiology systems has been running since 2024. The report made recommendations to improve how clinicians' concerns are raised and acted on.

A second RNZ report the same day said the inquiry concluded Health NZ had responded reasonably and did not have to warn the public about the systemic problems. Heron's view, as reported in RNZ's headline, was that a public warning "could frighten people away" from seeking care. A medical union disputed the inquiry's conclusion, RNZ reported, saying problems remain and accountability is lacking.

This is not new

Hawke's Bay has been here before. In August 2023 RNZ reported that Te Whatu Ora had released a damning report on the region's radiology services, after earlier using whistleblowing law to keep it out of public view. Three years on, a clinician again had to go outside normal channels before the system took the issues seriously enough to commission an independent review.

That is the pattern the centre-left should focus on. When doctors raise a red flag, they should not have to wait years, or blow the whistle, to get a response.

The real issue is capacity

An inquiry can find that managers acted reasonably within the resources they had. That is a finding about management. It is not a finding that the resources were adequate. If the country does not train, hire and keep enough radiologists, and if its scanning systems are a patchwork that struggles to pass reports between hospitals, then no amount of good intent will stop delays and the harm that follows from them.

Labour and the Greens have long argued that the public health system needs stable, long-term funding and a properly planned workforce rather than restructures and cost-cutting. Radiology is a clear test of that argument. Scans sit at the start of almost every serious diagnosis, from cancer to stroke to injury. A delay in reading one is a delay in treatment.

So the response needs to go beyond accepting the recommendations. It should include a funded plan to train and recruit more radiologists and radiographers, with clear targets published each year. It should include a firm, public deadline for finishing the national radiology IT upgrade, with regular progress reports released to the public rather than held back. And it should give senior clinicians a direct, protected route to the Health NZ board when patient safety is at risk.

Trust needs openness

We understand the concern that warnings could put people off getting care. Nobody wants patients to skip a scan out of fear. But the better answer is honesty paired with action. People can handle the truth that a service is under strain, if they are also told what is being done and how long it will take. What damages trust is learning about problems years later, from a whistleblower or an inquiry.

The other side

Health NZ and the caretaker government can fairly point out that the inquiry found no cover-up, that the problems were inherited from the old district health boards, and that an upgrade programme is already under way. The inquiry itself said the risk of severe harm nationally was lower than feared. Those points are true, and they should be acknowledged.

But a finding of no wrongdoing is a low bar for a health system. Patients were seriously hurt. Whoever forms the next government should treat this report as a warning about capacity, not as a clean bill of health.

This is an opinion column.

Sources: RNZ, "No cover-up but some patients experienced 'severe harm', radiology inquiry finds" (also headlined "Radiology problems real and Health NZ's responses to them delayed, inquiry finds"), 30 November 2026; RNZ, "Warning public of systemic Health NZ deficiencies 'could frighten people away' - lawyer", 30 November 2026; RNZ, "Te Whatu Ora releases damning report it previously used whistleblowing laws to keep secret", 15 August 2023.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/radiology-inquiry-severe-harm-train-radiologists-tell-patients-2026',
    author: 'Downunder Voices Opinion',
  },
  {
    slug: 'australia-house-price-slide-protect-jobs-renters-build-homes-2026',
    publishedAt: '2026-11-30T21:10:00.000Z',
    category: 'editorial-view',
    title: `Opinion: Australian house prices are sliding fast. Protect jobs and renters, and build the homes we need`,
    summary: `Cotality says values have fallen 8.5 per cent since April, the biggest downturn in at least 40 years. Cheaper homes help first buyers, but the real risk is job losses and forced sales, and the answer is building homes, not new handouts to buyers.`,
    body: `For years Australians were told that house prices only go one way. This month's figures should end that idea for good. According to property data firm Cotality, the country is now in its biggest housing downturn in at least 40 years, the ABC reported on 1 December.

The numbers are stark. National values fell 1.7 per cent in November alone, and are now 8.5 per cent below their April peak, Cotality's index shows. That has taken about $81,000 off the median dwelling, which has dropped from $948,551 to $867,835. Brisbane fell 3 per cent in a single month and Perth 2.5 per cent. Sydney is down 11.7 per cent over the year. Sales have collapsed too: about 113,600 homes changed hands in the three months to November, 28 per cent fewer than a year earlier.

Who wins and who loses

A fall in prices is not all bad news. For young Australians who have been locked out for a decade, cheaper homes are a long overdue correction. Renters saving for a deposit may finally see a door open.

But the speed of this fall is the problem. Cotality's head of research Gerard Burg told the ABC the slump is being driven by affordability pressures, rising interest rates and the cost of living. "It has hit the economy very, very rapidly," he said. Fewer sales mean less work for removalists, furniture shops and renovation businesses, and less stamp duty for state budgets. Burg warned that if unemployment rises significantly, forced sales could become a real risk, and the ABC noted that job losses are already rising quickly. Cotality expects prices could fall a further 5 to 9 per cent.

That is the scenario that should worry everyone: families who bought at the peak, losing a job, and being forced to sell into a falling market. Housing downturns turn into recessions when ordinary households are pushed to the wall.

What should be done

The centre-left answer is to protect people, not prices.

First, protect jobs and household income. If unemployment rises, the safety net needs to work fast. Banks should be expected to offer genuine hardship arrangements to borrowers who lose work, rather than moving straight to repossession, and the regulators should make that expectation clear.

Second, use the slowdown to build. When private construction stalls, skilled tradespeople are at risk of leaving the industry. That is exactly the moment for governments to step in with public and community housing projects, keeping builders employed and adding homes for people on waiting lists. Australia has spent years complaining about a shortage of tradies and homes. A slump in private demand is the chance to fix both.

Third, keep the focus on renters. Renters gain nothing from tax breaks aimed at buyers or investors. Stronger tenancy rights and investment in affordable rentals help far more people than another round of incentives to buy.

Be careful with quick fixes

In Victoria, the Liberal Party has promised to abolish stamp duty for first-home buyers on homes up to $1 million, the ABC reported. Burg said a change like that could support demand in Victoria, and auctioneer Sam Babalis hoped it would help the market. It may well lift prices a little. But that is the point: policies that push money into buyers' hands tend to end up in the sale price. A first-home buyer who saves on stamp duty but pays more for the house is not better off, and the state is left with less revenue for schools and hospitals.

The other side

Supporters of buyer incentives argue they help young people get a foothold and keep a shaky market from falling too far, which protects the wealth of existing owners and the jobs that depend on construction and sales. Those concerns are fair, especially in a fast downturn. But the long-run lesson of the last 20 years is that demand-side handouts have added to prices without fixing supply.

The bottom line

Burg expects values to stay subdued into 2027 and not to rise until the Reserve Bank cuts rates. That gives policymakers time to make a choice. They can try to prop up prices for those who already own, or they can protect jobs, build homes and give renters a fair go. Labor should choose the second path, and choose it now.

This is an opinion column.

Sources: ABC News (Nassim Khadem), "House prices see biggest slide in at least 40 years, with further falls ahead", 1 December 2026, citing Cotality's Home Value Index.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/australia-house-price-slide-protect-jobs-renters-build-homes-2026',
    author: 'Downunder Voices Opinion',
  },
  {
    slug: 'shame-luxon-election-promises-opportunity-reality-of-power-2026',
    publishedAt: '2026-11-29T23:20:00.000Z',
    category: 'editorial-view',
    title: `SHAME? When Election Promises Meet the Reality of Power`,
    summary: `Nineteen reported refusals before the election. Now Christopher Luxon is negotiating with the very party he ruled out.`,
    body: `Nineteen reported refusals before the election. Now Christopher Luxon is negotiating with the very party he ruled out.

Before the election, Christopher Luxon repeatedly told New Zealanders that National would not work with the Opportunity Party.

His position was not an isolated remark. On 19 October, Stuff compiled 19 occasions on which he ruled out forming a government with Opportunity, according to RNZ.

Now the political circumstances have changed.

National, ACT and New Zealand First collectively hold 65 parliamentary seats — one short of a majority. Opportunity holds seven.

The party once excluded from National's governing plans is now central to its coalition negotiations.

What is the value of an election commitment?

New Zealanders are entitled to ask whether categorical statements made during an election campaign should be treated as firm commitments or merely negotiating positions.

If circumstances justify reversing a commitment, political leaders should explain that reversal openly and acknowledge what they previously told voters.

Luxon maintains that cooperation is necessary to establish a stable government and avoid another election. That is an argument worthy of consideration under New Zealand's MMP electoral system.

But it does not remove the question of accountability.

New Zealand faces significant economic and cost-of-living challenges. The public needs a functioning government, but it also needs confidence in the commitments made by its political leaders.

Compromise is part of parliamentary democracy. So is transparency.

The coalition negotiations will reveal which policy commitments survive, which are abandoned and how those decisions are explained to the electorate.

Ultimately, the responsibility of judging that reversal belongs to the New Zealand people.

Political power may depend on parliamentary numbers. Public trust depends on much more.

Downunder Voices — Community First.

Sources: RNZ, Stuff, Reuters and ABC News.

Image: Satirical illustration (AI-generated). Not a real photograph.`,
    imageUrl: 'https://www.downundervoices.com/editorial/luxon-opportunity-u-turn-shame-2026.jpg',
    author: 'Downunder Voices Editorial',
    importMethod: 'automated-editorial',
  },
  {
    slug: 'nz-bottom-trawling-opportunity-bottom-line-labour-greens-should-back-it-2026',
    publishedAt: '2026-11-29T21:20:00.000Z',
    category: 'editorial-view',
    title: `Opinion: Opportunity wants a staged end to bottom trawling. Labour and the Greens should stand with it, and National should say yes`,
    summary: `Opportunity has made healthier oceans one of its five non-negotiable bottom lines, starting with the Hauraki Gulf. The industry warns about exports and fish prices, but the evidence points to a careful, staged transition that protects fishing communities and the sea they depend on.`,
    body: `Of all the demands on the table as National sits down with Opportunity, one has drawn the loudest pushback: a staged end to bottom trawling. Fishing companies have warned of lost jobs and dearer fish. Some commentators have suggested it could be the issue that sinks a deal.

It should not be. Opportunity's position on the oceans is moderate, carefully staged and backed by most of the public in the place where it starts. Labour and the Greens should support it without hesitation, and if National wants Opportunity's seven votes, it should accept it.

What Opportunity is actually asking for

The party's published bottom lines for 2026 set out five non-negotiables, and the fourth is about ocean health. It calls for "an immediate end to bottom trawling in our most damaged inshore areas", naming the Hauraki Gulf, Tīkapa Moana, before phasing the practice out in stages. The same page commits the party to working with fishers, quota owners and coastal communities on that transition.

Opportunity's fisheries spokesperson, incoming MP Kayla Kingdon-Bebb, explained the sequence to 1News reporter Justin Hu on 15 November. First, stop bottom trawling in damaged inshore areas such as the Gulf. Next, keep fishing effort off seamounts. Then protect isolated critical habitats, before a longer phase-out. She said this would not happen overnight, or even within five years, and put the case this way: "A long-term transition from bottom trawling is not about job loss." She also pointed to the foraging range of the endangered hoiho, the yellow-eyed penguin, off the Otago Peninsula as an area of serious concern.

According to a 17 November analysis by Bryce Edwards of the Democracy Project, the party's oceans policy would phase trawling out of inshore waters by 2030, off seamounts within three years and off other deep-sea features within five.

Opportunity leader Qiulae Wong told 1News that her party's bottom lines were minimum non-negotiables, and that they were reasonable for either Labour or National to accept. On this one, she is right.

Why the Gulf comes first

The Hauraki Gulf is the obvious place to start because it is one of the most heavily used marine areas in the country, on Auckland's doorstep, and the damage there is well documented. Edwards reported that government observers recorded coral in the catch on 6 per cent of the Gulf tows they monitored between 2012 and 2022. Each of those tows dragged heavy gear across the seabed. Opportunity's own policy page warns that kina barrens are spreading across the Gulf, where the reefs that once held kelp forests have been stripped bare.

This is not a fringe concern. Edwards cited a Horizon Research poll for WWF-New Zealand, taken in April, which found that 55 per cent of adults wanted bottom trawling banned in the Gulf. Labour's own manifesto promised to ban bottom trawling in the Hauraki Gulf Marine Park, he noted. Te Pāti Māori has backed removing trawling from inshore waters, according to the LegaSea summary Edwards cited.

The deep-sea numbers are smaller than claimed

The industry's strongest argument is economic, so it deserves to be tested. Figures supplied by caretaker Fisheries Minister Shane Jones's office, and put to Kingdon-Bebb by 1News, said about 70 per cent of commercially caught fish comes from bottom trawl fisheries, in an industry worth about $1.5 billion in exports and employing around 9000 people. Fisheries New Zealand estimates the share at about 68 per cent of commercial catch by volume, Edwards reported.

Those are real jobs, many in provincial towns, and nobody on the centre-left should wave them away. But the scale of change in Opportunity's early stages is far smaller than the headline numbers suggest. In the Sunday Star Times on 29 November, investigative reporter Andrea Vance wrote that the often-quoted $6.4 billion figure for the seafood sector was being misused in this debate, and that closing 366 at-risk seamounts would displace only 3.5 per cent of the deepwater catch, according to the Democracy Project's summary of her reporting. Vance also reported that orange roughy on the eastern Chatham Rise is down to between 8 and 18 per cent of its original stock.

A fishery at those levels is not a secure source of jobs for the next generation. Protecting the most vulnerable seamounts and inshore reefs is how you keep a fishing industry alive, not how you end it.

What about fish prices?

Christopher Luxon has argued that a ban would send prices soaring, telling reporters that "the price of fish is going to go through the roof", as Edwards recorded. It is a fair worry for families. But Kingdon-Bebb told 1News that 80 to 90 per cent of the fish taken by these methods is exported. A healthier Gulf with more snapper, tarakihi and crayfish benefits recreational and small commercial fishers who sell locally. A staged plan gives the market time to adjust.

The Treaty must be part of the plan

There is one argument that the centre-left must take especially seriously. Iwi hold substantial fishing quota under the 1992 Treaty fisheries settlement. Edwards reported that the chair of Moana New Zealand, Dean Moana, said the company would use every remedy available if settlement rights were materially undermined.

That is a reason to design the transition with iwi, not a reason to avoid it. A good deal would put iwi and hapū at the centre of decisions about which areas close and when, protect the value of settlement assets through compensation or new fishing opportunities, and fund investment in lower-impact methods such as precision harvesting, potting and longlining. Opportunity's commitment to work with quota owners and communities gives that a starting point. Labour and the Greens, as Treaty partners in spirit, should insist on it.

The other side

The case against deserves a fair hearing. Fishing companies argue that bottom trawling is how most commercial fish are caught, that the industry is tightly regulated under the quota system, and that losing access would hit exports and regional jobs. Sanford's David Mair put it bluntly, according to Edwards: "No bottom trawling, no fish." Seafood New Zealand has written to party leaders offering its experts' advice on fisheries policy, Newsroom reported. National's own policy, as cited by Edwards, would ban commercial fishing in the Gulf's high protection areas and review trawl corridors and seamount trawling, which is a step, even if it falls short of closing any corridor. New Zealand First has received donations from fishing companies, Edwards reported, and Winston Peters has said his party knows the industry better than National does.

These are serious points, and they are why the transition has to be staged, funded and done with the people affected. They are not a reason to keep trawling the most damaged parts of the Gulf.

What a good deal looks like

A responsible agreement on oceans would do four things. End bottom trawling in the Hauraki Gulf Marine Park within the first year, as Labour has already promised. Close the most vulnerable seamounts to trawling within the term. Set a clear, published timetable for other inshore areas, reviewed against the science. And create a transition fund, designed with iwi and fishing communities, to help crews and companies move to lower-impact methods.

Opportunity has drawn a sensible line. Labour and the Greens should say publicly that they would sign up to it tomorrow. If National cannot do the same, voters will draw their own conclusions about whose interests it is protecting.

This is an opinion column.

Sources: Opportunity Party, "Our Bottom Lines for 2026", party website, accessed 30 November 2026; 1News (Justin Hu), "An end to bottom trawling can't happen 'overnight' - Opportunity MP", 15 November 2026; The Democracy Project (Bryce Edwards), "Democracy Briefing: Could bottom trawling decide who governs?", 17 November 2026, citing Fisheries New Zealand, Horizon Research for WWF-NZ, Labour's manifesto, National's policy, LegaSea and Newsroom reporting; The Democracy Project (Bryce Edwards), "News Briefing: 30 November 2026", 29 November 2026, summarising Sunday Star Times reporting by Andrea Vance and NZ Herald reporting by Audrey Young.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/nz-bottom-trawling-opportunity-bottom-line-labour-greens-should-back-it-2026',
    author: 'Downunder Voices Opinion',
  },
  {
    slug: 'nz-snap-election-14-week-timeline-fix-electoral-commission-2026',
    publishedAt: '2026-11-29T21:15:00.000Z',
    category: 'editorial-view',
    title: `Opinion: A 14-week wait for a snap election is not good enough. Fix the timetable and give voters back same-day enrolment`,
    summary: `With Parliament deadlocked at 65 seats each, the Electoral Commission's projection that a fresh election would take more than 14 weeks has been widely criticised. A snap poll is the wrong answer to a hung Parliament, but the system must be ready if one comes, and every eligible voter must be able to take part.`,
    body: `New Zealand's final count has left a Parliament split down the middle. As 1News reported on 29 November, the House is deadlocked at 65 seats each, and National, ACT and New Zealand First need Opportunity's seven MPs to govern. Talk of a snap election has followed. So has an awkward discovery: the country does not seem ready to hold one quickly.

According to the Democracy Project's 30 November briefing, The Post's political editor Henry Cooke reported that the Electoral Commission has projected a timeline of more than 14 weeks for a new election. ACT leader David Seymour called that pathetic. The Post's own editorial described it as outrageous and constitutionally dangerous, the briefing noted. For comparison, the snap election of 1984 took about four weeks to organise, and the early election of 2002 took 46 days.

A snap election is the wrong answer

Let us be clear about one thing first. Sending voters back to the polls a few weeks after they have spoken would be a poor outcome. Labour won the most party votes of any party in this election, and the result is a Parliament in which no bloc can govern without compromise. That is what MMP is designed to produce, and the right response is negotiation in good faith, not a second roll of the dice.

Former Prime Minister Sir Bill English made a related point on Q+A, according to 1News. He warned that the public would have little patience for drawn-out talks focused on the wants of individual parties. Otago law professor Andrew Geddis told 1News: "If we get one by Christmas, I would be absolutely amazed." The pressure is on National to reach a fair arrangement with Opportunity, not on voters to try again.

But the system must be ready

Even so, a democracy has to be able to hold an election when it needs one. A government can fall, a confidence vote can be lost, or talks can collapse. If the Electoral Commission needs more than three months to respond, the country could be left with a caretaker government for far too long. With Parliament required to meet by 14 January, according to the same briefing, the clock is already running.

The next government should ask the Commission to publish a standing snap-election plan, with a target of no more than eight weeks from the call to polling day, and give it the funding to keep that capacity ready between elections.

The enrolment problem makes it worse

There is a second reason the timetable matters. For this election, the government scrapped the right to enrol and vote on the same day. The Democracy Project briefing for 29 November, summarising Sunday Star Times reporting by political scientist Lara Greaves, said about 84,000 potential voters may have been affected. It also noted analysis by Grant McLachlan showing that enrolment fell to 92.9 per cent, and that special votes totalled 484,865 against a forecast of 739,870. Labour has called for an independent inquiry, the briefing said.

A rushed snap election, run under the same rules, would likely lock out even more people, especially young voters, renters who move often, and anyone who only engages close to polling day. Restoring same-day enrolment is the simplest way to make any future election, early or on time, fairer.

The other side

The case for the current rules deserves to be put fairly. Supporters of closing enrolment before polling day argue that it lets the Commission count votes faster and reduces the administrative risk of late enrolments. The Commission is bound by statutory steps, from issuing the writ to printing and distributing ballot papers, that take time, and it must get an election right rather than simply fast.

Those are reasonable aims. But a system that takes more than 14 weeks to hold a snap election, and that turns away tens of thousands of eligible people, is not delivering speed or certainty. It is delivering delay and exclusion.

Labour, the Greens and Opportunity should make two simple commitments part of any arrangement this term: a fast, funded snap-election plan, and the return of same-day enrolment. Voters should never be told that their democracy cannot keep up with them.

This is an opinion column.

Sources: Electoral Commission, "2026 General Election official results", 27 November 2026; 1News (Justin Hu), "'Won't cut it': Sir Bill English's warning for long coalition talks", 29 November 2026; The Democracy Project (Bryce Edwards), "News Briefing: 30 November 2026", 29 November 2026, summarising reporting by The Post (Henry Cooke), The Post's editorial and The Blue Review (Liam Hehir); The Democracy Project (Bryce Edwards), "News Briefing: 29 November 2026", 28 November 2026, summarising Sunday Star Times reporting by Lara Greaves and analysis by Grant McLachlan.

Photo: the Beehive and Bowen House, Parliament, Wellington, via Wikimedia Commons (free licence as shown on the file page, Bowen_House_Beehive_Parliament.JPG).`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/nz-snap-election-14-week-timeline-fix-electoral-commission-2026',
    author: 'Downunder Voices Opinion',
  },
  {
    slug: 'australia-inflation-4-9-per-cent-december-update-protect-households-2026',
    publishedAt: '2026-11-29T21:10:00.000Z',
    category: 'editorial-view',
    title: `Opinion: Inflation has hit 4.9 per cent. Labor's December savings should come from tax breaks at the top, not from struggling families`,
    summary: `New ABS figures show prices rising at 4.9 per cent a year, with families already squeezed after five rate rises. As Canberra prepares a pre-Christmas savings package, the fairest place to look is concessions for the well-off, not support for households doing it tough.`,
    body: `Australians got more bad news last week. The Australian Bureau of Statistics reported on 25 November that the Consumer Price Index rose 4.9 per cent in the 12 months to October, up from 4.3 per cent in September. Underlying inflation, measured by the trimmed mean, rose to 3.8 per cent.

This comes on top of five interest rate rises this year. As Sunrise reported, in a story republished by The Nightly on 4 November, the Reserve Bank's latest increase took the cash rate to 4.85 per cent, an 18-year high, and Governor Michele Bullock said the year would feel like a recession for many Australians even though the country is not in one.

Now the Albanese government is preparing a fresh savings package before Christmas. How it does that will say a lot about whose side it is on.

Where the pain is

The ABS figures show housing costs up 6.4 per cent over the year and transport up 10.6 per cent, driven by fuel. The ABS said electricity prices rose sharply, largely because Commonwealth electricity bill rebates ended over the year. Food was up 3.5 per cent.

Mortgage holders are hurting too. The Nightly's Charlton Hart reported on 8 November that, once the latest rate rise flows through, repayments on an average new $731,000 mortgage will have risen by $597 a month in nine months, or more than $7,000 a year. New home loan commitments fell 27 per cent in data released that week. And unemployment rose to 4.9 per cent in October, according to FXStreet's 24 November preview of the inflation release.

For households, these numbers mean fewer choices at the checkout and the petrol bowser, and more anxiety at the end of each month.

The right way to save

Housing Minister Clare O'Neil told Sunrise that a new savings package would come in the December update, which she called a "mini budget". She said the savings would not touch Medicare or aged care. That is the right instinct, and it should go further.

The fairest savings are not cuts to services or support for low-income families. They are the generous tax concessions that flow mostly to people who are already comfortable. The December update should trim concessions that benefit high-wealth investors and by making sure large companies profiting from high prices pay their fair share.

At the same time, Canberra should look again at targeted energy relief. The broad rebates have ended, and the ABS says that is a big part of why power bills have jumped. A new, means-tested scheme for pensioners, renters and low-income families would help those who need it most without pouring fuel on inflation. Prime Minister Anthony Albanese has pointed to the 600,000 households and small businesses using the cheaper home batteries program, The Nightly reported. Expanding help for renters and apartment dwellers to cut their energy use is the kind of support that lowers bills for good.

The other side

The Coalition argues that government spending is part of the inflation problem. Nationals Senate leader Bridget McKenzie said Labor must not spend more than it saves, according to Sunrise, and Nationals leader Matt Canavan said the extra mortgage pain could have been avoided with tighter spending control, The Nightly reported. The government itself points to fuel prices, global conflict and strong demand as the main drivers of inflation, and says it has delivered two budget surpluses and found $180 billion in savings.

There is something to the argument that Canberra should not add to demand while the Reserve Bank is raising rates. But that is a case for well-targeted savings, not for cutting support to the people who are already going backwards.

Labor has a choice in December. It can ask those who can most afford it to contribute, or it can make families who are already stretched carry the load. It should choose the first.

This is an opinion column.

Sources: Australian Bureau of Statistics, "Consumer Price Index, Australia, October 2026", 25 November 2026; Sunrise (Aimee Edwards), republished by The Nightly, "Government promises fresh spending cuts before Christmas as Aussies warned coming months will 'feel like a recession'", 4 November 2026; The Nightly (Charlton Hart), "Anthony Albanese stands by cost-of-living support as new home loans plunge and recession fears rise", 8 November 2026; FXStreet, "Australia CPI preview", 24 November 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/australia-inflation-4-9-per-cent-december-update-protect-households-2026',
    author: 'Downunder Voices Opinion',
  },
  {
    slug: 'gas-security-fund-todd-energy-loans-subsidy-pause-it-2026',
    publishedAt: '2026-11-28T21:25:00.000Z',
    category: 'editorial-view',
    title: `Opinion: Officials say the Gas Security Fund loans look like subsidies. Pause the fund for good and back cheaper clean energy`,
    summary: `Treasury and foreign affairs officials raised red flags about $23.5 million in taxpayer loans to Todd Energy. Even Shane Jones now says the fund could be paused. The next government should go further and put that money into power that lowers bills.`,
    body: `For more than a year ministers have told New Zealanders that the $200 million Gas Security Fund is a sensible, businesslike loan scheme, not a handout to the oil and gas industry. This week their own officials said otherwise, and the minister in charge blinked.

According to RNZ reporter Lauren Crimp, writing on 26 November, official documents first released to the NZ Herald show that staff at the Ministry of Foreign Affairs and Trade advised that the fund's first investments were likely to be treated as subsidies. Separate Treasury advice warned that the loans were comparatively concessionary: in plain English, cheaper than a commercial lender would offer. Faced with that, Resources Minister Shane Jones told RNZ that if he is part of the next government it would be reasonable to pause the fund and take a closer look.

That is a remarkable turnaround, and it is the right instinct. But a pause is not enough. The fund should be wound up, and the money that is left should go into the cheapest, fastest ways of keeping the lights on and bills down.

What the taxpayer is actually paying for

Start with what ministers themselves announced. On 7 September, Shane Jones and Associate Finance Minister Chris Bishop said the fund would lend up to $23.5 million to two Todd Energy projects in Taranaki. The larger loan, up to $16.2 million, is for drilling and connecting a new well at the McKee field, with Todd putting in almost $7 million of its own. The second, up to $7.3 million, is to convert an existing well to reach a deeper reservoir, with Todd contributing about $3.1 million.

Do the sums on that first project and the public is lending roughly 70 per cent of the cost. Green Party co-leader Chlöe Swarbrick made exactly that point to RNZ. When a private company puts in three dollars and the taxpayer puts in seven, on terms Treasury calls better than the market would offer, it is fair to ask who is carrying the risk and who keeps the reward.

The ministers' release said the two projects could unlock up to 19.9 petajoules of extra gas over five to nine years, peaking at about 4 petajoules a year, which they put at about 6 per cent of New Zealand's expected gas production in 2027. Bishop said the first year's output equalled the power used by more than 80,000 households, and described the purpose in these words: "We're using public funding to de-risk new gas well drilling."

That sentence is the whole debate. De-risking drilling for a profitable private company is a policy choice. It is not a neutral loan.

Why the subsidy label matters

Ministers have long insisted that the fund does not subsidise fossil fuels. RNZ reported that Jones and other ministers have repeatedly denied it, and that the Greens have accused them of lying, which ministers reject. Jones told RNZ: "That's a loan. A loan is not a subsidy." He also dismissed the officials' view as a narrow interpretation driven by globalists, and said he would not accept every word from Treasury or MFAT.

The trouble is that the label is not just a matter of political spin. RNZ reported that MFAT's own draft talking points acknowledged that offering fossil fuel subsidies could breach some of New Zealand's trade agreements, although officials noted that these particular loans were consistent with them. If our own officials judge that we are handing out fossil fuel subsidies, our standing with trading partners is on the line as well as our money at home.

There is also an honesty point. When the people whose job is to give free and frank advice say one thing, and ministers tell the public the opposite, voters deserve to see the advice. The fact that these documents reached the public through the Herald and the Greens, not through the ministers, says something about how this fund has been run.

It will not fix this winter or next

The strongest argument for the fund was speed: New Zealand's gas supply is falling, and ministers said public money would bring new gas to market faster. Yet RNZ reported that the government's own information has the Todd projects producing gas only by the end of next year if they succeed, and that official advice showed no new gas fields were likely to be found and developed before 2035.

So the fund is not a quick fix. At best it slows the decline at the margins, at a price set by a minister rather than a market. For a country facing tight electricity supply right now, that is a poor use of scarce public money.

A better use of $200 million

Imagine the same money aimed at the demand side. Insulating and heating cold rental homes reduces winter peaks. Helping households and marae put solar panels and batteries on their roofs takes pressure off the grid in the evenings. Backing community energy schemes and grid-scale batteries can store cheap wind and solar power for when it is needed. None of this depends on a drilling rig finding gas, and every dollar of it lowers bills for families rather than lifting returns for a single company.

That is the approach Labour, the Greens and The Opportunity Party should insist on in this parliamentary term, whichever side forms the government. The Opportunity Party has made climate commitments one of its five core demands in the coalition talks, as the NZ Herald's Katie Bradford reported this week, according to a summary in The Democracy Project's 28 November briefing. Ending public money for fossil fuel exploration would be a clear, measurable test of whether any deal takes those commitments seriously.

The government's case

The government's case deserves a fair hearing. Ministers argue that gas still matters for electricity security during dry years, for industry and for many households, and that domestic supply has been falling faster than expected. They point out that the support is structured as repayable, time-limited loans with Todd putting in its own capital, rather than grants, and that an independent Gas Advisory Panel advises on each investment, as their 7 September release set out. Jones told RNZ that the government could have taken equity stakes but chose loans that must be paid back. Those are serious points: nobody wants blackouts, and the transition will take time.

But the question is not whether gas has a role for some years yet. It does. The question is whether taxpayers should be lending money on soft terms to drill for it when their own officials call that a subsidy, when it will not deliver before the end of next year at the earliest, and when the same money could cut demand and bills straight away.

What should happen now

The caretaker government should make no further loans from the fund until coalition talks are settled. Whoever governs next should publish the full Treasury and MFAT advice, honour the legal terms of the existing loans, and then close the fund to new applications. The remaining money should be redirected into home insulation, rooftop solar and batteries, and community energy, with clear public reporting on what it achieves.

Shane Jones has opened the door to a pause. Labour, the Greens and The Opportunity Party should walk through it and make sure it becomes a full stop.

This is an opinion column.

Sources: RNZ (Lauren Crimp), "Shane Jones promises to pause and review $200 million Gas Security Fund", 26 November 2026, as published by the Otago Daily Times; Beehive (Hon Shane Jones and Hon Chris Bishop), "First two Gas Security Fund projects announced", 7 September 2026; The Democracy Project (Bryce Edwards), "News Briefing: 28 November 2026", 27 November 2026, summarising NZ Herald reporting by Katie Bradford.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/gas-security-fund-todd-energy-loans-subsidy-pause-it-2026',
    author: 'Downunder Voices Opinion',
  },
  {
    slug: 'fonterra-z-energy-pmo-lobbying-register-price-of-any-deal-2026',
    publishedAt: '2026-11-28T21:20:00.000Z',
    category: 'editorial-view',
    title: `Opinion: A climate lobbying note vanished inside the PM's office. A lobbying register should be the price of any deal`,
    summary: `Two of the country's biggest emitters handed the Prime Minister's office a draft law change, and no record was kept. The Opportunity Party wants lobbying reform as a bottom line. Labour and the Greens should back it, and National should accept it.`,
    body: `New Zealand likes to think of itself as one of the cleanest democracies in the world. The story of the missing climate briefing note shows how easily that reputation can be taken for granted, and why fixing lobbying rules should be part of any deal to form the next government.

What happened

The facts are now well documented. As RNZ reporter Lillian Hanly set out in a timeline published by The Spinoff on 4 June, the Supreme Court ruled in February 2024 that Mike Smith could take his climate case against seven big emitters, including Fonterra and Z Energy, to trial. Around late June 2024, according to that timeline, a Fonterra government affairs staffer handed a printed briefing note to a staffer in the Prime Minister's office. It proposed a two-sentence change to the Climate Change Response Act to stop such lawsuits. Around a month later, a Z Energy staffer handed over the same or a similar document.

In May 2026 Justice Minister Paul Goldsmith announced a law change that would bar liability in tort for emissions claims, including in current cases. Only after a court order did the companies' briefing note become public, and a spokesperson for the Prime Minister's office said at the time that it had no record of the meetings or the notes on file.

On 1 July, 1News reported that Chief Ombudsman John Allen had found the office acted unreasonably when it failed to disclose the note in response to an Official Information Act request from the Environmental Law Initiative. Allen found that the note's suggested wording was reflected in the proposed amendments, and called such material "documents of significance to informing the legislative process". 1News also reported that the note had been emailed to the then chief policy adviser's personal email address, which the Ombudsman found particularly concerning.

This week, The Post's Andrea Vance reported that the chief archivist had found the office breached the Public Records Act over these documents, and that Archives New Zealand would take no further action, according to a summary in The Democracy Project's 28 November briefing.

Why this matters beyond one office

None of this proves that the law change was written for Fonterra and Z Energy, and no one should claim it does. But it shows a gap. Two companies with a direct financial interest in a court case were able to put draft law in front of the country's most powerful office, and the public only learned about it through a court process and the media. Ordinary people who want to change the law make submissions to a select committee, in public. They do not get to hand-deliver wording to the Prime Minister's staff.

A compulsory public lobbying register, with cooling-off rules that have real teeth, would close that gap.

The price of a deal

This is where the coalition talks come in. According to NZ Herald political reporting by Katie Bradford, summarised in the same Democracy Project briefing, The Opportunity Party's five core demands include political finance and lobbying reform. That is a demand Labour and the Greens should support without hesitation, and it is one National should be willing to meet if it wants TOP's votes.

A good package would be simple: a public register of lobbyists and who they meet; publication of ministerial and senior advisers' diaries; a ban on using personal email for government business, backed by penalties; and a stronger, better-funded Archives New Zealand that can enforce the Public Records Act rather than simply note breaches.

The government's case

In fairness, the Prime Minister's office accepted the Ombudsman's decision and recommendations and apologised, as the Otago Daily Times reported on 30 June. Christopher Luxon called the handling unacceptable, and told reporters it "doesn't help build transparency or public trust", according to the RNZ timeline. The staffer involved had left the office, Goldsmith said he had no direct correspondence with the companies, and the National MP who first proposed a similar bill said he had no contact with them about it. Ministers also argue that business groups have every right to put their views to government.

They do. But that right should be exercised in daylight. Accepting a finding after the fact is not the same as changing the rules so it cannot happen again. A lobbying register costs little, protects honest ministers as well as the public, and would show that the next government, whoever leads it, has learned something from this episode.

This is an opinion column.

Sources: The Spinoff (Lillian Hanly, RNZ), "Missing climate briefing note: Who knew what, and when?", 4 June 2026; 1News (Justin Hu), "PM's office breached OIA over climate note – Ombudsman", 1 July 2026; Otago Daily Times / RNZ, "'Unreasonable': PM's office slammed over missing lobbyist document", 30 June 2026; The Democracy Project (Bryce Edwards), "News Briefing: 28 November 2026", 27 November 2026, summarising reporting by The Post (Andrea Vance) and the NZ Herald (Katie Bradford).

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/fonterra-z-energy-pmo-lobbying-register-price-of-any-deal-2026',
    author: 'Downunder Voices Opinion',
  },
  {
    slug: 'victoria-labor-wipeout-lessons-for-the-centre-left-2026',
    publishedAt: '2026-11-28T21:15:00.000Z',
    category: 'editorial-view',
    title: `Opinion: Victorian Labor was crushed after 12 years. The lesson for the centre-left is to fix the basics, not to move right`,
    summary: `Labor fell to third on first preferences and lost its premier's own seat, while the Greens had a strong night and One Nation surged. Progressive parties in Canberra and Wellington should read the result carefully.`,
    body: `Victorian Labor did not just lose on Saturday. It was flattened. After 12 years in government it was on track for a handful of seats, and the results carry a warning for every centre-left party on both sides of the Tasman.

What happened

Late on election night, ABC analysts were projecting that Jess Wilson's Liberal-National Coalition would win about 48 of the 88 seats in the Legislative Assembly, comfortably more than the 45 needed to govern. Labor, which held 54 seats going into the election, was on track for a single-digit total, and the ABC reported that it was running third on first preferences, behind the Coalition and One Nation. Premier Ben Carroll, who had led the party for only 123 days, lost his own seat of Niddrie. The ABC's Alex Sinnott and Emma D'Agostino reported that he is the first sitting state leader to lose his own seat since the Second World War. A string of ministers went with him.

Carroll accepted the result with grace. "As leader of the party, I take full responsibility," he said, according to the ABC. Speaking to AFP, he was blunter about the timing of his elevation, saying "you can't outrun time".

It was not a swing to the right everywhere

The easy reading is that Victorians lurched to the right. The numbers do not quite say that. The ABC's Richard Willingham noted that the Coalition's primary vote looked almost the same as four years ago. The big movement was away from Labor, in two directions. One Nation surged, and the ABC projected it would win its first lower house seat in Kalkallo. At the same time, the Greens were heading for what the ABC described as perhaps their best vote on record, holding Melbourne and Brunswick and picking up Pascoe Vale.

In other words, a large number of former Labor voters went looking for someone who would take their concerns seriously, and they did not all go the same way. Some went to a populist protest party. Many went further left.

What Labor got wrong

Labor's own people were frank on Sunday. Former federal leader Bill Shorten told the ABC the result came down to cost of living and health care, and urged the party to get back to doing the basics well. Others pointed to a leadership change that came too late, a government that had grown tired, and voters who felt they were no longer being listened to. Senior figures spoke of a party that failed to show what it stood for.

That is the real lesson. Voters did not reject public transport, public schools or public hospitals. They rejected a government that seemed more focused on managing itself than on the grocery bill, the rent, the wait at the emergency department and the pothole on the road home.

The lesson across the Tasman

For federal Labor in Canberra, the message is that a big majority is not a fortress either. Deputy Prime Minister Richard Marles said the election was fought on state issues, and that is partly true, but the same pressures on household budgets are felt nationally.

For New Zealand Labour, the Greens and The Opportunity Party, now facing months of coalition bargaining, the message is just as clear. Progressive parties win when they are visibly on the side of people struggling with the cost of living, and when they deliver concrete things: cheaper power, more homes, shorter waits for care. They lose when they look tired, divided or more interested in process than results. Moving to the right is not the answer. The Greens' strong night in Melbourne shows there is a real appetite for parties that say plainly what they believe.

The other side

The Coalition's win was decisive and it deserves respect. Jess Wilson campaigned on a fresh start, on lowering crime and on fixing regional roads, and AFP reported that she promised about A$20 billion in debt-reduction measures and to restore fiscal discipline in a state with the highest debt in the country. Many Victorians plainly wanted a change after 12 years, and Wilson is set to become the first woman elected premier of Victoria at a state election. Her government will be judged on whether it eases the pressure on families, and whether its savings land on services people rely on.

The centre-left should not sulk about Saturday. It should learn from it.

This is an opinion column.

Sources: ABC News (Alex Sinnott and Emma D'Agostino), "Victorian Labor's crushing election defeat leaves leaders pondering future", 29 November 2026; ABC News, "Victorian election 2026 updates: Coalition wins in landslide, Labor faces wipe-out after 12 years in power", 28 November 2026; AFP via Arab News, "Australia's conservatives win landslide victory in bellwether state", 28 November 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/victoria-labor-wipeout-lessons-for-the-centre-left-2026',
    author: 'Downunder Voices Opinion',
  },
  {
    slug: 'winston-peters-no-longer-sole-kingmaker-2026',
    publishedAt: '2026-11-27T13:05:00.000Z',
    category: 'editorial-view',
    title: `Winston Peters No Longer the Sole Kingmaker: New Zealand's Balance of Power Has Changed`,
    summary: `Political donations can finance an election campaign, but the ultimate authority to determine a country's future remains with its people.`,
    body: `Political donations can finance an election campaign, but the ultimate authority to determine a country's future remains with its people.

For decades, Winston Peters has been one of the most influential figures in New Zealand's coalition politics. Governments have been formed through negotiations with him, and smaller parties have shown how much influence they can exercise under MMP.

But the final results of the 2026 general election have changed the political landscape.

National, ACT and New Zealand First together hold 65 seats in a Parliament of 130. They are one seat short of an outright majority. The Opportunity Party, led by Qiulae Wong, now holds seven seats and occupies a pivotal position in government formation.

Peters remains influential, but he is no longer the sole political figure upon whom the existing coalition's future depends.

Money cannot guarantee political power

New Zealand First reportedly received nearly $1 million in large political donations during the election campaign. ACT and National received even larger sums, more than $2 million each in declared major donations, so the question applies across the political spectrum.

Political donations are a legitimate part of democracy when properly disclosed and regulated. Nevertheless, this election raises important questions about the relationship between private wealth, political influence and public accountability.

What do major political donors expect in return for their financial support? How transparent should those relationships be? Should New Zealand introduce stronger limits on political donations?

These questions deserve serious public discussion, regardless of which political party receives the money.

One country, many communities

New Zealand belongs to all its people, regardless of their ethnicity, religion, birthplace or financial circumstances.

Immigration, Māori rights, economic policy and national identity are legitimate subjects of political debate. But such debates should be conducted with respect for the people whose lives are affected by them.

New Zealand's strength has always depended on its ability to bring different communities together.

The responsibility now facing political leaders

Christopher Luxon, David Seymour, Winston Peters, Chris Hipkins and Qiulae Wong face a parliamentary landscape that requires negotiation and compromise.

Meanwhile, ordinary New Zealanders continue to face rising living costs, housing pressures, employment uncertainty and challenges accessing public services.

Those concerns cannot be resolved through political personalities or prolonged arguments over ministerial positions alone.

Nearly three million people participated in this election, including more than 484,000 special voters. Their participation deserves recognition.

The final count serves as a reminder of a fundamental democratic principle: political authority comes from citizens, not campaign contributions, personal ambitions or longstanding political influence.

Whatever government emerges from the negotiations, its responsibility will be to serve the whole of New Zealand.

Governments may change. Political influence may shift. But democracy belongs to the people.

Downunder Voices — Community First.

Sources: New Zealand Electoral Commission official election results and 2026 donations register, 27 November 2026; 1News, "The special votes are in — what's changed since election night?", 27 November 2026; RNZ political donations tracker, 2026.

Image: Supplied.`,
    imageUrl: 'https://www.downundervoices.com/editorial/winston-peters-no-longer-sole-kingmaker-2026.jpg',
    author: 'Downunder Voices Editorial',
    importMethod: 'automated-editorial',
  },
  {
    slug: 'nz-final-result-coalition-lost-majority-top-must-drive-hard-bargain-2026',
    publishedAt: '2026-11-27T21:30:00.000Z',
    category: 'editorial-view',
    title: `Opinion: The coalition lost its majority and Labour won the party vote. TOP should drive a hard bargain`,
    summary: `The final count leaves National, ACT and NZ First one seat short and Labour ahead on the party vote. The Opportunity Party now holds the balance, and it should not prop up the old government on the old terms.`,
    body: `New Zealand has now counted every vote, and the verdict is clearer than the arithmetic. The National, ACT and New Zealand First government asked voters for another three years with a majority. Voters said no.

The Electoral Commission declared the official result by Gazette notice on 27 November. Once almost 485,000 special votes were added, the coalition finished on 65 seats in a 130-seat Parliament, one short of the 66 it needs to govern alone. On election night it had looked like a two-seat majority, as ABC News noted in its report the same day. The specials did what specials usually do, and the picture changed.

What the final count actually says

Start with the number that matters most under MMP: the party vote. According to the Electoral Commission, Labour won 29.88 per cent of the party vote, ahead of National on 28.35 per cent. More New Zealanders gave their party vote to Labour than to any other party. National still ends up with more seats, 40 to Labour's 36, because it won 40 electorates and its electorate haul exceeds what its party vote alone would deliver. The Commission says the House has an overhang of 10 seats, six of them National's and four Te Pāti Māori's.

The Greens finished on 14.06 per cent and 17 seats, gaining one on specials. ACT has 13 seats, New Zealand First 12, The Opportunity Party seven and Te Pāti Māori five. The Commission also confirmed that Labour's Kieran McAnulty took Wairarapa by 81 votes and Georgie Dansey took Hamilton East by 173, both from National, while the Greens' Julie Anne Genter won Wellington Bays.

Read those numbers together and the story is not a narrow win for the status quo. It is a government that lost ground, a Labour Party that topped the party vote, a Green Party that grew, and a new force, TOP, that now holds the balance.

What the numbers do not say

Honesty matters here, because the left has no easy road either. As The Spinoff's Joel MacManus set out on 27 November, Labour, the Greens and Te Pāti Māori together hold 58 seats. Even with TOP's seven that is 65, also one short. There is no simple path for a Labour-led government, and pretending otherwise would be wishful thinking.

That makes TOP's seven seats decisive, and it makes the terms TOP sets the most important political decision of the summer.

Why TOP should drive a hard bargain

The Opportunity Party did not win more than 175,000 party votes to keep the outgoing government in office on the same terms. Its voters backed a party built on evidence-based policy: fairer tax on wealth and land rather than wages, serious climate action, and a better deal for young New Zealanders locked out of housing. Those are not small asks, and nothing in the last three years suggests a National-ACT-NZ First government would deliver them unprompted.

The Spinoff described TOP leader Qiulae Wong as "in the driver's seat", and ABC reported that she has said she will talk first with the party holding the most seats. That is a fair and transparent process. But talking first is not the same as agreeing at any price. If National wants TOP's votes, the price should be measurable change: a credible plan to cut emissions rather than slow-walk them, tax reform that shifts the load off working people, and real investment in public housing, health and child poverty.

The form of any deal matters too. The Spinoff notes that one option is a confidence-and-supply arrangement that would leave TOP on the crossbench. For a small party with distinctive policies, that is the safer route. It lets TOP secure written policy gains while keeping its freedom to vote against measures it opposes, such as cuts to public services or reversals on climate. Full coalition, with ministers bound by collective responsibility, risks TOP becoming the fourth wheel of a government its voters did not choose.

Luxon has boxed himself in

National's difficulty is partly of its own making. During the campaign Christopher Luxon repeatedly ruled out working with TOP, as The Spinoff recorded. He now needs exactly that party to keep his job. Voters are entitled to notice the change of heart, and TOP is entitled to ask what National is offering that it was not offering a month ago.

There is also the question of the coalition partners. ACT and New Zealand First were elected on platforms that sit uneasily with TOP's approach to climate and tax. Any arrangement that leaves ACT's agenda intact and asks TOP merely to supply the 66th vote would be a poor deal for TOP's voters and for the country.

Labour and the Greens should be ready

Labour and the Greens are not spectators. They won more than 43 per cent of the party vote between them. They should make clear, publicly, what a Labour-led arrangement would offer TOP if the numbers ever allowed it, and what they will support from opposition: action on the cost of living, stable funding for health and public broadcasting, and climate policy that matches the science. A constructive opposition that sets out workable policy is the best preparation for the next election, whenever it comes.

And it might come soon. ABC reported analysts' view that if National cannot reach a deal with TOP, a fresh election is likely, and quoted chief electoral officer Karl Le Quesne: "We always need to be ready for another election." The Spinoff observed that no party appears to have much appetite for that. Nobody should want a second election for its own sake. But nobody should fear one either. A second vote is the system working, not failing, if the alternative is a government built on a deal that does not reflect what people voted for.

The government's case

National argues that it remains the largest party in Parliament, that its coalition is only one seat short, and that stability is best served by continuing the current arrangement with the smallest necessary addition. ACT and New Zealand First say the country voted for a centre-right direction. Those points carry weight: 65 seats is a large bloc, and continuity has value in uncertain economic times.

But stability is not the same as a mandate. The outgoing coalition lost its majority, lost two electorates on the final count and finished second on the party vote. A government formed from that result should look different from the last one.

What comes next

The Electoral Commission says parties have until 2 December to seek judicial recounts. If none are filed, the writ will be returned on 3 December and list MPs declared. After that, the bargaining begins in earnest.

TOP should use its leverage fully and in the open. Labour and the Greens should keep presenting a credible alternative. And every party should remember that New Zealanders turned out in their millions, 77.2 per cent of those enrolled, to change the direction of their country. The deal that emerges must respect that.

This is an opinion column.

Sources: Electoral Commission, "2026 General Election official results", 27 November 2026; The Spinoff (Joel MacManus), "The final 2026 election results are in, but who actually won?", 27 November 2026; ABC News (Stephen Dziedzic, with wires), "New Zealand's incumbent government fails to secure majority from election result", 27 November 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/nz-final-result-coalition-lost-majority-top-must-drive-hard-bargain-2026',
    author: 'Downunder Voices Opinion',
  },
  {
    slug: 'health-nz-rehired-166-redundant-staff-public-good-test-2026',
    publishedAt: '2026-11-27T21:25:00.000Z',
    category: 'editorial-view',
    title: `Opinion: Health NZ paid people to leave, then hired at least 166 back. Restructures need a public good test`,
    summary: `Union figures show Health New Zealand has rehired at least 166 people it made redundant, and cannot say what the churn has cost. The next government should require a public good test before any more cuts.`,
    body: `Health New Zealand has been paying people to leave, and then hiring some of them back. That is not reform. It is waste, and the next government should put a stop to it.

The numbers come from the Public Service Association, which obtained them from Health NZ under the Official Information Act and were reported by RNZ on 26 November. They show that at least 166 people made redundant by Health NZ since it was created in 2022 have since been rehired. The real figure is likely higher, because the data does not count people who came back as contractors.

The scale of the churn

The same information shows 1,907 redundancy payments logged since July 2022, drawn from more than 20 separate payroll systems inherited from the old district health boards. Some 292 of those redundancies were in data and digital roles. Health NZ could not say how many former staff returned as contractors, or how much the redundancy payouts have cost in total. It told the union those follow-up questions would be treated as new information requests, with up to 20 working days to answer.

Think about what that means. The country's largest employer cannot readily tell the public what it has spent on getting rid of people, or how many of them it is now paying again through another door. Every redundancy cheque comes out of the health budget. Every rehire after a payout means the taxpayer has paid twice for the same skills, and patients have lived with the disruption in between.

Cuts first, questions later

Ministers in the outgoing government have argued that money saved behind the scenes goes to the frontline. But when the same roles turn out to be needed, the savings evaporate, and the expertise lost in the meantime is hard to rebuild.

It is not as if the frontline has been transformed either. RNZ has reported that Health NZ added just 54 full-time-equivalent nurses over two years, before a September announcement of 380 extra nurses, midwives and healthcare assistants. Caretaker Health Minister Simeon Brown's office has also had to deny that he ordered nursing workforce figures held back until after the 7 November election. Whatever the truth of that, the episode shows how much the public still has to fight to get basic facts about its own health system.

A test before the next restructure

PSA national secretary Fleur Fitzsimons has called the pattern "a senseless merry-go-round where health workers lose their jobs". Her union wants a public good test applied before any major restructure in the public service: a clear, published case showing that the change will improve services and save money once redundancy costs and rehiring are counted.

That is a modest, sensible idea, and Labour, the Greens and TOP should all back it in the coming negotiations and in Parliament. It would not stop genuine reform. It would simply require managers and ministers to show their working before cutting jobs, and to be accountable when the numbers do not add up.

The next government should go further. It should ask Health NZ to publish the full cost of restructuring since 2022, including contractor spending. It should stabilise the workforce, so staff are not facing their third or fourth change proposal in as many years. And it should fund the health system properly, so that frontline gains do not depend on stripping out the people who keep the payroll, data and IT systems running.

Health NZ's case

Health NZ's people and culture director Robyn Shearer has defended its record, saying the agency continues to actively recruit to frontline clinical and support roles. Defenders of the reforms point out that merging 20 district health boards into one organisation was always going to involve duplicated roles, and that some people rehired may have returned to quite different jobs. The outgoing government argues that cutting back-office costs is necessary to protect spending on patients. Those are fair points, but they do not explain why the true costs are so hard to find.

The bottom line

Good health care depends on stable, experienced teams. Paying people to go and then paying again to bring them back serves nobody: not the workers, not the taxpayer, and above all not patients. A public good test is the least New Zealanders should expect.

This is an opinion column.

Sources: RNZ, 26 November 2026, reporting PSA figures obtained under the Official Information Act, as summarised by NEWS WIRE, "Health New Zealand has rehired at least 166 workers it made redundant, union figures show", 26 November 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/health-nz-rehired-166-redundant-staff-public-good-test-2026',
    author: 'Downunder Voices Opinion',
  },
  {
    slug: 'australia-gas-reservation-law-good-start-electrify-homes-2026',
    publishedAt: '2026-11-27T21:20:00.000Z',
    category: 'editorial-view',
    title: `Opinion: Australia's new gas reservation law puts households first. Keep it at 20 per cent and electrify homes`,
    summary: `Parliament has passed a scheme making LNG exporters reserve up to 20 per cent of their gas for Australians from 2028. It is overdue and welcome, but it should not be watered down, and it should come with a push to cut household gas use.`,
    body: `For years Australians have lived with an absurdity: one of the world's biggest gas exporters, with households and factories on the east coast warned of shortages and paying prices set by overseas markets. This week Parliament finally did something about it.

According to ABC News's business coverage on 27 November, Parliament has passed a scheme requiring LNG exporters to reserve up to 20 per cent of their production for the domestic market from 2028, with Western Australia exempt. Oilprice.com, in a report republished by Yahoo News the same day, said the Albanese government first announced the policy last December and set out the model in May.

It is a good law, and a long overdue one. It should be the start of a fairer energy deal, not the end.

Why it matters to ordinary people

Gas is not an abstract export commodity. Prime Minister Anthony Albanese, quoted by Reuters, put it plainly: "Gas heats Australian homes, it firms renewable energy, it is essential to manufacturing". When east coast supply gets tight, those costs flow straight into power bills, heating bills and the price of goods made in Australian factories.

The risk was real. Oilprice.com reported that the competition regulator warned last year that the east coast market could tip into deficit, a gap only closed by stopgap agreements with exporters. Relying on voluntary deals with a handful of large companies is no way to secure a basic household need. A legislated reservation puts Australians first in the queue for a resource that belongs to them.

The timing matters too. ABC reported on 27 November that the Reserve Bank has raised interest rates five times. Families squeezed by mortgage rises and grocery prices cannot also be left exposed to gas shortages. Anything that steadies energy costs takes some pressure off household budgets and, eventually, off inflation itself.

Where it falls short

The law has been weakened on the way through. Oilprice.com reported that the original fixed 20 per cent mandate became a requirement of up to 20 per cent. That gives room for the share to be set lower, and the government must not let industry lobbying whittle it down in practice. The scheme also does not start until 2028, which offers little to households facing winter bills in 2027.

And reserving gas is only one half of the job. The other half is cutting how much gas we need. Every home that switches from gas heating to an efficient electric heat pump, and every factory that electrifies, reduces both bills and emissions. Labor should pair the reservation scheme with stronger support for household electrification, while the Greens are right to keep pushing for the transition to be faster. Gas should be the backup for a renewable grid, not an excuse to approve new fields that lock in decades of emissions.

The other side

The gas industry opposed the scheme, arguing, as Oilprice.com reported, that it could change investment decisions and lead producers to spend less. Western Australia, which Oilprice says accounts for about two-thirds of the nation's LNG exports, already runs its own 15 per cent reservation and has no pipeline to the east, which is why it was exempted.

These are concerns worth monitoring, and the government should report regularly on supply and prices once the scheme starts. But Western Australia's experience suggests a reservation and a strong export industry can coexist. Producers who profit from Australian resources can reasonably be asked to keep enough at home to supply Australians at fair prices.

The bottom line

Albanese has described the law as preserving Australian gas for Australians. That is the right principle. Now Labor should keep the share at the full 20 per cent, bring forward relief where it can, and back it with a serious push to electrify homes so that families are not tied to gas in the first place. Cheaper, more secure energy is a cost-of-living measure, a jobs measure and a climate measure all at once.

This is an opinion column.

Sources: ABC News (Lin Lin, Katie Silver and others), "ACCC issues Black Friday AI warning, Sequoia gets Senate grilling - as it happened", 27 November 2026; Oilprice.com (Irina Slav) via Yahoo News, "Australia Passes Landmark Law to Reserve Gas for Domestic Consumers", 27 November 2026, including Prime Minister Anthony Albanese's remarks as quoted by Reuters.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/australia-gas-reservation-law-good-start-electrify-homes-2026',
    author: 'Downunder Voices Opinion',
  },
  {
    slug: 'three-parties-one-pm-two-deputy-pms-now-a-fourth-party-2026',
    publishedAt: '2026-11-27T04:05:00.000Z',
    category: 'editorial-view',
    title: `Three Parties, One Prime Minister, Two Deputy Prime Ministers — Now a Fourth Party?`,
    summary: `New Zealand has spoken. Will its political leaders put the country before their personal ambitions?`,
    body: `New Zealand has spoken. Will its political leaders put the country before their personal ambitions?

The final election results have delivered a powerful message to National, ACT and New Zealand First.

After three years in government, the coalition has fallen short of a parliamentary majority, leaving the Opportunity Party and its leader, Qiulae Wong, in a potentially decisive position.

New Zealand has already experienced a three-party government with one Prime Minister and two politicians sharing the position of Deputy Prime Minister at different stages of the parliamentary term.

Are we now heading towards a four-party government, with even more political compromises, ministerial portfolios and competing demands?

New Zealanders deserve better than another round of negotiations dominated by political egos.

Christopher Luxon, David Seymour and Winston Peters must recognise that the election result is a verdict on their collective leadership.

The cost of living, housing affordability, business confidence, unemployment and the weakness of the New Zealand dollar demand urgent attention.

Ordinary New Zealanders do not have the luxury of negotiating ministerial positions, salaries, allowances and political privileges. They are negotiating with their household budgets, mortgage repayments and supermarket bills.

Meanwhile, the Opportunity Party's emergence represents a significant change in New Zealand's political landscape. Its supporters have placed their confidence in an alternative political voice.

That democratic decision must be respected.

The question is not who gets the biggest office, the most prestigious ministerial title or the greatest political influence.

The question is who can deliver a stable, responsible and economically credible government.

To the leaders of National, ACT and New Zealand First: forget your personal ambitions. Put aside your political egos.

New Zealand belongs to its people, not its politicians.

The voters have delivered their message. It is now time for the politicians to listen.

Downunder Voices — Independent editorial opinion.

Sources: New Zealand Electoral Commission official election results, 27 November 2026.

Image: Supplied.`,
    imageUrl: 'https://www.downundervoices.com/editorial/four-party-government-nz-2026.jpg',
    author: 'Downunder Voices Editorial',
    importMethod: 'automated-editorial',
  },
  {
    slug: 'rnz-58-roles-pause-cuts-until-review-protect-public-broadcasting-2026',
    publishedAt: '2026-11-26T21:30:00.000Z',
    category: 'editorial-view',
    title: `Opinion: Staff did not cause RNZ's $11.8m hole. Pause the 58 redundancies until the review is done`,
    summary: `RNZ wants to shed 58 full-time roles after a loss more than 25 times bigger than forecast. Newsrooms should not pay first for a failure of financial controls, and the next administration must put public broadcasting on a stable footing.`,
    body: `Radio New Zealand is about to lose one in six of its staff, and the people being shown the door are not the ones who lost track of the money.

That is the uncomfortable core of the crisis at the public broadcaster. On 17 November 1News reported that RNZ had recorded an $11.8 million loss for the year to June, more than 25 times the $470,000 it had forecast, and that the organisation blamed inaccurate internal financial reporting. The board has approved a revised plan that proposes cutting 58 full-time roles, out of roughly 350, with affected people leaving progressively between December and 31 March 2027. The restructure itself is expected to cost $2.5 million, on top of an expected $7.8 million deficit for 2026/27.

Those are big numbers for a small organisation. But the right response to a failure of financial controls is to fix the controls and find out who was responsible, not to strip out reporters and producers before anyone knows what went wrong.

What we know about how it happened

The Spinoff's Hayden Donnell, writing on 17 November after speaking to six RNZ staff, set out the components of the blowout as staff understand them: a $2 million land sale wrongly booked as income, staff costs $3.2 million over budget (including $1.4 million in redundancy payments), and running costs $6.4 million over budget, including overruns on a new Auckland office. HRD New Zealand reported on 12 November that The Post had revealed the board approved a $5 million loan facility that broke the law, prompting calls for directors to resign.

Outgoing chief executive Paul Thompson has said he takes responsibility, and brought his departure forward. The board has commissioned an independent review into what RNZ itself has described as its financial controls, escalation, assurance and governance arrangements. That review has not yet started.

So here is the sequence RNZ is proposing: decide on the cuts first, consult on them over the summer holidays, start moving people out in December, and learn what actually went wrong later. That is backwards.

Why the timing is wrong

The unions representing RNZ staff, E tū and the PSA, have asked for exactly one thing: pause the redundancy process until the independent review is finished and a new government is in place. That is not an unreasonable demand. According to RNZ copy republished by the Otago Daily Times, E tū national secretary Rachel Mackintosh said more than 200 people protested outside RNZ's Auckland and Wellington offices on 17 November, and that the union still had not seen the business case behind the figure of 58. "We've asked for the business case behind the 58 again and again," she said.

PSA national secretary Fleur Fitzsimons made the other obvious point: New Zealand is between governments. The official election result is due today, and whoever forms the next administration, RNZ will answer to a new media minister. Locking in permanent damage to a public institution during a caretaker period, when the review that is meant to explain the mess has not even begun, is poor governance.

There is also a fairness problem. Staff told The Spinoff they want redundancies to start in management, and that lower-paid workers are being asked to carry the cost while the people at the top walk away. RNZ's statement in response said the cuts were about financial sustainability, but did not commit to focusing them on management. When union delegate Phil Pennington asked RNZ to list alternatives, including cutting executive pay, he was asking a fair question. Every New Zealander who funds RNZ through their taxes deserves an answer to it.

This did not start with one bad year

It would be convenient to treat RNZ's troubles as a one-off accounting failure. They are not. In August 1News reported that RNZ was already planning to cut 25 to 30 roles, about 10 per cent of its workforce, because of a further funding reduction, with more reductions signalled for the following two years. Acting chief executive Mark Stevens told staff in November that "RNZ funding has reduced by 9% over two years."

In other words, the current government was already squeezing the public broadcaster before the accounting problems surfaced. According to The Spinoff, Prime Minister Christopher Luxon and outgoing broadcasting minister Paul Goldsmith have ruled out a bailout. That is their right, but it means the cost of the board's failures, layered on top of deliberate funding cuts, now falls on newsrooms that serve the whole country.

The damage will be felt well beyond Wellington. RNZ is where many New Zealanders turn in an earthquake, a flood or a cyclone, and where rural and regional communities get news that commercial outlets have long since stopped covering. RNZ says change proposals will be guided by its Charter and by audience needs, and Stevens has said no part of the organisation will be protected. That should worry anyone who relies on RNZ for coverage of their region, of Māori and Pacific communities, or of Parliament itself.

What should happen now

First, the board should pause the redundancies until the independent review reports. If the review finds that senior decisions caused the loss, accountability should start there, not with reporters, producers and technicians.

Second, the review should be made public in full. RNZ is publicly owned. New Zealanders are entitled to know how a forecast loss of under half a million dollars turned into almost $12 million.

Third, whoever forms the next government should commit to stable, multi-year funding for public media. Labour, the Greens and The Opportunity Party should make this an explicit priority in any negotiations. Public broadcasting is not a luxury to be trimmed every budget round; it is part of the infrastructure of a democracy, as essential in an emergency as roads and power lines. A modest, predictable funding settlement, tied to clear reporting and proper financial controls, would cost far less than rebuilding newsrooms once they are gone.

Finally, governance needs to change. A public broadcaster's board must be appointed for competence and must be answerable when things go wrong. Staff should not be the only people asked to leave.

The government's case

The outgoing government and RNZ's management argue that RNZ has to live within its means like any other organisation, that taxpayers should not be asked to cover losses caused by internal failures, and that delaying the cuts would only deepen the deficit. RNZ says the staffing reduction is about making the broadcaster financially sustainable. Those are legitimate concerns. But sustainability built on cutting first and investigating later is not sustainability; it is damage control that lands on the wrong people.

The bottom line

RNZ's journalists did not book a land sale as income, sign off an unlawful overdraft or miss a loss by a factor of 25. Pause the cuts, publish the review, fix the governance, and give public media funding that does not shrink every year. A new Parliament is about to sit. It should not inherit a gutted public broadcaster as a fait accompli.

This is an opinion column.

Sources: 1News (Justin Hu), "RNZ's job cuts to cost $2.5m, staff face news of cuts within days", 17 November 2026; The Spinoff (Hayden Donnell), "You first: RNZ staff want the redundancies to start in management", 17 November 2026; RNZ via Otago Daily Times, "Show us the alternatives: RNZ staff protest job cuts outside offices", 17 November 2026; HRD New Zealand (Jack Campbell), "RNZ staff to protest job cuts after $11.8m budget blowout", 12 November 2026; 1News, "RNZ to cut around 10% of staff amid further funding reductions", 14 August 2026; Electoral Commission, "Progress on official count", 18 November 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/rnz-58-roles-pause-cuts-until-review-protect-public-broadcasting-2026',
    author: 'Downunder Voices Opinion',
  },
  {
    slug: 'nz-55000-special-votes-thrown-out-restore-election-day-enrolment-2026',
    publishedAt: '2026-11-26T21:25:00.000Z',
    category: 'editorial-view',
    title: `Opinion: Tens of thousands of votes will not count in today's final result. Bring back election-day enrolment`,
    summary: `The Electoral Commission expects around 55,000 special votes to be thrown out this election, about five times more than last time, after enrolment closed 13 days before polling day. The next Parliament should restore the right to enrol and vote on the same day.`,
    body: `When the Electoral Commission releases the official 2026 election result today, the count will be missing tens of thousands of New Zealanders who turned up, cast a vote and were turned away by a rule change.

According to the Commission's media release of 18 November, official results are due on Friday 27 November. Behind the seat totals is a quieter story. As 1News reported on 16 October, the Electoral Commission estimated that about 55,000 special votes would be disallowed this election, roughly five times more than last time. It also estimated that more than 72,000 electorate votes could be thrown out, up from more than 42,000 in 2023, mainly because of out-of-date addresses.

What changed

Before this year, New Zealanders could enrol right up to and on election day, casting a special vote at the same time. That option is gone. Under electoral law changes passed by December 2025, enrolment for the 7 November election closed at midnight on 25 October, 13 days before polling day. The same changes reinstated a total ban on voting by prisoners sentenced after December 2025.

The scale of what that removes is striking. 1News reported that in 2023 more than 600,000 people cast special votes, and that 450,000 of them enrolled in the final two weeks before the election, including 110,000 who enrolled on election day itself. Under this year's rules, that is close to half a million votes that would not have counted.

Who pays the price

Late enrolers are not a random slice of the country. 1News reported that Electoral Commission data indicates the early cut-off is likely to disenfranchise Māori, Asian and Pasifika communities and young people. These are people who move house more often, rent rather than own, and are more likely to engage with politics late in a campaign. Those are not reasons to shut them out. They are reasons to make voting easier for them.

In a close election, the effect is not abstract. Analysts have been watching tight electorate races and a possible overhang that could shift the balance of the next Parliament. A democracy that discards tens of thousands of good-faith votes on a technicality, when the margins between blocs are this fine, has made a choice about whose voices matter.

The government's case

Supporters of the change argue that closing enrolment earlier speeds up the official count and reduces pressure on election staff. That point has substance: 1News reported that special votes take about ten times longer to process than ordinary votes, and that the 2023 surge in specials was 46 per cent above 2020 and about 100,000 above the Commission's projections. A faster, cleaner count is a reasonable goal.

But the answer to slow counting is more resources and better systems, not fewer voters. Election-day enrolment worked in 2020 and 2023. If the Commission needs more staff or better technology to process specials quickly, fund it. The trade-off between a count that takes three weeks and one that takes two should never be settled by disqualifying people.

What the next Parliament should do

Labour, the Greens and The Opportunity Party should make restoring same-day enrolment a clear commitment in any coalition or support agreement. It should sit alongside proper funding for the Electoral Commission, so that results come faster without anyone losing their vote. The next government should also ask the Commission to publish, electorate by electorate, how many special votes were disallowed this year and why, so that the public can see the real cost of the change.

Voting is the one moment when every adult citizen is equal. A rule that tells someone at the booth that they are a fortnight too late does not protect that equality. It erodes it. Whoever governs after today should put it right before 2029.

This is an opinion column.

Sources: Electoral Commission, "Progress on official count", 18 November 2026; 1News (Indira Stewart), "How the new enrolment rules could affect the election result", 16 October 2026; Democracy Project (Bryce Edwards), "News Briefing: 26 November 2026", 26 November 2026.

Photo: the Beehive and Bowen House, Wellington, via Wikimedia Commons (free licence, as listed on the Commons file page).`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/nz-55000-special-votes-thrown-out-restore-election-day-enrolment-2026',
    author: 'Downunder Voices Opinion',
  },
  {
    slug: 'australia-labor-greens-trust-tax-private-jets-parliament-deal-2026',
    publishedAt: '2026-11-26T21:20:00.000Z',
    category: 'editorial-view',
    title: `Opinion: The Labor–Greens trust tax deal in Parliament is fair. Wealthy families and private jet owners should pay their share`,
    summary: `With inflation at 4.9 per cent, Labor and the Greens have agreed a 30 per cent minimum tax on discretionary trust distributions and higher fees for some private jet owners. Asking those at the top to pay more is the right call while ordinary households struggle.`,
    body: `Australian households are paying more for almost everything. The ABC reported on 25 November that annual inflation rose to 4.9 per cent in the year to October, a three-year high. In that climate, a tax system that lets some of the country's wealthiest families shift income through trusts at low rates, and lets private jet owners pay a fraction of the fuel tax motorists pay, is hard to defend.

That is why the deal struck in Canberra this week deserves support.

What has been agreed

According to the ABC's federal politics coverage on 25 November, the Greens will support Labor's 30 per cent minimum tax on discretionary trusts in return for extra integrity measures, including more resources for the charities regulator and the Australian Taxation Office. The Greens dropped their push to tax payments from trusts to private schools, sporting clubs and religious organisations at 30 per cent; those remain within a broad carve-out for charitable donations. Earlier, Smart Property Investment reported on 17 November that the Greens had also dropped a demand for a public register naming around a million trust beneficiaries.

The deal also addresses private aviation. The ABC reported that private jet fuel is taxed at about 3.556 cents a litre, compared with 53.7 cents a litre paid by motorists, and that Treasurer Jim Chalmers said Labor had committed to "eliminate" that difference. The fuel tax itself will not change; instead, annual registration fees for some private aircraft will rise from July, with medical, aerial work, tourism, training and recreational flying excluded, according to people involved in the negotiations who spoke to the ABC. AAP, reported by The Canberra Times, said Parliamentary Budget Office analysis commissioned by the Greens costed the private jet fuel concession at $640 million in 2027 and $1.5 billion over the forward estimates.

Why it matters to ordinary people

Discretionary trusts have legitimate uses, but they have also long allowed higher-income families to split income among relatives on lower tax rates. A minimum rate of 30 per cent does not abolish trusts. It simply narrows the gap between what a wage earner pays on each extra dollar and what a family trust can arrange.

The private jet issue is smaller in dollars but large in principle. A nurse filling up a hatchback should not be paying a far higher effective fuel tax than the owner of a business jet. Fixing that, while protecting medical, regional and training flights, is common sense.

The money matters too. Every dollar of revenue that comes from those most able to pay is a dollar that does not have to come from cuts to services that lower-income Australians rely on, at a time when inflation is already squeezing budgets.

The other side

Opposition Leader Angus Taylor called the arrangement a "dirty deal". Accountants Daily reported on 17 November that Coalition senators on the Senate economics committee recommended against passing the trust bill unless the minimum tax was removed, warning of serious costs for small business and calling for a further inquiry. Those concerns deserve a proper hearing: the trust changes are complex, and genuine small family businesses need clear rules and time to adjust. Under the bill, the minimum tax is not due to start until 1 July 2028, according to the committee report, which leaves time for detailed guidance.

The bottom line

Australians have accepted real restraint during a cost-of-living crunch. It is fair to ask those with the most to contribute more, and it is good to see Labor and the Greens working together to get reform through the Senate. Labor should hold the line on integrity, resist any further carve-outs, and use the revenue to ease pressure on households rather than to fund more concessions at the top.

This is an opinion column.

Sources: ABC News (Courtney Gould, Joshua Boscaini), "Federal politics: Greens to support Labor trust tax in exchange for higher fees for some private jet owners", 25 November 2026; Accountants Daily (Malavika Santhebennur), "Coalition senators refuse to support trust tax bill", 17 November 2026; Smart Property Investment (Gemma Crotty), "Investors spared from public register as Greens drop trust bill demand", 17 November 2026; AAP via The Canberra Times, "Greens call for an end to jet fuel tax breaks for rich", 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/australia-labor-greens-trust-tax-private-jets-parliament-deal-2026',
    author: 'Downunder Voices Opinion',
  },
  {
    slug: 'nz-election-prediction-the-woman-who-could-decide-luxons-fate-2026',
    publishedAt: '2026-11-26T13:05:00.000Z',
    category: 'editorial-view',
    title: `NZ Election Prediction: The Woman Who Could Decide Luxon's Fate`,
    summary: `My prediction is that Christopher Luxon's existing coalition will lose its outright majority when the final election results are announced today. But that does not necessarily mean Chris Hipkins will become the next Prime Minister.`,
    body: `My prediction is that Christopher Luxon's existing coalition will lose its outright majority when the final election results are announced today.

But that does not necessarily mean Chris Hipkins will become the next Prime Minister.

The biggest political winner could be Qiulae Wong, a political newcomer who may suddenly find herself negotiating the future of New Zealand with some of its most experienced politicians.

Luxon once ruled out working with Opportunity. He has since met Wong. Politics has a remarkable way of turning yesterday's rejection into tomorrow's handshake.

Neither National nor Labour secured even 30 per cent of the party vote on election night. That alone should send a powerful message to both parties.

New Zealanders are struggling with the cost of living, healthcare, housing and employment. They cannot afford weeks of politicians bargaining over ministerial positions while ordinary families struggle to pay their bills.

My prediction is that Luxon may remain Prime Minister, but with significantly less political freedom and greater dependence on smaller parties.

Today may not decide who governs New Zealand. It may decide who gets to negotiate the price of power.

The real question is whether the politicians will put the country before their own political survival.

This is an opinion column.

Sources: New Zealand Electoral Commission preliminary results, 7 November 2026; Stuff, "The Opportunity Party could hold the keys to power on Friday", November 2026; 1News, "It's time: Four election scenarios that could play out tomorrow", 26 November 2026.

Image: Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/editorial/nz-election-final-count-today-2026.jpg',
    author: 'Downunder Voices Editorial',
    importMethod: 'automated-editorial',
  },
  {
    slug: 'nz-final-count-special-votes-respect-the-result-2026',
    publishedAt: '2026-11-25T21:30:00.000Z',
    category: 'editorial-view',
    title: `Opinion: Friday's final count decides the government. Every party must respect it, and the left must be ready`,
    summary: `The official result, including almost 400,000 special votes, lands on Friday. If the outgoing coalition holds on, it will govern on less than half the party vote; if the specials tilt, Labour, the Greens and Opportunity need a credible plan.`,
    body: `On Friday afternoon, almost three weeks after polling day, New Zealand will finally learn who it voted for. The Electoral Commission releases the official count at 2pm, and this time it will include the special votes, close to 400,000 of them according to 1News. That is roughly one vote in every seven cast, and it is enough to change the shape of the next government.

Until then, everything is provisional. But the preliminary numbers already tell us something important, and it should shape how every party behaves once the final figures are in.

What election night actually showed

On the preliminary count reported by interest.co.nz on 8 November, Labour won the most party votes, 29.36 per cent to National's 29.21 per cent. The Greens took 13.30 per cent, ACT 10.92 per cent, NZ First 9.78 per cent and The Opportunity Party 5.96 per cent. Te Pāti Māori won five electorates on 0.57 per cent of the party vote.

Because of the overhang, those votes produced a Parliament of 131 seats, with 66 needed to govern. On election night the National, ACT and NZ First bloc had 67 seats, according to interest.co.nz, and the left bloc of Labour, the Greens, Opportunity and Te Pāti Māori had 64.

Add up the right bloc's party votes on those same figures and you get just under 50 per cent. 1News made the same point on Thursday: if the outgoing coalition holds on, it would govern with a majority built on less than half of the party vote, something that has not happened under MMP with minor parties this large.

That is not a technicality. MMP was designed so that the party vote decides the make-up of Parliament. A government that wins fewer votes than its opponents but more seats because of how electorates fell would be legal. It would also be a government with a thin claim to a mandate for anything radical.

Why the specials matter

Special votes are cast by people who enrolled late, voted outside their electorate, or were overseas. They have tended to lean towards the centre-left, and interest.co.nz noted on election night that specials usually add one or two seats to the left. Opportunity's share was also expected to rise.

1News reported on Wednesday that several electorates are close enough to flip. In Wairarapa, National's Mike Butterick led Labour's Kieran McAnulty by just 139 votes. In Mt Roskill, Labour's Michael Wood was 262 votes ahead of National's Carlos Cheung. In Hamilton East, National's Ryan Hamilton led Labour's Georgie Dansey by 456 votes. In Te Tai Tokerau, Te Pāti Māori's Aperahama Edwards was 436 votes ahead of the Green Party's Hūhana Lyndon.

Because National won more electorates than its party vote entitles it to, it has no list MPs. As 1News explained, every electorate National loses now costs it a seat outright. A shift in Wairarapa alone would change the arithmetic.

On election night, Labour leader Chris Hipkins put it simply: "Every vote matters and every vote must now be counted." He was right, and that principle should hold all the way through any recounts that follow.

The four ways this could go

1News laid out four scenarios on Thursday. The outgoing coalition could hold its majority. Opportunity could end up holding the balance of power. Parliament could be hung, with neither bloc able to pass a confidence vote. Or the result could drag on for another week or two while judges conduct recounts, which candidates can request within three working days of the declaration.

Each of those outcomes asks something different of the parties. Here is what we think the parties of the centre-left should do in each.

If the right holds on, Labour, the Greens and Opportunity should accept the result with grace and hold the new government hard to account. A coalition elected on under half the vote should not treat its majority as permission to fast-track divisive changes, and the opposition should say so loudly every time it tries.

If Opportunity becomes the kingmaker, it faces the biggest decision in its short history. Its leader Qiulae Wong has said she would talk to the largest party first. Before the election she told 1News of National: "We will negotiate in good faith with them." That is a fair and honest starting point. But Opportunity's voters backed a party that wants tax reform, serious climate action and a fairer deal for young people and renters. Mr Luxon has ruled Opportunity out, 1News reports, and its five bottom lines should be treated as exactly that. If National will not move, Opportunity should be ready to work with Labour and the Greens, who are closer to its agenda on tax, housing and climate.

If Parliament is hung, nobody should rush back to the polls. A fresh election would cost money, test voters' patience, and very likely produce something similar. The responsible path is long, patient negotiation, including across the blocs on a limited agreement if that is what it takes.

If the count drags on, so be it. Recounts are part of a healthy democracy. 1News reported that in 2020 the writ was not returned until two weeks after the official results. Nobody was harmed by waiting.

What a centre-left government could do

A Labour-led government with the Greens and Opportunity would have a real chance to tackle problems that have festered. Housing affordability, child poverty, health workforce shortages and climate adaptation all need long-term plans that outlast a single term. Labour brings experience of government. The Greens bring a clear programme on climate and poverty. Opportunity brings fresh thinking on tax and on making the system fairer between generations.

These parties will not agree on everything, and they should be honest with voters about where they differ. But they share a basic view that government has a job to do in making life fairer, and that public services and public assets are worth protecting.

The other side

National, ACT and NZ First argue that they won the most seats on election night and that their coalition delivered stability for three years. National's leader Christopher Luxon said on election night that it appeared National had a path to form government, while noting the result was too close to call. The coalition parties say voters endorsed their focus on the economy, law and order and lower spending, and that a seat majority is how MMP works. Those are legitimate arguments, and if the final count confirms their majority, they will have every right to govern.

The bottom line

Friday's count is the result. Not election night, not the commentary, not the polls. Every party should wait for it, respect it, and then negotiate in good faith. If the special votes tilt the balance, as they often do, Labour, the Greens and Opportunity should be ready, with a credible plan, to offer New Zealand a government that reflects how most people actually voted.

This is an opinion column.

Sources: 1News (Justin Hu), "It's time: Four election scenarios that could play out tomorrow", 26 November 2026; 1News (Justin Hu), "Close election races hold key to govt, but waiting game may still go on", 25 November 2026; interest.co.nz (Anna Whyte), "The wait begins as Opportunity knocks, as election 2026 delivers upsets, overhangs and a three week question mark", 8 November 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/nz-final-count-special-votes-respect-the-result-2026',
    author: 'Downunder Voices Opinion',
  },
  {
    slug: 'kainga-ora-manderson-grove-sale-pause-state-house-sales-2026',
    publishedAt: '2026-11-25T21:25:00.000Z',
    category: 'editorial-view',
    title: `Opinion: Kāinga Ora is selling a street of state homes to land bankers. The next government should stop it`,
    summary: `Homes in Lower Hutt's Manderson Grove are being marketed for land banking while 339 local households wait for public housing. Sales should be paused and the programme reviewed.`,
    body: `In Lower Hutt, almost an entire street of state houses is up for sale. According to B2B News on 25 November, Kāinga Ora has put homes in Manderson Grove on the market through Bayleys, with about 80 bedrooms between them. The marketing pitches them for investment, development and land banking. Buyers can take one house or the lot, and bids close on 8 December.

At the same time, B2B News reports, 339 households were on the public housing waitlist in Lower Hutt as at September.

Those two facts sit very uncomfortably side by side. While the country waits for a final election result, the next government should put a hold on sales like this one and review the whole programme.

A pattern, not a one-off

Manderson Grove is not the first. In October, ten community and church organisations, including Wellington City Mission and Renters United, wrote an open letter asking Kāinga Ora to halt the sale of 36 empty state homes on Nuku Street in Strathmore, Wellington, CathNews New Zealand reported on 20 October. The deadline sale fell about two weeks before the election. CathNews, citing other reporting, said more than 600 Wellington households were waiting for public housing.

Kāinga Ora's own figures show how steady the selling has become. Its property sales page, as at 20 November, lists 82 Wellington-region properties currently for sale and 48 sold there in the past 12 months. In Auckland, 244 have been sold in the past year; in Canterbury, 120.

B2B News reports that in Christchurch nearly 150 homes have been sold since July 2025 for at least $65 million, with a net loss of 86 public housing units in the second half of 2025.

Why this matters

Kāinga Ora is the country's biggest landlord, and for many families it is the only landlord they can afford. Every house sold into the private market is a house that will not be available the next time a family is put up in a motel or a car.

The argument that each sale funds a new build elsewhere sounds tidy. But it depends on the new homes actually being built, in the places where people need them, at the pace the waitlist demands. Housing advocate Vanessa Cole of Public Housing Futures said earlier this year that about 3,500 planned homes had been cancelled, B2B News reports. When pipelines shrink while sales continue, the net effect on families waiting is hard to see as anything but negative.

Marketing public homes as a land-banking opportunity also sends the wrong message. Land banking means buying land and holding it while values rise. Public land is a long-term asset. Selling it to people whose business model is to wait is the opposite of what a housing crisis calls for.

What the next government should do

Labour, the Greens and The Opportunity Party have all argued for more public and affordable housing, not less. Whoever forms the next government, there are three sensible steps.

First, pause sales of homes that could be repaired or redeveloped for public housing, particularly in areas with long waitlists like Lower Hutt and Wellington.

Second, publish a clear rule: no net loss of public homes in any region where the waitlist is growing. If a house is sold, its replacement should be built nearby, and the public should be able to check.

Third, look again at how redevelopment is judged. A site that does not pay its way on a narrow financial test may still be the cheapest way to house a family over thirty years once motel bills and health costs are counted.

The government's case

Kāinga Ora says the homes it sells do not meet its long-term needs. According to B2B News, it sells about 900 homes a year, roughly 1 per cent of a portfolio of about 78,000, and replaces or renovates around 2,000 a year. It says homes have sold on average 5 per cent above market value and that proceeds are reinvested. On Strathmore, regional director Sarah Willson said "it was not financially viable to deliver new social housing there", CathNews reported. Chris Bishop, as housing minister, called the programme "sensible asset management" and said overall supply was still growing, B2B News reports. Some economists also argue the Manderson Grove sale is not classic land banking.

The bottom line

Selling a street of public homes while hundreds of local families wait is a choice, not a necessity. The next government should stop it, count the homes, and make sure that public housing in New Zealand grows rather than quietly shrinks.

This is an opinion column.

Sources: B2B News, "Kāinga Ora pitches Lower Hutt street to land bankers", 25 November 2026; CathNews New Zealand (from RNZ reporting), "Church group calls for halt of capital state housing sale", 20 October 2026; Kāinga Ora, "Property sales" (data as at 20 November 2026), page updated 16 November 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/kainga-ora-manderson-grove-sale-pause-state-house-sales-2026',
    author: 'Downunder Voices Opinion',
  },
  {
    slug: 'australia-inflation-4-9-per-cent-power-bills-not-rate-pain-2026',
    publishedAt: '2026-11-25T21:20:00.000Z',
    category: 'editorial-view',
    title: `Opinion: Australian inflation has hit 4.9 per cent. Cut power, fuel and housing costs instead of piling on rate pain`,
    summary: `Electricity prices are up 25 per cent in a year as last year's rebates drop out of the figures. Direct help on the costs driving inflation would do more than higher interest rates.`,
    body: `Australian inflation has jumped again. The Australian Bureau of Statistics reported on 25 November that "CPI annual inflation was 4.9 per cent in the 12 months to October 2026", up from 4.3 per cent in September. That is the highest rate since 2023, according to CommBank's analysis published the same day.

Behind that number are households paying a lot more for the basics. The fix should not be another round of pain through interest rates. It should be targeted help on the costs that are actually driving prices up.

Where the rises are

The biggest drivers are things people cannot easily cut back on. The ABS figures show transport prices up 10.6 per cent over the year and housing up 6.4 per cent. Within those, CommBank reports electricity up 25.2 per cent over the year, new home building costs up 5.1 per cent and rents up 3.5 per cent. Fuel prices rose 6.3 per cent in October alone, CommBank says, after big rises in August and September.

Food and non-alcoholic drinks were up 3.5 per cent, the ABS says. Underlying inflation, measured by the trimmed mean, rose to 3.8 per cent from 3.6 per cent.

The power bill problem

The electricity number needs explaining. CommBank economist Trent Saunders said the jump "mainly reflected the large fall in electricity prices in October last year", when households received extra government rebates. In other words, the rebates held bills down last year, and now that support has wound back, the annual comparison looks dramatic.

That does not make the pain any less real. A household that relied on the rebate is now paying the full bill. But it does tell us something useful: direct help on power bills worked. When the rebates were there, measured inflation was lower and families had more breathing space.

The lesson is not that support should be withdrawn because it shows up in the statistics later. It is that temporary help is not enough. Households need power bills that stay lower, which means faster investment in cheap renewable generation, help for renters and low-income homeowners to install solar and batteries, and stronger action on energy retailers who keep loyal customers on poor deals.

Interest rates are a blunt tool

CommBank notes the Reserve Bank lifted the cash rate to 4.85 per cent on 3 November. Rate rises work by squeezing spending across the economy, and they land hardest on people with mortgages and on renters whose landlords pass costs on. They do nothing to make petrol, power or building materials cheaper.

If inflation is being driven by fuel, electricity and housing costs, then the most effective response is to tackle those costs directly. That means more public and community housing to take pressure off rents, support for efficient and electric transport so families are less exposed to petrol price spikes, and a sharper look at whether price rises in concentrated markets are justified.

The other side

There is a fair counter-argument that government spending, including rebates, can add to demand and make the Reserve Bank's job harder. CommBank also notes that the end of card surcharges on 1 October gave October prices a temporary push, and that the bank expects the Reserve Bank to hold rates at its December meeting. Those points deserve weight: not every part of this rise will last.

The bottom line

A 4.9 per cent inflation rate is a real hit to household budgets. The answer is not to wait for higher interest rates to grind demand down. It is to bring down the specific costs, especially power, fuel and housing, that are hurting ordinary Australians most.

This is an opinion column.

Sources: Australian Bureau of Statistics, "Consumer Price Index, Australia, October 2026", 25 November 2026; CommBank Newsroom, "Inflation hits 4.9%, its highest since 2023, as fuel, power and building costs climb", 25 November 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/australia-inflation-4-9-per-cent-power-bills-not-rate-pain-2026',
    author: 'Downunder Voices Opinion',
  },
  {
    slug: 'maori-seats-not-a-bargaining-chip-referendum-2026',
    publishedAt: '2026-11-24T21:30:00.000Z',
    category: 'editorial-view',
    title: `Opinion: The Māori seats are not a bargaining chip. Abolition must stay off the table`,
    summary: `ACT says it may seek a binding referendum on scrapping the seven Māori electorates in talks with National and NZ First. The overhang has a simple fix that does not tear up an arrangement that has stood since 1867.`,
    body: `Every negotiation needs a price, and ACT appears to have found one. Days before the final count, its leader David Seymour has floated a binding referendum on abolishing the seven Māori electorates, and says it may well become part of what his party asks for in exchange for supporting a National-led government.

It is the wrong answer to a real problem, and it should be ruled out before anyone sits down to sign anything.

What ACT is proposing

According to 1News on 24 November, Mr Seymour wants the Māori seats scrapped through a binding referendum, and argues the seats are behind the large overhang projected in the new Parliament. Any vote would need to be held by November 2027 for a change to apply at the 2029 election. Speaking on RNZ's Midday Report the same day, as reported by Te Ao Māori News, he said ACT might push for the referendum in coalition talks, adding: "we may well do that."

1News reported that NZ First also supports a binding referendum on the seats, and that ACT's 2022 policy described them as an anachronism. Mr Seymour, who is Māori and enrolled on the general roll, told 1News the seats were "the proximal cause of the current overhang".

The overhang is real. Fixing it is easy

There is no dispute that this election produced an awkward result. On preliminary figures reported by 1News, Parliament will have 131 seats, 11 more than the usual 120. According to the RNZ report carried by Te Ao Māori News, National holds seven overhang seats and Te Pāti Māori four.

Look at those two numbers again. The largest share of the overhang belongs to National, which won more electorates than its party vote entitled it to. 1News reported that Labour narrowly won the preliminary party vote, 29.4 per cent to National's 29.2 per cent, yet National is projected to hold 42 seats to Labour's 36. If the goal were simply to make Parliament match the party vote, the first question would be about how electorate wins are counted, not about who gets to vote in which electorate.

Te Pāti Māori ran a candidate-only campaign. Its party vote fell to about 0.6 per cent while it won five electorates, 1News reported. You can argue that tactic stretched MMP. Many people did, and a group of 46 academics and experts has urged party leaders to change the rules so overhangs stop happening, according to RNZ's report in the Otago Daily Times. But the fix they are talking about is a change to how overhang seats are treated. It does not require removing anyone's representation.

That is also Te Pāti Māori's answer. As reported by 1News, the party says the right is blaming the seats for its own failed overhang campaign, and that the remedy lies in the overhang rule itself.

The seats are about more than arithmetic

The Māori electorates have existed since 1867. They are one of the ways the Crown has given practical effect to its relationship with Māori under Te Tiriti o Waitangi. Te Pāti Māori co-leader Debbie Ngarewa-Packer told 1News that removing the seats would breach Te Tiriti. The party's response, carried by Te Ao Māori News, is that the seats are part of how the Crown meets its Treaty obligations.

Whatever view anyone takes of that argument, it is not one that should be settled as a side deal in a coalition agreement struck behind closed doors. A party that won a modest share of the vote should not be able to put the representation of hundreds of thousands of Māori voters on the table as the price of its support.

Nor is it a decision for a simple majority of the wider population to impose on a minority. The whole point of the Māori roll is that Māori voters choose for themselves whether to be on it. Every five years, at the Māori Electoral Option, they make that choice. That is the right place for this decision to sit: with the people the seats belong to.

It may not even work for the right

There is a practical problem with ACT's plan too. Political scientist Dr Lara Greaves of Victoria University of Wellington, one of the 46 signatories, told RNZ that about 90 per cent of party votes in the Māori electorates go to left-bloc parties. She cited pollster David Farrar's figures suggesting National could have lost between nine and 14 seats had the Māori seats been abolished before this election, because Māori voters would move onto the general roll in electorates such as Northland, Rotorua and the East Coast. "Strategically, it could be quite a silly move for them," she told RNZ.

Dr Greaves also warned of significant protest if the seats were removed. Anyone who remembers the hīkoi against the Treaty Principles Bill should take that seriously. New Zealand does not need another three years of division staged for political advantage.

What the left should say now

Labour, the Greens and The Opportunity Party should be clear before the final count on Friday: they will not support any referendum on abolishing the Māori seats, and they will support a straightforward change to the overhang rules so that the size of Parliament reflects the party vote. That is a fix that deals with the problem everyone has noticed, without making Māori representation the scapegoat.

Labour, with the largest preliminary party vote, has a particular responsibility here. The party has long counted on the support of Māori voters. It should say plainly that their seats are not up for negotiation, whoever forms the government.

The government's case

ACT's case, as put by Mr Seymour to 1News, is that a separate roll creates division, that every citizen should have an equal vote in the same kind of electorate, and that any change would only happen if voters approved it in a binding referendum. He told RNZ he could not see what purpose a separate Māori roll now serves. NZ First shares the referendum position. Those are arguments that deserve a fair hearing in a proper national conversation, led by Māori, not a clause in a coalition document.

The bottom line

The overhang is a technical problem with a technical solution. The Māori seats are not a technical problem. They are part of the deal at the heart of this country. National should rule out any referendum on abolishing them as a condition of forming a government, and the parties of the left should make clear they will defend them.

This is an opinion column.

Sources: 1News Reporters, "ACT calls for Māori seats to go as MMP overhang fight heats up", 24 November 2026; Te Ao Māori News / RNZ Midday Report, "ACT eyes referendum on abolishing Māori seats in coalition talks", 24 November 2026; Otago Daily Times / RNZ (Tuwhenuaroa Natanahira), "Māori seat referendum could backfire on right bloc - political expert", 24 November 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/maori-seats-not-a-bargaining-chip-referendum-2026',
    author: 'Downunder Voices Opinion',
  },
  {
    slug: 'nz-lng-terminal-wrong-bet-shelve-it-2026',
    publishedAt: '2026-11-24T21:25:00.000Z',
    category: 'editorial-view',
    title: `Opinion: A billion-dollar LNG terminal is the wrong bet for New Zealand's electricity. Shelve it for good`,
    summary: `The Taranaki LNG plan was parked before polling day and still awaits a final call. Cheaper, cleaner ways to cover dry years already exist, and New Zealand should take them.`,
    body: `One of the most expensive energy decisions in years is sitting in a drawer in Wellington, waiting for whoever forms the next government. It should stay there.

The plan is to bring liquefied natural gas into Taranaki so New Zealand has extra fuel for power stations in dry years, when the hydro lakes run low. Port Taranaki says the government confirmed in October that it would not sign a contract before the 7 November election, and that a decision is now expected after a new government is formed. The preferred provider's identity has not been made public, the port says, because it is commercially sensitive.

How we got here

The case for the terminal grew out of the winter of 2024. As The Spinoff's Joel MacManus explained on 21 October, wholesale electricity prices that winter averaged about $820 per megawatt hour, against roughly $180 in previous winters. It was a genuine shock for businesses and households.

But the answer the government chose is costly. A feasibility study by the big power companies and Firstgas put construction at upwards of $1 billion and running costs at up to $210 million a year, The Spinoff reported. When Energy Minister Simon Watts announced the plan in February, he told interest.co.nz the cost would be "north of a billion dollars". The terminal would supply about 12 petajoules over a winter.

The first plan was to fund it with a levy of $2 to $4 per megawatt hour on electricity. Consumer NZ estimated that at $15 to $30 a year on most power bills, according to The Spinoff, while the Taxpayers' Union put it at $40 to $90 per household, interest.co.nz reported. The levy was later dropped, and the Ngāmotu Advocate reported in October that the plan shifted to industry paying, leaving the power companies unhappy.

There are better options

The people who know the electricity system best are not convinced. Meridian chief executive Mike Roan told a select committee in May that the terminal was not necessary for electricity, The Spinoff reported. A Sapere report for Rewiring Aotearoa pointed to alternatives such as diesel backup and more renewables.

The four big generators, Genesis, Meridian, Mercury and Contact, put forward their own package to cover dry years: making the most of the Huntly power station, better use of hydro storage, a new peaking plant, more flexible demand from big industrial users, and greater use of gas storage, according to the Ngāmotu Advocate.

Parliamentary Commissioner for the Environment Simon Upton warned that the plan risked "the worst of both worlds", meaning higher emissions and higher costs, The Spinoff reported. That is the heart of the problem. Port Taranaki notes that around 60 per cent of our electricity already comes from hydro and about 30 per cent from other renewables. Locking in a billion-dollar fossil fuel facility for more than 15 years, as interest.co.nz reported, is a bet against the direction the system is already moving.

Where the parties stand

Labour, the Greens and The Opportunity Party all oppose the terminal, according to The Spinoff. Labour leader Chris Hipkins has said Labour would not go ahead with the facility. That is the right call. The money is better spent on storage, demand response and more renewable generation, which protect households in dry years without tying the country to imported fossil gas.

The other side

Supporters argue the terminal is insurance. Mr Watts told interest.co.nz it would cut wholesale prices and protect around 2,000 jobs, with benefits the government put at about $265 million a year. Gas Industry Co chief executive David Prentice called it critical to energy security, and Pan Pac said it would help keep the company in New Zealand, The Spinoff reported. Those concerns about industrial users are real, and any alternative plan must answer them.

But insurance should not cost more than the risk it covers. A billion-dollar gas terminal that may sit idle in wet years, while adding to emissions in dry ones, is not prudent planning. Whoever forms the next government should shelve it for good and back the cheaper, cleaner plan the industry has already put on the table.

This is an opinion column.

Sources: The Spinoff (Joel MacManus), "The government's controversial plan to build an LNG terminal in Taranaki, explained", 21 October 2026; interest.co.nz (Mandy Te), "LNG import terminal could be operating as soon as 2027 or early 2028", 9 February 2026; Ngāmotu Advocate (Richard Woodd), "Importing LNG stalled: what happened and what comes next?", 6 October 2026; Port Taranaki, "LNG at Port Taranaki", accessed 25 November 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/nz-lng-terminal-wrong-bet-shelve-it-2026',
    author: 'Downunder Voices Opinion',
  },
  {
    slug: 'cop31-antalya-failure-australia-no-new-coal-gas-2026',
    publishedAt: '2026-11-24T21:20:00.000Z',
    category: 'editorial-view',
    title: `Opinion: The Antalya climate talks failed with Australia in the chair. Credibility starts with no new coal and gas at home`,
    summary: `COP31 ended on 22 November without an agreed deal after Australia co-led the talks. If Canberra wants to be taken seriously on fossil fuels, it has to stop approving new coal and gas projects.`,
    body: `Australia wanted COP31 to show the world, and the Pacific, that it had become a serious climate partner. Instead, the talks in Antalya ended without an agreed deal, and the final week of Parliament has opened with that disappointment hanging over the Albanese government.

What happened

According to UN News, COP31 in Antalya, Türkiye, closed on Sunday 22 November without a climate pact, after two weeks of talks and two days of overtime. Language on fossil fuels was the main sticking point. Several countries formally objected to the final text, and COP31 President Murat Kurum said that because there was no agreement on it, the decisions had not been adopted.

Australia was not a bystander. Under the arrangement agreed in Belém last year, Türkiye hosted COP31 and Australia's Climate Change and Energy Minister Chris Bowen served as President of Negotiations, as law firm Clayton Utz explained on 4 November. UN News reported that compromise drafts were circulated by the co-presidents, Australia and Türkiye.

The European Union said it could not accept a text that left out fossil fuels, UN News reported. The Marshall Islands, one of our Pacific neighbours, said accepting the text would amount to a betrayal of its people. UN Secretary-General António Guterres said he was deeply disappointed, and put it plainly: "There is no ambiguity in the science."

On 24 November, the ABC's 7.30 described a government under pressure on several fronts, including deep disappointment at the COP31 talks and the affordability crisis.

Why this lands at home

The failure was not Australia's alone. Consensus rules give any determined country a veto. At COP30 in Belém last year, SBS reported, Saudi Arabia, Russia and others treated any mention of fossil fuels as off limits. But Australia's ability to lead was weakened by its own record. Clayton Utz noted that while renewables generated more than half of Australia's power by the end of 2025, the country continues to approve new gas and expanded coal projects, and that this remains a point of criticism.

It is hard to ask the world to move away from coal, oil and gas while signing off on more of them. At COP30 last year, Australia was one of about two dozen countries to sign the Belém Declaration on the Transition Away from Fossil Fuels, SBS reported. That signature has to mean something in Australian approvals, not only in conference halls.

The Pacific is watching too. Clayton Utz reported that more than US$5 billion of over US$16 billion committed to the Pacific for climate action since the Paris Agreement remains undisbursed. Our neighbours need that money delivered, not announced again.

What should change

Antalya shows why new coal and gas approvals have to end. A credible plan would stop new fossil fuel project approvals, put the 2035 target of a 62 to 70 per cent cut below 2005 levels on a firm path, and speed up the money Australia and others have promised the Pacific. That would give Australia something solid to bring to the next round of talks.

There is also a cost-of-living case. Every extra dollar of clean, cheap renewable power and home electrification takes pressure off household bills. Climate action and affordability are not rivals.

The government's case

Mr Bowen and the government can fairly say they took on a hard job, that consensus was blocked by countries determined to resist fossil fuel language, and that Australia's renewable share has grown quickly. Gas is still used to firm the grid and supports jobs in some regions. Those points are real. But leadership abroad is easier when the record at home matches the words, and right now it does not.

This is an opinion column.

Sources: UN News, "COP31 ends without climate pact as UN chief warns there is 'no ambiguity in the science'", 22 November 2026; Clayton Utz (Brendan Bateman), "COP31 in Antalya – Australia takes the gavel at the 'Implementation COP'", 4 November 2026; ABC News (7.30), "Federal government under pressure over COP31 and cost of living", 24 November 2026; SBS News (Cheyne Anderson), "The two words missing from the world's most important climate conference agreement", 22 November 2025.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/cop31-antalya-failure-australia-no-new-coal-gas-2026',
    author: 'Downunder Voices Opinion',
  },
  {
    slug: 'foodstuffs-break-up-coalition-talks-act-veto-2026',
    publishedAt: '2026-11-23T21:30:00.000Z',
    category: 'editorial-view',
    title: `Opinion: Most of the new Parliament wants to fix the supermarket duopoly. One party should not be allowed to veto it`,
    summary: `National, NZ First, Labour, the Greens and Opportunity all campaigned on taking on the grocery giants. As coalition talks continue, ACT says it will fight a Foodstuffs break-up. Shoppers deserve better than a deal that quietly drops the one thing most parties agreed on.`,
    body: `There are not many things the parties in New Zealand's new Parliament agree on. Fixing the supermarket market is one of them. That is why the latest news from the coalition talks should worry every household that has winced at the checkout this year.

According to a NZ Herald report by Michael Sergel, summarised in Bryce Edwards' Democracy Project briefing on 23 November, National is holding firm on its plan to break up Foodstuffs, and ACT is vowing to fight it. The briefing reports that ACT leader David Seymour told Newstalk ZB he would oppose the policy even if it worked, because of the signal it would send to investors.

Read that again. A party that will hold a small share of the seats is saying it would block a policy that might lower grocery prices, not because it would fail, but because of how it might look to business. That is not a reasonable position to bring into coalition talks. It is a veto on the cost of living.

What the parties promised

During the campaign, the parties set out very different plans, but the direction was clear. Consumer NZ's guide to the parties' grocery policies, published on 1 October, laid them side by side.

Labour would ban excessive prices on essentials such as food, fuel, power, banking and insurance, with penalties and repayment of excess profits. It would also force Foodstuffs and Woolworths to run their wholesale arms separately from their supermarkets, so independent grocers get a guaranteed right to buy on fair terms, as 1News reported on 20 September. Labour leader Chris Hipkins pointed to the Telecom split under Helen Clark as the model.

The Greens would require the two big players to sell 120 stores and two distribution centres into public ownership to create KiwiMart, a public competitor. They also back an excessive-pricing ban and a pricing accuracy code with automatic compensation for shoppers who are overcharged, according to Consumer NZ.

The Opportunity Party put the most weight on making the Commerce Commission stronger and more independent, with the powers and funding to pursue the break-up of the duopoly through the High Court, Consumer NZ reported.

NZ First wants Foodstuffs split into two competing co-operatives. National, as 1News reported on 16 September, would amend the Grocery Industry Competition Act within 100 days, give the Commerce Commission six months to test separation, and legislate only if the Commission recommends it.

So Labour, the Greens, Opportunity, NZ First and National all went to voters promising to intervene in some form. ACT went the other way. In a 1News report on 28 September, Mr Seymour called the break-up proposals "insane" and argued the real barrier to new supermarkets is government red tape. His party's plan was a one-stop consenting process for new stores and accepting food labelled for UK, EU and US rules without relabelling.

Why it matters at the till

This is not an argument about abstract market theory. The Commerce Commission's 2022 grocery market study called out excessive profits, Consumer NZ noted, and four years later the Commission's latest review of the wholesale market still found competition weak on price, range and access.

The MBIE-commissioned modelling by Sense Partners, reported by 1News on 16 September, estimated prices about 3.5 per cent lower on average in the first year after a separation. It put household gains at between $110 and $730 in the first year, rising to $200 to $1,320 a year by 2035, depending on income and family type. Its central estimate was a net benefit of $2.9 billion over 20 years.

Those numbers are contested, and that is fair. A Foodstuffs-commissioned peer review by HoustonKemp, reported by RNZ's Giles Dexter on 1News on 4 October, argued the benefits looked too good to be true and questioned assumptions about costs. On the other side, the same report noted that the Sense Partners work had been peer-reviewed by former UK Competition Commission chief economist John Davies and by Motu.

That is exactly why the right answer is to let an independent regulator test the options properly, rather than letting one minor party kill the idea before the evidence is in. Consumer NZ's Jon Duffy made the point in the Herald report, as summarised by the Democracy Project: he does not think it is "particularly democratic" for one party to block it.

The centre-left case

Our view is that Labour has the strongest overall plan. A ban on excessive prices goes after the problem shoppers actually feel. Separating wholesale from retail gives independent grocers, the dairies and the regional stores, a fair shot at stock and prices. It is also less disruptive than tearing a co-operative in half, and it builds on a model New Zealand has used before with telecommunications.

The Greens' KiwiMart is bolder, and it would give families a public option in the same way Kiwibank did for banking. Opportunity's emphasis on a stronger, better-funded Commerce Commission is the backbone any reform needs: without a regulator with real teeth, every promise ends in another review. As Mr Hipkins put it in September, "New Zealanders can't eat a review."

The government's case

National's position deserves to be stated fairly. Its finance spokesperson Nicola Willis has said she does not want politicians making decisions that belong to the Commerce Commission, and National's plan only legislates if the Commission recommends a split. ACT argues that splitting a complex business would add costs, discourage investment and deter new competitors, and that faster consents for new stores are a quicker fix. Foodstuffs says losing shared infrastructure could raise costs through separate warehousing and technology, Consumer NZ reported. Those are real concerns, and any reform should be designed so the savings reach shoppers rather than disappearing into restructuring costs.

What should happen now

Whatever shape the next government takes, the supermarket promise must survive the talks. If National forms a government, it should not trade away its own flagship cost-of-living policy to keep ACT on board. If a centre-left arrangement emerges, Labour, the Greens and Opportunity should make an excessive-pricing ban, a wholesale split and a stronger Commerce Commission bottom lines.

Most voters backed parties that promised to take on the duopoly. A deal that quietly drops that promise would be a betrayal of the people standing in the checkout queue.

This is an opinion column.

Sources: The Democracy Project (Bryce Edwards), "News Briefing: 24 November 2026", 23 November 2026 (summarising NZ Herald, Michael Sergel, "Foodstuffs break-up: National holds firm as Act vows to fight plan"); 1News (Justin Hu), "National to 'pursue' Pak'nSave and New World break-up", 16 September 2026; 1News (Justin Hu), "It's breakup season: Labour, National clash on tearing up grocery duopoly", 20 September 2026; 1News (Justin Hu), "ACT reveals supermarkets policy, decries 'insane' break-up proposals", 28 September 2026; Consumer NZ (Gemma Rasmussen), "Election 2026: How the main parties plan to improve the grocery sector", 1 October 2026; 1News/RNZ (Giles Dexter), "Foodstuffs-commissioned review criticises break-up modelling", 4 October 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/foodstuffs-break-up-coalition-talks-act-veto-2026',
    author: 'Downunder Voices Opinion',
  },
  {
    slug: 'nz-child-poverty-bottom-line-coalition-talks-2026',
    publishedAt: '2026-11-23T21:25:00.000Z',
    category: 'editorial-view',
    title: `Opinion: One child in seven is going without. Child poverty must be a bottom line in the coalition talks`,
    summary: `New Zealand is officially off track for the child poverty targets written into law, and 47,500 more children fell into hardship in three years. Whoever forms the next government must put the Child Poverty Reduction Act back at the centre of the deal.`,
    body: `While the parties bargain over ministries and policy wins, there is a group with no seat at the coalition table: the 169,300 New Zealand children living in material hardship.

That figure comes from the Child Poverty Action Group (CPAG), which launched its Manifesto to Reduce Child Poverty on 27 August. CPAG says material hardship now affects 14.3 per cent of children, about one in every seven. For tamariki Māori and disabled children it is one in four. For Pacific children it is one in three. More than 350,000 children live in households CPAG describes as financially insecure.

The direction of travel is the real alarm. Citing the government's own Budget 2026 Child Poverty Report, CPAG says 47,500 more children fell into hardship over the past three years, and that New Zealand is now "officially off track" for the targets set in law.

A law both big parties signed up to

The Child Poverty Reduction Act 2018 set a goal of halving child poverty by 2028, with material hardship down to 6 per cent. According to CPAG, the leaders of both Labour and National reaffirmed that commitment in 2023.

It is worth remembering what happened when the law was taken seriously. The manifesto's lead author, Professor Emeritus Innes Asher of the University of Auckland, says child poverty fell between 2019 and 2022 because of deliberate policy changes. Those were years of a Labour-led government. The lesson is simple: child poverty moves when governments choose to move it.

On 17 October, CPAG and the New Zealand Council of Christian Social Services released a pre-election update, reported by Waatea News. It found hardship is now worse than when the Act was passed, despite the early gains. NZCCSS chief executive Alicia Sudden described children arriving at services in shoes that no longer fit. When the manifesto was launched, CPAG's executive officer Lyn Amos put it bluntly: "Child poverty is a political choice, not an inevitability."

What a serious plan looks like

CPAG's manifesto, written by 11 researchers and advocates and backed by groups including the Paediatric Society, Save the Children, KidsCan, the Nurses Organisation and the Council of Trade Unions, sets out a practical path.

On incomes: lift the minimum wage to the Living Wage, raise benefits and index them to wages, and replace Working for Families with a single, non-discriminatory Child Tax Credit. It also wants to remove poverty traps in which families can lose up to 96 cents of each extra dollar earned.

On housing: build 3,500 to 4,000 social homes a year and end no-fault evictions. On health: free GP and after-hours care for all children up to 18. On education: properly fund the Equity Index so schools in poorer communities get more.

These are the kinds of measures Labour, the Greens and the Opportunity Party should insist on in any negotiations they are part of. The 2018 Act was passed under a Labour-led government, and Labour has the track record of 2019 to 2022 to point to. The Greens have long campaigned on liveable incomes. Opportunity, if it ends up as a kingmaker, has a rare chance to make a child poverty commitment the price of its support. Any party that goes into government without one is choosing to let the 2028 targets fail.

The government's case

National and its partners argue that the best route out of poverty is work, and that a stronger economy, lower inflation and tax relief help families more than higher benefits. They point to the cost of welfare at a time of tight budgets. Getting more parents into good jobs does matter. But the figures CPAG cites show hardship rising over the last three years, not falling, and CPAG's own analysis, as reported by Waatea News, notes that child poverty has risen and fallen under governments of both colours. The difference is policy.

The ask

The coalition agreements will be written in the next few weeks. Every one of them should include a costed plan to get back on track for the 2028 targets, with progress reported to Parliament each year. One child in seven going without is not a number any government should be willing to sign off on.

This is an opinion column.

Sources: Child Poverty Action Group, "A Manifesto to Reduce Child Poverty (2026)", 27 August 2026 (citing the Budget 2026 Child Poverty Report); Waatea News (Matthew Tukaki), "One in Seven Children Living in Hardship: Poverty Groups Demand Urgent Action Ahead of Election", 17 October 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/nz-child-poverty-bottom-line-coalition-talks-2026',
    author: 'Downunder Voices Opinion',
  },
  {
    slug: 'australia-rental-affordability-crisis-rent-caps-public-housing-2026',
    publishedAt: '2026-11-23T21:20:00.000Z',
    category: 'editorial-view',
    title: `Opinion: Australia's rent crisis is spreading to the regions. Canberra's rent guardrails show what works`,
    summary: `New SGS Economics figures reported by the ABC show rentals unaffordable for average households across much of Australia, with Perth the worst capital and regional Queensland the worst region. Rent increase guardrails, higher income support and a big public housing build should be the response.`,
    body: `If you rent in Australia, you already know the numbers are bad. New figures show they are getting worse in more places, and for more people.

The ABC on 24 November reported the latest SGS Economics and Planning Rental Affordability Index, which compares median rents with household incomes. A score under 100 means an average-income household is paying more than 30 per cent of its income in rent, the standard line for housing stress. Affordability has worsened or stayed at crisis levels across most of the country, in the cities and the regions.

Perth is now the least affordable capital, with average households paying more than 30 per cent of income on rent after rents soared following the pandemic. Hobart had the steepest fall over the past year. Regional Queensland is the least affordable region, with rent taking more than 32 per cent of the average renting household's income, and regional South Australia and Tasmania have also gone backwards.

For people on low incomes, the picture is brutal. In Sydney, the ABC reported, median rent takes 84 per cent of a single pensioner's income, and a single person on income support faces rent higher than their entire income. Childcare workers could spend nearly half their wage on rent. Jackson Hills of National Shelter, which commissioned the research, said the squeeze is now spreading to higher-income groups and outside the big cities.

The place that bucked the trend

There is one striking exception. The Australian Capital Territory is the most affordable capital. SGS principal Ellen Witte told the ABC this was down to higher incomes, more supply, and the fact that the ACT is the only jurisdiction to have put guardrails around rent increases.

That should end the argument that nothing can be done about rent rises. In the ACT, a landlord who wants to lift rent by more than a set benchmark linked to rental inflation has to justify it, as the Grattan Institute has described. It has not stopped people building or renting out homes there. Melbourne, second most affordable behind the ACT, has also benefited from Victorian policy changes and a push to build more homes, according to Ms Witte.

What should happen

The Australian Greens want a two-year rent freeze coordinated through National Cabinet, followed by a cap of 2 per cent every two years, enforced by a National Renters Protection Authority, plus a large public housing build through a public developer. At minimum, every state should adopt ACT-style limits on rent increases now. Renters cannot wait for supply alone to catch up.

Income support also has to rise. UNSW City Futures researcher Alistair Sisson told the ABC that capping rent increases, lifting income support and investing in public housing were all needed, noting that "Australia has comparatively very, very low levels of public housing". Mr Hills said there are no overnight fixes and that sustained investment over about 20 years is required. The Albanese Government's Housing Australia Future Fund is a start, but at this scale of crisis it needs to be much bigger, and Commonwealth Rent Assistance needs a substantial boost for those already priced out.

The other side

Critics of rent controls, including the Grattan Institute's Joey Moloney, argue a hard freeze could reduce the supply of rentals, discourage new building and make it harder for newcomers and people in crisis to find a home. Grattan instead backs the ACT model, a larger increase in Rent Assistance and more housing in established suburbs. Those are serious points, and they are a strong argument for well-designed guardrails rather than doing nothing. The ACT's results suggest limits on rent increases and new supply can work side by side.

Australia's renters are no longer only the young or the poor. They are nurses, childcare workers, pensioners and families in regional towns. The evidence of what helps is in front of us. Governments now need the will to act on it.

This is an opinion column.

Sources: ABC News (Madi Chwasta, Georgie Hewson, Jessica Riga, Simon Elvery and Emma Machan), "Rental affordability remains at crisis levels across Australia", 24 November 2026 (reporting the SGS Economics and Planning Rental Affordability Index, commissioned by National Shelter); Australian Greens, "Rent Freeze Now" campaign page, accessed 24 November 2026; Grattan Institute (Joey Moloney), "Why freezing rents would do more harm than good", accessed 24 November 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/australia-rental-affordability-crisis-rent-caps-public-housing-2026',
    author: 'Downunder Voices Opinion',
  },
  {
    slug: 'nz-dental-care-cost-free-public-dental-2026',
    publishedAt: '2026-11-22T21:30:00.000Z',
    category: 'editorial-view',
    title: `Opinion: Four in ten adults are skipping the dentist because of cost. The next government must bring teeth into the public health system`,
    summary: `The latest New Zealand Health Survey shows cost now keeps 42.6 per cent of adults away from dental care. Labour, the Greens and Opportunity have all offered ways to fix it, and whoever forms the next government should start building free public dental care.`,
    body: `There is a strange line running through New Zealand's health system. Until your 18th birthday, the dentist is free. The day after, you are on your own. For a growing number of adults, that means not going at all.

The Ministry of Health's New Zealand Health Survey for 2025/26, released on 18 November, found that 42.6 per cent of adults had avoided seeing a dentist or dental worker in the past year because of the price, as reported by Newswire on 20 November. The survey interviewed 8,833 adults and 2,777 children face to face between July 2025 and July 2026. Stuff, running an RNZ report on 21 November, summed it up in a headline: half of Kiwi adults are skipping the dentist.

That is not a small group of people who have let things slide. It is close to half the adult population, and it includes working people, parents, pensioners and students. A problem that large is not a matter of personal choice. It is a gap in the system.

The cost of looking away

It is also not only about teeth. The same survey found that cost stopped 17.1 per cent of adults from seeing a GP, up from 10.2 per cent in 2020/21, according to Newswire's summary of the Ministry's release. When people cannot afford a check-up, small problems become big ones, and big ones end up in emergency departments that the public already pays for.

The campaign group Dental for All has tried to put a number on that. In a report produced by the consultancy FrankAdvice using Treasury's own cost-benefit tool, reported by RNZ on 4 November 2024, it estimated that the current system costs the country $2.5 billion a year in lost productivity and $3.1 billion in lost quality of life, including $103 million in sick days. The same RNZ report put the average dental visit at $353, a sum many households simply do not have spare in a tight month.

Current help is thin. Work and Income can pay up to $1,000 a year for immediate and essential dental treatment, as Pacific Media Network reported in March 2024, and RNZ noted that grants of this kind do not cover check-ups or cleaning. In other words, the state will help you once the tooth is already broken, but not to stop it breaking. That is the definition of an ambulance at the bottom of the cliff.

The Dental Association's chief executive, Mo Amso, told Pacific Media Network the funding approach was "a very poorly funded, ancient model that's not fit for purpose". When the dentists' own professional body says that, politicians should listen.

Three parties, three serious answers

The good news is that the centre-left parties have already done the policy thinking.

The Greens went into this election promising free, publicly delivered dental care for everyone, funded by new taxes on the wealthiest New Zealanders, as Waatea News reported on 29 July 2026. The WhichParty election guide records that the Greens would start with community care clinics in the areas of highest need. That is the right sequence: begin where the damage is worst, then build out.

The Opportunity Party has proposed free primary care for people under 30 through its "Teal Card", including free dental and mental health care for the same age group, according to WhichParty. Targeting young adults makes sense. It catches people at exactly the age they lose free care, and it builds habits that last a lifetime.

Labour campaigned in 2023 on free dental care for under-30s, to be expanded step by step, and its health spokesperson Ayesha Verrall told RNZ in 2024 that this remained party policy. Verrall put the principle well: "There's no logical reason why free healthcare stops at your teeth." Labour's 2026 health centrepiece was its Medicard, offering three free GP visits a year at a cost of $550 million funded from a capital gains tax, WhichParty reports. A Labour-led government should treat dental care as the natural next step from that card.

Te Pāti Māori, for its part, has proposed free primary care and dental care for whānau earning under $60,000, according to WhichParty.

Put those together and there is a clear path. Start with young adults, as Labour and Opportunity propose. Add low-income households, as Te Pāti Māori proposes. Build public community clinics in the highest-need areas first, as the Greens propose. Then extend cover over time until no adult in New Zealand has to choose between a filling and the power bill.

What it would cost

Nobody should pretend this is cheap. Dental for All's April 2026 proposal, reported by Rova on 23 April, estimated free adult care through a network of publicly owned community clinics would cost around $936 million a year, plus a one-off capital investment of $1.1 billion. Its 2024 report put the cost of a universal scheme at up to $2 billion a year, RNZ reported. Private dentists would keep operating under the proposal.

Those are real sums. But they need to be set against the billions in lost productivity and quality of life already being paid every year, just in a less visible way. Rova also reported Dental for All's polling showing more than eight in ten adults support bringing dental care into the public health system. This is not a fringe idea. It is a mainstream demand waiting for a government willing to act.

A phased approach also lets the workforce grow with demand. The campaigners themselves have called for more dental training places and more oral health therapists, Rova reported. Funding those places should begin in the first budget of the next government, because a clinic without staff helps nobody.

The government's case

The outgoing National-led government has argued that the health system needs to be fixed before new services are added. In 2024 Prime Minister Christopher Luxon pointed RNZ to an extra $17 billion for health over three years, and WhichParty notes National invested $447 million in primary care capacity in Budget 2025 instead of offering free GP visits. Finance Minister Nicola Willis has criticised Labour's Medicard as "free GP visits for millionaires", arguing help should be targeted. Those are fair questions about priorities and targeting, and any scheme should be designed carefully.

But after three years, the survey shows cost barriers to care rising, not falling. Fixing the system has to include fixing the part of the body the system leaves out.

What should happen next

Coalition talks are still under way and the official election result is due on 27 November. Whoever forms the next government, Labour, the Greens and Opportunity should make a first stage of public dental care a non-negotiable part of any deal they sign. A sensible first step would be free dental care for everyone under 30, a funded workforce plan, and the first public community clinics in the regions with the worst access.

New Zealand was a pioneer in free dental care for children a century ago. It can lead again. Four in ten adults staying away from the dentist because of cost is a choice the country has been making quietly for years. It is time to make a different one.

This is an opinion column.

Sources: Newswire, "NZ Health Survey 2025/26", 20 November 2026 (reporting the Ministry of Health release of 18 November 2026); Stuff/RNZ, "Half of Kiwi adults are skipping the dentist", 21 November 2026; RNZ, "Dental system costing NZ $2.5b a year in lost productivity, $103m in sick days - report", 4 November 2024; Pacific Media Network (Khalia Strong), "Almost half of NZ avoiding dentist due to cost", 5 March 2024; Rova (Rebekah Hunt), "'Filling the gap': Kiwi adults could all get free dental care with new proposal", 23 April 2026; Waatea News (Matthew Tukaki), "Greens put free dental care back on the table", 29 July 2026; WhichParty NZ, "Health policy: where NZ parties stand in 2026", accessed 23 November 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/nz-dental-care-cost-free-public-dental-2026',
    author: 'Downunder Voices Opinion',
  },
  {
    slug: 'christchurch-enable-fibre-sale-keep-public-assets-2026',
    publishedAt: '2026-11-22T21:25:00.000Z',
    category: 'editorial-view',
    title: `Opinion: Selling Christchurch's fibre network for a one-off payday would be a mistake the city cannot undo`,
    summary: `Christchurch councillors decide on Wednesday whether to put the sale of Enable, worth up to $1 billion, to the public as their preferred option. A rates cap should not push the city into selling a profitable public asset.`,
    body: `On Wednesday 25 November, Christchurch city councillors will decide whether selling Enable Networks, the city's fibre broadband company, becomes their preferred option for public consultation in the draft 2027 to 2037 long-term plan, Chris Lynch Media reported on 20 November. The case for selling is being made loudly. The case for keeping it deserves just as loud a hearing.

What is on the table

Enable was set up in 2007 and now operates as a regional broadband wholesaler. In the 2026 financial year it paid a $25 million dividend to Christchurch City Holdings, the council's investment arm, according to Chris Lynch Media. City Holdings has recommended selling its whole stake, while an independent review found a credible case both for keeping and for selling, and recommended the public be asked.

Finance committee chair Sam MacDonald backs a sale. He says it could raise about $1 billion, with roughly $500 million used to repay City Holdings debt and another $500 million placed in a professionally managed Future Fund. He estimates the council would borrow about $250 million less over a decade and save around $90 million in interest. "I want an iron fence around the Future Fund," he told Chris Lynch Media. The Press, as summarised by The Kākā on 20 November, reported that Deloitte valued Enable at $776 million as at 30 June.

The rates cap is doing the pushing

This debate does not come out of nowhere. The National-led government's proposed rates cap would limit council increases to between 2 and 4 per cent a year, the Otago Daily Times reported in December 2025. Christchurch's own modelling showed a 4 per cent cap would require rates in 2029/30 to be $80.3 million lower than planned. MacDonald told the ODT at the time: "I think the rates cap will help us have a conversation about Enable."

That is the problem in one sentence. A cap imposed from Wellington, without new funding for the infrastructure councils are expected to maintain, is steering cities towards selling the assets that earn them money. It is a short-term fix for a long-term squeeze.

Why keeping Enable is the better bet

First, a sale is permanent. Once a strategic network is sold, the city does not get it back, and future councils lose both the income and the say over how it is run. Fibre is not a luxury; it is the backbone that schools, small businesses, hospitals and people working from home now depend on.

Second, a promised "iron fence" is only as strong as the next council's vote. Future funds can be raided, rules can be rewritten, and a fund invested in markets rises and falls with them. An asset that has paid a steady dividend is not obviously worse than a pot of money whose protection depends on politicians not touching it.

Third, the public has spoken on this kind of question before. In the 2013 citizens-initiated referendum on central government asset sales, about two thirds of voters opposed selling shares in state power companies, according to the Electoral Commission's results. Labour and the Greens campaigned against those sales. The same principle applies locally: assets built with public money should not be sold to plug holes created by policy choices elsewhere.

Christchurch has also learned the value of what it owns. Mayor Phil Mauger has opposed selling Lyttelton Port, Orion and Christchurch Airport, the ODT reported. Enable belongs in the same category of long-term infrastructure, and People's Choice co-chair Paul McMahon was right to warn the ODT that chasing a sale is shortsighted.

The other side

Supporters of a sale make a serious argument. Paying down debt reduces interest costs, a Future Fund could spread returns across generations, and council chief executive Bede Carran has stressed that Wednesday's decision is about what to consult on, not a final call. Some councillors, such as Aaron Keown, say they would support a sale only if it stacks up financially. Those are reasonable positions, and the public should see the full numbers.

What councillors should do

Councillors should put both options to residents fairly, with independent figures on dividends, interest savings and the long-term value of the network. They should not present a sale as the preferred path simply because a rates cap makes the books harder to balance. And the incoming government in Wellington, whoever leads it, should rethink a rates cap that pushes councils to sell the family silver rather than giving them better ways to fund growth.

Christchurch rebuilt itself once. It should not now sell off one of the few modern assets it built for the long term.

This is an opinion column.

Sources: Chris Lynch Media (Kineta Knight), "Finance chair backs $1 billion Enable sale ahead of council debate", 20 November 2026; The Kākā (Bernard Hickey), "Early Bird", 20 November 2026, summarising The Press (Tina Law and Amber Allott), 20 November 2026; Otago Daily Times, "Could a rates cap mean asset sales?", 9 December 2025; Electoral Commission, 2013 citizens-initiated referendum results.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/christchurch-enable-fibre-sale-keep-public-assets-2026',
    author: 'Downunder Voices Opinion',
  },
  {
    slug: 'australia-household-debt-stress-financial-counselling-2026',
    publishedAt: '2026-11-22T21:20:00.000Z',
    category: 'editorial-view',
    title: `Opinion: Australians already feel like they are in a recession. The debt helplines are the warning light Canberra should not ignore`,
    summary: `Calls to the National Debt Helpline are up almost 12 per cent and more than four in ten callers have jobs. With interest rates at an 18-year high, the Albanese Government should protect financial counselling and renters in its December update.`,
    body: `Economists may argue about whether Australia is heading into a recession. Many households are not waiting for the official verdict. "It's as if we are in a recession but without that big, scary word," Queensland mother of three Crissy McDonald told the ABC in a report published on 20 November.

The numbers behind that feeling

The Reserve Bank lifted the cash rate by 25 basis points to 4.85 per cent on 3 November, its fifth rise this year and the highest level since 2008, SBS News reported. The board was split six votes to three. Unemployment has climbed to 4.9 per cent, its highest since the pandemic, and Roy Morgan polling shows consumer confidence at a seven-month low, the ABC reported on 20 November. Large employers including Bunnings, Canva, NAB, ING and Qantas have announced job cuts.

The ABC's 20 November report also noted that real GDP per person fell slightly in the March quarter before edging up in the June quarter. Even RBA governor Michele Bullock has acknowledged people will feel like it is a recession because they feel poorer, the ABC reported.

The warning light

The clearest signal comes from the front line. The National Debt Helpline, run by Financial Counselling Australia, handled 187,905 calls and chats in the 12 months to the end of August, up 11.76 per cent on the year before, the ABC reported on 4 November. The share of callers in mortgage stress rose from about 10 to 11 per cent to 14 to 15 per cent, and more than four in ten callers were in paid work.

Uniting Church spokeswoman Aileen Muldoon told the ABC: "we are seeing more people in paid work whose income is no longer sufficient". Roy Morgan estimates more than 1.82 million borrowers could be in mortgage stress after the latest rise, and a Canstar survey found 68 per cent of renters were worried about rent or living costs, the same ABC report said.

These are not people who have made reckless choices. They are workers, renters and small business owners caught between higher rates, higher rents and a softening job market.

What Canberra should do

Treasurer Jim Chalmers has said the government will look for further budget savings in December's mid-year update, SBS reported. Labor is right to take inflation seriously. But savings must not come from the services that keep families from falling over the edge.

First, guarantee multi-year funding for the National Debt Helpline and community financial counsellors. When demand is rising this fast, waiting lists are the last thing a family in crisis needs.

Second, give renters real help. A household that has just seen its rent rise sharply has no mortgage relief package to call on. A stronger Commonwealth Rent Assistance payment, and pressure on the states for national limits on how often and how much rents can rise, would do more for struggling tenants than any amount of talk about patience.

Third, keep the focus on jobs. If the RBA keeps raising rates, the government's job is to make sure the pain does not fall only on those with the least room to absorb it.

The other side

The Coalition's treasury spokesperson Tim Wilson argues that overseas conflicts cannot explain all of Australia's inflation, SBS reported, suggesting government spending is part of the problem. Economists are also divided on the outlook: Capital Economics' Abhijit Surya told the ABC Australia has not yet entered a per-person recession, and Oxford Economics' Ben May called a recession possible but not inevitable. Those are fair points, and spending should be well targeted.

But targeted support for people in debt stress is exactly the kind of spending that makes sense in a downturn. The debt helplines are telling Canberra something important. The mid-year update is the moment to show it is listening.

This is an opinion column.

Sources: ABC News (Hanan Dervisevic), "For these Australians, the recession has already arrived", 20 November 2026; ABC News (David Taylor and Nassim Khadem), "RBA's fifth rate hike a huge blow to mortgage borrowers", 4 November 2026; SBS News (Alexandra Koster), "RBA's Cup Day call takes rates to 18-year high; board divided over decision", 3 November 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/australia-household-debt-stress-financial-counselling-2026',
    author: 'Downunder Voices Opinion',
  },
  {
    slug: 'mmp-overhang-131-seats-fix-before-2029-2026',
    publishedAt: '2026-11-21T21:20:00.000Z',
    category: 'editorial-view',
    title: `Opinion: An 11-seat overhang has pushed Parliament to 131 MPs. Fix MMP's weak spot before 2029, not after`,
    summary: `Forty-six electoral experts say the overhang now threatens the proportional heart of MMP. Labour, the Greens and Opportunity should make a fair, cross-party fix a condition of the next government, and National should stop hiding behind a routine review.`,
    body: `New Zealanders voted for proportional representation three times: in 1992, in 1993 and again in 2011. The deal was simple. The share of seats a party gets in Parliament should match the share of party votes it wins. This year that deal has been bent further out of shape than at any time since MMP began.

Preliminary results from the 7 November election show an overhang of 11 seats, pushing the House from its usual 120 members to 131, according to reporting summarised by Newswire on 18 November. RNZ's Russell Palmer reported the same day that seven of those extra seats belong to National and four to Te Pāti Māori. The official result is due on 27 November, after special votes are counted, so the exact numbers may still move. But the shape of the problem will not.

What the experts are saying

On 18 November, 46 legal, political and public policy experts published an open letter called "Keep the 'P' in MMP". It was led by Otago University law professor Andrew Geddis, political scientist Lara Greaves and researcher Max Rashbrooke, Stuff and RNZ reported. Their message was that the overhang now puts the proportionality of the whole system at risk, and that politicians must act before the next election.

Geddis described the current outcome, Newswire reported, as "Not really the way democracy is supposed to work". He also noted the clock is ticking: there are only three years before New Zealanders vote again.

The experts are careful not to blame only one side. As RNZ reported, Geddis said Te Pāti Māori's overhang came from a deliberate strategy of winning electorates while collecting few party votes, while National's was more of an organic result of holding many electorate seats as its party vote fell. The Spinoff's figures, cited by Newswire, show National won 42 electorates on a party vote that would have entitled it to about 35 seats, while Te Pāti Māori won five of the seven Māori seats with well under one per cent of the party vote.

Rashbrooke warned that, unless the rules change, parties could start engineering overhangs on purpose, turning future elections into an arms race of split-vote tactics. That is the real danger. Once one party benefits from gaming the system, every party is under pressure to copy it, and voters lose the clear link between how they vote and who governs.

Why this matters for fairness

Overhangs are not new. Newswire notes they followed the 2005, 2008, 2011, 2014 and 2023 elections. But they used to be one or two seats. An 11-seat overhang is different in kind. In a close election it can decide which bloc governs, even when the other bloc won more party votes.

The experts themselves drew the comparison with 1978 and 1981, RNZ reported, when National kept power under first-past-the-post despite Labour winning more votes. MMP was supposed to end that kind of result. It would be a bitter irony if MMP slowly drifted back towards it.

This is not about which party wins this particular count. A fair rule should be one you would accept whether it helps you or hurts you. That is exactly why Labour, the Greens and The Opportunity Party should champion it now, while the next government is still being formed.

The fix was recommended in 2012

None of this is a surprise. After the 2011 referendum kept MMP, the Electoral Commission reviewed the system and recommended in 2012 that overhang seats be abolished, as RNZ and Newswire both reported. Governments led by both National and Labour have since changed electoral law without acting on it. Labour should own its share of that failure, and then fix it.

The experts' letter sets out five options. Parliament could add list seats so the House grows to restore proportion; reduce the number of electorates; remove extra electorate seats from parties that win more than their party-vote share, as Germany now does, perhaps allowing one or two overhang seats; move to a single vote that counts for both electorate and party; or weight MPs' votes in the House by party-vote share. Each has costs. Geddis has said plainly that there is no perfect electoral system.

The German-style option is worth serious attention. It keeps the principle that party vote decides the size of each party's caucus, while still letting electorates choose a local MP. It would also take away the incentive to game the system.

The other side

National's position, as reported by The Spinoff and summarised by Newswire, is that the usual post-election review by the Electoral Commission and Parliament's Justice Committee is enough. ACT's David Seymour has said voters are entitled to use their two votes however they choose, and that is a fair point about voter freedom. Earlier this year Christopher Luxon said National would hold a referendum on MMP itself if re-elected, an idea NZ First, ACT, Labour and the Greens all opposed. Labour's Kieran McAnulty has warned that overhang tactics are likely to become permanent unless the rules change.

Those are real arguments, and they deserve a hearing. But a routine review that ends in a report on a shelf is how the 2012 recommendation was lost. And a referendum on scrapping MMP would be the wrong answer to a problem that can be fixed inside MMP.

What the next government should do

The experts want a dedicated select committee to work through the options quickly. That is the minimum. Labour, the Greens and Opportunity should go further and write a firm commitment into any coalition or confidence agreement: a cross-party process that reports within a year, followed by legislation in time for 2029.

They should also invite National, ACT, NZ First and Te Pāti Māori into that process. Electoral law works best when it is built across the aisle, so that the next change of government does not simply reverse it. Every party should sign up to one principle: no party should get more seats than its share of the party vote earns it.

Opportunity in particular has an opening here. A party that campaigns on evidence-based reform could make fixing the overhang one of its price-of-support items, whichever way it leans. Labour and the Greens should welcome that and back it.

The last word

MMP has served New Zealand well because voters trust that it is fair. That trust is earned one election at a time. An 11-seat overhang tells us the system has a hole in it, and that parties are learning how to drive through it.

The next government has three years to close that hole. If it waits for another review, it will have chosen to run the 2029 election on rules everyone already knows are broken.

This is an opinion column.

Sources: RNZ (Russell Palmer), "Experts call for urgent MMP reform over election overhang", 18 November 2026, as republished by Farmers Weekly; Stuff (Emma Ricketts), "46 electoral experts sign open letter calling for MMP reform", 18 November 2026; Newswire, "46 experts urge New Zealand politicians to fix the MMP overhang as Parliament grows to 131 seats", 18 November 2026; Electoral Commission, Review of the MMP voting system, 2012.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/mmp-overhang-131-seats-fix-before-2029-2026',
    author: 'Downunder Voices Opinion',
  },
  {
    slug: 'nz-nurse-numbers-2100-claim-safe-staffing-2026',
    publishedAt: '2026-11-21T21:15:00.000Z',
    category: 'editorial-view',
    title: `Opinion: The "2100 extra nurses" line has collapsed. New Zealand needs safe staffing, not spin`,
    summary: `Health NZ's own figures show nursing numbers barely moved after the end of Labour's hiring drive, and the latest data arrived only after the election. The next government must fund vacancies and legislate safe staffing.`,
    body: `Throughout the campaign, voters were told the National-led government had hired 2100 extra nurses. Nurses on the wards knew it did not match what they saw on their shifts. The figures now tell the same story.

What the numbers show

AAP FactCheck examined the claim on 7 October and rated it misleading. Christopher Luxon told the TVNZ leaders' debate that "2100 extra nurses have been hired during my time in government". But AAP found National's figure was built by starting the count in September 2023, almost two months before the coalition took office. Almost all of the growth happened between 30 September 2023 and 31 March 2024, the tail end of a recruitment drive started under Labour.

From April 2024 to March 2026, AAP found, Health NZ added about 54 full-time-equivalent nurses. Health Minister Simeon Brown had conceded that 54 figure in Parliament in August.

Kai Tiaki Nursing New Zealand, the nurses' union magazine, reported in August that total nursing FTEs went from 29,404 in March 2024 to 29,458 in March 2026. At the time, Labour health spokesperson Ayesha Verrall said about 1,445 nursing vacancies were unfilled across Health NZ, many for two years, Kai Tiaki reported.

The latest figures, released only after the vote, do not change the picture. The Post's Andrea Vance reported this week, as summarised in Bryce Edwards's Democracy Project briefing of 20 November, that Health NZ added a net 117 full-time nurses in the year to June, for about 29,474 in total. The same report said Health NZ declined an urgent request to release the data before polling day, and that its "corporate and other" staff category grew by more than 3,100 FTEs since June 2024.

Why it matters

This is not a row about statistics. A nursing FTE that is never filled is a patient who waits longer for pain relief, a ward that runs short overnight, and a nurse who goes home exhausted and starts thinking about Australia. NZNO kaiwhakahaere Kerri Nuku told Kai Tiaki many nurses are under enormous pressure and considering leaving.

Voters were entitled to the best available figures before they voted. If Health NZ held workforce data until after the election, that is a problem for public trust, regardless of who governs. Official information should not run on a political timetable.

The government's case

National argues its 2100 figure came straight from Health NZ's quarterly workforce reports, using September 2023 as the baseline because it reflected the previous government, a spokesperson told AAP. Ministers also point to the large Health NZ deficit they inherited, which AAP reported was driven in part by unbudgeted nurse hiring that a Deloitte review linked to weak oversight. Brown has said there is more work to do and that he wants to progress nurse-to-patient ratios. Those are fair points: Labour's hiring surge was not well managed financially, and that should be acknowledged.

What should happen now

But you cannot fix a budget by leaving wards short. Labour, the Greens and Opportunity should make three commitments in any government they form.

First, fund and fill the long-standing vacancies, starting with graduate nurses. Kai Tiaki reported fewer than half of new graduates are being hired in each intake, while we recruit overseas.

Second, legislate safe staffing. Nurse-to-patient ratios work in Victoria and Queensland. If the minister supports progress on ratios, there should be cross-party room to get it done.

Third, require Health NZ to publish workforce data on a fixed schedule, election year or not, so no government can pick its moment.

Nurses held the health system together through a pandemic. They deserve honest numbers and enough colleagues on every shift.

This is an opinion column.

Sources: AAP FactCheck (George Driver), "Nursing workforce debate obscures Health NZ budget debacle", 7 October 2026; Kai Tiaki Nursing New Zealand (Joel Maxwell and Mary Longmore), "Government 'fudging' hiring figures as nurses face intense pressure", 11 August 2026; The Post (Andrea Vance), nurse workforce report, as summarised in the Democracy Project News Briefing, 20 November 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/nz-nurse-numbers-2100-claim-safe-staffing-2026',
    author: 'Downunder Voices Opinion',
  },
  {
    slug: 'rnz-deficit-job-cuts-public-media-funding-2026',
    publishedAt: '2026-11-21T21:10:00.000Z',
    category: 'editorial-view',
    title: `Opinion: RNZ's $11.8 million hole should bring accountability at the top, not cuts to the newsroom`,
    summary: `New Zealand's public broadcaster faces 58 job losses after a deficit far larger than forecast and an overdraft set up without Crown approval. Staff and listeners should not pay for failures in management and oversight.`,
    body: `RNZ belongs to every New Zealander. When the power goes out in a storm or an earthquake hits, it is the voice people trust. So the news that the broadcaster will lose 58 jobs after an $11.8 million deficit should worry everyone, whatever their politics.

What we know

Stuff reported on 9 November that RNZ will cut 58 jobs, and that RNZ itself said its financial reporting for the year "did not accurately reflect" its real position.

An investigation by RNZ's Checkpoint team, republished by 1News on 20 November, set out more detail. The deficit was more than 25 times the roughly $470,000 loss that had been forecast. RNZ's annual report disclosed a $5 million overdraft set up without the Crown approval required under the Crown Entities Act, though no more than $2.3 million was drawn. The move to a new Auckland office ran $1.85 million over budget, and personnel spending was $3.2 million over.

The same report described a rift between senior executives, and questions about who approved spending, based on unnamed sources. Those claims are not proven, and an independent review ordered by the board should be allowed to test them. Chair Brent Impey briefed Media Minister Paul Goldsmith when the problems surfaced.

Who should carry the cost

Here is the core problem. The people losing their jobs did not set up the overdraft, approve the office fit-out or sign off the accounts. Reporters, producers and technicians are being asked to pay for failures that happened above them.

Governance expert Angus Ogilvie put it simply in the Checkpoint report: "If there were errors in the financial statements, that's a management issue." That responsibility runs to the board too. A Crown entity that breaks the rules on borrowing needs better oversight, not a smaller newsroom.

There is also a bigger question. RNZ has been running on tight funding for years while being asked to do more across radio, online and Pacific services. A public broadcaster that is always one bad year from cuts cannot plan for the long term.

The other side

The government's view is that RNZ must live within its budget like any Crown entity, and that taxpayers should not simply cover a deficit caused by poor management. RNZ's acting leadership says the cuts are needed to balance the books, and the board has ordered an independent review. Those are reasonable positions. Public money must be spent carefully, and nobody wants a bailout with no strings.

What should happen

But balance-the-books cuts are the wrong first step when the review has not yet reported. Labour, the Greens and Opportunity should press for three things.

First, pause compulsory redundancies until the independent review is finished and published in full, so decisions rest on facts.

Second, strengthen governance: require financial expertise on RNZ's audit committee and limit the use of non-disclosure agreements that keep the public in the dark. Employment lawyer Barbara Buckett told Checkpoint the difficulty arises when such agreements are used to suppress information.

Third, give public media multi-year funding that rises with costs, so RNZ is not forced into crisis cuts every time something goes wrong.

Strong public journalism is part of a healthy democracy, especially in a year when coalition talks will decide who governs. RNZ needs to get its house in order. It should not lose its voice while it does.

This is an opinion column.

Sources: Stuff, "RNZ to cut 58 jobs after $11.8 million deficit", 9 November 2026; RNZ Checkpoint (Craig McCulloch, Lisa Owen and Lee Taylor), "Fallout at RNZ: A leadership rift and the role of a Chief People Officer", republished by 1News, 20 November 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/rnz-deficit-job-cuts-public-media-funding-2026',
    author: 'Downunder Voices Opinion',
  },
  {
    slug: 'nz-pay-equity-high-court-ruling-repeal-2026',
    publishedAt: '2026-11-19T21:20:00.000Z',
    category: 'editorial-view',
    title: `Opinion: New Zealand's High Court says the pay equity law discriminated against women. It has to go`,
    summary: `A judge has found the 2025 law that cancelled 33 pay equity claims unjustifiably discriminated on the basis of sex, and that saving money was the main driver. Whoever leads next must repeal it and restore a fair process.`,
    body: `For eighteen months, the women who care for our sick, teach our children and keep our public services running have been told that their pay equity claims were scrapped for their own good. This week the High Court said otherwise.

In a decision released on 19 November, Justice Paul Radich declared that the Equal Pay Amendment Act, which the National-led government passed under urgency in May 2025, is inconsistent with the New Zealand Bill of Rights Act, 1News political reporter Justin Hu reported. The judge found that the workers affected had been subject to unjustified discrimination on the basis of their sex.

That is a remarkable finding about a law that was supposed to make pay equity work better. It should change the conversation in every coalition room in Wellington.

What the 2025 law did

The facts are worth setting out plainly, because they were rushed through so quickly that many New Zealanders never saw them.

According to 1News, the law passed all three readings in a single day, with no select committee and no chance for the public to be heard. It cancelled 33 active pay equity claims, many of them years in the making. It raised the test for a female-dominated workforce from 60 per cent to 70 per cent, sustained for at least ten consecutive years. And it limited the comparisons claimants could draw to their own industry or sector.

That last change matters more than it sounds. The whole point of pay equity is to ask whether work done mostly by women has been undervalued compared with work of similar skill and responsibility done mostly by men. If you can only compare within a sector that is already dominated by women, you are measuring an undervalued job against other undervalued jobs. The test becomes much harder to pass, almost by design.

What the court found

Five unions representing health staff, teachers, public servants and tertiary education staff brought the challenge, 1News reported.

Justice Radich looked at the official papers behind the law and found nothing tangible showing that the old system was broken. Instead, he concluded that "the main driver was fiscal". He also found that the changes were not proportionate to their stated objectives.

In plain English: the government said it was fixing a flawed process, but the court found the evidence pointed to saving money, and that the way it did so discriminated against women.

The unions did not win every point. The court found that passing the law under urgency without consultation was lawful, and that cancelling the claims did not breach natural justice. That is important to note, because it shows this was a careful judgment, not a blanket win for one side.

A declaration of inconsistency also does not strike the law down. It stays in force. The Crown can still appeal. If the declaration stands, the Attorney-General must tell Parliament, and the government must give a formal response within six months, 1News reported.

Why this is a test for the next government

So the court has done its job. Now Parliament has to do its job.

The law cannot be quietly left on the books while the next government is formed. A statute that a senior judge has found discriminates against women on the basis of their sex is not a technical problem for officials to manage. It is a matter of basic fairness, and of whether Parliament respects the rights it wrote into law in 1990.

Labour, the Greens and Te Pāti Māori opposed the bill when it passed in May 2025, as the parliamentary record shows. That stand has now been vindicated by the High Court. Any government that Labour leads should commit, in its coalition agreement, to repealing the 2025 changes and restoring a fair pathway for the claims that were cancelled.

The Opportunity Party now holds the balance in many scenarios. According to 1News, it opposed the 2025 changes, but repealing them was not one of its five published bottom lines for coalition talks. The Public Service Association has called on Opportunity to take leadership on the issue and said no coalition deal should leave the law in place.

That is a fair challenge, and Opportunity should take it up. The party prides itself on evidence-based policy. Here is a court ruling that tested the evidence and found it lacking. If Opportunity wants to be the party of good process and honest numbers, it should insist that pay equity is restored in any agreement it signs, whichever side it talks to.

The real cost of "fiscal" decisions

It is worth remembering who sits behind the 33 cancelled claims. They are working people in health, schools, the public service and tertiary education, many of them the workers who held the country together during the pandemic and who are now being asked to do more with less in a stretched public service.

Pay equity is not a pay rise for its own sake. It is a correction for decades in which work done mainly by women was paid less simply because women did it. The previous system, built by consensus across Parliament, was slow and imperfect. But it was producing settlements, including the landmark care and support worker settlement of 2017 under a National-led government. Fixing its flaws was always possible. Scrapping live claims overnight was a choice.

When the court says that choice was driven by money, ordinary voters understand exactly what that means. Budgets were balanced, in part, by deciding that women's work could wait.

What should happen now

First, the caretaker government should not appeal this decision. Spending public money to defend a law that the High Court has found discriminatory, in the dying weeks of a government that may not be returned, would compound the original mistake.

Second, every party in coalition talks should state clearly whether it will repeal or fix the 2025 changes. Voters are entitled to know before any deal is signed.

Third, the next government should restore a proper process, with a full select committee, so that unions, employers and the public can design a pay equity system that is fair and affordable. Done properly, that is the opposite of what happened in May 2025.

The government's case

Outgoing Workplace Relations Minister Brooke van Velden said officials were carefully considering the decision, that the Crown must decide whether to appeal, and that because of that and the caretaker period she would not comment further, 1News reported. When it passed the law, the government argued that the old regime had the wrong settings, that claims were too easy to start and too costly and uncertain for taxpayers, and that the changes would make the system more workable.

Those concerns about cost and process deserve a serious answer. But the right answer was to consult, design and legislate carefully, not to cancel 33 live claims in a day. The court has now said, in effect, that saving money was not a good enough reason to treat women's work unequally.

The next government has six months, at most, to show it agrees.

This is an opinion column.

Sources: 1News (Justin Hu), "Govt's pay equity changes breached women's rights, High Court rules", 19 November 2026; New Zealand Parliament, Equal Pay Amendment Bill votes, May 2025.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/nz-pay-equity-high-court-ruling-repeal-2026',
    author: 'Downunder Voices Opinion',
  },
  {
    slug: 'nz-low-level-drug-charges-rise-2019-promise-2026',
    publishedAt: '2026-11-19T21:15:00.000Z',
    category: 'editorial-view',
    title: `Opinion: More New Zealanders are being charged for low-level drug use. The 2019 promise of help first is being broken`,
    summary: `A Drug Foundation report finds low-level drug charges at a ten-year high, with Māori charged at nearly five times the rate of non-Māori. Police should be chasing the gangs, not people caught with a pipe.`,
    body: `In 2019, Parliament made a sensible decision. Police were told not to prosecute people for possessing or using drugs unless a prosecution was required in the public interest, and to consider a health-centred response instead. New figures suggest that promise is quietly being broken.

A new report from the NZ Drug Foundation, "Drugs and the Justice System in Aotearoa", built from Ministry of Justice and Police data, found that more people were charged with low-level drug offences in 2025-26 than at any point in the past decade, 1News reported on 20 November.

The numbers

According to the report, 4230 people were charged in 2025-26 with drug possession or use as their most serious drug offence. In 960 cases, possession or use was the only charge. Sixty-two people were convicted solely for having a drug utensil, such as a pipe, the most in five years. Fifteen people were sent to prison for possession or use alone.

The share of cases ending up in court tells the story. After the 2019 law change, court proceedings fell to 18.9 per cent of cases in 2021. By 2025 they had climbed back to 43.2 per cent, higher than before the reform, according to the figures reported by 1News.

The burden is not shared fairly. Māori were charged at 4.8 times the rate of non-Māori and faced 47 per cent of all drug charges, despite making up about 15 per cent of the population aged 15 and over. Māori were more than half of those convicted for possession or use, and nearly 58 per cent of those imprisoned for it.

Young people are caught too. Over the past decade, 943 people under 25 were convicted for possession or use with no other charge.

Why this matters

The Drug Foundation's executive director Sarah Helm put it bluntly: "Punishing people for using drugs does not work – it makes things much worse." A conviction can follow a young person for life, closing doors to jobs, travel and housing, without doing anything to treat addiction.

Ms Helm also pointed to where the money goes. According to the foundation, around $334 million a year is spent on drug law enforcement, twice what is spent on prevention, addiction treatment and harm reduction combined. She noted that three people a week die from preventable accidental overdoses.

To be fair, the rise in court action began before the current government took office. The low point was 2021. But the caretaker government has spent three years promoting a tougher approach to crime, and the signal that sends to the front line is clear. Discretion that leans towards help has gradually given way to discretion that leans towards the courts.

What should change

Labour passed the 2019 reform. The Greens have long called for drug use to be treated as a health issue, and The Opportunity Party has argued for evidence-based drug policy rather than slogans. Together they should make this part of any coalition agreement.

The Drug Foundation's recommendations are a good starting point: remove criminal penalties for low-level possession and use; review the police instructions on the 2019 law and report regularly on how discretion is used; fund more Kaupapa Māori services; expand Te Pae Oranga iwi community panels and the Alcohol and Other Drug Treatment Courts; and move money from low-level enforcement to serious organised crime, treatment and harm reduction.

None of that is soft. It frees police to chase the gangs that profit from the drug trade, instead of processing people caught with a pipe.

The other side

Police see things differently. Detective Superintendent Greg Williams, director of the national organised crime group, told 1News that prosecutions are needed because transnational crime groups and gangs are operating in New Zealand, and that most people charged with possession also face other offences. He said around 8000 people were charged from July 2024 and more than 4000 of them were dealt with outside court. He welcomed expanding treatment courts, but disagreed that all funding should shift to treatment, and said a review should be considered but was hard to justify on one report.

Those are fair points, and police deserve the tools to tackle organised crime. But the figures for people charged with possession or use alone, and the stark overrepresentation of Māori, show the 2019 promise is not being kept. The next government should keep it.

This is an opinion column.

Sources: 1News (River Lin), "More people now being charged with low-level drug offences", 20 November 2026; NZ Drug Foundation, "Drugs and the Justice System in Aotearoa", as reported 20 November 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/nz-low-level-drug-charges-rise-2019-promise-2026',
    author: 'Downunder Voices Opinion',
  },
  {
    slug: 'australia-jobless-rise-jobs-first-plan-2026',
    publishedAt: '2026-11-19T21:10:00.000Z',
    category: 'editorial-view',
    title: `Opinion: Australia's jobless rate has hit 4.9 per cent. It is time for a jobs-first plan, not more pain`,
    summary: `Unemployment jumped in October as 43,500 jobs disappeared, and households say it already feels like a recession. The Reserve Bank should hold off, and Canberra's December update must protect workers.`,
    body: `Australia does not have to be in a technical recession for it to feel like one. For a growing number of households, it already does.

Official figures released on 19 November showed the unemployment rate rose to 4.9 per cent in October, up from 4.7 per cent in September, ABC News reported. About 43,500 jobs disappeared in the month, when economists had expected a gain. Westpac described it as the highest jobless rate since the pandemic, and analysts at RBC noted that part-time jobs made up more than 90 per cent of the losses.

That follows a fall of more than 36,000 jobs in September, according to Westpac figures cited by the ABC. Two bad months in a row is not a blip.

People are already feeling it

ABC reporter Hanan Dervisevic spoke to Australians living through the squeeze. An Albury woman told of having about $50 to $60 a fortnight for groceries and fearing redundancy. A Queensland mother said her family's mortgage repayments now equal her husband's entire income. A Melbourne publican said customers were spending less.

Big employers including Bunnings, Canva, NAB, Bendigo Bank, ING and Qantas have announced job cuts, the ABC reported. Consumer confidence is at a seven-month low, according to a Roy Morgan poll.

Even Reserve Bank governor Michele Bullock has acknowledged the strain. After the bank lifted the cash rate to 4.85 per cent, she said conditions "are going to make people feel like it's a recession because they feel poorer", the ABC reported.

The lesson for the Reserve Bank

The cash rate has been raised five times in nine months, according to RBC analysis reported by the ABC. Inflation needed to be brought down. But the cost of that fight is now landing on workers, especially part-time and younger workers, who have the least room to absorb it.

The ACTU has warned against a sixth increase, and several bank economists now expect the Reserve Bank to hold. That is the right call. Australia should not try to cure inflation by pushing tens of thousands more people out of work.

What Canberra should do

Federal Labor will release its mid-year budget update in December. Finance Minister Katy Gallagher has promised sensible savings. Foreign Minister Penny Wong said: "We're a Labor government, we're always focused on jobs."

That focus now needs to show up in the numbers. The Australian Council of Social Service chief executive Cassandra Goldie has urged the government and the Reserve Bank to act together, noting that about a quarter of a million people have left paid work since 2022.

A jobs-first update would avoid cuts that fall on people who have just lost work, lift support for the unemployed so they can keep looking for work with dignity, and bring forward training and apprenticeship places so people can move into sectors that are still hiring, such as building, care and clean energy. Cutting spending into a downturn would only deepen it.

The other side

Opposition Leader Angus Taylor said Australia is in an economic crisis and blamed federal government spending for the rise in unemployment. Deputy Liberal leader Jane Hume said the economy was not working for Australians. Acting Prime Minister Richard Marles responded that there are 83,500 more jobs than a year ago, while acknowledging the moment is difficult. Some economists also caution that Australia is not in a technical recession: GDP grew 0.4 per cent in the June quarter and 2.1 per cent over the year, the ABC reported.

Those are fair points to put on the record. But a political argument about who is to blame will not pay anyone's rent. The priority now is to stop a slowdown becoming a slump, and to make sure the people who lose their jobs are not left to fall alone.

This is an opinion column.

Sources: ABC News, "Federal politics: Taylor says Australia is in 'economic crisis' following rise in jobless rate", live blog, 19 November 2026; ABC News, business and markets live blog, 19 November 2026; ABC News (Hanan Dervisevic), "Australians describe life in a recession-like squeeze", 20 November 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/australia-jobless-rise-jobs-first-plan-2026',
    author: 'Downunder Voices Opinion',
  },
  {
    slug: 'nz-flood-risk-scores-who-pays-adaptation-2026',
    publishedAt: '2026-11-18T21:20:00.000Z',
    category: 'editorial-view',
    title: `Opinion: Every home in New Zealand now has a flood score. The next government must decide who pays before the water arrives`,
    summary: `New data rating every residential property for flood risk shows tens of thousands of families in Christchurch, Napier, Auckland and Lower Hutt are exposed. The caretaker government has pushed the question of who pays into the next term. That cannot wait any longer.`,
    body: `For most New Zealanders, flood risk has been something you worried about after the rain, not before you bought the house. That changed this week.

Property data firm Cotality has given every residential property in the country a flood risk score from zero to five, based on the combined risk from rivers, the coast and surface water, RNZ reported on 18 November in a story by Kate Newton carried by 1News. The analysis draws on detailed third-party data that some banks and insurers already use.

The numbers are sobering. In Wairoa, still recovering from Cyclone Gabrielle, 66 per cent of homes score between three and five, the highest-risk bands. In Buller it is 61 per cent, in Napier 56 per cent, in Gore 50 per cent and in Westland 43 per cent.

The biggest exposure, though, is in our cities. About 24,000 higher-scoring homes are in Christchurch, 13,900 in Napier, 11,300 in Auckland and 10,400 in Lower Hutt, according to the same report. Cotality chief property economist Kelvin Davidson pointed out that the largest financial threat may come from places with lower overall exposure but many more houses.

The market is already moving

This is not a distant problem. Earlier this year AA Insurance temporarily stopped offering new home insurance policies in Westport because of flood risk, RNZ reported. Westpac has said publicly that it will look more closely at riskier properties when it lends, and Mr Davidson suggested other banks may be doing the same quietly.

Earth Sciences New Zealand data released late last year found more than a third of the population would be exposed to inland flooding in a major event, and buildings worth $235 billion are exposed to flood risk, more than half of them in Auckland, Wellington and Canterbury, RNZ reported.

When insurers and banks start pricing in risk, the people who feel it first are ordinary homeowners. A family that bought a modest house in Napier or Lower Hutt twenty years ago, long before anyone published a flood score, can find that the biggest asset they own is suddenly harder to insure, harder to sell and harder to borrow against. Mr Davidson himself acknowledged there is a "fairness question" for people who bought decades before they knew of the risk.

The government has kicked the can

Here is the problem. The National-led government has had three years to settle the hardest question in climate adaptation: who pays to protect, move or compensate people whose homes are at risk. It has not answered it.

According to RNZ, the government points to its adaptation framework, a set of high-level guiding principles, and a National Flood Map due early next year. But it has delayed decisions on how adaptation costs will be shared until the next term of government.

Meanwhile, a government-commissioned report published last year concluded that the Crown could not keep buying out flood-affected properties at market rates, as it did after Cyclone Gabrielle in 2023. The chair of that reference group, Matt Whineray, said there would always be a role for government in relieving hardship. Councils have pushed for long-term co-funding for adaptation.

So the message to homeowners is effectively this: the market is waking up to your risk, the old safety net is being wound back, and the new rules will come later. That leaves families in limbo, and it leaves councils carrying decisions they cannot afford alone.

Councils are already at the front line

Look at Gore. Mayor Ben Bell told RNZ that new flood maps show the town's floodbanks would not hold in a 75-year flood, and that most properties would need floor levels of 1.8 metres. In some cases that means living quarters only on the second floor. He said the council could not allow people to build in that context.

A small town council should not have to choose between halting growth and putting new families in harm's way with no national plan to back it up. This is exactly where central government leadership is needed.

What a fair adaptation deal looks like

The coalition talks after the official results on 27 November give the parties of the centre-left a chance to put this at the top of the agenda. Labour, the Greens and The Opportunity Party should insist on four things in any agreement.

First, a clear national cost-sharing law. Homeowners, councils, insurers, banks and the Crown all have a stake. People deserve to know, before the next storm, what support exists and what does not.

Second, a properly funded adaptation fund that pays for protection where it makes sense, such as stopbanks, drainage and planting, and for planned, voluntary relocation where it does not. Planned retreat, done early and fairly, is far cheaper and kinder than emergency buyouts after a disaster.

Third, fairness for existing owners. Families who bought in good faith decades ago should not carry the whole loss alone. Support should be means-tested and focused on owner-occupiers, not investors, so that public money goes to those who need it most.

Fourth, an end to building new homes in places we already know will flood. That protects future buyers and stops the bill growing. It also means councils need the money and legal backing to say no.

The Opportunity Party has long argued for pricing risk honestly, and there is merit in that, as long as it is paired with real help for people who cannot move on their own. The Greens have consistently pushed for stronger climate action, and Labour's record after Cyclone Gabrielle shows it understands that the state must stand behind communities when disaster strikes. Together they could deliver the long-term settlement this issue needs.

The government's case

The caretaker government's supporters would argue that a National Flood Map and agreed principles are necessary foundations before any cost-sharing law, and that rushing a scheme could create an open-ended liability for taxpayers. They would also say that market signals, such as insurance prices, help steer building away from risky land. Mr Davidson cautioned that "we shouldn't necessarily panic about it", noting there has been no wholesale move away from higher-risk properties yet.

Those are reasonable points. A flood map is useful, and nobody wants a blank cheque. But a map without a plan simply tells families how worried to be. With insurers and banks already acting, the cost of waiting falls on households first.

The water will not wait for the next term of government. Neither should the decision about who helps the people in its path.

This is an opinion column.

Sources: RNZ (Kate Newton), "Every residential property in NZ given a score for flood risk", published by 1News, 18 November 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/nz-flood-risk-scores-who-pays-adaptation-2026',
    author: 'Downunder Voices Opinion',
  },
  {
    slug: 'nz-deadlock-no-fresh-election-stable-government-2026',
    publishedAt: '2026-11-18T21:15:00.000Z',
    category: 'editorial-view',
    title: `Opinion: A deadlocked result is not a reason for a fresh election. The parties must do the work and form a stable government`,
    summary: `With the final count due on 27 November and Parliament required to meet by 14 January, talk of a snap election is a distraction. MMP is built for negotiation, and the centre-left parties should show they can deliver.`,
    body: `New Zealand is in an unusual place. The election produced no clear winner on the night, the final results are not due until 27 November, and the country is being run by a caretaker government led by Christopher Luxon.

In that kind of uncertainty, some people reach for a simple fix: just vote again. That would be a mistake.

The rules give us time

University of Auckland political scientist Grant Duncan set out the timetable in an analysis for The Conversation, republished by 1News on 18 November. Parliament must assemble by 14 January, whether or not a new government has been sworn in. Ministers who lost their seats see their warrants expire on 4 December, so a reshuffle of the caretaker team is likely if talks drag on.

When Parliament meets, the government faces a confidence vote. If the three caretaker parties hold a majority, they continue. If they fall short but another party abstains or supports them, they may carry on for now. If they lose, the Prime Minister resigns and the Governor-General asks whoever can command a majority to form a government. That could be Mr Luxon, Labour's Chris Hipkins or someone else, without another election.

As Dr Duncan put it, "A temporary deadlock does not necessarily mean a fresh election." He argues that the Governor-General's reserve power to dissolve Parliament has never been needed in New Zealand and should be avoided, and that if the parties compromise, the process could be finished by Christmas.

Why a snap election is the wrong answer

A second election would cost money, delay decisions on the cost of living, health and housing, and most likely produce a similar result. Voters have already spoken. Their message is that no single bloc has an easy majority, and that the parties need to work together.

That is how MMP is meant to work. It rewards parties that can negotiate in good faith and punishes those that treat compromise as weakness.

The opportunity for the centre-left

This is a moment for Labour, the Greens and The Opportunity Party to show they can be the stable option. Opportunity, which has provisionally secured seven seats according to 1News, holds real leverage.

Its deputy leader Daniel Eb told RNZ the party expects a "pretty gnarly negotiation period" and that its published bottom lines are a good starting point. He said the party is planning for several scenarios, including staying on the crossbench, but will wait for the special votes.

That is a responsible approach. Opportunity's bottom lines are public, which means voters can judge any deal against them. Labour and the Greens should engage seriously with those ideas rather than dismiss them. A Labour-led arrangement that delivers on fair taxes, housing and climate, and gives Opportunity real policy wins, would be a stronger and more honest government than a National-led one that only courted Opportunity after the votes were counted.

Stability is not the same as the status quo. A new government that has to negotiate every major decision across several parties can be more careful, more transparent and more representative than a single-party majority.

The other side

National's supporters argue that the right bloc remains the largest grouping, and that the incumbent Prime Minister should have the first chance to form a government. A former ACT chief of staff, Andrew Ketels, told 1News' Breakfast programme the right bloc would be confident of governing. Some commentators also worry that a multi-party government including newer parties could prove unstable.

Those concerns are understandable. But the test is simple: who can command a majority in the House and keep it. That should be settled through honest negotiation and a vote in Parliament, not a rerun of an election that has already happened. As Dr Duncan wrote, "A majority can always be found, when the will is there."

This is an opinion column.

Sources: Grant Duncan for The Conversation, "Stable government is parliament's top priority – a fresh election isn't the answer", published by 1News, 18 November 2026; RNZ (Lillian Hanly), "Opportunity deputy leader predicts 'gnarly negotiation period' ahead", published by 1News, 18 November 2026.

Photo: Bowen House, the Beehive and Parliament House, Wellington, by Midnighttonight via Wikimedia Commons (CC BY-SA 3.0).`,
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Bowen_House_Beehive_Parliament.JPG?width=1280',
    author: 'Downunder Voices Opinion',
  },
  {
    slug: 'australia-young-workers-rate-hikes-real-wages-2026',
    publishedAt: '2026-11-18T21:10:00.000Z',
    category: 'editorial-view',
    title: `Opinion: Young Australians are paying the price for the fight against inflation. Canberra needs a plan for their jobs`,
    summary: `Youth unemployment is above 11 per cent and real wages have gone backwards for a full year, while the Reserve Bank has lifted rates five times in 2026. A Labor government should make sure the young are not left to carry the load.`,
    body: `When the economy slows, young people are usually the first to feel it. They are the last hired, the first let go, and the most likely to be on casual hours with no buffer.

That is what makes the latest numbers in Australia worrying.

The numbers

Youth unemployment was 11.1 per cent in September, compared with 4.7 per cent for the workforce as a whole, according to Australian Bureau of Statistics figures reported by the ABC on 15 November. Economists are watching for that rate to rise as the economy softens.

SEEK chief economist Blair Chapman told the ABC: "We tend to see younger workers affected more heavily when there is a slowdown". SEEK says graduate job advertisements have been trending down from their post-pandemic highs. Commonwealth Bank economist Harry Ottley said youth unemployment is now rising faster than for other groups.

At the same time, the cost of borrowing has climbed sharply. EY chief economist Cherelle Murphy noted that the cash rate has risen from 3.6 per cent to 4.85 per cent this year after five increases, the ABC's business blog reported on 18 November.

Wages are rising, but not fast enough

The September quarter wage figures, released on 18 November, showed the Wage Price Index up 1.1 per cent in the quarter and 3.5 per cent over the year, the ABC reported. That is better than expected. The ABS said decisions by the Fair Work Commission, including its 4.75 per cent increase to award wages, drove much of the private sector rise.

But prices have now outpaced wages for four quarters in a row, which Oxford Economics described as a full year of negative real wage growth. For a young worker on casual hours paying rent, that is a year of falling living standards.

The ABC's reporting included Lachlan Riddell, a 24-year-old with a music diploma who has applied for hundreds of jobs over three years, works casually and relies on JobSeeker. He rejects the idea that his generation does not want to work. His story is a reminder that behind each percentage point are people doing everything asked of them and still falling behind.

What Labor should do

The Albanese government did not set interest rates, and taming inflation matters. But a Labor government has a duty to make sure the burden of that fight is shared fairly, and not dumped on those with the least power in the labour market.

First, it should back the Fair Work Commission's approach to award wages. The 4.75 per cent rise helped low-paid workers, many of them young, and the ABS figures show it made a real difference. Any suggestion that award increases should be held down to help the Reserve Bank should be resisted.

Second, it should treat youth unemployment as a priority, not a side effect. That means targeted, paid training and apprenticeships in areas with real vacancies, such as care, health and construction, and support for employers who take on young jobseekers. Skills and Training Minister Andrew Giles told the ABC that young people need to understand where the vacancies are. Government can do much more to help them get there.

Third, it should look again at the adequacy of income support for young people looking for work, so that searching for a job is not also a slide into debt.

The other side

Economists and the Coalition would argue that the priority must be bringing inflation down, and that stronger wage growth could keep it higher for longer. CBA senior economist Ashwin Clarke said the wage data was stronger than expected and keeps the Reserve Bank watchful into 2027. Others note that by some measures, such as participation, young people are still more engaged in the labour market than before the pandemic.

Those points are fair. But a recovery that leaves a generation of young workers stuck at the start of their careers is not much of a recovery. Fighting inflation and protecting young people's first jobs are not opposites. A Labor government should be doing both.

This is an opinion column.

Sources: ABC News (Fiona Blackwood), "Economists are watching for higher youth unemployment as economy softens", 15 November 2026; ABC News business blog (David Taylor and Gareth Hutchens), "Wage growth picks up, Nvidia rules out return of Jensen Huang, ASX falls — as it happened", 18 November 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/australia-young-workers-rate-hikes-real-wages-2026',
    author: 'Downunder Voices Opinion',
  },
  {
    slug: 'kiwisaver-hardship-withdrawals-fund-financial-mentors-2026',
    publishedAt: '2026-11-17T21:10:00.000Z',
    category: 'editorial-view',
    title: 'Opinion: Record KiwiSaver hardship withdrawals are a warning light. The next government must fund the people who help families out of debt',
    summary: 'More than 52,000 New Zealanders raided their retirement savings for hardship in a single year. The answer is not to lock the door on them but to properly fund free financial mentors and deal with the jobs crisis behind the numbers.',
    body: `When people start emptying their retirement savings just to get through the week, something has gone badly wrong. In New Zealand that is now happening on a scale we have never seen.

In the year to June 2026, 52,330 KiwiSaver members made a financial hardship withdrawal, according to Inland Revenue statistics updated on 19 October. Ten years earlier, in the 2016 financial year, the figure was 10,670. Hardship applications now outnumber first-home applications, according to new university research.

The dollar figures tell the same story. Hardship withdrawals reached $443.6 million in the year to 31 March 2025, up from $264.3 million the year before, a rise of 50.8 per cent, Victoria University of Wellington law lecturer Victoria Stace wrote in research published by 1News and The Conversation on 17 November. One KiwiSaver provider told her research team that withdrawals were "roughly three times what we had pre-Covid".

These are not people cashing in for a holiday. To get a hardship withdrawal you have to show you cannot meet basic living costs. Every one of those 52,000 applications is a household that has run out of other options.

Why this is happening

The obvious place to start is jobs. New Zealand's unemployment rate rose to 5.7 per cent in the September 2026 quarter, the highest in more than a decade, interest.co.nz reported on 4 November from Stats NZ figures. About 174,000 people were out of work. Annual wage growth slowed to 2.1 per cent.

That is the economy the National-led government has presided over for three years. Its answer to a slowing economy was to cut public spending hard and wait for the private sector to pick up the slack. For tens of thousands of families, the slack has instead been picked up by their own retirement savings.

Every dollar taken out now is a dollar, plus decades of compound growth, that will not be there at 65. Today's hardship becomes tomorrow's poverty in old age, and eventually a cost the rest of us share through the pension and the welfare system.

The people doing the hard work

There is a group of New Zealanders who see this up close every day: financial mentors, the mostly community-based workers who help people with debt for free. Many are volunteers.

Their umbrella body, FinCap, told Parliament's Social Services and Community Committee in May that mentors closed 30,000 financial hardship cases in 2025, a 57 per cent increase since 2021. A FinCap survey found mentors now spend 40 per cent of their time on KiwiSaver hardship applications.

That second figure should alarm any government. It means that a large share of the country's free debt-help workforce has been turned into a paperwork service for retirement withdrawals, instead of doing what mentors do best: negotiating with creditors, sorting out benefit entitlements and, where needed, helping people through formal insolvency so that the debt stops growing.

FinCap has put a price on fixing this. In March it identified a $30.5 million funding gap and called for total sector funding of $50 million, with $25 million to come from the industries that benefit when their customers get help, such as banks, lenders, KiwiSaver providers, power companies and telcos. It described mentoring as a "fence at the top of the cliff".

What the research recommends

Dr Stace's research, commissioned by FinCap, makes four sensible proposals. Anyone applying for a hardship withdrawal should be offered a session with a financial mentor first. There should be a central hardship assessment and support service, so people are not dealing with very different forms and rules depending on which provider they happen to be with. The government should look at trialling "sidecar" emergency savings accounts linked to KiwiSaver. And Inland Revenue and the Retirement Commission should work with providers to collect better data and standardise the process.

None of these ideas is expensive. All of them would keep more money in people's retirement accounts while still helping them when they are in trouble.

What the parties are offering

KiwiSaver reform is already on the table in the coalition talks. A National-led government would likely make KiwiSaver contributions compulsory, Dr Stace noted. Labour has promised compulsory employer contributions. The Opportunity Party's "KiwiSaver 2.0" plan includes a compulsory scheme with no hardship withdrawals at all, she wrote.

Labour's approach is the right foundation. Making employers contribute for every worker lifts the savings of low-paid people without taking more out of pay packets that are already stretched.

The Opportunity Party is right that hardship withdrawals are a poor substitute for a proper safety net, and its focus on long-term savings deserves a serious hearing in any negotiation. But simply banning hardship withdrawals, without first building something better, would leave desperate families with nowhere to turn except high-interest lenders. The sensible order is to build the support first, and then tighten the rules.

The Greens' long-standing call for a guaranteed minimum income points in the right direction. If benefits and support payments covered basic costs, far fewer people would need to break open their retirement savings in the first place.

A practical plan for the next government

Whoever forms the next government after the official results on 27 November should do four things in its first budget.

First, close FinCap's funding gap and require the industries that profit from lending and essential services to share the cost.

Second, put a financial mentor at the front door of every hardship application, as the research recommends.

Third, set up the central hardship service and standard rules across every KiwiSaver provider.

Fourth, and most importantly, treat rising unemployment as the emergency it is. Public investment in housing, infrastructure and training would put people back to work. That is the surest way to bring these withdrawal numbers down.

The other side

The government's supporters would argue that rising unemployment reflects high interest rates set to bring inflation down, and that a recovery is coming. They also point out that hardship withdrawals exist precisely so people can use their own money when they need it. Others argue that compulsory industry levies would raise costs that are passed on to customers, and that mentoring services should be funded through normal budget decisions rather than new charges.

Those are fair points, but they do not change the basic picture. More than 52,000 New Zealanders took money out of their retirement savings last year because they could not pay for the basics. A government that is serious about both today's cost of living and tomorrow's retirements should be helping them before they reach that point.

This is an opinion column.

Sources: Inland Revenue, KiwiSaver withdrawal statistics by number, updated 19 October 2026; Victoria Stace for The Conversation, republished by 1News, 17 November 2026; interest.co.nz (Mandy Te), Stats NZ September quarter labour market figures, 4 November 2026; FinCap, "Social Services and Community Committee hear our request for funding", 18 May 2026; FinCap, "Call for industry co-funding to support essential financial mentors", 25 March 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/kiwisaver-hardship-withdrawals-fund-financial-mentors-2026',
    author: 'Downunder Voices Opinion',
  },
  {
    slug: 'supermarket-break-up-advice-coriolis-competition-2026',
    publishedAt: '2026-11-17T21:05:00.000Z',
    category: 'editorial-view',
    title: 'Opinion: The supermarket advice voters did not see shows we need real competition powers, not election slogans',
    summary: 'Advice to the government found a Foodstuffs split on its own would barely move grocery prices, and it was kept out of public view until shortly before the election. Shoppers deserve a tougher, more honest plan.',
    body: `Grocery prices are one of the biggest worries for New Zealand families, so any plan to fix them deserves an honest public debate. It now appears that voters did not get one.

Advice commissioned by the Ministry of Business, Innovation and Employment from consultancy Coriolis was not a firm endorsement of breaking up the supermarket chains, NZ Herald journalist Jenée Tibshraeny reported, according to the Democracy Project's 17 November briefing. Nicola Willis's office twice turned down the Herald's Official Information Act requests for the advice, and it was released only to a journalist shortly before the election, the briefing said. Meanwhile MBIE published a more favourable analysis by Sense Partners on its own website. Tibshraeny wrote that the handling "feels cynical".

What the advice said

Coriolis has since published a summary of five reports released by MBIE, totalling more than 580 pages. The work began with slides for a meeting with Ms Willis in April 2025 and continued through September 2025.

The findings are sobering. Coriolis estimated that splitting the chains alone would cut prices by about one cent in the dollar, and that its three demerger options would lower consumer prices by 0.5 to 1 per cent. It found "no easy fixes" and singled out attracting a limited-range discounter such as Aldi as the standout opportunity. Business news site B2B News reported on 10 November that the work pointed to biosecurity rules and labour costs as bigger drivers of grocery prices.

Compare that with the campaign. National's 2026 platform promised to split Foodstuffs into two, creating three national chains, and its own modelling claimed prices would be 3.5 per cent lower after one year and 5 per cent lower after six, B2B News reported. Ms Willis put household savings at up to $1,320 a year, B2B News reported.

Why this matters

There is a pattern here worth naming. When advice supports a minister's plan, it goes on the website. When it does not, the public has to fight for it under the Official Information Act. That is not how good government is meant to work, whichever party is in charge.

None of this means the supermarket problem is imaginary. The Commerce Commission's 2022 market study found the sector was not workably competitive, Coriolis noted. Families paying more each week for basics know that already.

What it does mean is that a single headline policy will not fix it. The progressive parties have the better instinct here. The Opportunity Party has made stronger Commerce Commission powers one of its five bottom lines for coalition talks, interest.co.nz's Anna Whyte reported, according to the Democracy Project. That is a sensible bottom line, and Labour and the Greens should back it in any talks.

A credible plan would give the Commerce Commission and the Grocery Commissioner sharper tools, free up land and planning rules so new competitors can actually open stores, actively court a discount chain, and make sure smaller grocers can get fair wholesale access. A break-up can still be on the table, but sold honestly, as one tool among several, not as a promise of big savings that the government's own advice did not support.

The other side

Supporters of the break-up argue that structural change is the only way to end the duopoly for good, and that even a 1 per cent saving adds up across billions of dollars of grocery sales. Ministers can also point out that the Coriolis advice was eventually released, and that the 2022 Sense Partners analysis found a net benefit from divestment over 20 years, according to B2B News. The New Zealand Initiative's Eric Crampton has argued the first step is simply making it easier to build supermarkets.

That last point is one everyone should be able to agree on. Whatever the next government looks like after 27 November, it should publish all the supermarket advice it holds and give shoppers a plan built on the evidence, not on campaign numbers.

This is an opinion column.

Sources: Democracy Project (Bryce Edwards), News Briefing, 17 November 2026 (summarising Jenée Tibshraeny, NZ Herald, and Anna Whyte, interest.co.nz); Coriolis Research, "Restructuring New Zealand's Supermarket Duopoly", November 2026; B2B News, "Coriolis: Foodstuffs split cuts grocery prices only 1-3%", 10 November 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/supermarket-break-up-advice-coriolis-competition-2026',
    author: 'Downunder Voices Opinion',
  },
  {
    slug: 'victoria-regional-food-relief-funding-election-2026',
    publishedAt: '2026-11-17T21:00:00.000Z',
    category: 'editorial-view',
    title: 'Opinion: Regional Victoria\'s food relief centres need a funding promise before polling day',
    summary: 'Six regional food relief hubs that supply about 100,000 meals a week will lose state funding next July. With hunger rising and interest rates at an 18-year high, both major parties should commit to keeping them open.',
    body: `Victorians vote in a state election this month, and the cost of living is the issue voters keep raising. Yet one of the simplest promises either major party could make has not been made: to keep regional food relief going.

Six regional food relief centres, in Wodonga, Bendigo, Geelong, Shepparton, Mildura and Warrnambool, are due to run out of state government funding in July 2027, ABC News reported on 18 November. Between them they help supply about 100,000 meals a week.

The 2025 state budget gave the Regional Food Security Alliance $6 million over two years for these centres. The alliance's chair, Cathie Steele, says $12 million is needed over the next four years to meet demand. "We just need to keep our services going," she told the ABC.

Neither Labor nor the Coalition has committed to extending the grant, the ABC reported. Alliance chief executive Jacqui Watt said responses from candidates and sitting members had been "non-committal".

Demand is rising, supply is falling

The need is not hard to see. A Foodbank hunger report released in October found that more than half of food-insecure households had switched to cheaper alternatives, the ABC reported. In Bendigo, Foodshare has had a 21 per cent drop in fresh food supplies this year. Its chief executive, Michelle Murphy, said the warehouse was seeing less fresh produce coming through. Supermarkets are cutting waste, which is good for the environment but leaves less to donate.

The national picture is just as worrying. A St Vincent de Paul Society survey found one in two Australians feel more financially stressed heading into Christmas, ABC NewsRadio reported on 16 November. Vinnies regional director Claire Van Doorn said up to 29 per cent of people seeking help were new to the charity, and some of them had jobs.

Then there is the Reserve Bank. On 3 November it lifted the cash rate to 4.85 per cent, its highest level since 2008 and the fifth rise this year, the ABC reported. Canstar estimated repayments on a $600,000 mortgage were about $456 a month higher than at the start of the year. Renters and mortgage holders in regional towns are feeling every one of those rises.

A small cost for a big return

Twelve million dollars over four years is a tiny sum in a state budget. It buys a network that turns donated and surplus food into meals for families, pensioners and working people who have simply run out of money before payday.

This should be an easy call for a Labor government. Labor's values are about making sure nobody is left behind when times get hard, and this is exactly that kind of moment. The government should commit the full $12 million before polling day and stop leaving the centres guessing.

The Liberals and Nationals should match it. Rural and regional communities are their heartland, and these centres serve them directly.

The other side

A Victorian Liberals spokesperson told the ABC it was up to Labor to explain why future funding had not been secured. That is a fair challenge to the government, though it would be stronger with a commitment of its own. One Nation has promised $14 million over four years for the six centres if it forms government, the ABC reported. Treasurer Jim Chalmers has blamed the Middle East war for inflation, while Opposition Leader Angus Taylor has called the problem "homegrown", the ABC reported on 3 November.

Voters can weigh those arguments. What they should not have to accept is a food relief network left facing a funding cliff while hunger rises. Both major parties have days left to fix that.

This is an opinion column.

Sources: ABC News (Isabella Davies and Ed Gannon), 18 November 2026; ABC NewsRadio, "Food becoming a 'discretionary spend' as the cost of living pressures mount", 16 November 2026; ABC News business live coverage, "RBA hikes cash rate to 18-year high of 4.85 per cent", 3 November 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/victoria-regional-food-relief-funding-election-2026',
    author: 'Downunder Voices Opinion',
  },
  {
    slug: 'nz-election-hidden-money-third-party-donor-disclosure-2026',
    publishedAt: '2026-11-15T21:20:00.000Z',
    category: 'editorial-view',
    title: 'Opinion: Voters still do not know who paid for the 2026 campaign. Fix the donation rules before 2029',
    summary: 'Registered campaign groups could each spend $424,000 on election ads without telling anyone where the money came from. Whoever forms the next government should make full donor disclosure a first-year law.',
    body: `New Zealand has voted, the special votes are being counted and the coalition talks are under way. One question has no answer and, under the current law, never will: who paid for the advertising that tried to change our minds?

Political parties have to tell the Electoral Commission who gives them large donations. Groups that campaign alongside the parties do not. That gap was legal in 2026. It should not be legal in 2029.

How the gap works

Any group can register with the Electoral Commission as a "third-party promoter" and campaign for or against parties and policies. In 2026 a registered promoter could spend up to $424,000 on election advertising, The Spinoff reported on 13 November. An unregistered promoter could spend up to $17,000. For comparison, a party's own advertising limit was just over $1.5 million, and each electorate candidate was limited to $36,000.

The catch is on the other side of the ledger. The Electoral Commission's guidance tells third-party promoters they do not need to record or report the donations they receive, the Democracy Project's Bryce Edwards noted in September. They file a spending return only if they spend more than $100,000, The Spinoff reported. So a group can raise hundreds of thousands of dollars, spend it attacking one side, and never say where a cent of it came from.

This is not a small corner of the system. There were 25 registered promoters at this election, Newsroom's Jonathan Milne reported, according to the Democracy Project's summary of his work on 5 November. Each was entitled to spend up to $424,000 without naming its funders.

The groups that campaigned

The best-known is the Taxpayers' Union. It is a registered promoter, and its membership list is confidential unless a supporter chooses to go public, Edwards reported. Its executive director, Jordan Williams, has been open about the group's purpose. The Union's annual review set the aim to "do everything in our power to ensure that Labour does not return to office", Edwards reported.

There is nothing wrong with a lobby group having a political view. Voters, though, deserve to know whose view it is. When a campaign tells you a party's tax plan will wreck the economy, it matters whether the money behind that message came from thousands of small donors or from a handful of people who would pay the tax.

Writing in the Sunday Star Times, Andrea Vance worked out that five like-minded groups, including the Taxpayers' Union, the Free Speech Union, Hobson's Pledge and the Sensible Sentencing Trust, could in theory spend $2.12 million between them, according to the Democracy Project's 15 November briefing. No donor to any of them has to be named.

Online, the picture is murkier still. The Spinoff's analysis of Meta and Google ad data found that Centrist NZ, founded by Canadian Jim Grenon, spent more than $10,000 on Meta ads without being a registered third-party advertiser. TikTok's transparency tool does not even work in New Zealand, the same analysis found, so nobody can check spending there at all.

The parties are not short of money either

The parties themselves raised large sums this cycle. National has taken more than $13.4 million, ACT more than $6.2 million, NZ First more than $3 million and Labour more than $5 million, Newsroom reported, according to the Democracy Project's summary. At least party donations above the threshold are eventually published. The full party spending returns for 2026 are not due until April next year, The Spinoff noted. That means we will learn the details of this campaign's money five months after the votes were counted.

Big money and hidden money are two separate problems, and the second is easier to fix.

What should change

First, every registered third-party promoter should have to disclose donors on the same terms as political parties. Vance has proposed disclosure of donations above $6,000, the Democracy Project reported. That is a sensible starting point.

Second, groups that share staff, offices or directors should share a single spending cap. Otherwise one well-funded network can multiply its limit simply by registering more names.

Third, foreign money should be banned from third-party campaigns as it is from party donations. Vance proposed this too.

Fourth, the online rules need to catch up. Every paid political ad on every platform should carry a clear name and appear in a public library that New Zealanders can search.

None of this is radical. It is the same standard we already apply to parties. Labour, the Greens and the Opportunity Party should make it a shared priority in any talks. Whoever ends up in government after 27 November should pass this in its first year, well before the next campaign starts, so that no party can be accused of changing the rules to suit itself.

It should also cover every side. Unions run third-party campaigns too: the Council of Trade Unions spent $23,800 on Google ads, against the Taxpayers' Union's $25,800, The Spinoff found. Rules that ask the left to open its books along with the right are a feature, not a cost. We are confident progressive campaigns can live with them.

The other side

Defenders of the current rules make reasonable points. Third-party campaigning is a form of free speech, and groups argue that naming donors could expose ordinary supporters to harassment. Mr Williams has said that about two-thirds of the Taxpayers' Union's money comes from small online donations and less than 3 per cent from industry, Edwards reported. Others argue the spending caps already limit any one group's reach, and that tougher rules would mostly add paperwork for small community campaigns.

Those concerns can be met. A disclosure threshold of several thousand dollars protects small donors, and caps already keep the amounts in check. What cannot be defended is a system where the people with the deepest pockets can shape an election in private.

The 2026 election was close, and the final result may still turn on the special votes. In a contest that tight, every hidden dollar matters. The next Parliament has three years to make sure that in 2029, voters know who is talking to them.

This is an opinion column.

Sources: The Spinoff (Shanti Mathias), 13 November 2026; Democracy Project (Bryce Edwards), "The influence of the Taxpayers' Union in the election", 22 September 2026; Democracy Project News Briefing, 5 November 2026 (summarising Newsroom reporting by Jonathan Milne); Democracy Project News Briefing, 15 November 2026 (summarising Andrea Vance, Sunday Star Times); Electoral Commission third-party promoter guidance, 2026.

Photo: Bowen House, the Beehive and Parliament House, Wellington, by Midnighttonight via Wikimedia Commons (CC BY-SA 3.0).`,
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Bowen_House_Beehive_Parliament.JPG?width=1280',
    author: 'Downunder Voices Opinion',
  },
  {
    slug: 'mason-clinic-mental-health-vacancies-staffing-2026',
    publishedAt: '2026-11-15T21:10:00.000Z',
    category: 'editorial-view',
    title: 'Opinion: 35 empty jobs at the Mason Clinic is a budget choice, and patients and staff are paying for it',
    summary: 'The union for mental health staff says Health NZ is leaving dozens of roles unfilled at the country\'s largest forensic mental health service to stay within budget. Safe staffing should not wait for the coalition talks to end.',
    body: `While politicians negotiate in Wellington, the people who staff New Zealand's most demanding mental health service say they have run out of patience.

The Public Service Association (PSA) has taken Health New Zealand to the Employment Relations Authority over staffing at the Mason Clinic in Auckland, which the union describes as the country's largest forensic mental health service. RNZ reported the legal action on 7 November.

What the union says

According to the PSA's statement of 6 November, 35 nursing and allied health roles at the clinic were unfilled as of late September, some of them since 2025. The union says Health NZ is breaching two collective agreements that require it to take all reasonable and practicable steps to fill vacancies as soon as they occur.

The union's account of the reason is the most troubling part. The PSA says Health NZ told it the roles were not being filled because there was no approval to fill them, and that recruitment goes ahead only where a district is within budget. The PSA says it has raised the issue repeatedly since March, that staff told it in July they were at breaking point, and that a September letter went unanswered until the union chased it a month later.

PSA national secretary Fleur Fitzsimons called the situation "a dangerous gamble with the safety of patients, staff and the public."

The union is asking the authority to find that Health NZ breached the agreements and to order it to fill the vacancies. It also says the problem is not limited to the Mason Clinic, because moving staff between mental health units simply opens new gaps elsewhere.

Why this matters to everyone

Forensic mental health services care for some of the most unwell people in the country, many of them referred through the courts. Short staffing in that setting is not only a workplace issue. It affects whether patients get treatment that helps them recover, whether staff go home safe, and whether the public can trust the system.

It also fits a wider pattern. In the same week, RNZ reported Health NZ figures showing about 5,000 fewer planned procedures in July and August than in May and June, as winter flu pressure pushed operations back. A health system that runs this close to the edge has no room to absorb a bad winter, let alone a hiring freeze.

The National-led government has repeatedly said that frontline services are protected while it cuts back-office spending. If the PSA's account is right, a hiring rule that waits for a district to be within budget is not protecting the front line. It is rationing it.

What should happen

Labour and the Greens have argued throughout this term that the health system needs proper funding and a workforce plan, not budget caps that leave wards short. The Mason Clinic case shows why. Whatever government emerges from the talks this month, its first health decision should be simple: approved, funded roles in mental health and other safety-critical services get filled, without waiting for a district's books to balance.

That means a clear instruction to Health NZ, money set aside to make it happen, and regular public reporting of vacancies in mental health services so the problem cannot hide again. It also means listening to the nurses, occupational therapists and other staff who raised the alarm months before they went to the authority.

The government's case

Health NZ has not publicly responded to the PSA's statement in the material we reviewed, and the union's description of its budget rules is the union's account. The NZ Herald has reported that Health NZ denies the facility is understaffed. Health NZ and ministers have argued that the system must live within its means after years of overspending, and that new roles should go where they are most needed rather than being filled automatically. The authority will now weigh the evidence.

That is a fair process, and its outcome should be respected. But nobody should need a legal ruling to know that a secure mental health service running dozens of staff short is a risk worth fixing now.

This is an opinion column.

Sources: PSA press release, "Govt's Health Squeeze Leaves Mason Clinic Short-Staffed", via Scoop, 6 November 2026; RNZ, 7 November 2026; RNZ, 13 November 2026; NZ Herald report on Health NZ's response, November 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/mason-clinic-mental-health-vacancies-staffing-2026',
    author: 'Downunder Voices Opinion',
  },
  {
    slug: 'australia-december-budget-cuts-protect-struggling-households-2026',
    publishedAt: '2026-11-15T21:00:00.000Z',
    category: 'editorial-view',
    title: 'Opinion: Australia\'s pre-Christmas spending cuts must not land on the people already going under',
    summary: 'With the cash rate at 4.85 per cent and unemployment at a five-year high, the Albanese Government is hunting for savings before Christmas. It should look at tax breaks and gas profits before it looks at families on the edge.',
    body: `Australians are heading into Christmas with less money, more debt pressure and fewer secure jobs than at any time in years. The federal government has promised more spending cuts in its December budget update. The question is who will pay for them.

How tight things are

On Melbourne Cup Day, 3 November, the Reserve Bank lifted the cash rate to 4.85 per cent, its fifth increase this year, on a split six to three vote, SBS reported. Unemployment was 4.7 per cent in September, the highest in five years.

The ABC's Jessica Irvine reported that the Reserve Bank expects inflation to reach 4.5 per cent by the end of the year and mortgage repayments to hit their highest level since 2007 and 2008. Real wages are forecast to fall by 1 per cent this year, AAP reported. Governor Michele Bullock warned that the rate rises would make people feel like it's a recession, according to Seven's reporting republished by The Nightly.

Job losses are piling up. NAB is cutting 2,500 roles, Canva more than 1,200 and Woodside at least 500, SBS reported on 9 November, with 732,000 Australians out of work.

In Tasmania, independent senator Jacqui Lambie told the ABC's Insiders the financial strain was the worst since Covid, news.com.au reported on 16 November.

The savings hunt

Treasurer Jim Chalmers said on 3 November that the government had already found almost $180 billion in savings since 2022 and would find more in the December update. "Australians are already struggling and this will stretch their budgets even further," he said. Finance Minister Katy Gallagher said no area was exempt, SBS reported. Employment Minister Amanda Rishworth has since said there will be no cuts to aged care or health, news.com.au reported.

We welcome that promise. It needs to go further.

Where the money should come from

A government that is serious about inflation can trim spending without making poor households poorer. The JobSeeker base rate is $808.70 a fortnight for a single person, the ABC reported in August. That is not a payment anyone gets rich on, and people on it spend nearly every dollar on rent, food and power. Cutting payments, tightening eligibility or freezing indexation would hurt the people least able to cope and would do little to cool an economy driven by global oil prices, which Mr Chalmers said had risen above $110 a barrel.

There are better places to look. Greens senator David Shoebridge proposed in October that the government tax gas export profits rather than cut the private health rebate for pensioners. Tax concessions that mostly benefit people who already own investment property or have large super balances cost the budget billions each year, and trimming them would cool demand from people who can most afford it.

Labor came to office promising that no one would be left behind. A December budget update that protects pensioners, renters and people looking for work, and asks more of gas exporters and the most generous tax breaks, would keep that promise. One that does the opposite would hand the Coalition its best argument.

The other side

The Coalition and business groups argue that government spending is part of the inflation problem. Opposition Leader Angus Taylor has said the government is in denial and that the Coalition has a $31 billion savings plan, the ABC reported. Nationals leader Matt Canavan said the latest rate rise risked a recession and blamed government spending, The Nightly reported. The Business Council's Bran Black told AAP it was hard to ask families to tighten their belts when the government had not tightened its own. The government's spokespeople point out that JobSeeker has risen by about $4,300 a year since 2022, the ABC reported.

Those arguments deserve a hearing, and some savings are fair. But a budget that balances itself on the people already going under is not responsible. It is just cruel at Christmas.

This is an opinion column.

Sources: SBS, 3 November 2026; Treasurer Jim Chalmers media release, 3 November 2026; ABC News (Jessica Irvine), 3 November 2026; AAP via Newcastle Herald, 3 November 2026; The Nightly (Seven), 4 and 8 November 2026; ABC politics live, 4 November 2026; SBS and AAP, 1 November 2026; SBS, 9 November 2026; news.com.au via CathNews, 16 November 2026; ABC News, 7 August 2026; Australian Greens statement, 14 October 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/australia-december-budget-cuts-protect-struggling-households-2026',
    author: 'Downunder Voices Opinion',
  },
  {
    slug: 'nz-election-prediction-specials-hung-parliament-opportunity-decides-2026',
    publishedAt: '2026-11-15T15:30:00.000Z',
    category: 'editorial-view',
    title: 'Opinion: History says the special votes will cost Luxon his majority. Our prediction: Opportunity chooses the next government',
    summary: 'In 2017, 2020 and 2023 the special votes cost National two seats every time. Scaled to this year\'s smaller count, history points to the coalition falling from 67 seats to 65, one short of a majority, with Opportunity holding the balance of power.',
    body: `Eleven days before the official result, New Zealand is being told to wait and see. Downunder Voices will not sit on the fence. Here is our call: the special votes will take at least one seat, and more likely two, from National, ACT and NZ First. The coalition will fall below the 66 seats needed to govern, and the Opportunity Party will decide who leads the country.

Where things stand

On the Electoral Commission's preliminary count, Labour narrowly won the party vote, 29.36 per cent to National's 29.21 per cent, SBS reported. National, ACT and NZ First hold 67 seats in a 131-seat Parliament, one more than they need. About 399,000 special votes are still being counted, including about 96,000 from New Zealanders overseas. The official result is due on Friday 27 November.

What history tells us

Special votes are the votes cast by people overseas, people voting outside their electorate and people who enrolled late. They are counted after election night, and for more than 20 years they have moved in one direction. Since 1999, every party that has gained seats when the specials were added has been on the left, NZ Herald analysis found.

The last three elections show how steady the pattern is:

2017: about 420,000 special votes (16% of the total). National lost 2 seats. Labour and the Greens gained 1 each.

2020: about 505,000 special votes (17%). National lost 2 seats and fell from 26.8 to 25.6 per cent. Labour gained 1 and Te Pāti Māori gained 1.

2023: about 603,000 special votes (21%). National lost 2 seats, from 50 to 48, and slipped 0.9 percentage points. The Greens gained 1 and Te Pāti Māori gained 2. Labour's share did not move, while ACT and NZ First each lost 0.4 points. National and ACT lost the majority they appeared to have on election night, and had to bring in NZ First.

That is three elections in a row in which National lost exactly two seats, and three in a row in which the right bloc went backwards.

Our prediction for 2026

This year there are fewer specials: about 399,000, roughly 14 per cent of all votes, according to RNZ. That is about 30 per cent fewer than usual, because changes to the law mean same-day enrolments are no longer counted as special votes, The Spinoff noted. Fewer specials means a smaller swing.

So we have scaled history down to match. If 2026's specials lean the way they did in 2017, 2020 and 2023, but with only around two-thirds of the weight, National should drop between half a point and a point of the party vote and lose one or two seats. Labour, which narrowly won the party vote on election night, should stay ahead of National and is the most likely party to pick up a seat, with the Greens next.

Our call: the coalition falls from 67 seats to 65, one short of the 66 needed. Labour, the Greens, Te Pāti Māori and Opportunity would then hold 66.

RNZ's analysis spells out what that means. If the coalition loses one seat it sits on 66, just enough to govern. Lose two and it drops to 65, and the four other parties hold the majority.

The overseas vote matters here too. About 96,000 special votes came from New Zealanders overseas, SBS reported, many of them in Australia. Kiwis abroad have been part of the left-leaning special vote in every recent election, and we see no reason for that to change.

What happens next

Opportunity leader Qiulae Wong has said she will talk to National first, because it won the most seats, and will turn to Labour if those talks stall, 1News reported. Her five bottom lines include regulating lobbying and capping political donations, RNZ reported. Mr Luxon has said real negotiations will not start until the official result.

Our prediction is that the National talks stall. Mr Luxon ruled Opportunity out nineteen times during the campaign, according to Stuff, and a Stuff poll found 45 per cent of people now trust him less after his U-turn. ACT's David Seymour is already talking to him about the finance job, Stuff reported, and NZ First ruled Opportunity out during the campaign. A National-led deal would mean Ms Wong's young party sitting at the cabinet table with ACT and Winston Peters. That is a hard sell to her own voters.

Chris Hipkins, by contrast, was open to Opportunity before a single vote was cast, and met Ms Wong within days of the count. If the coalition falls to 65, we expect a Labour-led government with the Greens and Opportunity, relying on Te Pāti Māori for confidence and supply. It would be untidy. It would also reflect how New Zealanders actually voted: Labour first on the party vote, and a clear message that people want change on the cost of living.

The other side

Our prediction could be wrong, and the case against it is real. On the night, the coalition already had a majority without Opportunity, and Mr Luxon has said he does not need Ms Wong's support. If the specials move only one seat, he can govern as before. Ms Wong has also said Opportunity would drop its tax reform plans in return for concessions in talks with the centre-right, which makes a deal with National easier than it looked during the campaign. And a Labour-led government would need four parties to agree on every confidence vote, which critics warn would be unstable.

Those are fair points. But a one-seat majority built on a record overhang, with the left ahead on the party vote, is not a mandate. When the final count lands on 27 November, we expect the balance to tip, and Qiulae Wong to choose change.

This is an opinion column. The prediction is ours, based on the reporting listed below.

Sources: NZ Electoral Commission preliminary results; NZ Herald special-vote analysis (2020 and 2023) and official-result reports, 2020 and 2023; 1News and Newsroom, 3 November 2023; SBS, 8 November 2026; Reuters via The Star, 8 November 2026; RNZ, 8 November 2026; The Spinoff, 8 November 2026; 1News, 10 November 2026; RNZ, 9 November 2026; NZ Herald, 8 November 2026; Stuff, 12 and 14 November 2026; Wikipedia summary of Opportunity Party policy announcements, October 2026.

Graphic: Downunder Voices, using Electoral Commission results for 2017, 2020, 2023 and the 2026 election-night count. 2026 figures are our prediction.`,
    imageUrl: '/news/nz-election-specials-forecast-2026.png',
    author: 'Downunder Voices Opinion',
  },
  {
    slug: 'wales-beat-all-blacks-73-year-drought-ends-cardiff-2026',
    publishedAt: '2026-11-14T16:10:00.000Z',
    category: 'sports',
    title: 'History in Cardiff: Wales beat the All Blacks for the first time since 1953',
    summary: 'Seventy-three years of waiting are over. Wales have beaten New Zealand at the Principality Stadium, their first win over the All Blacks since December 1953.',
    body: `Wales have beaten the All Blacks. Read that again, because no Welsh rugby fan under the age of about 80 has ever seen it happen.

The final whistle in Cardiff on Saturday night ended a run that began on 19 December 1953, when Wales won 13-8 at Cardiff Arms Park. Since that day New Zealand had won 34 Tests in a row against Wales. Before this match, Wales had beaten the All Blacks only three times in 38 attempts: in 1905, 1935 and 1953.

A flying start

Wales came out firing. Scrum-half Tomos Williams scored inside the first two minutes, and captain Dewi Lake crashed over soon after. With Sam Costelow converting both, the home side led 14-0 before New Zealand had settled. Prop Archie Griffin added a third try midway through the half.

The All Blacks fought back, as they always do. Tries to Cortez Ratima and Wallace Sititi, plus a score just before the break, levelled it at 21-21 at half-time.

The second half

Early in the second half, tries from Eddie James and Louis Rees-Zammit pushed Wales clear again, and Costelow kept landing his kicks. New Zealand replied through Fehi Fineanganofo and Peter Lakai, with Richie Mo'unga converting every try, to keep the pressure on until the very end.

In the final minute the All Blacks threw everything at the Welsh line, desperate to win the ball back. Wales held on, the ball was booted into the stands, and the Principality Stadium erupted.

What it means

For Wales it is a night for the history books, and the kind of result that changes how a whole generation of players believes in itself. Captain Dewi Lake admitted before the match that most of Wales' long losing run came before he was born.

For New Zealand, it is another painful result on a northern tour that has already included a heavy defeat at Twickenham. Questions will be asked back home. But on this night the story belongs to Wales.

Final score: Wales 35, New Zealand 28.

Sources: live match coverage from VAVEL and TNT Sports, 14 November 2026; Swansea Bay News, 14 November 2026; Planet Rugby, 14 November 2026; historical record from RugbyPass.

Graphic: Downunder Voices.`,
    imageUrl: '/news/wales-beat-all-blacks-cardiff-2026.png',
    author: 'Downunder Voices Sport',
  },
  {
    slug: 'luxon-opportunity-u-turn-trust-labour-led-option-2026',
    publishedAt: '2026-11-14T15:20:00.000Z',
    category: 'editorial-view',
    title: 'Opinion: Luxon broke his word on Opportunity. Wong should test a Labour-led deal before propping him up',
    summary: 'Christopher Luxon ruled out Opportunity all campaign, then sat down with Qiulae Wong within days of the count. Voters noticed, and Opportunity should make sure a Labour-led option gets a fair hearing before it signs anything.',
    body: `Before polling day, Christopher Luxon was clear. National would not work with The Opportunity Party. Stuff counted nineteen separate times he ruled it out. Within two days of the preliminary count showing his coalition clinging to a one-seat buffer, he was hosting Opportunity leader Qiulae Wong in his office for an hour and describing the meeting as very positive and very constructive, the NZ Herald reported.

This column argues that the U-turn tells Opportunity, and every voter, something important. A leader who drops a firm promise the moment the numbers get tight is not a safe partner. Opportunity should keep its bottom lines, wait for the special votes, and give a Labour-led government with the Greens a genuine chance before it hands Mr Luxon a second term.

Voters noticed

The public reaction has been sharp. A Stuff "Pulse of the Nation" survey of 533 people, reported by Isaac Davison on 14 November, found 45 per cent said the U-turn made them less likely to trust Mr Luxon to keep his word. Only 8 per cent said it made them more likely. Stuff also reported claims that Mr Luxon could have faced another leadership challenge from his own caucus had he refused to talk to Opportunity.

That is the man asking Opportunity to keep him in power: a leader who has already faced two confidence votes among his own MPs this year, according to the Associated Press, and whose promise on this very question lasted barely a weekend.

The mandate is thin

National's claim to govern rests on being the largest party in Parliament. But Labour narrowly won the party vote on election night, 29.36 per cent to National's 29.21 per cent, according to the Electoral Commission's preliminary count. National ended up with more seats because its electorate wins created a record overhang.

The Post's Henry Cooke reported that the three right-bloc parties are only about 17,000 party votes ahead of the rest of Parliament. Three years ago the gap was about 256,000. That is not a ringing endorsement of the outgoing government. It is a country split almost down the middle, with roughly 399,000 special votes still to be counted, according to interest.co.nz. Specials have usually helped the left by a seat or two.

Labour and the Greens did not need a U-turn

The contrast with the other side is striking. Labour and the Greens were open to working with Opportunity before a single vote was cast, 1News reported on 4 November. Since the election, Chris Hipkins and Greens co-leader Chlöe Swarbrick both reached out to Ms Wong, and Ms Swarbrick caught up with her over a beer. The Spinoff observed that Mr Hipkins is far more eager than his National counterpart to form a government with Opportunity, and more prepared to compromise in talks.

Mr Hipkins met Ms Wong for an hour on 10 November. He described it as a chance to understand each other's priorities. That is how a partnership should start: with respect, not a reluctant phone call two days late.

There is also the question of who Opportunity represents. The Herald's Thomas Coughlan has pointed out that Opportunity's voters are concentrated in urban Wellington seats that elected Labour or Green MPs. Many of those voters chose Opportunity as a fresh, evidence-based voice, not as a route to keeping ACT and New Zealand First in cabinet.

What Opportunity should do

Ms Wong has said Opportunity will talk to National first and turn to Labour if those talks stall, 1News reported. She has also said her five bottom lines are non-negotiable. Holding firm on them is right. But "National first" should not mean "National only". On issues such as ending bottom trawling, a cleaner tax system and evidence-based policy, Opportunity has more in common with Labour and the Greens than with ACT, or with New Zealand First, which ruled Opportunity out during the campaign.

The best outcome for New Zealand is a stable government that reflects the full count. If the specials move even one or two seats, a Labour-led government with the Greens and Opportunity would be the natural fit, and Opportunity should be ready for it.

The other side

Mr Luxon's supporters make a fair point: on the provisional numbers National, ACT and NZ First already hold 67 of 131 seats, one more than needed, and Mr Luxon says he does not need Opportunity's support at all. National is the largest party in Parliament. The Herald's Coughlan has also argued that any left-leaning deal relying on Te Pāti Māori would be very risky, which is why many commentators expect Opportunity to lean right.

Those arguments deserve a hearing. But trust is the currency of any coalition, and on that measure the outgoing Prime Minister has started these talks in deficit. Opportunity should keep every door open until 27 November, and walk through the one that leads to a fairer, more honest government.

Sources: NZ Herald, 10 November 2026; Stuff (Isaac Davison), 14 November 2026; The Post (Henry Cooke), via The Democracy Project briefing, 14 November 2026; NZ Herald (Thomas Coughlan), via The Democracy Project briefing, 14 November 2026; 1News, 4 and 10 November 2026; The Spinoff, 10 November 2026; interest.co.nz, 9 November 2026; Associated Press, 8 November 2026; NZ Electoral Commission preliminary results.

Photo: Bowen House, the Beehive and Parliament House, Wellington, by Midnighttonight via Wikimedia Commons (CC BY-SA 3.0).`,
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Bowen_House_Beehive_Parliament.JPG?width=1280',
    author: 'Downunder Voices Opinion',
  },
  {
    slug: 'nz-election-one-week-on-what-happens-before-27-november-2026',
    publishedAt: '2026-11-14T15:10:00.000Z',
    category: 'new-zealand',
    title: 'NZ election one week on: where the numbers stand and what happens before 27 November',
    summary: 'A week after polling day New Zealand still has no clear winner. Here is where the seats sit, why special votes matter, and how a government could be formed.',
    body: `A week after New Zealanders voted on 7 November, nobody can yet say who will govern. Christopher Luxon's National-led government stays on as a caretaker while the Electoral Commission counts the last votes. Here is a plain guide to where things stand.

The numbers on election night

On the preliminary count, National has 42 seats, Labour 36, the Greens 16, ACT 13, New Zealand First 12, The Opportunity Party 7 and Te Pāti Māori 5. That makes a Parliament of 131 seats, so 66 are needed to govern.

National, ACT and New Zealand First together have 67, just one more than they need. Labour, the Greens and Te Pāti Māori have 57. Opportunity's seven MPs sit in between.

On the party vote, Labour finished narrowly ahead of National, 29.36 per cent to 29.21 per cent. National still has more seats because it won many electorates, which created 11 overhang seats, an unusually high number.

Why special votes matter

About 399,000 special votes, roughly 14 per cent of the total, are still being checked and counted, according to interest.co.nz. Special votes include ballots from New Zealanders overseas and people who voted outside their home electorate. In past elections they have usually helped the left by one or two seats.

Several electorates are also very close. Wairarapa was separated by only 139 votes on election night and Mt Roskill by 252. A change in either could shift the overall numbers.

The official result is due on Friday 27 November.

Who is talking to whom

National leader Christopher Luxon ruled out working with Opportunity throughout the campaign, but met Opportunity leader Qiulae Wong for an hour on 9 November. Labour leader Chris Hipkins met her the following day. Wong has said Opportunity will talk to National first and turn to Labour if those talks stall, and that its five bottom lines are not negotiable, 1News and the NZ Herald reported.

Luxon has said formal coalition talks will start once the official result is declared, the Herald reported. He maintains National, ACT and New Zealand First can govern on the current numbers. Labour and the Greens are waiting for the final count, and have said they are willing to work with Opportunity.

Three possible outcomes

If the special votes barely change things, National, ACT and New Zealand First keep a narrow majority and can govern on their own, though with almost no room for error.

If the specials take a seat or two from the right, the coalition loses its majority and Opportunity's support becomes essential for either side. Opportunity would then effectively decide who governs.

If no stable government can be formed, the Associated Press notes New Zealand could face a fresh election. Every party leader has said they want to avoid that.

A debate about the system itself

The result has started a wider argument about MMP. A Stuff survey of 533 people, published on 14 November, found only 21 per cent want the system kept exactly as it is, while about a third would like a new system. The Post has estimated that each overhang MP costs taxpayers about $2.1 million over a three-year term. Labour's Chris Hipkins and the Greens' Chlöe Swarbrick have both said they are open to reforms to stop large overhangs in future.

Downunder Voices will keep its NZ Election 2026 Live page updated until a government is formed.

Sources: NZ Electoral Commission preliminary results; interest.co.nz, 9 November 2026; 1News, 4 and 10 November 2026; NZ Herald, 9 and 10 November 2026; Associated Press, 8 November 2026; Stuff, 14 November 2026; The Post, via The Democracy Project briefing, 14 November 2026.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/nz-election-one-week-on-what-happens-before-27-november-2026',
    author: 'Downunder Voices Desk',
  },
  {
    slug: 'victoria-election-two-weeks-out-one-nation-preferences-2026',
    publishedAt: '2026-11-14T15:00:00.000Z',
    category: 'australia',
    title: 'Victoria votes in two weeks: Labor trails as the Coalition and One Nation swap preferences',
    summary: 'Early voting opens on Wednesday 18 November. Polls put Jess Wilson\'s Coalition well ahead, and the biggest question for voters may be how much influence One Nation would have in the next government.',
    body: `Victorians go to the polls on Saturday 28 November to elect all 88 members of the Legislative Assembly and all 40 members of the Legislative Council. Early voting opens this Wednesday, 18 November, and runs until Friday 27 November, from 9am to 6pm every day except Sunday 22 November, according to the Victorian Electoral Commission. Nobody needs a reason to vote early, and on election day voters can use any voting centre in the state.

Where the polls stand

Labor goes into the final fortnight in serious trouble. A Lighthouse tracking poll for News Corp, surveying 1,351 voters and reported on 13 November, put the Liberal-National Coalition on 32 per cent, One Nation on 23 per cent, Labor on 21 per cent and the Greens on 14 per cent. Opposition Leader Jess Wilson had a net favourability of plus 17, compared with minus 19 for Premier Ben Carroll. The same report said Mr Carroll is at risk of losing his own seat of Niddrie in Melbourne's north-west.

Other polls tell a similar story. A DemosAU survey taken from 30 October to 5 November had Labor on just 18 per cent and the Coalition ahead 56 to 44 after preferences.

Mr Carroll replaced Jacinta Allan as premier on 28 July, four months before the election, promising a new direction after 11 years of Labor government. So far there has been no poll bounce. The ABC reported on 1 November that some Labor MPs privately concede they cannot win.

The preference question

The biggest issue in the final fortnight may be preferences. The Coalition and One Nation have agreed to put each other ahead of Labor on how-to-vote cards in key seats, NCA NewsWire reported on 12 November, and AAP reported the Coalition will largely rank One Nation above Labor across the state. Ms Wilson has ruled out a formal deal with One Nation and has said the Coalition will put Labor, the Greens and the Victorian Socialists last.

Labor has gone the other way. Labor's Anthony Carbines told reporters Labor would put One Nation at the bottom of its how-to-vote cards, calling it a principled decision. Labor's campaign has warned that a vote for the Coalition risks a Liberal-One Nation government, a line Prime Minister Anthony Albanese has also used.

Polls suggest the Coalition could win a majority in its own right. But in a close finish, One Nation, led in Victoria by Warren Pickering, could hold real bargaining power in the upper house or in a hung lower house. Voters are entitled to a straight answer from Ms Wilson before 28 November about what role, if any, One Nation would have in a government she leads.

What each side is saying

Mr Carroll argues that only Labor can stop a Liberal-One Nation government, and has offered to debate Ms Wilson only if One Nation's leader is also on stage. Labor has pitched policies at health workers, including tougher action against violent patients.

Coalition supporters argue that 11 years of Labor has left Victoria with high debt, cost blowouts on major projects and rising crime, and that change is overdue. They point out that she has refused a formal deal with One Nation, and say preference decisions are a normal part of campaigning under Victoria's voting system.

Whoever wins, this is shaping up as one of the most fragmented elections in Victoria's history, with four parties all polling well into double figures. With up to 60 per cent of voters expected to vote early, according to the VEC, much of the result may be locked in well before election night.

Sources: Victorian Electoral Commission; Parliament of Victoria; NCA NewsWire / Yahoo News Australia, 12 November 2026; DemosAU poll, 30 October to 5 November 2026; AAP; ABC News, 1 November 2026.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/victoria-election-two-weeks-out-one-nation-preferences-2026',
    author: 'Downunder Voices Desk',
  },
  {
    slug: 'rnz-deficit-staff-should-not-pay-for-governance-failure-2026',
    publishedAt: '2026-11-13T21:40:00.000Z',
    category: 'editorial-view',
    title: 'Opinion: RNZ\'s $11.8m hole was a failure at the top, and staff and listeners should not pay for it',
    summary: 'RNZ lost $11.8 million last year against a forecast loss of $470,000 and now plans to cut 58 jobs. The people who made the programmes did not cause this, and the next government should protect public broadcasting rather than shrink it further.',
    body: `Public broadcasting in New Zealand has taken a hit it did not need. RNZ has reported a loss of $11.8 million for the year to June, against a forecast loss of just $470,000, and says it will cut 58 roles to recover. That is roughly one in six jobs at the country's public radio and digital news service.

This column argues that the people who put RNZ on air every day are being asked to pay for mistakes made well above their heads, at the end of two years in which the outgoing government steadily squeezed RNZ's funding. A Labour-led government, with the Greens and The Opportunity Party, should fix the governance, protect the newsroom and give RNZ stable funding it can plan around.

What went wrong

The numbers come from RNZ's own annual result, reported by 1News on 9 November. RNZ said its internal financial reporting during the year did not accurately reflect its real position, so neither the board nor management took action in time. It said costs were not cut after a 7% drop in its baseline funding. Around $2 million from land sales was wrongly counted as revenue. Staff costs ran $3.2 million over budget, including $1.4 million in redundancy payments. Other operating costs ran $6.4 million over, including about $1.85 million for moving the Auckland office and $1.7 million for remediation work at the Titahi Bay site.

There is more. According to 1News, the auditor EY, acting for the Auditor-General, found RNZ had set up a $5 million overdraft without ministers' approval when it was only authorised to borrow $3.5 million. RNZ says it drew no more than $2.3 million and the facility is now closed. Its cash fell from $18.8 million to $8.5 million over the year, and it is forecasting a further loss of $7.8 million this year.

The chief financial officer resigned and left on 2 October. Board chair Brent Impey has said there is no suggestion of criminality, and David Seymour, one of RNZ's two shareholding ministers, told TVNZ's Breakfast on 10 November that there was currently no suggestion of fraud. That matters, and it should be said clearly. This looks like a failure of financial control and oversight, not of honesty. Mr Impey summed it up himself: "It's a crisis, but it has to be fixed, and we'll do it."

Experts were blunt. Stephen Walker, a former executive director at Audit New Zealand, said the result showed "a real weakness in forecasting and budgeting", The Spinoff reported on 10 November, and Auckland University's Norman Wong called counting land sales as income a basic error. Mr Walker told RNZ a board should be checking results every month.

Who pays

Now look at who is paying. RNZ says the 58 cuts, made up of 18 roles already announced and 40 new ones, will reach right across the organisation, including news, audio, technical and operations staff as well as senior management. Its workforce would fall from 347 to 289 by the end of March. In August RNZ had already said it would cut 25 to 30 roles, about 10% of staff, because of "a further reduction in our funding this year", with more reductions signalled for the next two years, 1News reported on 14 August.

Unionised RNZ staff have announced protests, according to the Council of Trade Unions' daily news roundup on 13 November. They have every reason to. Reporters, producers and technicians did not set the budget, did not sign off the overdraft and did not book land sales as income. Yet most of the pain of fixing the hole will land on them and on the listeners who rely on what they make.

The squeeze came first

It is also worth remembering how RNZ got so little room to absorb a shock. In Budget 2025 the government cut RNZ's funding by $18 million over four years, Metronews reported in June 2025, with part of the money redirected to regional journalism through other channels. Labour's media spokesperson at the time, Reuben Davidson, called it a "giant step back". Stephen Walker made a similar point from a neutral position: "Virtually every public entity has had their annual budget reduced."

None of that excuses poor reporting inside RNZ. A smaller budget makes accurate forecasting more important, not less. But it does explain why one bad year now threatens one in six jobs. An organisation that has been cut year after year has no cushion left, and the first casualties are the reporters who cover the regions, the courts and the councils that commercial outlets have increasingly left behind.

What should happen next

First, the independent review that the RNZ board has promised must be published in full, so the public can see who knew what and when. Accountability should start at the top. That is the standard the public should expect of every public body, and it should apply here.

Second, the job cuts should be paused until the review is finished. Even Mr Seymour has said there may be room to save some of the 58 roles because the budgeting assumptions were wrong. If the shareholding minister believes that, the board should test it before anyone is made redundant.

Third, the next government should give RNZ multi-year funding it can plan around, tied to clear standards for financial reporting. Public media is part of the infrastructure of a democracy, like courts and libraries. It cannot do its job if every Budget brings a fresh cut and every mistake becomes a reason to shrink it again. A Labour-led government that values trusted, independent news should say so in its first Budget.

Fourth, protect what makes RNZ worth having: regional reporting, te reo Māori and Pacific programming, and free, ad-free news for everyone. Those are exactly the things a struggling commercial media market will not replace.

The government's case

The outgoing government's view deserves a fair hearing. Mr Seymour has called RNZ's finances disastrous for taxpayers, audiences and staff, and said that on the reporting ministers received there was no reason to think anything was wrong. He has argued that the board's audit and risk committee was the body that should have caught the problem. "Clearly, the buck stops somewhere," he said. Ministers have also argued that every public entity has had to find savings, and Media Minister Paul Goldsmith said in 2025 that part of RNZ's funding was redirected to regional newsrooms. Those are reasonable points: boards must own their mistakes, and taxpayers are entitled to tight control of public money.

But accountability for a board is not the same as cutting the newsroom. The people in charge should answer for this. The people who report the news should not lose their jobs because of it.

The bottom line

Victoria University media professor Peter Thompson called the shortfall unprecedented, and he is right. An unprecedented failure deserves a careful, honest response, not a rushed round of redundancies. New Zealanders own RNZ. Whoever forms the next government should make sure it comes out of this crisis better run, properly funded and still on air in every corner of the country.

Sources: 1News, 9 November 2026; 1News, 10 November 2026; The Spinoff (Henry Oliver), 10 November 2026; RNZ (Mary Argue) via Otago Daily Times, 9 November 2026; 1News, 14 August 2026; NZCTU Union News, 13 November 2026; Metronews, 3 June 2025.

Photo: Bowen House, the Beehive and Parliament House, Wellington, by Midnighttonight via Wikimedia Commons (CC BY-SA 3.0).`,
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Bowen_House_Beehive_Parliament.JPG?width=1280',
    author: 'Downunder Voices Opinion',
  },
  {
    slug: 'bottom-trawling-phase-out-healthy-oceans-2026',
    publishedAt: '2026-11-13T21:30:00.000Z',
    category: 'editorial-view',
    title: 'Opinion: Start phasing out bottom trawling now and give our seabed a chance to recover',
    summary: 'The Opportunity Party wants a phase-out of bottom trawling to begin straight away, starting with sensitive areas like the Hauraki Gulf. With so little of our ocean protected, the conservation case is strong, and a careful plan can look after fishing exports and port towns too.',
    body: `New Zealand likes to sell itself to the world as clean and green. Under the water, that promise is harder to keep. Bottom trawling, which drags heavy nets across the seafloor, still brings in most of the fish caught in our waters. After this month's election, the question of whether to phase it out has moved from the margins to the negotiating table.

This column backs a phase-out. The Opportunity Party (TOP) has made it one of its five bottom lines, and Labour leader Chris Hipkins has signalled he is open to it. A Labour-led government, working with the Greens and TOP, should make it happen, carefully and with the industry, but starting now.

What is on the table

TOP set out its bottom lines in September. According to 1News on 29 September, one is that the next government must begin phasing out bottom trawling immediately, working with industry, iwi and coastal communities. Party leader Qiulae Wong argued that bottom trawling cannot be squared with healthy oceans. RNZ reported on 8 October that TOP wants an end to the practice in sensitive areas, including the Hauraki Gulf, first, followed by a progressive phase-out elsewhere.

TOP's own policy page says New Zealand has the fifth-largest ocean territory on earth, yet only about 0.5% of it is protected as marine reserve. It wants 30% protected by 2035, cameras on commercial fishing boats and an ecosystem-based approach to quota. It also points out that three companies control about 60% of fishing quota. Those are party figures, but they frame the choice well: this is a public resource, and the public is entitled to a say in how it is managed.

Why it matters now

The provisional results give National, ACT and NZ First 67 seats, with special votes still to be counted and the final result due on 27 November, 1News reported on 10 November. TOP holds seven seats. Ms Wong met Christopher Luxon on 9 November and Mr Hipkins the following day. Whoever governs may need TOP, so its ocean policy is now part of the deal-making.

At a televised leaders' debate before the election, Mr Hipkins answered yes when asked about phasing in a ban, RNZ reported. Since the election he has said his concern is mainly about method. "It all comes down to a question of how," he told The Spinoff on 10 November. That is the right question, and it has good answers: start with the most fragile places, set a clear timetable, fund new gear and training, and back the workers and port towns that depend on fishing.

The other side

The industry's concerns are real and should be stated plainly. Moana New Zealand chief executive Steve Tarrant told RNZ that about 70% of the volume caught in New Zealand comes from bottom trawling, and called a blanket ban irresponsible. Sealord chief executive Doug Paulin described the policy as populist and said no other technique can catch those species economically. Mr Luxon said he was "open to" a phase-in, but stressed the need to balance it against the two billion dollars and 9000 jobs he linked to the practice. Even Greenpeace, RNZ reported, favours a phased, targeted ban on the most damaged areas rather than an immediate nationwide one.

Those points argue for doing this well, not for doing nothing. A phase-out with a timetable gives companies time to change boats and methods. Starting with sensitive places like the Hauraki Gulf protects the areas that matter most while the rest of the plan is worked out.

The bottom line

A seabed scraped bare does not grow back in an election cycle. Protecting it is a long-term investment in fish stocks, in the communities that catch them and in the reputation that sells New Zealand seafood overseas. Labour, the Greens and TOP should agree on a sensible, staged plan and get on with it.

Sources: 1News, 29 September 2026; RNZ (Felix Walton) via Otago Daily Times, 8 October 2026; The Opportunity Party, Healthy Oceans policy (accessed 14 November 2026); 1News, 10 November 2026; The Spinoff (Lyric Waiwiri-Smith), 10 November 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/bottom-trawling-phase-out-healthy-oceans-2026',
    author: 'Downunder Voices Opinion',
  },
  {
    slug: 'australia-essential-workers-priced-out-of-rentals-2026',
    publishedAt: '2026-11-13T21:20:00.000Z',
    category: 'editorial-view',
    title: 'Opinion: When nurses and cleaners cannot afford to rent, Australia needs far more social housing',
    summary: 'Anglicare\'s latest snapshot found fewer than 1% of rental listings were affordable for cleaners, retail workers and social workers on the full-time minimum wage. The people who keep the country running deserve a secure home, and that means building much more social and affordable housing.',
    body: `Ask almost any Australian town what it needs and the answer is the same: more nurses, more carers, more teachers, more people to clean, cook and serve. Then ask where those workers are supposed to live. A new report suggests that, for many of them, there is no realistic answer.

This column argues that the rental crisis has become a crisis for essential work itself, and that the answer is a much larger, faster build of social and affordable housing, along with a fairer deal for renters.

What the snapshot found

Anglicare Australia's annual Rental Affordability Snapshot looked at 48,776 rental listings across the country and tested them against the full-time minimum wage for 16 essential jobs, the ABC reported on 5 November. Only three of those 16 occupations saw affordability improve on last year. For retail workers, social workers and cleaners, fewer than 1% of listings were affordable. For nursing it was 1.1%, and for teaching 3.3%. In the Northern Territory, the report found no affordable rental at all for a hospitality worker.

The ABC also cited Cotality data showing unit rents up 44.3% over five years and house rents up 36.6%. Anglicare executive director Kasy Chambers said wages had risen by less than half as much, so most of the pay rises have gone straight into rent.

Behind the numbers are people. The ABC reported on 7 November on a 61-year-old disability support worker in Albany, Western Australia, who has moved seven times in 18 months and now splits a rent of $850 a week with a housemate. Anglicare found just one property across WA's Great Southern and South West regions that was within budget for key health and childcare workers. In Karratha, a local mechanic told the ABC that a lack of housing was stopping him from taking on more staff.

The pressure is not easing. A property industry daily brief on 13 November, summarising REA Group research, reported that rent increases have been the steepest since the 1980s, even as home values have slipped from their March peak.

Why this is everyone's problem

When a nurse cannot find a rental near the hospital, the hospital runs short. When a childcare worker cannot afford to live in a regional town, families there lose childcare and parents lose work hours. Housing is not just a private worry for renters; it decides whether communities can keep the services they depend on.

Ms Chambers put the cause plainly: successive governments stopped building and funding housing. The result, as housing advocates have long argued, is a system that rewards owning several properties while leaving the people who staff our hospitals and aged care homes moving from lease to lease.

What should change

First, build social and affordable housing at a scale that matches the problem, with a clear share set aside for essential workers near where they work, especially in the regions. Second, give renters more security, including limits on unfair rent rises and no-grounds evictions, so a worker does not have to move seven times in 18 months. Third, keep reviewing tax settings that tilt the market towards investors rather than people looking for a home to live in. The first of these is exactly what Anglicare is calling for.

The government's case

The federal government says it is acting. A spokesperson for Housing Minister Clare O'Neil told the ABC: "We're building 55,000 social and affordable homes, with more than 8,000 already complete." The minister's office also pointed to below-market rentals for essential workers. That is a real commitment, and it deserves credit.

But Anglicare's snapshot shows how far there is still to go. When fewer than one listing in a hundred is affordable for a cleaner on the minimum wage, the current pace is not enough. Australia's essential workers have kept the country going through fires, floods and a pandemic. The least we owe them is somewhere affordable to live.

Sources: ABC News (Emma Johnson and Amy Rossbach), 5 November 2026; ABC News (Rachel Jennings, Andrew Chounding and Amy Rossbach), 7 November 2026; Property Buzz daily brief, 13 November 2026, summarising REA Group.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/australia-essential-workers-priced-out-of-rentals-2026',
    author: 'Downunder Voices Opinion',
  },
  {
    slug: 'kaitaia-triboard-mill-northland-jobs-plan-2026',
    publishedAt: '2026-11-12T21:40:00.000Z',
    category: 'editorial-view',
    title: 'Opinion: Kaitāia is losing its last mill, and Northland deserves a real plan for its jobs',
    summary: 'Juken says its Triboard Mill will stop operating by mid-March 2027, putting up to 157 jobs at risk in a town that lost its other mill in August. A Labour-led approach would treat wood processing in the Far North as worth fighting for.',
    body: `Kaitāia has been here before, and that is the problem. In August the town lost the Juken Northland Mill. This week the same company told the workers at its second Kaitāia site, the Triboard Mill, that it will stop operating no later than mid-March 2027. For a small Far North town, that is the difference between young families staying or leaving.

This column argues that what happens next should not be left to chance, a buyer's timetable or a caretaker period in Wellington. Northland needs an active plan for wood processing jobs, and the parties best placed to deliver one are Labour, the Greens and The Opportunity Party.

What Juken has announced

The facts are set out in Juken's own statement, reported by 1News on 11 November. Juken New Zealand has put two proposals to staff. Under the first, it would sell the mill's land, buildings and other assets to a prospective buyer. Under the second, if that sale falls through, it would close the mill and keep trying to sell the site. Either way, the company says it will stop running the mill by mid-March 2027, or earlier. Chief executive Yasufumi Tsuchiya was clear that "No binding sale agreement has been reached." Consultation with staff closes on 25 November.

The prospective buyer has said it intends to restart the mill under new ownership. That is welcome, but it is not a guarantee. Wood Central, a timber industry news site, reported on 12 November that the possible sale covers the land, buildings and machinery but not the staff, and that 157 jobs are at risk either way. Workers First Union organiser Marcus Coverdale told the site the union had hoped the offer would include the workforce, and warned that a gap before re-hiring had left a reopened Gisborne mill short of experienced people.

The same report noted that Juken booked a $39.7 million loss for the year to March. B2B News reported on 11 November that, when the Northland Mill closed, 78 workers were affected; 44 left and 19 were redeployed to Triboard.

A pattern, not a one-off

Kaitāia is not an isolated case. Workers First counts the two Juken mills as the seventh and eighth wood processing closures in New Zealand in two years, Wood Central reported. In a June statement the union put the losses at more than 800 wood processing jobs since late 2023. Those are union figures and should be read as such, but nobody seriously disputes the direction. In February 2025 the Greens' regional development spokesperson Scott Willis said job losses at the Kinleith mill in Tokoroa "could have easily been avoided", and called for a Future Workforce Agency to help regions plan ahead.

This is the core of the case. New Zealand grows enormous amounts of timber. Wood Central reported that Northland MP Grant McCallum pointed to about 50,000 hectares of forestry north of Kaitāia alone. Yet more and more of that wood leaves the country as logs, while the mills that add value at home shut their doors.

What was asked for, and what was refused

The most frustrating part of the Kaitāia story is that local leaders tried to get ahead of it. When Juken first moved to close the Northland Mill, local bodies did not simply accept the decision. BioEnergy Times reported on 15 July that the Northland Regional Council, the Far North District Council and the regional development agency Northland NZ sought government funding to modernise the mill and add a plant turning waste and low-grade wood into biomass fuel. Regional council chair Pita Tipene told Wood Central in July: "That model would require investment by the Government."

That investment did not come. BioEnergy Times reported that David Seymour, then acting prime minister, rejected the calls. B2B News reported that in June Prime Minister Christopher Luxon rejected the union's request for intervention, and that Northland NZ's head of investment, Tui Rutherford, had argued "investing right now will generate a good return." The mill closed in August.

Now, with Triboard on the line, the timing could hardly be worse. The general election was held on 7 November, the final count is not due until later this month, and the outgoing government is in caretaker mode. Northland MP Grant McCallum was candid about it, telling Wood Central "we're between governments now, so that will hold things up for a bit." He said he was still working with potential buyers and government colleagues, and that effort deserves credit. But workers facing redundancy cannot wait for coalition talks to finish.

What a Labour-led approach would do differently

Labour's 2026 manifesto promises to "Continue to grow wood processing in New Zealand", to back businesses that make better use of the whole tree, and to develop local transition plans with working people when industries change. Those are the right instincts. Transition planning means a region gets warning, training and new investment before the last shift ends, rather than a redundancy notice and a pamphlet about benefits.

The Greens bring the long-term view: that wood processing, low-carbon building materials and biomass are part of how New Zealand meets its climate goals while keeping jobs in the regions. TOP brings a focus on evidence-based economic policy and on fixing the incentives that make exporting raw logs more attractive than processing them here.

Concretely, the next government should do three things. First, work with any credible buyer of Triboard to keep the experienced workforce together, including with wage support during a restart if that is what it takes. Second, take a fresh look at the biomass and modernisation proposal that Northland's councils put forward, judged on its merits rather than dismissed. Third, set up the kind of regional workforce planning that Labour and the Greens have both proposed, so Kaitāia is the last town to learn about its future from a consultation document.

The government's case

The outgoing government's position deserves a fair hearing. B2B News reported that Resources Minister Shane Jones said Juken never formally approached the government for help, and ministers have argued that taxpayers should not prop up private businesses that their owners have decided are not viable. The union reported in June that the Prime Minister pointed to Ministry of Social Development support for affected families. National went into the election promising to double value-added timber exports by 2034, according to Wood Central, so the goal of more processing is shared across the House. Governments cannot save every business, and that is a fair point.

But a target for 2034 does little for the 157 people at Triboard in March 2027. When a private owner has already decided to leave and local leaders bring a plan with a return attached, saying no is also a choice, and in Kaitāia it has had consequences.

The bottom line

Acting Far North mayor Chicky Rudkin said in June that "news like this will hit hard". It has hit twice now. The people of Kaitāia have done everything asked of them: they turned up to work, they moved mills when they were told to, and their local leaders brought forward a plan. Whoever forms the next government should treat the Triboard decision as a test of whether regional New Zealand still counts. A Labour-led government, working with the Greens and TOP, would have the policies to pass it.

Sources: 1News, 11 November 2026; Wood Central, 12 November 2026; B2B News, 11 November 2026; BioEnergy Times, 15 July 2026; Wood Central, 21 July 2026; 1News (Emma Hildesley), 24 June 2026; Workers First Union statement via Scoop, 27 June 2026; New Zealand Labour Party 2026 manifesto; Green Party of Aotearoa New Zealand, 14 February 2025.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/kaitaia-triboard-mill-northland-jobs-plan-2026',
    author: 'Downunder Voices Opinion',
  },
  {
    slug: 'warehouse-strike-ai-robots-staff-deserve-a-say-2026',
    publishedAt: '2026-11-12T21:30:00.000Z',
    category: 'editorial-view',
    title: 'Opinion: The Warehouse strike shows why staff need a say before the robots arrive',
    summary: 'More than 300 distribution-centre staff at The Warehouse walked off for 24 hours over AI and automation. The company rejects the union\'s claims, but the dispute shows New Zealand needs clear rules giving staff a voice when new technology changes their work.',
    body: `On Thursday more than 300 people who keep The Warehouse's shelves stocked put down their scanners for a day. Staff at the company's distribution centres in Wiri, Auckland, and Rolleston, near Christchurch, along with Noel Leeming installation drivers, held a 24-hour strike on 12 November, 1News reported. Their main worry was not pay. It was whether robots and artificial intelligence will leave them without a job.

This column argues they have a point, and that it goes well beyond one company. New Zealand needs rules that give working people a real say before new technology reshapes their jobs. That is the approach Labour, the Greens and The Opportunity Party should push for in the next Parliament.

What the union says

In a statement released through Scoop on 11 November, Workers First Union said a large robot is being installed in Auckland for stock picking, that drones have already shrunk the physical inventory team, and that performance monitoring is tracking how long staff spend on bathroom breaks. Organiser Hayley Courtney said staff with long service simply wanted certainty: "They want to know they have a future here."

The union is asking for consultation, retraining and redeployment for anyone affected, and for agreement with the union before any job-cutting technology is introduced. It also says some Noel Leeming drivers are being rostered extra overtime runs without being asked.

What the company says

The Warehouse Group strongly disputes much of this. RNZ reported on 11 November that the group's people officer, Richard Parker, said bathroom use is not tracked, that monitoring is of efficiency through scanning devices and is not AI, and that the stocktake drones have caused no job losses; in fact, he said, three extra temporary roles were created. On the union's more lurid claims about conditions in the distribution centres, Parker said: "This has never happened."

Those are serious denials and readers should weigh them. Neither side has published figures on how many roles the new robot could affect, so nobody outside the company can yet say how big the change will be.

Why this matters beyond The Warehouse

That uncertainty is exactly the problem. RNZ noted that unemployment is at an 11-year high. In that climate, a worker with 15 or 20 years at a distribution centre who sees a robot being installed is not being unreasonable when they ask what it means for them. At the moment, New Zealand law gives them few guarantees beyond a general duty of good faith and whatever their collective agreement says.

The union's request is modest. Courtney told RNZ the union is not trying to stop the robot or AI. Workers are asking to be told early, to be retrained where possible, and to be moved into other roles rather than shown the door. Many good employers already do this. A clear legal floor would make sure all of them do.

What the left offers

Labour's 2026 manifesto commits to working with working people, employers and unions to prepare for how AI will change jobs and skills, and to safeguards where AI is used to make decisions about individuals. Waatea News reported in September that Labour wants productivity gains from AI to be reflected in wages and conditions. Commentary in LawNews in October described the Greens' AI plan as giving people rights to challenge AI-assisted decisions. TOP's evidence-first approach to policy would sit well alongside both.

The other side

Supporters of faster automation argue that New Zealand's productivity has lagged for decades, and that firms must be free to invest in automation to compete and keep prices down for shoppers. The Warehouse says its technology is about efficiency, not surveillance, and has created some roles. Those are fair points: automation can make work safer and businesses stronger.

But productivity gains that are shared with the people doing the work are more durable than gains that come at their expense. A short strike in Wiri and Rolleston is an early warning. The next government should listen to it.

Sources: 1News, 12 November 2026; Workers First Union statement via Scoop, 11 November 2026; RNZ (Sammy Carter), 11 November 2026, as published by the Otago Daily Times; New Zealand Labour Party 2026 manifesto; Waatea News, 11 September 2026; LawNews (Kalev Crossland), 21 October 2026.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/warehouse-strike-ai-robots-staff-deserve-a-say-2026',
    author: 'Downunder Voices Opinion',
  },
  {
    slug: 'dairy-welfare-code-winter-grazing-shelter-2026',
    publishedAt: '2026-11-12T21:20:00.000Z',
    category: 'editorial-view',
    title: 'Opinion: The new dairy welfare code dropped winter grazing and shelter rules, and they should be put back',
    summary: 'The dairy cattle code issued in September left out proposed standards on intensive winter grazing and shelter after a contested process. The best farmers already do better, and the rules should reflect that.',
    body: `New Zealand sells its dairy products to the world on a promise: grass-fed cows, open pastures and high standards. A new code of welfare for dairy cattle was supposed to back that promise with clear minimum rules. On some important issues it does. On others, the protections that were consulted on simply disappeared. This column argues that the next government, ideally one led by Labour with the Greens and The Opportunity Party, should finish the job.

What the code does

The government announced the new code on 23 September. Acting Agriculture Minister Nicola Grigg said calves must be fed milk or milk replacer at least twice a day for their first two weeks, the minimum body condition score for milking cows will rise, thin cows will need a vet's approval before leaving the farm, and regulations to ban the tethering of dairy cattle will be developed. The code takes effect on 19 April 2027. Those are real improvements and deserve credit.

What was left out

RNZ reported on 30 September that several standards consulted on since 2022 were dropped from the final code. They included rules on intensive winter grazing, standards for transporting cull cows, and a requirement for farms to have a working relationship with a vet. National Animal Welfare Advisory Committee chair Matthew Stone said shade, shelter, calf rearing and pasture management during intensive winter grazing were among the most contested issues.

Winter grazing is the issue many New Zealanders will remember from images of cows standing in deep mud. Shelter and dry ground at calving remain only recommended best practice. SAFE chief executive Debra Ashton put the problem simply, telling RNZ: "how can you enforce good animal welfare when these are just recommendations?"

A process under a cloud

How the code was made matters too. B2B News reported on 12 November that associate agriculture minister Andrew Hoggard, a former Federated Farmers president, sent the draft back to the advisory committee in 2024 with a letter asking for "elevated consideration of economics and practicality". Hoggard was later seen to have a conflict of interest, and Grigg signed off the final code. Newsroom has since reported legal concerns: Animal Law Association president Marcelo Rodriguez Ferrere described the dairy and pig codes as "extremely vulnerable" to court challenge, according to the Democracy Project's summary of that report.

These are legal opinions, not court findings. But a code that may not survive a challenge gives farmers no certainty either.

What should happen next

Labour, the Greens and TOP should commit to revisiting the dropped standards through a clean, transparent process. That means restoring minimum rules on intensive winter grazing and shelter, consulting properly, and making sure no decision-maker has an industry conflict. It would protect animals, and it would protect the reputation that every dairy exporter relies on.

The other side

The outgoing government and farming groups argue the code is practical and workable. Grigg said "it's vital we maintain the confidence of New Zealanders and our overseas markets", and said the industry regards a higher body condition score as good practice. DairyNZ described it as the first major update in more than a decade, and Federated Farmers welcomed the changes, RNZ reported. The advisory committee chair said some proposals were scaled back because they did not meet the legal criteria in the Animal Welfare Act. Many farmers already invest heavily in good welfare and worry about costs piling up in a tough season.

Those concerns are real. But good farmers are already meeting higher standards on shelter and winter grazing. Writing those standards into the rules would reward them and bring everyone up to their level.

Sources: New Zealand Government press release (Hon Nicola Grigg) via Scoop, 23 September 2026; RNZ (Monique Steele), 30 September 2026, as published by the Otago Daily Times and Farmers Weekly; B2B News, 12 November 2026; The Democracy Project (Bryce Edwards), News Briefing, 12 November 2026, summarising Newsroom.

Photo: public-domain photograph via Wikimedia Commons (public domain / CC0), selected by Downunder Voices.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/dairy-welfare-code-winter-grazing-shelter-2026',
    author: 'Downunder Voices Opinion',
  },
  {
    slug: 'nz-special-votes-case-for-progressive-government-2026',
    publishedAt: '2026-11-11T21:20:00.000Z',
    category: 'editorial-view',
    title: 'Opinion: Every special vote counts, and the case for a Labour-led government has never been stronger',
    summary: 'The preliminary count gives the National-led coalition a one-seat majority, with about 14 per cent of votes still to be counted. A government built around Labour, the Greens and The Opportunity Party would answer the questions voters actually asked.',
    body: `New Zealand is waiting. Five days after polling day, nobody can say for certain who will govern the country, and that uncertainty is itself a verdict. A government that had delivered on its promises would not be clinging to a one-seat margin. This column argues that when the final count lands, the better result for working New Zealanders is a government led by Labour, with the Greens and The Opportunity Party (TOP) at the table.

Where the count stands

The facts first. According to Al Jazeera's report of the Electoral Commission's preliminary results, published on 7 November, the National-led coalition of National, ACT and New Zealand First holds 67 of a projected 131 seats. That is one more than the 66 needed to govern. National and Labour each won just under 30 per cent of the party vote.

That majority is not final. About 14 per cent of all votes are special votes, still to be counted. These include ballots cast overseas and votes cast outside a voter's home electorate. Al Jazeera notes that special votes have historically favoured the left. The final result is due on 27 November, and until then the coalition stays on as a caretaker government.

The Electoral Commission also said TOP will clear the 5 per cent threshold and enter Parliament. If the coalition loses even one seat on the specials, the arithmetic changes completely, and TOP could become the party that decides who governs.

Christopher Luxon summed it up on election night: "But right now, it is too close to call." Chris Hipkins did not claim victory either, telling supporters: "New Zealand has spoken." He added that it may take a little longer to understand exactly what voters said.

A vote about the cost of living

Whatever the final seat count, the message from voters is hard to miss. In an analysis for the ABC on 10 November, chief business correspondent Ian Verrender argued that soaring prices pushed voters to shake up the status quo in New Zealand, as they did in the United States midterms. He noted that several high-ranking ministers lost their places.

The numbers behind that anger are stark. Stats NZ figures reported by RNZ and the Otago Daily Times on 3 November show unemployment at 5.7 per cent in the September quarter, the highest in 11 years, with 174,000 people out of work. Take-home pay rose 3.3 per cent over the year while inflation ran at 3.7 per cent. In plain terms, many workers went backwards.

Verrender also pointed out that about 120,000 New Zealanders moved to Australia in the three years to mid-2026. When young workers and families leave in those numbers, it is not a sign that the government's growth plan is working.

National was elected three years ago promising to tame inflation and get the economy moving. Inflation is still well above the Reserve Bank's target, growth remains weak, and the dole queue is longer. After three years in charge, the government owns these results.

Why Labour should lead

Labour went into this campaign promising cheaper healthcare and cheaper transport, Al Jazeera reported. Those are not abstract ideas. They are the bills that come out of household budgets every week: the GP visit that gets put off, the bus fare or petrol that eats into a wage that is not keeping up.

Labour's record on wages, the minimum wage and public health investment gives it the credibility to lead a government focused on the household squeeze. It is also the only party with the size and depth to hold a centre-left government together through a full term.

What the Greens bring

The Greens have spent years making the case that climate action and fair incomes belong together. They have long argued that a fairer tax system, where the wealthiest pay a reasonable share, can fund better income support and public services. In a Parliament where the cost of living dominated the campaign, that argument deserves a seat at the cabinet table, not just the cross benches.

A government that includes the Greens would also bring stronger voices on housing quality, public transport and the health of rivers and coastlines. Those are long-term investments that every New Zealander benefits from.

Why TOP matters

The Opportunity Party's arrival in Parliament is good news for anyone who wants evidence-based policy. TOP has long pushed for a tax system that leans less on wages and more on land and unearned property gains. Whatever one thinks of the detail, that is a serious answer to the housing affordability problem that has priced a generation out of home ownership.

Luxon has repeatedly ruled out working with TOP, Al Jazeera reported, although National campaign chair Simeon Brown told TVNZ he was not ruling out talks. That shift matters. If National is already rethinking its red lines, TOP has every reason to test which partner would give its ideas a real hearing. A Labour-led arrangement is the more natural fit.

The government's case

To be fair to the other side: National is once again the largest party, and on the preliminary count its coalition has a majority. Brown told TVNZ the party was in a strong position and confident of forming a government with its partners. National campaigned on returning the budget to surplus through spending discipline while expanding the national pension scheme, and its supporters argue that steady fiscal management is what an economy coming out of recession needs. ACT and New Zealand First also won seats and have a legitimate claim to be part of any coalition the numbers allow.

Patience, then a change

Former minister Peter Dunne, who served under both National and Labour, told Al Jazeera: "We could face weeks of interparty negotiations to form a government." He noted that Parliament has to sit by early January, raising the prospect of going into Christmas without a clear government.

That is uncomfortable, but it is how MMP is meant to work. Every special vote must be counted, every party must be heard, and the government that emerges should reflect the full result, not the election-night snapshot.

If the specials shift even one seat, Labour, the Greens and TOP should be ready with a clear, costed plan for the first hundred days: lower health costs, help with transport, a serious jobs plan for the regions with the highest unemployment, and a fair way to pay for it. New Zealanders voted for change on prices and jobs. They deserve a government that will deliver it.

Sources: Al Jazeera, 7 November 2026; ABC News (Ian Verrender analysis), 10 November 2026; Otago Daily Times / RNZ, 3 November 2026; interest.co.nz, 4 November 2026.

Photo: Bowen House, the Beehive and Parliament House, Wellington, by Midnighttonight via Wikimedia Commons (CC BY-SA 3.0).`,
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Bowen_House_Beehive_Parliament.JPG?width=1280',
    author: 'Downunder Voices Opinion',
  },
  {
    slug: 'nz-unemployment-11-year-high-workers-left-behind-2026',
    publishedAt: '2026-11-11T21:10:00.000Z',
    category: 'editorial-view',
    title: 'Opinion: 174,000 people out of work is a choice, and the next government must make a different one',
    summary: 'Unemployment has reached 5.7 per cent, its highest level in 11 years, and wages are falling behind prices. A jobs-first plan from Labour, the Greens and TOP would put workers ahead of austerity.',
    body: `The last labour market figures before the election were the worst in more than a decade. They should shape every conversation in the coalition talks now under way.

What the figures show

Stats NZ data, reported by RNZ and the Otago Daily Times on 3 November and by interest.co.nz on 4 November, put the unemployment rate at 5.7 per cent in the September quarter, up from 5.6 per cent. According to interest.co.nz, the last time it was that high was in 2015. The number of people out of work rose to 174,000, which is 14,000 more than a year earlier.

Behind the headline figure the picture is worse. Long-term unemployment, meaning people out of work for more than a year, now makes up about 21.5 per cent of the total, the highest share since 1994, the ODT reported. The underutilisation rate, which counts people who want more work as well as the jobless, was 13.8 per cent, covering about 438,000 people, according to interest.co.nz. The share of young people aged 15 to 24 not in work, education or training rose to 14.1 per cent.

The pain is not shared evenly. Northland's unemployment rate was 8.3 per cent, and Auckland, Waikato and Manawatū-Whanganui were all above 6 per cent, the ODT reported. Underutilisation among Māori was 22.3 per cent and among Pacific peoples 21.2 per cent, according to interest.co.nz.

The jobs that are being created are less secure. Stats NZ's Abby Johnston said: "Casual and fixed term roles increased over the year." interest.co.nz reported that casual employees rose by almost a fifth over the year, while full-time employment fell over the quarter.

Wages going backwards

Meanwhile, pay is not keeping up. Broad wage growth slowed to 2.1 per cent, near a five-year low, and take-home pay rose 3.3 per cent against inflation of 3.7 per cent, the ODT reported. For many households, that means another year of working just as hard for less.

Renters are being squeezed from the other side. Trade Me figures reported by B2B News on 11 November show the national median rent up 2.5 per cent to $625 a week, with Auckland at $660. The same report notes that full interest deductibility for landlords returned in April 2026, a tax break that went to property investors while people looking for work were left to cope with rising rents.

A different choice

None of this was inevitable. A government that put spending restraint first and restored a tax break for landlords made choices that put pressure on the people with the least room to absorb it.

Labour, the Greens and The Opportunity Party offer a different direction. Labour campaigned on making healthcare and transport cheaper, which would ease the cost of getting to work and staying well enough to work. The Greens have long championed public investment in warm homes, public transport and clean energy, all of which create jobs in the regions that need them most. TOP has argued for a tax system that rewards work over property speculation. Together, they could build a jobs plan that targets Northland, the regions and young people first.

That plan should include keeping apprenticeships and trades training funded, bringing forward shovel-ready infrastructure and housing, and making sure the welfare system helps people back into decent work rather than simply pushing them off the books.

The government's case

The government and its supporters argue that the job market is a lagging cost of bringing inflation down. The ODT reported that the Reserve Bank has said subdued wage growth is needed to reduce inflation pressures, and there are still 19,000 more people in work than a year ago. National has campaigned on spending discipline and a return to surplus, arguing that stable public finances will support growth over time.

But ordinary families cannot pay the rent with a promise about the long run. With unemployment at an 11-year high, the next government's first test is simple: does it put workers first? Labour, the Greens and TOP are ready to say yes.

Sources: Otago Daily Times / RNZ, 3 November 2026; interest.co.nz, 4 November 2026; OneRoof, 9 November 2026; B2B News, 11 November 2026.

Photo: Auckland Town Hall, by ChewyPineapple via Wikimedia Commons (CC BY-SA 3.0 NZ).`,
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Aucklandtownhall.jpg?width=1280',
    author: 'Downunder Voices Opinion',
  },
  {
    slug: 'australia-record-home-loan-slump-first-buyers-renters-2026',
    publishedAt: '2026-11-11T21:00:00.000Z',
    category: 'editorial-view',
    title: 'Opinion: A record slump in investor lending is a chance to put first home buyers and renters first',
    summary: 'New home lending has suffered its biggest quarterly fall on record, led by investors. Australia should use this moment to tilt the housing market back towards people who want a home to live in.',
    body: `Australia's housing market has just recorded something it has never seen before. According to Australian Bureau of Statistics figures reported by the ABC on 11 November, the value of new home loan commitments fell 15.5 per cent in the September quarter. That is the largest quarterly fall since the series began in 2002, deeper than the falls during the global financial crisis and the start of the pandemic.

The detail matters. Investor lending fell a record 32.3 per cent over the quarter, while owner-occupier lending fell 5.3 per cent and first home buyer lending fell 8 per cent, the ABC reported. In other words, investors pulled back far harder than families buying a place to live.

Why investors are retreating

Higher interest rates are part of the story. The Reserve Bank has lifted the cash rate five times this year, the ABC reported. But tax changes in the federal budget also appear to be playing a role. J.P. Morgan economist Tom Ryan told the ABC that "investor lending has declined much more sharply" than owner-occupier lending, and said the budget tax changes had likely made the fall worse. The ABS's Mish Tan said investor activity was being influenced by more than borrowing costs.

For years, tax settings tilted the field towards people buying their second, third or tenth property. If that tilt is now being corrected, it is a reform worth defending, not reversing at the first sign of a softer market.

The squeeze on families is real

None of this means ordinary buyers are having an easy time. Canstar estimates that a person on the average full-time wage of $108,650 has lost more than $58,000 in borrowing power after the latest rate rise, and a couple on average wages close to $117,000, the ABC reported. Cotality data shows national house prices have fallen for seven months in a row.

Outside the property market, the cost of living keeps biting. An ABC Story Lab feature on 9 November followed seven households through their weekly shop and found families cutting back on fresh food, meat and treats. Foodbank reported that 100,000 more households experienced food insecurity in the past year, with high living costs the top reason given.

What a fair housing policy looks like

Falling investor demand creates an opening. With fewer investors competing at auctions, first home buyers have a better chance of getting a foot in the door, as long as they can still borrow. Governments should use this moment to back them: more social and affordable housing, shared-equity schemes that lower the deposit barrier, and strong support for people building homes rather than speculating on them.

Renters must not be forgotten. If some investors sell, the homes do not disappear; many will be bought by owner-occupiers who were renting before. But states and the Commonwealth should make sure renters have fair protections on rent rises and evictions while the market adjusts.

PRD chief economist Diaswati Mardiasmo noted that units are typically 25 to 35 per cent cheaper than houses, and told the ABC: "Less debt means a smaller mortgage and more manageable repayments." Better planning rules that allow more good-quality units and townhouses near transport would give more families that choice.

The other side

Those who favour higher rates argue that they are needed because inflation is still too high, and the RBA has said inflation is not yet under control, the ABC reported. Some economists warn of a sharper fall: AMP's Shane Oliver told the ABC that "houses overall are far more vulnerable to a fall in prices" because they look more overvalued than units.

Those concerns deserve a hearing. But a housing market that works for people who want a home to live in, rather than for those treating homes as a tax-advantaged investment, is a goal worth holding on to through a tough patch.

Sources: ABC News business live blog, 11 November 2026; ABC News (Hanan Dervisevic), 11 November 2026; ABC News Story Lab, 9 November 2026.

Image: Downunder Voices editorial illustration.`,
    imageUrl: 'https://www.downundervoices.com/api/editorial-image/australia-record-home-loan-slump-first-buyers-renters-2026?v=2',
    author: 'Downunder Voices Opinion',
  },
]
