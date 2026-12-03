export type AuthorLink = { label: string; href: string; icon: "instagram" | "linkedin" };

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  authorBio?: string;
  links?: AuthorLink[]; // author's socials, shown in the "About the author" box
  publishedAt: string; // ISO date
  readTime: string;
  body: string[]; // one entry per paragraph (or stanza, for poems — lines separated by "\n"); start an entry with "## " for a section heading
  references?: string[]; // shown as a numbered list at the end of the article
  featured?: boolean; // pins the post to the /blog cover card regardless of date
  highlight?: boolean; // pins the post to the small card beside the cover (otherwise it goes in the archive)
};

export const blogPosts: BlogPost[] = [
  {
    slug: "from-dust-to-dignity",
    title: "From Dust to Dignity: How Land Restoration is Transforming Health and Resilience in Northern Nigeria",
    excerpt:
      "This article brings to light how environmental degradation in dryland communities is not just an ecological crisis but a lived public health challenge affecting livelihoods, nutrition and dignity. Drawing from community-led restoration efforts in Northern Nigeria, it offers grounded, scalable insights on how restoring ecosystems can directly improve health outcomes and build climate resilience.",
    category: "Article",
    author: "Ibrahim Inusa",
    authorBio:
      "Ibrahim Inusa is a climate and environmental activist and Founder of Nature Conservation Advocates for Climate Initiative (NCACI). His work focuses on land restoration, community resilience and addressing the intersection of climate change, livelihoods and public health in Northern Nigeria. He leads grassroots initiatives that empower vulnerable communities with practical solutions for environmental sustainability and economic independence. Ibrahim is passionate about advancing locally driven climate solutions and amplifying African voices in global climate and health conversations.",
    publishedAt: "2026-12-03",
    readTime: "4 min read",
    featured: true,
    body: [
      "## Abstract",
      "Across Northern Nigeria’s dryland communities, environmental degradation is no longer just an ecological concern—it is a growing public health crisis. Desertification, soil infertility and prolonged droughts are undermining food systems, reducing household incomes and exposing vulnerable populations to malnutrition, respiratory illnesses and water-related diseases. These interconnected challenges highlight the urgent need to rethink climate response through a health-centered lens.",
      "This article draws on emerging community-led restoration efforts in Machina, Yobe State, to illustrate how restoring degraded landscapes can directly improve human well-being. As vegetation disappears and arable land shrinks, families face declining crop yields, increased dust exposure and reduced access to clean water. These conditions disproportionately affect children and women, deepening health inequalities in already fragile settings.",
      "However, local restoration initiatives focused on land rehabilitation, sustainable land management and community engagement are beginning to reverse this trend. By restoring soil fertility, improving vegetation cover and promoting climate-resilient livelihoods, these efforts contribute not only to environmental recovery but also to improved nutrition, reduced disease risk and stronger community resilience.",
      "The article argues that integrating land restoration into climate and health strategies is essential for building sustainable futures in dryland regions. It calls for policymakers, development actors and health practitioners to recognize community-driven restoration as a critical pathway for addressing the dual crises of environmental degradation and public health in Africa.",
      "## Introduction: When the Land Fails, Health Follows",
      "In the drylands of Northern Nigeria, the signs of environmental decline are visible in the cracked earth, thinning vegetation and advancing desert margins. But beyond these physical changes lies a quieter crisis - one that affects human health, dignity and survival.",
      "For many rural communities, land is life. When land degrades, the consequences ripple through daily living, affecting food, income and stability.",
      "## The Climate–Health Connection in Dryland Communities",
      "Environmental degradation in dryland regions is deeply intertwined with health outcomes. Declining soil fertility reduces nutrition, while dust exposure contributes to respiratory issues and water scarcity increases disease risk.",
      "## A Community at the Frontlines: Machina",
      "Machina reflects broader dryland struggles, but also resilience. Community-led restoration efforts are emerging to rebuild degraded land through soil restoration, vegetation recovery and sustainable practices.",
      "## Restoration as a Health Intervention",
      "Restoring land improves food systems, air quality and water retention. These changes directly reduce malnutrition and disease risk, making restoration a preventive health strategy.",
      "## Building Resilience Through Local Action",
      "Community-driven restoration strengthens long-term resilience by equipping people with skills, creating livelihoods, and engaging youth as agents of change.",
      "## Policy Implications",
      "Climate and health systems must be integrated. Land restoration should be recognized as a core public health and development strategy.",
      "## Conclusion",
      "Dryland communities face severe challenges but also offer lessons in resilience. Restoration connects environmental recovery with human well-being and offers scalable solutions for Africa’s climate-health future.",
    ],
    references: [
      "IPCC. (2022). Climate Change 2022: Impacts, Adaptation and Vulnerability.",
      "World Health Organization. (2023). Climate change and health.",
      "UNEP. (2022). Spreading like Wildfire: The Rising Threat of Extraordinary Landscape Fires.",
      "FAO. (2021). The State of the World’s Land and Water Resources for Food and Agriculture.",
    ],
  },
  {
    slug: "our-messed-mentality-towards-the-environment",
    title: "Our Messed Mentality Towards the Environment",
    excerpt:
      "This story is a critical wake-up call because it exposes how a “not my job” mentality toward plastic waste fuels a $1.5 trillion global health burden, directly linking individual apathy to national crises like flooding and disease. By framing environmental neglect through the One Health lens, it proves that a single discarded bottle is a trigger for a toxic cycle that contaminates our food chain and destabilizes the very ecosystems that sustain human life.",
    links: [
      // TODO: swap for her LinkedIn profile URL once we have it — this is a name search for now.
      { label: "LinkedIn", href: "https://www.linkedin.com/search/results/people/?keywords=Precious%20Kosomolate", icon: "linkedin" },
      { label: "Instagram", href: "https://www.instagram.com/theglobalcosmolate", icon: "instagram" },
    ],
    category: "Article",
    author: "Precious Kosomolate",
    authorBio:
      "Precious Kosomolate, popularly known as \"The Global Cosmolate,\" is a visionary Nigerian science communicator and first-class graduate of Adekunle Ajasin University who operates at the vital intersection of environmental health and creative advocacy. Driven by a deep interest in molecular biology and the One Health framework, she uses her platform, The One Health Diaries, to creatively demystify the links between human, animal, and planetary health. Through Project Typhoid Free Nigeria, Precious merges physical activism, such as community cleanups, with strategic health education on sanitation and hand hygiene to tackle waterborne diseases influenced by climate change. As a STEM mentor and environmentalist, she inspires a new generation to view scientific innovation as a creative tool for ecological resilience, proving that protecting our shared environment is the most effective way to ensure a healthy and sustainable future for all.",
    publishedAt: "2026-11-30",
    readTime: "5 min read",
    body: [
      "I almost removed someone’s nine-month head, and you want to know what happened. Sit up.",
      "During one of my happy, jolly plogging sessions with my Plogging community (plogging simply means jogging while picking up trash), I picked up dirt from an area and placed it in our trash bag. Only for one man, in a petty boy’s act, to throw a plastic bottle on the floor I had just cleaned. Eii, my head wan blow. I wasn’t angry simply because he saw me as a “jobless fellow picking up trash,” I was angry because how could a grown man behave that foolishly?",
      "First, he didn’t even have the manners to put that PET (Polyethene Terephthalate) bottle, the simple Coke bottle, into the waste bin right beside him, even after listening to us talk about using the waste bins properly. Second, that he was completely disconnected from responsibility and human decency. I challenged him, I almost fought him, he triggered me.",
      "I asked if he was fine. And the next thing he said shocked me. He asked if I was a cleaner and said I shouldn’t complain about the fact that he threw his bottle on the ground. Then he proceeds to say, “Oh, you’re not a cleaner, who sent you to work? Or are you from Lagos? Na Lagos people dey take this thing seriously.” I was so pissed, and I wanted to school him, but I didn’t even have the energy to let someone whose mentality is messed up spoil my day.",
      "That’s where the problem lies. Our mentality towards our environment is messed up. A regular Nigerian drinks water and throws the sachet on the ground. They buy sweets and biscuits and still toss wrappers wherever. They drink Coke and throw the bottle on the ground. The most annoying ones are those who dispose of waste directly into drains or water bodies. Ahh, “see man wey God don give dominion over the earth, the God on earth, we con dey do like this?”",
      "I have engaged people about this issue, and too many believe someone is clearing up after them. That “it’s not my job” mentality is dangerous, not because it lets someone else pick up the rubbish, but because it tells the world you don’t care about the very foundation of our health, our economy, and our future.",
      "Let me explain this clearly with something called One Health. One Health is a real global concept recognised by the World Health Organization, and it simply says that the health of people, animals, and the environment is closely linked and interdependent. When one part suffers, the others suffer too.",
      "Imagine a bottle thrown into a drain during the rain. That bottle clogs the gutter, water backs up, flooding homes and streets. Floodwater becomes a breeding ground for mosquitoes and water-borne diseases like malaria and cholera. According to a report from LAWMA, in Lagos alone, an average of 870,000 tonnes of plastic waste is generated every year by over 20 million residents, and much of it ends up clogging waterways and drains.",
      "Now imagine that same waste in a water body. Fish and aquatic animals get entangled or ingest plastics. These plastics break down into microplastics that move up the food chain. When humans eat the fish, we end up consuming those tiny plastic particles and the toxic chemicals attached to them. Plastics contain thousands of chemicals, many of which are linked to hormone disruption, cancer and other diseases. The Lancet highlights that, globally, plastic pollution is now such a serious health issue that a major health review described it as a $1.5 trillion annual health burden, affecting people from infancy to old age.",
      "This is why Nigeria’s poor waste behaviour isn’t a small thing; it’s a national health crisis. Nigeria contributes an estimated 2.5 million tonnes of plastic waste annually, and shockingly, about 88 per cent of that is not properly recycled. That means the streets we walk on, the drains we avoid, the water bodies we dump into, and the soil around our homes are all becoming parts of a toxic cycle affecting humans, animals and the environment at the same time.",
      "When people say, “someone else will clear up,” they ignore that this mentality disrupts our shared health system. Diseases, whether they come from mosquitoes breeding in stagnant water, contaminated fish on our plates, or polluted air from burning plastics, don’t ask whether you are a cleaner or a boss before they manifest.",
      "You might think plastic waste doesn’t feed us, but have you forgotten that the same environment keeps us sane and alive? The trees around us filter out CO₂ and provide oxygen, slow erosion, and help cool our surroundings. Clean water supports life, sustains our organs, and reduces the risk of disease. Every piece of plastic on the ground poses a greater threat to health than most people realise.",
      "This is real. This is One Health. And this is exactly why changing how we think about waste isn’t about being jobless or serious people. It’s about saving lives, protecting the future and respecting the very earth that sustains us.",
    ],
  },
  {
    slug: "the-invisible-fire",
    title: "The Invisible Fire",
    excerpt:
      "A poem for COP31 in Antalya on the climate threat we cannot see, and a call to bring it into the light with open data and decisive action.",
    category: "Poem",
    author: "George Wushi Deborah",
    publishedAt: "2026-10-27",
    readTime: "2 min read",
    highlight: true,
    body: [
      "An invisible fire that we cannot see,\nCreeps through the rafters of sky and of sea.\nIt holds not the flicker, the smoke, or the glare,\nBut a silent, sharp hunger that lingers in air.\nWe talk of the carbon, the black clouds of coal,\nWhile this ghost in the shadows consumes the whole.",
      "The pipelines are leaking, the meadows are deep,\nWith promises broken while the policy sleeps.\nThe venting of riches, of fuel turned to waste,\nA poison we're breathing with sickening haste.\nIt's a thief in the system, a hole in the plan,\nSlipping right through the tight grip of man.",
      "Yet here in the halls where the future is cast,\nWe stand at the threshold, the end of the past.\nFor if we would silence this heat in the night,\nWe must drag the invisible into the light.\nNot with more pledges, or ink on a page,\nBut with clear, open data to anchor the age.",
      "The cure is within us, a choice we can take,\nTo patch up the systems for our children's sake.\nTo capture the vapor, to seal up the vent,\nAnd reclaim the power we've recklessly spent.\nIt is low-hanging fruit on a tree growing dry,\nThe fastest way back to a cooler blue sky.",
      "So here in Antalya, the place where we turn,\nTo quench the cold embers that quietly burn.\nNo longer unseen, let the mandate be clear:\nTo face the invisible, to conquer the fear.\nFor the fire we cannot see, we can surely contain,\nIf we act for the earth, and the life that remains.",
    ],
  },
  {
    slug: "david-in-the-age-of-goliath",
    title: "David in the Age of Goliath: Africa’s Fight Against Climate Change",
    excerpt:
      "This piece explores the historical influences of the climate crisis in Africa. It challenges one to see the continent not as a victim, but as a powerful, necessary voice in the global climate movement.",
    category: "Article",
    author: "Dr Bridget Pemphero Useni",
    authorBio:
      "Dr Bridget Pemphero Useni is a 26-year-old Intern Medical Officer passionate about the intersection of health, community, and climate. She balances her clinical work with a deep love for reading and writing, especially reflective pieces and social commentary. Her interests span climate change and health, as well as sexual and reproductive health—areas she hopes to influence through both medicine and storytelling. When she’s not in the hospital or writing, she enjoys staying active, often exploring the outdoors through walking and hiking.",
    publishedAt: "2026-10-23",
    readTime: "4 min read",
    body: [
      "Being a small NGO battling climate change can often feel like stepping into the shoes of David facing Goliath. The systems we challenge are enormous—global corporations, entrenched interests, centuries-old power structures. Yet what drives us is not size, but conviction. We are a passionate group of people who believe deeply in our cause, and we understand that this fight is not optional. Climate change is real, it is present, and it is reshaping life across the continent we call home.",
      "Despite what Big Oil and its defenders claim, Africa is among the most affected regions in the world. Rising temperatures, erratic rains, failed harvests, floods, cyclones—our landscapes feel the pressure long before the boardrooms of the polluters do. And the irony remains painful: we contribute the least to the global carbon footprint, yet we pay the highest price.",
      "This injustice is not disconnected from history. Colonialism disrupted indigenous relationships with the land. The white man persuaded African communities to abandon time-tested farming systems and adopt methods that suited foreign economies, not African ecologies. Seeds were replaced with imported varieties, cultivation methods with techniques that eroded soil health, depleted water sources, and pushed monolithic agriculture where biodiversity once thrived. What was introduced as “modernity” was, in fact, a slow unravelling of ecological wisdom.",
      "The same pattern followed with transport. We inherited cars reliant on imported fuel, machines that fill our cities and villages with fumes. Today our children cough from sunrise to sunset—victims of an air poisoning they did not create. And when these illnesses emerge, Big Pharma arrives with treatments for diseases that our ancestral lifestyles had never nurtured. The cycle repeats: dependence, vulnerability, profit.",
      "Africa, oh Africa—this struggle is not new. And while it is easy to view climate change as the responsibility of the wealthy, the truth is that we must stand at the forefront of this fight. We have done it before. We fought colonialism with bravery and unity, with the belief that our future was worth claiming. Today, environmental degradation is another form of colonization—one that targets our economies, our aspirations, and our right to sustainable development.",
      "Big Oil thrives when Africa fails to diversify. Its influence shapes policies, stifles renewable transitions, and keeps nations trapped in cycles of extraction rather than innovation. This is not an accident; it is a strategy. And resisting it is not merely an environmental duty—it is an act of economic liberation.",
      "The fight against climate change must therefore be waged at every level of African society. From Lagos to Addis Ababa, from Cape Town to Alexandria, we must raise our voices. Our governments must be reminded that environmental policy is not an optional add-on; it is the backbone of our survival. Policymakers must be confronted with truth and urgency. Communities must be educated, mobilized, and empowered to act.",
      "Courage, in this context, means pointing fingers where they need to be pointed. It means demanding accountability from those who profit from destruction. It means refusing to let the future of this continent be shaped by forces that care only for revenue, never for lives.",
      "In the face of a Goliath-sized crisis, Africa does not have the luxury of silence. We must fight—boldly, collectively, and unapologetically—because our survival depends on it.",
    ],
  },
];

export type UpcomingPost = {
  title: string;
  author: string;
  authorBio: string;
  shortBio?: string; // shown instead of authorBio on mobile
  links: AuthorLink[];
};

// Shown in the "Coming soon" tile on /blog until the piece is published.
export const upcomingPosts: UpcomingPost[] = [];

export function getPost(slug: string) {
  return blogPosts.find((p) => p.slug === slug);
}

export function formatPostDate(iso: string) {
  return new Date(iso + "T00:00:00Z").toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
