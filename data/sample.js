/*
 * data/sample.js — DEVELOPMENT SAMPLE ONLY.
 * Loaded by js/app.js only when no season files (data/season1.js … season4.js)
 * registered any data. It follows the shared data contract exactly and deliberately
 * exercises the quirks the UI must handle: YYYY / YYYY-MM / YYYY-MM-DD dates,
 * storyDate null, empty arrays, and an episode with no events.
 */
window.MR_ROBOT_DATA = window.MR_ROBOT_DATA || [];
window.MR_ROBOT_DATA.push({
  season: 1,
  title: "Season 1 (sample)",
  year: 2015,
  episodes: [
    { code: "S01E01", number: 1, title: "eps1.0_hellofriend.mov", airDate: "2015-06-24" },
    { code: "S01E02", number: 2, title: "eps1.1_ones-and-zer0es.mpeg", airDate: "2015-07-01" },
    { code: "S01E03", number: 3, title: "eps1.2_d3bug.mkv", airDate: "2015-07-08" }
  ],
  events: [
    {
      id: "s1-rons-coffee-tor",
      episode: "S01E01",
      order: 1,
      storyDate: null,
      title: "Unmasking a Tor hidden-service owner",
      categories: ["Anonymity/OPSEC", "Network Intrusion", "Surveillance"],
      difficulty: "intermediate",
      summary: "Elliot shows that hiding a website on Tor doesn't help if the person running it controls the network traffic.",
      story: "Elliot confronts Rohit, owner of the Ron's Coffee chain, who secretly runs an illegal Tor hidden service. Elliot explains that because Rohit's own servers carry the traffic, he could intercept everything and identify him. He has already tipped off the police.",
      howItWorks: "Tor bounces your traffic through three volunteer computers so nobody sees both who you are and what you visit, like passing a sealed letter through three strangers. But if the person running the hidden website also controls one of those hops, or sloppily leaks real info such as server names or payment details, the disguise falls apart. Elliot says he 'owned the exit nodes', meaning he could watch traffic leave the Tor network. In practice, real hidden services are unmasked through OPSEC mistakes far more often than by breaking Tor itself.",
      onScreen: ["Tor Browser", "Hidden service .onion address", "Chat with Rohit at the counter"],
      realism: { score: 3, note: "The idea that exit-node control can expose traffic is real, but hidden services don't use exit nodes. Elliot's explanation mixes up two different Tor attacks to make it understandable." },
      glossary: [
        { term: "Tor", definition: "Free software that hides who you are online by relaying traffic through several volunteer computers." },
        { term: "Exit node", definition: "The last Tor relay, where traffic leaves the Tor network for the normal internet." },
        { term: "OPSEC", definition: "Operational security: the habits that keep your real identity from leaking." }
      ],
      realWorld: [
        {
          name: "Silk Road seized; Ross Ulbricht arrested",
          date: "2013-10",
          relation: "before",
          description: "The FBI took down the Silk Road hidden marketplace largely through OPSEC mistakes by its operator, not by breaking Tor. That's the same lesson the episode teaches about hidden services.",
          sources: [{ title: "Wikipedia: Silk Road (marketplace)", url: "https://en.wikipedia.org/wiki/Silk_Road_(marketplace)" }]
        },
        {
          name: "Operation Onymous",
          date: "2014-11-06",
          relation: "before",
          description: "Europol and the FBI took down dozens of Tor hidden services in one coordinated operation, seven months before the pilot aired.",
          sources: [{ title: "Wikipedia: Operation Onymous", url: "https://en.wikipedia.org/wiki/Operation_Onymous" }]
        }
      ],
      defense: "Privacy tools only protect you if you use them carefully: never mix your real identity, accounts or payment details with an anonymous identity.",
      sources: [{ title: "Tor Project: Onion Services", url: "https://community.torproject.org/onion-services/" }]
    },
    {
      id: "s1-allsafe-ddos",
      episode: "S01E01",
      order: 2,
      storyDate: null,
      title: "DDoS on E Corp, with a rootkit hiding in the servers",
      categories: ["DDoS", "Rootkit", "Malware"],
      difficulty: "beginner",
      summary: "E Corp's servers are flooded with junk traffic, and the real problem turns out to be a hidden rootkit.",
      story: "Allsafe Security is called in overnight when E Corp suffers a massive DDoS attack. Elliot travels to the data center and discovers a rootkit planted on the servers, along with a file addressed to him by fsociety. He chooses to keep the file instead of deleting it, which pulls him into fsociety's plan.",
      howItWorks: "A DDoS (distributed denial-of-service) attack is like thousands of fake customers crowding into a shop so real customers can't get in. Attackers use many hijacked computers to flood a server with traffic until it slows down or crashes. A rootkit is different: it's malware that buries itself deep in a system and hides its own files and processes, like a burglar who also edits the security camera footage. Here the DDoS is a noisy distraction, while the rootkit is the quiet, persistent foothold.",
      onScreen: ["ps aux | grep root", "DAT file: fuxsocy.py", "Linux server terminals in the Steel Mountain-style data center"],
      realism: { score: 4, note: "Using a DDoS as cover while doing something sneakier is a real tactic. Finding and understanding a rootkit in a single night is very compressed." },
      glossary: [
        { term: "DDoS", definition: "Flooding a website or server with traffic from many computers so it stops working for real users." },
        { term: "Rootkit", definition: "Malware that hides deep inside a system and conceals that it's there." },
        { term: "Botnet", definition: "A network of hijacked computers controlled by an attacker." }
      ],
      realWorld: [
        {
          name: "Sony Pictures hack",
          date: "2014-11-24",
          relation: "before",
          description: "Attackers wiped Sony's machines and leaked its data. It's the closest real parallel to a giant corporation being humiliated by hackers, and the writers have cited it as an influence.",
          sources: [{ title: "Wikipedia: 2014 Sony Pictures hack", url: "https://en.wikipedia.org/wiki/2014_Sony_Pictures_hack" }]
        },
        {
          name: "Dyn DDoS (Mirai botnet)",
          date: "2016-10-21",
          relation: "after",
          description: "Over a year AFTER the episode aired, a botnet of hacked cameras and routers knocked Twitter, Netflix and others offline. The show got there first on 'DDoS as a weapon against giants'.",
          sources: [{ title: "Wikipedia: 2016 Dyn cyberattack", url: "https://en.wikipedia.org/wiki/2016_Dyn_cyberattack" }]
        },
        {
          name: "Kevin Mitnick arrested",
          date: "1995",
          relation: "before",
          description: "Year-only date on purpose (tests YYYY precision). Mitnick's era defined the public image of the lone hacker that Elliot riffs on.",
          sources: [{ title: "Wikipedia: Kevin Mitnick", url: "https://en.wikipedia.org/wiki/Kevin_Mitnick" }]
        }
      ],
      defense: "Companies use DDoS protection services (like Cloudflare or Akamai) and keep systems patched and monitored so hidden malware gets noticed.",
      sources: [{ title: "Cloudflare: What is a DDoS attack?", url: "https://www.cloudflare.com/learning/ddos/what-is-a-ddos-attack/" }]
    },
    {
      id: "s1-michael-hansen-osint",
      episode: "S01E01",
      order: 3,
      storyDate: null,
      title: "Guessing a password from social media",
      categories: ["OSINT", "Password Cracking", "Social Engineering"],
      difficulty: "beginner",
      summary: "Elliot gets into a man's accounts by guessing a password built from facts he posted publicly.",
      story: "Elliot investigates Michael Hansen, the new boyfriend of his therapist Krista. Using Michael's public social media posts, Elliot builds a list of likely passwords (a favorite band plus a birth year) and breaks into his accounts, discovering he is married.",
      howItWorks: "OSINT (open-source intelligence) means collecting information that's already public: pet names, birthdays, favorite bands. Many people build passwords out of exactly those facts. An attacker turns them into a custom word list and lets a tool like John the Ripper try every combination, like trying keys cut from photos of your house. Security questions ('first pet?') fall the same way.",
      onScreen: ["Facebook profile", "John the Ripper style dictionary attack", "Password: Dylan_2791"],
      realism: { score: 5, note: "This is one of the most realistic hacks in the show. Password reuse and guessable passwords are still a leading cause of account takeovers." },
      glossary: [
        { term: "OSINT", definition: "Gathering information about a target from public sources like social media." },
        { term: "Dictionary attack", definition: "Trying a long list of likely passwords instead of every possible combination." }
      ],
      realWorld: [
        {
          name: "Ashley Madison data breach",
          date: "2015-07-15",
          relation: "concurrent",
          description: "Three weeks after the pilot aired, hackers exposed millions of cheating-site users, a real-world echo of Elliot exposing a cheater.",
          sources: [{ title: "Wikipedia: Ashley Madison data breach", url: "https://en.wikipedia.org/wiki/Ashley_Madison_data_breach" }]
        }
      ],
      defense: "Use a password manager to create long random passwords, turn on two-factor authentication, and keep security-question answers fake.",
      sources: [{ title: "CISA: Use strong passwords", url: "https://www.cisa.gov/secure-our-world/use-strong-passwords" }]
    },
    {
      id: "s1-fsociety-file-kept",
      episode: "S01E02",
      order: 4,
      storyDate: "2015-05-11",
      title: "Insider choice: keeping the malicious file",
      categories: ["Insider Threat"],
      difficulty: "beginner",
      summary: "A trusted security engineer secretly leaves an attacker's file on the server.",
      story: "Elliot tells his bosses the server is clean but quietly keeps the fsociety file on E Corp's system, making him an insider working for the attackers.",
      howItWorks: "An insider threat is someone with legitimate access (an employee, contractor or admin) who misuses it. Firewalls and antivirus are built to keep strangers out, so a trusted person on the inside can do damage that's very hard to spot. It's like a security guard who leaves the back door unlocked.",
      onScreen: [],
      realism: { score: 5, note: "Insiders cause a large share of real breaches. Nothing about this is exaggerated." },
      glossary: [],
      realWorld: [],
      defense: "Organizations limit access to what each person needs, log admin actions, and require two people to approve sensitive changes.",
      sources: []
    }
  ]
});
