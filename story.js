// STORY DATA
// Every scene has an id. "lines" play one at a time. After the last line the game
// goes to "next", or shows "choices". Effects change hidden stats (money, status, network, safety).
// Kinds: "scene" (default), "interlude" (time skip), "reveal" (What really happens card),
// "ending", "continued" (end of what's written so far).

window.GAME = {
  title: "The Promised Land",
  subtitle: "Three people. One promise of a job in America. Choose who you will be.",

  countries: [
    { id: "greece", name: "Greece", route: "Flies in on a work visa" },
    { id: "guatemala", name: "Guatemala", route: "Crosses by land" },
    { id: "colombia", name: "Colombia", route: "Flies in on an artist visa" }
  ],

  characters: [
    { id: "gianni", country: "greece", name: "Gianni Raptis", age: 24, job: "Fisherman", figure: "cap",
      start: "g_home1", stats: { money: 4000, status: "none", network: 1, safety: 1 } },
    { id: "lucia", country: "guatemala", name: "Lucía Coc", age: 29, job: "Coffee picker", figure: "hair",
      start: "l_home1", stats: { money: 600, status: "none", network: 1, safety: 1 } },
    { id: "camilo", country: "colombia", name: "Camilo Ortega", age: 31, job: "Accordionist", figure: "plain",
      start: "c_home1", stats: { money: 1500, status: "none", network: 1, safety: 1 } },
  ],

  scenes: {
    // ---------- GIANNI RAPTIS ----------
    g_home1: { act: "Act 1", actName: "Home", place: "A fishing harbor on the Aegean Sea, Greece", bg: "harbor", music: "home",
      portrait: { figure: "cap", label: "Gianni" },
      lines: [
        { who: "", text: "Gianni Raptis is 24. He has fished these waters since he was a boy, first on his father's boat, now on his own." },
        { who: "", text: "This year, armed smugglers started running fast boats through his fishing grounds at night. They cut his nets. Last month, one of them fired a shot over his bow." },
        { who: "", text: "His catch is down by half. The payments on the boat are not." }
      ], next: "g_home2" },

    g_home2: { act: "Act 1", actName: "Home", place: "Gianni's kitchen, that night", bg: "room", music: "home",
      portrait: { figure: "cap", label: "Gianni" },
      lines: [
        { who: "Gianni", text: "“My family has a friend on the east coast of Florida. He says there is work there for a man who knows boats. If I can get there, he will help me find a job.”" },
        { who: "", text: "It took him three years, but Gianni has saved about $4,000 for the visa application." }
      ], next: "g_sponsor" },

    g_sponsor: { act: "Act 2", actName: "The decision to leave", place: "Gianni's kitchen", bg: "room", music: "leaving",
      portrait: { figure: "cap", label: "Gianni" },
      lines: [
        { who: "", text: "To work in the U.S., Gianni needs an H-2B visa, a visa for seasonal work. Before he can even apply, an American employer has to agree to sponsor him." },
        { who: "", text: "He starts posting in online groups, asking if any business in Florida needs a worker who knows boats." }
      ], next: "g_fb1" },

    g_fb1: { act: "Act 2", actName: "The decision to leave", place: "A message on Facebook", bg: "screen", music: "tension",
      portrait: { figure: "unknown", label: "Man on Facebook" },
      lines: [
        { who: "", text: "A week later, a man answers one of his posts." },
        { who: "Man on Facebook", text: "“I own a bait and tackle shop and a jet ski rental on Daytona Beach. Busy season is coming and I need a guy who knows boats. I can sponsor you. I just need $4,000 to cover the visa paperwork.”" },
        { who: "", text: "Gianni searches for the business. No website. No reviews. No map listing. Nothing." }
      ], next: "g_fb2" },

    g_fb2: { act: "Act 2", actName: "The decision to leave", place: "A message on Facebook", bg: "screen", music: "tension",
      portrait: { figure: "unknown", label: "Man on Facebook" },
      lines: [
        { who: "Man on Facebook", text: "“Ha, I'm no good with computers. Everybody on the beach knows me. Matter of fact, I know your family's friend. Good man. He'll tell you I'm legit.”" },
        { who: "Man on Facebook", text: "“But I need the money by Friday. I've got other guys asking about this job.”" }
      ],
      choices: [
        { label: "Pay the man", sub: "He knows the family friend. This could be your chance.",
          log: "Paid a sponsor found on Facebook", effects: { money: -4000 }, next: "g_paid" },
        { label: "Keep looking", sub: "Something feels off, but every month of searching eats your savings.",
          log: "Refused to pay and kept searching", next: "g_wait" }
      ] },

    // Path A: pays the scammer
    g_paid: { act: "Act 2", actName: "The decision to leave", place: "Gianni's kitchen", bg: "room", music: "tension",
      portrait: { figure: "cap", label: "Gianni" },
      lines: [
        { who: "", text: "Gianni sends the $4,000. The man thanks him and promises the paperwork within two weeks." },
        { who: "", text: "Two weeks pass. Then three. The man's account disappears, and his number stops working." },
        { who: "", text: "When Gianni finally calls the family friend in Florida, the friend has never heard of him." }
      ], next: "g_reveal_scam" },

    g_reveal_scam: { kind: "reveal", music: "reveal", tag: "Fake sponsor",
      headline: "You paid. The man disappeared, and three years of savings went with him.",
      cards: [
        { title: "The red flags", text: "A sponsor who asks the worker to pay, sets a deadline, and has no trace of a business online." },
        { title: "The rule", text: "H-2B employers may not charge workers for sponsorship or recruitment. Real H-2B jobs are posted publicly by the U.S. Department of Labor." },
        { title: "It really happens", text: "Immigration scam reports to the FTC roughly doubled in 2025, to nearly 2,000. At least $94.4 million was reported stolen over five years." }
      ],
      chips: [ { text: "Savings: $0", bad: true }, { text: "Still in Greece" } ],
      source: "Sources: U.S. Department of Labor H-2B rules; ProPublica (2026) analysis of FTC complaints.",
      next: "g_giveup" },

    g_giveup: { kind: "interlude", music: "death", heading: "Six months later",
      lines: [
        { who: "", text: "With no savings left, Gianni gives up on America. He goes back to the only work he knows, fishing the same waters." },
        { who: "", text: "One night, a smugglers' boat comes alongside his in the dark. Gianni Raptis does not come home." }
      ], next: "g_end_death" },

    g_end_death: { kind: "ending", music: "death", type: "Death", title: "Lost at sea",
      text: "Gianni never left Greece. The scam did not kill him, but it took the one way out he had saved three years for. For people trying to escape danger, losing money to fraud can mean losing the chance to leave at all." },

    // Path B: keeps looking
    g_wait: { kind: "interlude", music: "leaving", heading: "Four months later",
      effects: { setMoney: 2000 },
      lines: [
        { who: "", text: "Gianni keeps searching. Rent, fuel and food eat through his savings while the boat sits idle more often than not." },
        { who: "", text: "By spring, he has about $2,000 left." }
      ], next: "g_legit" },

    g_legit: { act: "Act 2", actName: "The decision to leave", place: "The harbor, early spring", bg: "harbor", music: "hopeful",
      portrait: { figure: "captain", label: "Charter captain" },
      lines: [
        { who: "", text: "Then a reply comes from a fishing charter in Key West, Florida. The captain needs a deckhand for the season." },
        { who: "Charter captain", text: "“We file the paperwork and we pay the fees. Our job will be posted with the Department of Labor. Look it up before you sign anything.”" },
        { who: "", text: "Gianni looks. The job is listed. The charter has a website, reviews and a dock address. The contract arrives in writing, and nobody asks him for money." }
      ],
      effects: { status: "sponsored", network: 1 },
      next: "g_reveal_legit" },

    g_reveal_legit: { kind: "reveal", music: "hopeful", tag: "Verified employer", good: true,
      headline: "This one is real. Gianni has a sponsor, and his H-2B petition is moving.",
      cards: [
        { title: "What made it real", text: "A job posted by the Department of Labor, a written contract, and no fee charged to the worker." },
        { title: "The catch", text: "An H-2B visa is tied to the employer that sponsors it. If this job goes bad, switching means finding a new employer willing to file a new petition for him." },
        { title: "The cost of waiting", text: "Four months of searching cost him about $2,000, half his savings, before he has earned a single dollar in America." }
      ],
      chips: [ { text: "Savings: about $2,000" }, { text: "Sponsor: verified", good: true } ],
      source: "Sources: U.S. Department of Labor H-2B rules; Polaris (2022) on employer-tied visas.",
      next: "g_journey" },

    // ---------- GIANNI PART 2: KEY WEST ----------
    g_journey: { act: "Act 3", actName: "The journey", place: "Athens to Miami, then south to Key West", bg: "dark", music: "leaving",
      portrait: { figure: "cap", label: "Gianni" },
      lines: [
        { who: "", text: "Gianni sells what he can, leaves the boat with his cousin, and boards a plane for the first time in his life." },
        { who: "", text: "A bus carries him the last four hours down the Overseas Highway, island after island, until the road runs out at Key West." }
      ], next: "g_arrive" },

    g_arrive: { act: "Act 4", actName: "Arrival", place: "The charter dock, Key West", bg: "harbor", music: "hopeful",
      portrait: { figure: "captain", label: "Charter captain" },
      lines: [
        { who: "Charter captain", text: "“Bunkhouse is behind the bait shop. Rent comes out of your check. Boat leaves at five.”" },
        { who: "", text: "The work is the work Gianni knows: lines, nets, gutting the catch, scrubbing the deck. Twelve hours on the water, six days a week." },
        { who: "", text: "For the first time in a year, nobody is shooting at him." }
      ],
      effects: { network: 1 },
      next: "g_paygap" },

    g_paygap: { act: "Act 4", actName: "Arrival", place: "The bait shop, payday", bg: "room", music: "tension",
      portrait: { figure: "plain", label: "Tyler, deckhand" },
      lines: [
        { who: "", text: "On his third payday, Gianni and Tyler, an American deckhand on the same boat, open their envelopes side by side." },
        { who: "Tyler", text: "“Eighteen an hour, same as last year. What'd they give you?”" },
        { who: "", text: "Gianni's stub says $13. His contract says $18. Same boat, same job, same hours." },
        { who: "", text: "When he asks the captain, the answer is short: “You want to keep that visa, you don't make trouble.”" }
      ],
      choices: [
        { label: "Report the employer", sub: "File a confidential complaint with the Department of Labor. The law is on your side.",
          log: "Reported the underpayment to the Department of Labor", next: "g_report" },
        { label: "Stay quiet and keep working", sub: "Take the lower pay so you keep your job, your bed and your visa.",
          log: "Stayed quiet and kept working for less", next: "g_stay" }
      ] },

    // Path C: reports
    g_report: { act: "Act 4", actName: "Arrival", place: "A library computer, Key West", bg: "screen", music: "tension",
      portrait: { figure: "cap", label: "Gianni" },
      lines: [
        { who: "", text: "On his day off, Gianni finds the Department of Labor's Wage and Hour Division online and calls the number. He gives his name, the charter's name and copies of his pay stubs." },
        { who: "", text: "They tell him complaints are confidential, and that firing a worker for complaining is against the law." }
      ], next: "g_fired" },

    g_fired: { act: "Act 4", actName: "Arrival", place: "The charter dock, two weeks later", bg: "harbor", music: "tension",
      portrait: { figure: "captain", label: "Charter captain" },
      lines: [
        { who: "", text: "Somehow, the captain finds out." },
        { who: "Charter captain", text: "“You're slow, and you're late. I don't need you anymore. Bunk's for workers, so pack your things tonight.”" },
        { who: "", text: "By morning Gianni has no job, no bed and about $1,100. A lawyer at a legal aid office tells him he has 60 days to find a new employer to sponsor him. After that, he has no legal status in the U.S." }
      ],
      effects: { setMoney: 1100, status: "grace period", safety: -1 },
      next: "g_reveal_fired" },

    g_reveal_fired: { kind: "reveal", music: "reveal", tag: "Retaliation",
      headline: "Gianni did what the law told him to do. He lost everything anyway.",
      cards: [
        { title: "The rule", text: "H-2B employers must pay visa workers and U.S. workers doing the same job at least the wage in the job order. Firing a worker for complaining is illegal." },
        { title: "It really happens", text: "In 2020, a federal investigation found Maribel Hernández and 99 other guest workers at her crawfish plant were owed $138,629 in overtime. Speaking up cost her the visa income her family needed." },
        { title: "Why it works", text: "A retaliation case can take months. Gianni's grace period is 60 days, and he has no paycheck while he waits." }
      ],
      chips: [ { text: "Job: lost", bad: true }, { text: "Housing: lost", bad: true }, { text: "Savings: about $1,100", bad: true } ],
      source: "Sources: U.S. Department of Labor, Fact Sheets #78A and #78C; Center for Public Integrity (2022); DHS H-2 rule (2025).",
      next: "g_homeless" },

    g_homeless: { kind: "interlude", music: "death", heading: "Sixty days later",
      lines: [
        { who: "", text: "No employer will sponsor a deckhand in the middle of the season. Gianni sleeps in a park near the docks and washes up in public restrooms." },
        { who: "", text: "The 60 days run out. His savings are almost gone. He picks up cash work cleaning boats for whoever will pay, and he keeps his head down." }
      ],
      effects: { setMoney: 150, status: "out of status" },
      next: "g_end_poverty" },

    g_end_poverty: { kind: "ending", music: "death", type: "Poverty in the U.S.", title: "Nowhere to land",
      text: "Gianni made it to America legally, did honest work and reported a crime against him. Because his visa, his paycheck and his bed all belonged to one employer, speaking up cost him all three. Now he works off the books with no status, no savings and no way to complain again." },

    // Path D: stays quiet
    g_stay: { kind: "interlude", music: "leaving", heading: "The rest of the season",
      lines: [
        { who: "", text: "Gianni says nothing. He keeps working twelve-hour days at $13 an hour while the men beside him make $18." },
        { who: "", text: "That's about $350 less than Tyler every week. After rent for the bunk, he can only send a little home, and his savings barely move." }
      ],
      effects: { setMoney: 2400 },
      next: "g_reveal_stay" },

    g_reveal_stay: { kind: "reveal", music: "reveal", tag: "Staying quiet",
      headline: "Gianni kept his job and his visa. The price is paid every payday.",
      cards: [
        { title: "Why workers stay quiet", text: "Guest workers' visas tie them to one employer. A worker suspected of complaining can lose the job, the visa and the chance to come back next season." },
        { title: "How common it is", text: "From 2005 to 2020, U.S. employers were ordered to pay over $42.5 million in back wages to about 69,000 H-2A and H-2B workers. Many more never report." },
        { title: "What it costs", text: "Underpaid wages mean less money sent home and no savings to fall back on, which leaves him open to the next person who promises a way out." }
      ],
      chips: [ { text: "Savings: about $2,400" }, { text: "Visa: still valid", good: true }, { text: "Pay: $5 an hour short", bad: true } ],
      source: "Sources: Center for Public Integrity (2022) analysis of Department of Labor data.",
      next: "g_seasons" },

    g_seasons: { kind: "interlude", music: "hopeful", heading: "The next three years",
      lines: [
        { who: "", text: "Gianni spends every dollar carefully. Each fall his visa ends and he flies home. Each spring he comes back." },
        { who: "", text: "In his second season, Tyler tells him about a charter across the harbor that pays everyone the same. Gianni signs on there the next year, at $18 an hour." }
      ],
      effects: { setMoney: 9000, network: 1 },
      next: "g_greencard" },

    g_greencard: { act: "Act 5", actName: "Settling in", place: "Marina office, Key West", bg: "harbor", music: "hopeful",
      portrait: { figure: "captain", label: "New captain" },
      lines: [
        { who: "New captain", text: "“You're the best deckhand I've had. I don't want to lose you every fall. I'll sponsor you for a green card, if you're willing to wait.”" },
        { who: "", text: "The wait is long. The captain has to prove no American worker wants the job, then file the petition, then wait some more. Gianni keeps working and keeps saving." },
        { who: "", text: "Then, one morning, the card arrives in the mail. Gianni Raptis is a lawful permanent resident of the United States." }
      ],
      effects: { status: "permanent resident" },
      next: "g_citizen" },

    g_citizen: { kind: "interlude", music: "hopeful", heading: "Five years later",
      lines: [
        { who: "", text: "At night, after the boat is clean, Gianni studies: U.S. history, how the government works, and English he can read and write as well as speak." },
        { who: "", text: "He passes the citizenship test on his first try. At the ceremony, he raises his right hand next to people from forty other countries." },
        { who: "", text: "A month later, he buys a used 32-foot boat and paints a name on the stern: RAPTIS CHARTERS." }
      ],
      effects: { status: "citizen", setMoney: 15000 },
      next: "g_reveal_citizen" },

    g_reveal_citizen: { kind: "reveal", music: "hopeful", tag: "The long road", good: true,
      headline: "It worked, but it took about ten years, a fair employer and a lot of luck.",
      cards: [
        { title: "No shortcut", text: "An H-2B visa is temporary. It never leads to citizenship on its own. Gianni needed an employer willing to sponsor a green card first." },
        { title: "The wait", text: "Green card holders usually must wait five years before applying for citizenship, then pass an English test and a civics test on U.S. history and government." },
        { title: "What made the difference", text: "A coworker who told him about a fairer employer, a boss who chose to sponsor him, and savings he never lost to a scam." }
      ],
      chips: [ { text: "Status: U.S. citizen", good: true }, { text: "Business: his own", good: true } ],
      source: "Sources: U.S. Citizenship and Immigration Services, naturalization and employment-based green card requirements.",
      next: "g_end_prosper" },

    g_end_prosper: { kind: "ending", music: "triumph", type: "Prosper", title: "Home port",
      text: "Gianni Raptis runs his own fishing charter out of Key West. He hires deckhands, and he pays every one of them the same. Some summers his mother visits from Greece and rides along. He made it, but only after years of being underpaid in silence. Most guest workers never get the sponsor, the savings or the luck that he did." },

    // ---------- LUCÍA COC (GUATEMALA) ----------
    l_home1: { act: "Act 1", actName: "Home", place: "A village in Alta Verapaz, Guatemala", bg: "mountains", music: "home",
      portrait: { figure: "hair", label: "Lucía" },
      lines: [
        { who: "", text: "Lucía Coc is 29. She picks coffee on other people's farms for a few dollars a day, when there is a harvest at all." },
        { who: "", text: "Her husband went north four years ago. The money stopped coming after the first year. Now it's just her, her mother, and her children, Mateo and Ana." },
        { who: "", text: "This year a blight hit the coffee. There is no work until next season, and the school wants money for Mateo's books." }
      ], next: "l_home2" },

    l_home2: { act: "Act 1", actName: "Home", place: "Her mother's house", bg: "room", music: "home",
      portrait: { figure: "hair", label: "Lucía" },
      lines: [
        { who: "Lucía", text: "“If I go to the United States, I can send more in one month than I make here in a year. Mamá can keep the children.”" },
        { who: "", text: "She has about $600 saved. Everyone in the village knows two ways north." }
      ], next: "l_offers" },

    l_offers: { act: "Act 2", actName: "The decision to leave", place: "The market in Cobán", bg: "mountains", music: "tension",
      portrait: { figure: "unknown", label: "Two offers" },
      lines: [
        { who: "Don Beto, a smuggler", text: "“Twelve thousand dollars. Three tries to get you across. You don't have it? Your mother's land papers are enough as a guarantee.”" },
        { who: "", text: "That same week, a Facebook page called “Trabajos USA, Visa H-2A” posts about farm jobs picking blueberries in Georgia. The visa is legal, it says. There is just a registration fee of about $1,900." },
        { who: "", text: "Lucía can't afford either one without borrowing. A moneylender in town will lend her the difference, at interest." }
      ],
      choices: [
        { label: "Go with the smuggler", sub: "Dangerous and expensive, but Don Beto has taken people before. The land is the guarantee.",
          log: "Paid a smuggler using her mother's land as a guarantee", effects: { safety: -1 }, next: "l_journey" },
        { label: "Pay the visa recruiter", sub: "A legal visa sounds safer. You borrow the fee from the moneylender.",
          log: "Borrowed money to pay a visa recruiter", effects: { money: -600 }, next: "l_recruit" }
      ] },

    // Path A: fake recruiter
    l_recruit: { act: "Act 2", actName: "The decision to leave", place: "A hotel conference room, Cobán", bg: "room", music: "tension",
      portrait: { figure: "unknown", label: "The recruiter" },
      lines: [
        { who: "", text: "Lucía pays the fee in cash at an “orientation” with forty other people. They take her photo and her passport number and give her a receipt with a stamp on it." },
        { who: "The recruiter", text: "“Your consulate appointment will be in March. Tell no one about the fee. The Americans are very strict.”" },
        { who: "", text: "March comes. The Facebook page is gone. The office is empty. The moneylender is not." }
      ], next: "l_reveal_recruit" },

    l_reveal_recruit: { kind: "reveal", music: "reveal", tag: "Fake recruiter",
      headline: "There was no job, no visa and no appointment. There is only the debt.",
      cards: [
        { title: "The rule", text: "H-2A farm workers may not be charged recruitment fees. The employer pays for the visa process. A recruiter asking for a fee is a red flag." },
        { title: "It really happens", text: "Even real jobs get abused. In 2026 a California recruiter was sentenced to prison for charging 162 farmworkers $8,000 to $15,000 each for their H-2A visas." },
        { title: "Why it hurts more", text: "Lucía borrowed the fee at interest. Losing money she didn't have means paying for this scam for years." }
      ],
      chips: [ { text: "Savings: $0", bad: true }, { text: "Debt: about $1,300", bad: true }, { text: "Still in Guatemala" } ],
      source: "Sources: U.S. Department of Labor H-2A rules; U.S. Department of Labor Office of Inspector General (2026).",
      next: "l_end_stuck" },

    l_end_stuck: { kind: "ending", music: "death", type: "Scammed out before leaving", title: "Never left",
      text: "Lucía never got past Cobán. She picks coffee again when the harvest returns and pays the moneylender a little every month. The scam didn't just take her money. It took the one chance she had saved for, and left her poorer than before she tried." },

    // Path B: smuggler
    l_journey: { act: "Act 3", actName: "The journey", place: "Northern Mexico", bg: "desert", music: "tension",
      portrait: { figure: "hair", label: "Lucía" },
      lines: [
        { who: "", text: "Three weeks of buses, trucks and back roads. In northern Mexico the group is locked in a house for ten days." },
        { who: "", text: "Armed men tell every family to send another $2,000, or nobody leaves. Lucía's mother borrows it from a cousin." },
        { who: "", text: "Then three nights of walking in the desert. Lucía gives her last bottle of water to a teenage girl who can't keep up. They both make it." }
      ],
      effects: { safety: -1 },
      next: "l_houston" },

    l_houston: { act: "Act 4", actName: "Arrival", place: "An apartment in Houston, Texas", bg: "city", music: "leaving",
      portrait: { figure: "hair", label: "Lucía" },
      lines: [
        { who: "", text: "A cousin in Houston takes her in. Six people share two bedrooms." },
        { who: "", text: "Lucía cleans office buildings at night and gets paid in cash. She owes about $14,000, and Don Beto's people call her mother every month." },
        { who: "", text: "She has no papers. If she is caught, she can be deported. Everyone she knows is looking for a way to become legal." }
      ],
      effects: { status: "undocumented", network: 1 },
      next: "l_notario" },

    l_notario: { act: "Act 5", actName: "Settling in", place: "A storefront on Bellaire Boulevard", bg: "city", music: "tension",
      portrait: { figure: "unknown", label: "“Licenciada” Morales" },
      lines: [
        { who: "", text: "A sign in the window reads “Notaría Pública. Immigration Services. Work Permits.” In Guatemala, a notario is a trained lawyer." },
        { who: "“Licenciada” Morales", text: "“I can get you asylum and a work permit in six months. Five thousand dollars. Half now, half when it's approved.”" },
        { who: "", text: "At church, a flyer advertises a free legal clinic run by volunteer lawyers. The waitlist is three months long." }
      ],
      choices: [
        { label: "Pay the notaria", sub: "Six months to papers. She seems to know exactly what she's doing.",
          log: "Paid a notaria for immigration papers", effects: { money: -2500 }, next: "l_paid" },
        { label: "Wait for the free legal clinic", sub: "Three more months with no papers, and the lawyer might say no.",
          log: "Waited for the free legal clinic", next: "l_clinic" }
      ] },

    // Path B1: notario
    l_paid: { act: "Act 5", actName: "Settling in", place: "Houston, the next year", bg: "city", music: "tension",
      portrait: { figure: "hair", label: "Lucía" },
      lines: [
        { who: "", text: "Morales fills out forms with a story Lucía never told her and tells her to sign without reading. Then she asks for the other $2,500." },
        { who: "", text: "Months later a letter comes: a notice to appear in immigration court. Morales stops answering the phone." },
        { who: "", text: "Lucía goes to her hearing alone. She doesn't understand the questions. The judge orders her removed from the United States." }
      ],
      effects: { setMoney: 0, status: "deported" },
      next: "l_reveal_notario" },

    l_reveal_notario: { kind: "reveal", music: "reveal", tag: "Notario fraud",
      headline: "The notaria took her money and handed the government a reason to deport her.",
      cards: [
        { title: "The trick", text: "In much of Latin America, a notario is a lawyer. In the U.S., a notary public cannot give legal advice. Scammers use the word on purpose." },
        { title: "It really happens", text: "Jasmir Urbina paid a fake lawyer nearly $10,000. The scam made her miss her real court date, and she was deported to Nicaragua in January 2026." },
        { title: "The damage", text: "A bad or false filing can do more than waste money. It can put someone straight into deportation proceedings." }
      ],
      chips: [ { text: "Savings: $0", bad: true }, { text: "Status: removed", bad: true }, { text: "Smuggling debt: unpaid", bad: true } ],
      source: "Sources: Federal Trade Commission, Avoiding Scams That Target Immigrants (2023); ProPublica (2026).",
      next: "l_end_deported" },

    l_end_deported: { kind: "ending", music: "death", type: "Return home", title: "Sent back",
      text: "Lucía is back in Alta Verapaz with nothing to show for two years but debt. Don Beto's people take her mother's land. Mateo and Ana have their mother back, and nothing else. She risked her life in the desert, and a woman in an office in Houston took the rest." },

    // Path B2: legal clinic
    l_clinic: { act: "Act 5", actName: "Settling in", place: "A church basement, three months later", bg: "room", music: "leaving",
      portrait: { figure: "plain", label: "Volunteer lawyer" },
      lines: [
        { who: "Volunteer lawyer", text: "“I'll be honest with you. You crossed without a visa, and it's been more than a year. Right now I don't see a way for you to get papers.”" },
        { who: "Volunteer lawyer", text: "“Anyone who promises you a work permit for money is lying. Don't sign anything you can't read. And if you're ever stopped, you have the right to stay silent and ask for a lawyer.”" },
        { who: "", text: "It isn't what Lucía wanted to hear. But it's the truth, and it was free." }
      ], next: "l_years" },

    l_years: { kind: "interlude", music: "leaving", heading: "Four years later",
      lines: [
        { who: "", text: "Lucía cleans offices at night and houses on weekends. It takes four years to pay off the smuggler, but her mother keeps the land." },
        { who: "", text: "Mateo is in secondary school now. Ana sends voice messages Lucía plays on the bus. She has not hugged either of them in five years." }
      ],
      effects: { setMoney: 300 },
      next: "l_reveal_clinic" },

    l_reveal_clinic: { kind: "reveal", music: "reveal", tag: "Honest help",
      headline: "Lucía avoided the scam, but there was no legal path waiting on the other side.",
      cards: [
        { title: "Real help", text: "Only licensed lawyers and representatives accredited by the Department of Justice may give legal advice on immigration cases. Many nonprofits offer it free." },
        { title: "Few doors", text: "People who enter without a visa have very few ways to get legal status. Asylum generally has to be requested within one year of arriving." },
        { title: "The cost", text: "Without status she can't complain about bad bosses, change to a better legal job, or visit home and come back." }
      ],
      chips: [ { text: "Debt: paid off", good: true }, { text: "Status: none", bad: true }, { text: "Children: in school", good: true } ],
      source: "Sources: Federal Trade Commission (2023); U.S. Department of Justice, recognized organizations and accredited representatives; U.S. asylum rules.",
      next: "l_end_poverty" },

    l_end_poverty: { kind: "ending", music: "home", type: "Poverty in the U.S.", title: "In the shadows",
      text: "Lucía is safe, her debt is paid, and her children are in school because of her. She still has no papers, no savings and no way to go home to visit without losing everything. Avoiding the scam kept her here. It could not make her secure." },

    // ---------- CAMILO ORTEGA (COLOMBIA) ----------
    c_home1: { act: "Act 1", actName: "Home", place: "Valledupar, Colombia", bg: "stage", music: "home",
      portrait: { figure: "plain", label: "Camilo" },
      lines: [
        { who: "", text: "Camilo Ortega is 31. He plays accordion in a five-piece vallenato band, the music of Colombia's Caribbean coast." },
        { who: "", text: "Some weeks they play three weddings and a festival. Some weeks they play nothing. He supports his mother and his daughter, Valentina, who is six." },
        { who: "Camilo", text: "“In the United States, people pay real money for live music. One good tour and Valentina's school is paid for years.”" }
      ], next: "c_offer" },

    c_offer: { act: "Act 2", actName: "The decision to leave", place: "A video call", bg: "screen", music: "tension",
      portrait: { figure: "unknown", label: "Doña Patricia" },
      lines: [
        { who: "", text: "A woman who runs a music school in Rhode Island has seen the band's videos online. She calls herself Doña Patricia." },
        { who: "Doña Patricia", text: "“I have contracts for you with venues in seven states. I'll get you P-3 artist visas, real ones. Each of you just pays $2,000 for the processing.”" },
        { who: "", text: "She sends the contracts by email. They have venue logos and signatures. Camilo can't find anyone who has toured with her before." }
      ],
      choices: [
        { label: "Sign and go", sub: "Real contracts and a real visa. This could be the chance of a lifetime.",
          log: "Paid for the U.S. tour and signed the contracts", effects: { money: -2000 }, next: "c_arrive" },
        { label: "Turn it down", sub: "She wants money up front, and nobody has toured with her.",
          log: "Turned down the tour", next: "c_decline" }
      ] },

    // Path A: turns it down
    c_decline: { kind: "interlude", music: "home", heading: "A year later",
      lines: [
        { who: "", text: "The band keeps playing weddings in Valledupar. Some months are thin. Camilo teaches accordion to kids on weekends to make up the difference." },
        { who: "", text: "Then he sees the news: a woman in Rhode Island has been charged with visa fraud after bringing over a vallenato band on fake contracts." }
      ], next: "c_reveal_decline" },

    c_reveal_decline: { kind: "reveal", music: "hopeful", tag: "Red flags", good: true,
      headline: "Camilo trusted his gut. The tour was a trap.",
      cards: [
        { title: "The red flags", text: "Money up front from the performers, a sponsor nobody had worked with, and contracts he couldn't confirm with the venues." },
        { title: "How to check", text: "Call each venue yourself, using a number from its own website, not one the sponsor gives you." },
        { title: "The cost of saying no", text: "Staying home kept him safe and free, but it didn't fix the money problems that made the offer tempting." }
      ],
      chips: [ { text: "Savings: kept", good: true }, { text: "Still in Colombia" } ],
      source: "Source: U.S. Attorney's Office, District of Rhode Island (2023).",
      next: "c_end_home" },

    c_end_home: { kind: "ending", music: "home", type: "Stayed home", title: "Still playing",
      text: "Camilo never got his American tour. He still plays weddings, still teaches on weekends, and still worries about Valentina's school fees. He is not rich. But he is home, he owes nobody, and his passport is in his own drawer." },

    // Path B: goes on tour
    c_arrive: { act: "Act 4", actName: "Arrival", place: "An empty apartment, East Providence, Rhode Island", bg: "room", music: "tension",
      portrait: { figure: "unknown", label: "Doña Patricia" },
      lines: [
        { who: "", text: "The visas come through. The band flies to Boston and Doña Patricia drives them to an apartment with no furniture. Five men sleep on the floor." },
        { who: "", text: "The tour never starts. They play a few private parties, and she keeps the money. When Camilo calls a venue in Ohio, the manager has never heard of them." },
        { who: "Doña Patricia", text: "“Give me your passports. For safekeeping. If anyone complains, I call immigration and you're all deported.”" }
      ],
      choices: [
        { label: "Hand over your passport", sub: "She controls your visa. Maybe if you cooperate, the gigs will come.",
          log: "Handed his passport to the sponsor", next: "c_handover" },
        { label: "Refuse and call for help", sub: "The National Human Trafficking Hotline answers in Spanish, day and night.",
          log: "Refused and called the trafficking hotline", next: "c_hotline" }
      ] },

    // Path B1: hands over passport
    c_handover: { act: "Act 4", actName: "Arrival", place: "East Providence, two months later", bg: "city", music: "death",
      portrait: { figure: "plain", label: "Camilo" },
      lines: [
        { who: "", text: "The gigs never come. The landlord evicts them for unpaid rent that Patricia was supposed to cover." },
        { who: "", text: "Then a letter: the State Department has revoked their visas. Patricia stops answering. The band scrapes together money for tickets home." }
      ],
      effects: { setMoney: 0, status: "visa revoked" },
      next: "c_reveal_fraud" },

    c_reveal_fraud: { kind: "reveal", music: "reveal", tag: "Fake contracts",
      headline: "The visas were real. The contracts behind them were not.",
      cards: [
        { title: "It really happened", text: "In 2023 a Rhode Island woman was charged after bringing eight Colombian vallenato musicians over on venue contracts the venues never signed." },
        { title: "What they went through", text: "Court documents allege she restricted where they could go, made them sleep on an apartment floor and tried to take their passports. Their visas were revoked." },
        { title: "The rule", text: "Taking or holding someone's passport to control their work or movement is a federal crime in the U.S., even for an employer or sponsor." }
      ],
      chips: [ { text: "Savings: $0", bad: true }, { text: "Visa: revoked", bad: true } ],
      source: "Sources: U.S. Attorney's Office, District of Rhode Island (2023); 18 U.S.C. §§ 1592 and 1597.",
      next: "c_end_return" },

    c_end_return: { kind: "ending", music: "death", type: "Return home", title: "The tour that never was",
      text: "Camilo lands in Colombia with no money, no accordion case full of dollars and a $2,000 debt. The band breaks up. He had a legal visa the whole time, but it was tied to the person exploiting him, so it disappeared the moment she did." },

    // Path B2: calls for help
    c_hotline: { act: "Act 4", actName: "Arrival", place: "A gas station pay phone, East Providence", bg: "city", music: "tension",
      portrait: { figure: "plain", label: "Hotline advocate" },
      lines: [
        { who: "", text: "Camilo keeps his passport in his sock and calls the National Human Trafficking Hotline." },
        { who: "Hotline advocate", text: "“What she is doing is a crime. You are not in trouble. I'm going to connect you with a lawyer and with investigators who speak Spanish.”" },
        { who: "", text: "Federal agents interview the band. Patricia is charged with visa fraud. The band's visas are still revoked, but a legal aid lawyer files for something new." }
      ],
      effects: { status: "T visa applicant", network: 2 },
      next: "c_tvisa" },

    c_tvisa: { kind: "interlude", music: "hopeful", heading: "Three years later",
      lines: [
        { who: "", text: "While his case is pending, Camilo washes dishes in Providence and plays accordion at a Colombian restaurant on weekends. Money is tight, and some months he can't send anything home." },
        { who: "", text: "Then the letter comes: his T visa, for survivors of human trafficking, is approved. He can work legally, and one day apply for a green card." }
      ],
      effects: { setMoney: 800, status: "T visa" },
      next: "c_reveal_tvisa" },

    c_reveal_tvisa: { kind: "reveal", music: "hopeful", tag: "T visa", good: true,
      headline: "Speaking up didn't save the tour, but it gave Camilo a legal way to stay.",
      cards: [
        { title: "The T visa", text: "The U.S. offers T visas to survivors of human trafficking who help investigators. It allows legal work and can later lead to a green card." },
        { title: "Getting help", text: "The National Human Trafficking Hotline takes calls at 1-888-373-7888 and texts at 233733, 24/7, in more than 200 languages. Passport holding and threats of deportation are warning signs." },
        { title: "The catch", text: "Cases take years. Survivors often wait in low-paid jobs, far from family, while the paperwork moves." }
      ],
      chips: [ { text: "Status: T visa", good: true }, { text: "Savings: about $800" } ],
      source: "Sources: U.S. Citizenship and Immigration Services, T nonimmigrant status; Polaris, National Human Trafficking Hotline.",
      next: "c_end_survivor" },

    c_end_survivor: { kind: "ending", music: "hopeful", type: "Poverty in the U.S.", title: "A second set",
      text: "Camilo is legal, safe and still broke. He washes dishes during the week and plays vallenato on Saturdays to a room full of homesick Colombians. Valentina is coming to visit next summer. The scam cost him three years and every peso he had, but he walked away with his name and his freedom." }
  }
};
