window.MR_ROBOT_DATA = window.MR_ROBOT_DATA || [];
window.MR_ROBOT_DATA.push({
  "season": 1,
  "title": "Season 1",
  "year": 2015,
  "episodes": [
    {
      "code": "S01E01",
      "number": 1,
      "title": "eps1.0_hellofriend.mov",
      "airDate": "2015-06-24"
    },
    {
      "code": "S01E02",
      "number": 2,
      "title": "eps1.1_ones-and-zer0es.mpeg",
      "airDate": "2015-07-01"
    },
    {
      "code": "S01E03",
      "number": 3,
      "title": "eps1.2_d3bug.mkv",
      "airDate": "2015-07-08"
    },
    {
      "code": "S01E04",
      "number": 4,
      "title": "eps1.3_da3m0ns.mp4",
      "airDate": "2015-07-15"
    },
    {
      "code": "S01E05",
      "number": 5,
      "title": "eps1.4_3xpl0its.wmv",
      "airDate": "2015-07-22"
    },
    {
      "code": "S01E06",
      "number": 6,
      "title": "eps1.5_br4ve-trave1er.asf",
      "airDate": "2015-07-29"
    },
    {
      "code": "S01E07",
      "number": 7,
      "title": "eps1.6_v1ew-s0urce.flv",
      "airDate": "2015-08-05"
    },
    {
      "code": "S01E08",
      "number": 8,
      "title": "eps1.7_wh1ter0se.m4v",
      "airDate": "2015-08-12"
    },
    {
      "code": "S01E09",
      "number": 9,
      "title": "eps1.8_m1rr0r1ng.qt",
      "airDate": "2015-08-19"
    },
    {
      "code": "S01E10",
      "number": 10,
      "title": "eps1.9_zer0-day.avi",
      "airDate": "2015-09-02"
    }
  ],
  "events": [
    {
      "id": "s1-rons-coffee-tor",
      "episode": "S01E01",
      "order": 1,
      "storyDate": null,
      "title": "Unmasking Ron's Coffee on the Dark Web",
      "categories": [
        "Anonymity/OPSEC",
        "Network Intrusion",
        "Surveillance"
      ],
      "difficulty": "intermediate",
      "summary": "Elliot exposes a café owner who secretly runs a criminal website hidden on the Tor network.",
      "story": "The series opens with Elliot confronting Ron, the friendly owner of a coffee-shop chain, and calmly telling him he knows Ron runs a Tor hidden website sharing child abuse images. Elliot explains that he intercepted the shop's network traffic and says that whoever is 'in control of the exit nodes' controls the traffic. He has already sent the evidence to the police, who arrive to arrest Ron.",
      "howItWorks": "Tor is a free tool that hides who you are online by wrapping your traffic in several layers of encryption and bouncing it through three volunteer computers, called relays. Think of it like putting a letter inside three nested envelopes and handing it through three strangers, where each stranger can only open their own envelope. The last relay, the 'exit node', is where normal web traffic leaves Tor, so whoever runs it can see unencrypted traffic but not who sent it. Hidden '.onion' websites like Ron's never use exit nodes at all, though. That is why real investigators unmask them through server mistakes, browser bugs, or by matching up traffic patterns, not by owning exit nodes.",
      "onScreen": [
        "Ron's Coffee café and its shared Wi-Fi",
        "A Tor hidden (.onion) website",
        "Elliot's line about being 'in control of the exit nodes'",
        "An anonymous tip sent to the police"
      ],
      "realism": {
        "score": 2,
        "note": "Reviewers were split. GeekWire noted that running Tor exit nodes is a real way agencies snoop on Tor traffic, but a Turkish security researcher pointed out that you can't read encrypted traffic and that, with hundreds of exit nodes, Elliot could hardly know which one Ron's traffic used. (Also, connections to .onion sites never pass through exit nodes at all.) Real takedowns of hidden services relied on server mistakes, browser exploits or traffic correlation, so the show squeezed a months-long investigation into one speech."
      },
      "glossary": [
        {
          "term": "Tor",
          "definition": "Free software that hides your location by bouncing your traffic through three random volunteer computers."
        },
        {
          "term": "Exit node",
          "definition": "The last Tor relay, where traffic leaves Tor and enters the normal internet."
        },
        {
          "term": "Onion service",
          "definition": "A website reachable only inside Tor, with an address ending in .onion."
        },
        {
          "term": "Packet sniffing",
          "definition": "Recording the data that flows across a network, like listening in on a party line."
        }
      ],
      "realWorld": [
        {
          "name": "FBI's Playpen operation",
          "date": "2015-02-20",
          "relation": "before",
          "description": "Months before the pilot aired, the FBI seized a Tor hidden site sharing child abuse material. Instead of shutting it down right away, agents ran it for about two weeks and used a browser exploit (a 'Network Investigative Technique') to reveal visitors' real IP addresses. This is the real version of 'unmasking someone behind Tor', and it worked through a software bug, not exit nodes.",
          "sources": [
            {
              "title": "EFF: Playpen cases FAQ",
              "url": "https://www.eff.org/pages/playpen-cases-frequently-asked-questions"
            },
            {
              "title": "Wikipedia: Playpen (website)",
              "url": "https://en.wikipedia.org/wiki/Playpen_(website)"
            }
          ]
        },
        {
          "name": "Operation Onymous",
          "date": "2014-11-06",
          "relation": "before",
          "description": "A global police action seized more than 400 .onion addresses, including the Silk Road 2.0 drug market. It showed the world that Tor hidden services could be found and taken down, the same idea the pilot plays with.",
          "sources": [
            {
              "title": "US DOJ: More than 400 .onion addresses targeted",
              "url": "https://www.justice.gov/opa/pr/more-400-onion-addresses-including-dozens-dark-market-sites-targeted-part-global-enforcement"
            },
            {
              "title": "Wikipedia: Operation Onymous",
              "url": "https://en.wikipedia.org/wiki/Operation_Onymous"
            }
          ]
        }
      ],
      "defense": "On public Wi-Fi, stick to sites that use HTTPS (the padlock) or use a trusted VPN, so nearby snoopers only see scrambled data. Website operators should keep their servers patched, because unmasking usually comes from software mistakes.",
      "sources": [
        {
          "title": "Wikipedia: eps1.0_hellofriend.mov",
          "url": "https://en.wikipedia.org/wiki/Eps1.0_hellofriend.mov"
        },
        {
          "title": "GeekWire: Mr. Robot Rewind, a cybersecurity geek analyzes the new show",
          "url": "https://www.geekwire.com/2015/mr-robot-rewind-a-cybersecurity-geek-analyzes-the-popular-new-tv-show/"
        },
        {
          "title": "Utku Sen: Mr Robot Season 1 hack scene review (Turkish)",
          "url": "https://utkusen.substack.com/p/mr-robot-1-sezon-hack-sahnelerinin-incelemesi-66aa40bc776b"
        },
        {
          "title": "zSecurity: Hack like Mr. Robot, Ron's Coffee scene",
          "url": "https://zsecurity.org/hack-like-mr-robot-rons-coffee-scene/"
        }
      ]
    },
    {
      "id": "s1-krista-password-pretext",
      "episode": "S01E01",
      "order": 2,
      "storyDate": null,
      "title": "Hacking the Therapist: Guessable Passwords and a Fake Bank Call",
      "categories": [
        "Password Cracking",
        "OSINT",
        "Social Engineering"
      ],
      "difficulty": "beginner",
      "summary": "Elliot breaks into his therapist's accounts with a password built from her favorite musician, then tricks her boyfriend over the phone.",
      "story": "Elliot narrates how he hacked his therapist Krista: her password was her favorite artist plus her birth year written backwards ('Dylan_2791'). Her new boyfriend, 'Michael Hansen', is harder to crack, so Elliot borrows Michael's phone 'to make a call' to capture his number, then phones him pretending to be from his bank to collect the personal details used as security answers. Elliot discovers that 'Michael' uses a fake name and is married, and later forces him to break up with Krista and hand over his dog, Flipper.",
      "howItWorks": "Many people build passwords from things they love: a pet, a band, a birthday. An attacker who studies your social media can make a custom list of likely guesses and let a computer try them all very fast. That's like a burglar who knows you hide your key under a flowerpot, so they check flowerpots first. The phone call is 'pretexting': inventing a believable story ('This is your bank's fraud team') so the victim hands over information willingly. Security questions like 'What's your pet's name?' are weak because the answers are often public or easy to fish for.",
      "onScreen": [
        "A custom wordlist-building tool (shown as 'elpscrk')",
        "The cracked password 'Dylan_2791'",
        "Elliot posing as a bank employee on the phone"
      ],
      "realism": {
        "score": 4,
        "note": "Tailored wordlists and pretext calls are real and common; GeekWire described both as authentic hacker technique. A security researcher noted that cracking a password in seconds requires the target site to allow unlimited guesses, but the core idea (people pick guessable passwords and trust phone callers) is spot on."
      },
      "glossary": [
        {
          "term": "Wordlist",
          "definition": "A list of likely passwords that a cracking program tries one after another."
        },
        {
          "term": "Brute force",
          "definition": "Trying huge numbers of password guesses automatically until one works."
        },
        {
          "term": "Pretexting",
          "definition": "Lying with a made-up role or story to get someone to share information."
        },
        {
          "term": "OSINT",
          "definition": "Open-source intelligence: info gathered from public places like social media."
        }
      ],
      "realWorld": [
        {
          "name": "Sarah Palin's Yahoo email hacked",
          "date": "2008-09-16",
          "relation": "before",
          "description": "A college student reset the vice-presidential candidate's Yahoo password by answering her security questions (birthday, ZIP code, where she met her spouse) using Wikipedia and Google. It's the textbook case of the 'public facts open private accounts' trick Elliot uses.",
          "sources": [
            {
              "title": "Schneier on Security: Sarah Palin's E-Mail",
              "url": "https://www.schneier.com/blog/archives/2008/09/sarah_palins_e.html"
            },
            {
              "title": "Dark Reading: Palin's 'hacker' tells how he did it",
              "url": "https://darkreading.com/perimeter/palin-s-hacker-tells-how-he-did-it"
            },
            {
              "title": "Wikipedia: Sarah Palin email hack",
              "url": "https://en.wikipedia.org/wiki/Sarah_Palin_email_hack"
            }
          ]
        },
        {
          "name": "Mat Honan's 'epic hacking'",
          "date": "2012-08-03",
          "relation": "before",
          "description": "Attackers phoned Amazon and Apple support, used scraps of personal info to sound legitimate, and took over the WIRED writer's accounts within an hour. Like Elliot's bank call, it was a con on the phone, not fancy code.",
          "sources": [
            {
              "title": "NPR: How his life was hacked in the cloud",
              "url": "https://www.npr.org/sections/alltechconsidered/2012/08/07/158365355/how-his-life-was-hacked-in-the-cloud"
            },
            {
              "title": "WIRED (archived): How Apple and Amazon security flaws led to my epic hacking",
              "url": "https://webarchive.library.unt.edu/untcsid/20140911231033/http://www.wired.com/2012/08/apple-amazon-mat-honan-hacking/all"
            }
          ]
        },
        {
          "name": "Colonial Pipeline ransomware attack",
          "date": "2021-05-07",
          "relation": "after",
          "description": "About six years after the pilot, attackers got into the largest US fuel pipeline using a single leaked password for an old VPN account that had no second login step. It's a real-world reminder that one password, however it leaks, can open huge doors.",
          "sources": [
            {
              "title": "Al Jazeera: Hackers breached Colonial Pipeline with one compromised password",
              "url": "https://www.aljazeera.com/economy/2021/6/4/hackers-breached-colonial-pipeline-with-one-compromised-password"
            },
            {
              "title": "Wikipedia: Colonial Pipeline ransomware attack",
              "url": "https://en.wikipedia.org/wiki/Colonial_Pipeline_ransomware_attack"
            }
          ]
        }
      ],
      "defense": "Use a password manager to create long random passwords, and turn on two-factor authentication everywhere. If 'your bank' calls, hang up and call the number on the back of your card instead.",
      "sources": [
        {
          "title": "Wikipedia: eps1.0_hellofriend.mov",
          "url": "https://en.wikipedia.org/wiki/Eps1.0_hellofriend.mov"
        },
        {
          "title": "Utku Sen: Mr Robot Season 1 hack scene review (Turkish)",
          "url": "https://utkusen.substack.com/p/mr-robot-1-sezon-hack-sahnelerinin-incelemesi-66aa40bc776b"
        },
        {
          "title": "GeekWire: Mr. Robot Rewind, a cybersecurity geek analyzes the new show",
          "url": "https://www.geekwire.com/2015/mr-robot-rewind-a-cybersecurity-geek-analyzes-the-popular-new-tv-show/"
        }
      ]
    },
    {
      "id": "s1-allsafe-ddos-rootkit",
      "episode": "S01E01",
      "order": 3,
      "storyDate": null,
      "title": "DDoS and a Rootkit Knock E Corp Offline",
      "categories": [
        "DDoS",
        "Rootkit",
        "Malware"
      ],
      "difficulty": "beginner",
      "summary": "What looks like a DDoS knocks E Corp offline, but the real culprit is a hidden rootkit, and it carries a secret message for Elliot.",
      "story": "Elliot's employer Allsafe scrambles to stop what looks like a DDoS attack on its biggest client, E Corp. The servers keep going down because of a rootkit hidden on them, so Elliot travels with his boss Gideon to E Corp's server farm to remove it by hand. There he finds a file, fsociety00.dat, with a note reading 'LEAVE ME HERE.' Instead of deleting it, he changes its permissions so only he can access it. After fsociety's leader, Mr. Robot, recruits him, Elliot edits the evidence to point at E Corp's CTO, Terry Colby, and hands it to the FBI.",
      "howItWorks": "A DDoS (Distributed Denial of Service) attack floods a website with so much junk traffic from thousands of hijacked computers that real users can't get through. Picture a thousand people crowding a shop's doorway so real customers can't get in. A rootkit is malware built to hide itself: it changes what the operating system reports, so security tools see a 'clean' machine. That's like a burglar who loops the security camera footage while they work. Together, the flood is the noise and the rootkit is the hidden trap.",
      "onScreen": [
        "Allsafe engineers fighting the E Corp outage",
        "E Corp's server farm",
        "The file fsociety00.dat and a note saying 'LEAVE ME HERE'",
        "Elliot restricting the file's permissions so only he can access it"
      ],
      "realism": {
        "score": 4,
        "note": "Disguising a deeper attack as a DDoS is a real tactic. GeekWire did fault the show's explanation of a rootkit as too generic: a rootkit is really what lets malware hide itself and its network connections from the operating system. A security researcher questioned why the rootkit only spread when servers restarted, which looks more like a dramatic device than a technical need."
      },
      "glossary": [
        {
          "term": "DDoS",
          "definition": "An attack that overwhelms a service with traffic from many computers at once."
        },
        {
          "term": "Botnet",
          "definition": "A network of hijacked computers controlled by one attacker."
        },
        {
          "term": "Rootkit",
          "definition": "Malware that hides itself and other malware from the operating system and antivirus."
        },
        {
          "term": "File permissions",
          "definition": "Settings that decide who is allowed to read, change or run a file."
        }
      ],
      "realWorld": [
        {
          "name": "Lizard Squad's Christmas DDoS on PlayStation and Xbox",
          "date": "2014-12-25",
          "relation": "before",
          "description": "Six months before the premiere, a group called Lizard Squad flooded PlayStation Network and Xbox Live, knocking millions of gamers offline on Christmas Day. It was one of the most famous DDoS attacks in the news in the months before the show aired.",
          "sources": [
            {
              "title": "Krebs on Security: Attack on Sony PlayStation and Microsoft Xbox networks",
              "url": "https://krebsonsecurity.com/2014/12/cowards-attack-sony-playstation-microsoft-xbox-networks/"
            },
            {
              "title": "Engadget: Xbox Live and PSN down due to an apparent attack",
              "url": "https://www.engadget.com/2014-12-25-xbox-live-psn-down.html"
            },
            {
              "title": "Wikipedia: Lizard Squad",
              "url": "https://en.wikipedia.org/wiki/Lizard_Squad"
            }
          ]
        },
        {
          "name": "Mirai botnet takes down Dyn",
          "date": "2016-10-21",
          "relation": "after",
          "description": "About 16 months after the pilot, a botnet of hacked cameras and DVRs (Mirai) flooded the internet company Dyn and knocked Twitter, Netflix, GitHub and others offline for hours. Real life caught up with the show's 'giant flood takes down a giant' storyline.",
          "sources": [
            {
              "title": "Wikipedia: DDoS attacks on Dyn",
              "url": "https://en.wikipedia.org/wiki/DDoS_attacks_on_Dyn"
            },
            {
              "title": "Wikipedia: Mirai (malware)",
              "url": "https://en.wikipedia.org/wiki/Mirai_(malware)"
            },
            {
              "title": "Krebs on Security: Hacked cameras, DVRs powered today's massive internet outage",
              "url": "https://krebsonsecurity.com/2016/10/hacked-cameras-dvrs-powered-todays-massive-internet-outage/"
            }
          ]
        },
        {
          "name": "Sony BMG rootkit scandal",
          "date": "2005-10-31",
          "relation": "before",
          "description": "Researcher Mark Russinovich found that Sony BMG music CDs secretly installed a rootkit on buyers' PCs to stop copying, and it could be abused to hide other malware. It's the best-known example of how sneaky and dangerous rootkits are.",
          "sources": [
            {
              "title": "Wikipedia: Sony BMG copy protection rootkit scandal",
              "url": "https://en.wikipedia.org/wiki/Sony_BMG_copy_protection_rootkit_scandal"
            },
            {
              "title": "Schneier: Real story of the rogue rootkit",
              "url": "https://www.schneier.com/essays/archives/2005/11/real_story_of_the_ro.html"
            }
          ]
        }
      ],
      "defense": "Companies use DDoS protection services and work with their internet provider to soak up floods. Keeping systems patched and using tools that check a machine from the outside (not just from inside the possibly-infected system) helps catch rootkits.",
      "sources": [
        {
          "title": "Wikipedia: eps1.0_hellofriend.mov",
          "url": "https://en.wikipedia.org/wiki/Eps1.0_hellofriend.mov"
        },
        {
          "title": "Proofpoint: Mr. Robot hacks and how to prevent them",
          "url": "https://www.proofpoint.com/us/blog/insider-threat-management/mr-robot-hacks-and-how-prevent-them"
        },
        {
          "title": "GeekWire: Mr. Robot Rewind, a cybersecurity geek analyzes the new show",
          "url": "https://www.geekwire.com/2015/mr-robot-rewind-a-cybersecurity-geek-analyzes-the-popular-new-tv-show/"
        }
      ]
    },
    {
      "id": "s1-tyrell-shellshock",
      "episode": "S01E02",
      "order": 4,
      "storyDate": null,
      "title": "Snooping on Tyrell via an Unpatched Mail Server",
      "categories": [
        "Exploit",
        "Password Cracking",
        "Network Intrusion"
      ],
      "difficulty": "intermediate",
      "summary": "Elliot hacks E Corp executive Tyrell Wellick by abusing a famous bug the company never patched.",
      "story": "After Tyrell Wellick, E Corp's interim CTO, offers him a job, a suspicious Elliot digs into him. He finds that E Corp's mail servers were never patched against the Shellshock bug, and that Tyrell has a weak password and no two-factor login. Elliot turns down the job and, convinced Tyrell may be following him, smashes his own computer's components.",
      "howItWorks": "Shellshock was a bug in Bash, a program that runs commands on millions of Linux and Mac servers. Some web servers passed visitor information to Bash, and the bug made Bash run any commands tucked into that information. Imagine a receptionist who reads the sticky note on every visitor's badge and blindly does whatever it says. Once inside, an attacker can try to grab scrambled password files and 'crack' them by guessing passwords, scrambling each guess and comparing. Patching makes the receptionist ignore the notes.",
      "onScreen": [
        "A wget web request carrying a Shellshock payload",
        "Reading the server's /etc/passwd file",
        "John the Ripper password cracker"
      ],
      "realism": {
        "score": 3,
        "note": "Shellshock was very real and very widespread. But reviewers point out that /etc/passwd doesn't hold password hashes on modern Linux (they're in /etc/shadow, which needs admin rights), so the cracking step as shown wouldn't work. Still a great lesson in why patching matters."
      },
      "glossary": [
        {
          "term": "Bash",
          "definition": "A command-line program that runs text commands on Linux and Mac computers."
        },
        {
          "term": "Patch",
          "definition": "A software update that fixes a security bug."
        },
        {
          "term": "Hash",
          "definition": "A one-way scrambled version of a password that's stored instead of the password itself."
        },
        {
          "term": "Two-factor authentication (2FA)",
          "definition": "A second login step, like a code on your phone, on top of your password."
        }
      ],
      "realWorld": [
        {
          "name": "Shellshock disclosed",
          "date": "2014-09-24",
          "relation": "before",
          "description": "The Bash bug was made public nine months before the episode, and attackers started abusing it within days. The show's joke is that E Corp still hadn't patched it.",
          "sources": [
            {
              "title": "Wikipedia: Shellshock (software bug)",
              "url": "https://en.wikipedia.org/wiki/Shellshock_(software_bug)"
            }
          ]
        },
        {
          "name": "Equifax breach",
          "date": "2017-09-07",
          "relation": "after",
          "description": "Two years after the episode, Equifax announced that attackers had stolen data on about 147 million Americans through a web server bug (in Apache Struts) that had a fix available for months. It's the real-world version of 'E Corp never patched.'",
          "sources": [
            {
              "title": "Belfer Center: Equifax data breach",
              "url": "https://www.belfercenter.org/publication/equifax-data-breach"
            },
            {
              "title": "SC Media: Equifax to pay up to $425 million in FTC settlement",
              "url": "https://www.scworld.com/news/equifax-to-pay-up-to-425-million-for-breach-in-ftc-settlement"
            },
            {
              "title": "Wikipedia: 2017 Equifax data breach",
              "url": "https://en.wikipedia.org/wiki/2017_Equifax_data_breach"
            }
          ]
        }
      ],
      "defense": "Install updates promptly, especially on internet-facing servers. Turn on two-factor authentication so a cracked password alone isn't enough.",
      "sources": [
        {
          "title": "Wikipedia: eps1.1_ones-and-zer0es.mpeg",
          "url": "https://en.wikipedia.org/wiki/Eps1.1_ones-and-zer0es.mpeg"
        },
        {
          "title": "Avast: Mr. Robot review, Ones and Zer0s",
          "url": "https://blog.avast.com/2015/07/07/mr-robot-review-ones-and-zer0s"
        },
        {
          "title": "Utku Sen: Mr Robot Season 1 hack scene review (Turkish)",
          "url": "https://utkusen.substack.com/p/mr-robot-1-sezon-hack-sahnelerinin-incelemesi-66aa40bc776b"
        }
      ]
    },
    {
      "id": "s1-gas-plant-plan",
      "episode": "S01E02",
      "order": 5,
      "storyDate": null,
      "title": "The Gas Plant Plan: Hacking Physical Machines",
      "categories": [
        "ICS/SCADA",
        "Network Intrusion"
      ],
      "difficulty": "advanced",
      "summary": "Mr. Robot wants Elliot to hack a gas plant next to Steel Mountain to cause an explosion, and Elliot refuses.",
      "story": "Mr. Robot reveals that fsociety wants to destroy Steel Mountain, the E Corp facility that stores its offline backup tapes. His plan is for Elliot to hack Steel Mountain so it sets off the gas plant next door and causes an explosion. Elliot refuses because innocent people could die, and the group later switches to a quieter plan.",
      "howItWorks": "Factories, power plants and pipelines are run by industrial control systems (ICS): small computers called PLCs that open valves, spin motors and read pressure gauges. Think of them as remote controls for heavy machinery. Many were designed decades ago for closed-off networks, with little thought for hackers, and they were later connected to office networks for convenience. If an attacker gets into those networks, they can send commands that cause real physical damage, which is why safety systems and network separation matter so much.",
      "onScreen": [
        "Mr. Robot laying out the plan to blow up Steel Mountain via the neighboring gas plant",
        "Mr. Robot and Elliot arguing about the risk to innocent lives"
      ],
      "realism": {
        "score": 3,
        "note": "Asked whether a hacker could reach utility controls, Avast's reviewer answered 'Unfortunately, the answer is yes,' because industrial systems are often poorly protected. In reality, independent safety systems and human operators would make a quick, guaranteed explosion much harder than the show suggests."
      },
      "glossary": [
        {
          "term": "ICS",
          "definition": "Industrial control systems: the computers that run factories, power grids and pipelines."
        },
        {
          "term": "SCADA",
          "definition": "Software that lets operators monitor and control industrial equipment from a distance."
        },
        {
          "term": "PLC",
          "definition": "Programmable logic controller: a rugged mini-computer that switches machines on and off."
        }
      ],
      "realWorld": [
        {
          "name": "German steel mill cyberattack",
          "date": "2014-12",
          "relation": "before",
          "description": "Germany's cybersecurity agency reported that hackers, who got in through a phishing email, broke into a steel plant's control systems so that a blast furnace couldn't be shut down properly, causing 'massive' damage. It was one of the first public cases of a hack causing physical destruction.",
          "sources": [
            {
              "title": "PBS NOVA: Cyber attack on German steel mill leads to 'massive' real world damage",
              "url": "https://www.pbs.org/wgbh/nova/article/cyber-attack-german-steel-mill-leads-massive-real-world-damage"
            },
            {
              "title": "SecurityWeek: Cyberattack on German steel plant causes significant damage",
              "url": "https://www.securityweek.com/cyberattack-german-steel-plant-causes-significant-damage-report"
            }
          ]
        },
        {
          "name": "Ukraine power grid hack",
          "date": "2015-12-23",
          "relation": "after",
          "description": "Less than six months after this episode, hackers remotely opened circuit breakers at Ukrainian power companies and cut electricity to about 230,000 people. It was the first publicly confirmed cyberattack to cause a blackout, showing that the show's 'hack the infrastructure' worry was real.",
          "sources": [
            {
              "title": "CCDCOE: Power grid cyberattack in Ukraine (2015)",
              "url": "https://cyberlaw.ccdcoe.org/wiki/Power_grid_cyberattack_in_Ukraine_(2015)"
            },
            {
              "title": "Wikipedia: 2015 Ukraine power grid hack",
              "url": "https://en.wikipedia.org/wiki/2015_Ukraine_power_grid_hack"
            }
          ]
        },
        {
          "name": "Triton malware disclosed",
          "date": "2017-12-14",
          "relation": "after",
          "description": "About two and a half years after the episode, investigators revealed malware built to disable a petrochemical plant's safety system, the last line of defense against explosions. Experts called it the first code deliberately designed to put lives at risk, eerily close to Mr. Robot's gas plant idea.",
          "sources": [
            {
              "title": "MIT Technology Review: Triton, the world's most murderous malware",
              "url": "https://www.technologyreview.com/2019/03/05/103328/cybersecurity-critical-infrastructure-triton-malware/"
            },
            {
              "title": "Wikipedia: Triton (malware)",
              "url": "https://en.wikipedia.org/wiki/Triton_(malware)"
            }
          ]
        }
      ],
      "defense": "Plants keep control networks separated from office networks and the internet, watch them closely, and use independent safety systems that can't be overridden remotely.",
      "sources": [
        {
          "title": "Wikipedia: eps1.1_ones-and-zer0es.mpeg",
          "url": "https://en.wikipedia.org/wiki/Eps1.1_ones-and-zer0es.mpeg"
        },
        {
          "title": "Avast: Mr. Robot review, Ones and Zer0s",
          "url": "https://blog.avast.com/2015/07/07/mr-robot-review-ones-and-zer0s"
        }
      ]
    },
    {
      "id": "s1-ollie-cd-trojan",
      "episode": "S01E02",
      "order": 6,
      "storyDate": null,
      "title": "The Mixtape CD Trojan That Spies on Ollie",
      "categories": [
        "Malware",
        "Social Engineering",
        "Surveillance"
      ],
      "difficulty": "beginner",
      "summary": "A CD bought from a street 'rapper' secretly infects Ollie's laptop and switches on his webcam.",
      "story": "Angela and her boyfriend Ollie buy a CD from a man posing as an aspiring rapper on the street. When Ollie tries it, the disc seems not to work, but unknown to them the laptop's webcam has been activated. The seller is Cisco, a hacker tied to the Dark Army, who later contacts Ollie claiming evidence of his affairs and threatens to tell Angela unless Ollie infects Allsafe with the same CD.",
      "howItWorks": "A trojan is malware disguised as something harmless, named after the wooden horse the Greeks hid soldiers inside. When you open the 'gift' (a CD, a USB stick, an email attachment), the hidden program runs too. A RAT (remote access tool) can then let the attacker see your files, log your typing or switch on your camera without the light being obvious. The trick works because people trust free stuff and curiosity beats caution.",
      "onScreen": [
        "A 'free' mixtape CD sold on the street",
        "Ollie's laptop failing to play the disc",
        "The webcam silently switching on"
      ],
      "realism": {
        "score": 5,
        "note": "A security researcher called this simple and quite plausible: the disc could autorun malware or disguise it as a video. Malicious discs and drives, and webcam-spying malware, are long-standing real threats."
      },
      "glossary": [
        {
          "term": "Trojan",
          "definition": "Malware that pretends to be something harmless so you'll open it."
        },
        {
          "term": "RAT",
          "definition": "Remote access tool: malware that lets an attacker control your computer from afar."
        },
        {
          "term": "Blackmail",
          "definition": "Threatening to reveal secrets unless the victim does what you want."
        }
      ],
      "realWorld": [
        {
          "name": "Blackshades RAT takedown",
          "date": "2014-05-19",
          "relation": "before",
          "description": "The FBI and police in many countries arrested users of Blackshades, a cheap RAT used to infect over 500,000 computers and secretly switch on victims' webcams. It's exactly the kind of tool that would let Cisco watch Ollie.",
          "sources": [
            {
              "title": "FBI: International Blackshades malware takedown",
              "url": "https://www.fbi.gov/news/stories/international-blackshades-malware-takedown-1"
            },
            {
              "title": "WeLiveSecurity: Blackshades RAT takedown",
              "url": "https://www.welivesecurity.com/2014/05/20/blackshades-rat-fbi-cybercrime-malware-takedown/"
            },
            {
              "title": "Wikipedia: Blackshades",
              "url": "https://en.wikipedia.org/wiki/Blackshades"
            }
          ]
        },
        {
          "name": "Mark Zuckerberg's taped webcam",
          "date": "2016-06-21",
          "relation": "after",
          "description": "About a year after this episode, a photo showed Facebook's CEO had tape over his laptop's webcam and microphone. Webcam spying had gone from TV plot to a worry for one of the world's most powerful tech CEOs.",
          "sources": [
            {
              "title": "Fortune: Mark Zuckerberg covers his webcam with tape",
              "url": "https://fortune.com/2016/06/22/mark-zuckerberg-facebook-tape/"
            }
          ]
        }
      ],
      "defense": "Never run discs, drives or files from strangers, keep antivirus and updates on, and use a webcam cover. If someone blackmails you, report it instead of complying.",
      "sources": [
        {
          "title": "Wikipedia: eps1.1_ones-and-zer0es.mpeg",
          "url": "https://en.wikipedia.org/wiki/Eps1.1_ones-and-zer0es.mpeg"
        },
        {
          "title": "Wikipedia: eps1.2_d3bug.mkv",
          "url": "https://en.wikipedia.org/wiki/Eps1.2_d3bug.mkv"
        },
        {
          "title": "Tenable: Mr. Robot and Tenable",
          "url": "https://tenable.com/blog/mr-robot-and-tenable"
        },
        {
          "title": "GeekWire: Mr. Robot Rewind, a cybersecurity geek analyzes the new show",
          "url": "https://www.geekwire.com/2015/mr-robot-rewind-a-cybersecurity-geek-analyzes-the-popular-new-tv-show/"
        },
        {
          "title": "Utku Sen: Mr Robot Season 1 hack scene review (Turkish)",
          "url": "https://utkusen.substack.com/p/mr-robot-1-sezon-hack-sahnelerinin-incelemesi-66aa40bc776b"
        }
      ]
    },
    {
      "id": "s1-fsociety-colby-leak",
      "episode": "S01E03",
      "order": 7,
      "storyDate": null,
      "title": "fsociety Leaks E Corp's Dirty Secrets",
      "categories": [
        "Data Breach/Leak"
      ],
      "difficulty": "beginner",
      "summary": "The hacker group publishes stolen documents tying an E Corp executive to a deadly toxic waste cover-up.",
      "story": "In Episode 2, fsociety releases a masked video threatening to dump incriminating evidence about E Corp. In Episode 3 it follows through: Gideon's dinner party, which Elliot attends with Shayla, is interrupted by a news report that fsociety has leaked documents linking E Corp's Terry Colby to covering up the 1993 Washington Township toxic waste scandal. That scandal is tied to the deaths of Elliot's father and Angela's mother.",
      "howItWorks": "A data leak is when stolen private information is published for everyone to see. Hacktivists, hackers driven by a political cause, use leaks to embarrass or expose powerful organizations instead of stealing money. It's like someone breaking into a company's filing cabinet and mailing the most damning folders to every newspaper. Once data is out, it can't be taken back, which is why leaks are such a powerful weapon.",
      "onScreen": [
        "fsociety's masked video message with a distorted voice",
        "TV news coverage of the leaked Washington Township documents"
      ],
      "realism": {
        "score": 5,
        "note": "Very realistic. Avast's reviewer compared it to the 2014 Sony Pictures hack, where a continuous flow of stolen corporate data was dumped to cause maximum damage."
      },
      "glossary": [
        {
          "term": "Hacktivism",
          "definition": "Hacking for a political or social cause rather than for money."
        },
        {
          "term": "Data dump",
          "definition": "Publishing a large batch of stolen files online."
        },
        {
          "term": "Doxing",
          "definition": "Publishing someone's private information to expose or harass them."
        }
      ],
      "realWorld": [
        {
          "name": "Sony Pictures hack",
          "date": "2014-11-24",
          "relation": "before",
          "description": "A group calling itself 'Guardians of Peace' broke into Sony Pictures and leaked executives' emails, salaries and unreleased films. The FBI blamed North Korea. It was the biggest corporate leak in the news while Mr. Robot was being made.",
          "sources": [
            {
              "title": "Wikipedia: 2014 Sony Pictures hack",
              "url": "https://en.wikipedia.org/wiki/2014_Sony_Pictures_hack"
            }
          ]
        },
        {
          "name": "Anonymous hacks HBGary Federal",
          "date": "2011-02-06",
          "relation": "before",
          "description": "After a security firm boss claimed he'd unmasked Anonymous members, the group broke in and posted tens of thousands of the company's emails. It's a real-life model for fsociety's masked hacktivists leaking a company's secrets.",
          "sources": [
            {
              "title": "NPR: How Anonymous exacted revenge on firm that threatened to out them",
              "url": "https://www.npr.org/sections/thetwo-way/2011/02/16/133814783/how-anonymous-exacted-revenge-on-firm-that-threatened-to-out-them"
            },
            {
              "title": "Krebs on Security: HBGary Federal hacked by Anonymous",
              "url": "https://krebsonsecurity.com/2011/02/hbgary-federal-hacked-by-anonymous/comment-page-1/"
            },
            {
              "title": "Wikipedia: HBGary",
              "url": "https://en.wikipedia.org/wiki/HBGary"
            }
          ]
        },
        {
          "name": "Panama Papers leak",
          "date": "2016-04-03",
          "relation": "after",
          "description": "Less than a year after the episode, 11.5 million leaked files from a Panamanian law firm exposed how the rich and powerful hid money. It was a real-world 'leak that shakes the elite', the kind of event fsociety dreamed of.",
          "sources": [
            {
              "title": "ICIJ: Panama Papers global overview",
              "url": "https://www.icij.org/20160403-panama-papers-global-overview.html"
            },
            {
              "title": "Wikipedia: Panama Papers",
              "url": "https://en.wikipedia.org/wiki/Panama_Papers"
            }
          ]
        }
      ],
      "defense": "Organizations should encrypt sensitive files, limit who can access them, and watch for large unusual data transfers. Individuals should assume email may one day be public and write accordingly.",
      "sources": [
        {
          "title": "Wikipedia: eps1.2_d3bug.mkv",
          "url": "https://en.wikipedia.org/wiki/Eps1.2_d3bug.mkv"
        },
        {
          "title": "Wikipedia: eps1.1_ones-and-zer0es.mpeg",
          "url": "https://en.wikipedia.org/wiki/Eps1.1_ones-and-zer0es.mpeg"
        },
        {
          "title": "Avast: Mr. Robot review, Ones and Zer0s",
          "url": "https://blog.avast.com/2015/07/07/mr-robot-review-ones-and-zer0s"
        }
      ]
    },
    {
      "id": "s1-tyrell-phone-spyware",
      "episode": "S01E03",
      "order": 8,
      "storyDate": null,
      "title": "Tyrell Plants Spyware on Anwar's Phone",
      "categories": [
        "Surveillance",
        "Physical Access",
        "Social Engineering",
        "Malware"
      ],
      "difficulty": "beginner",
      "summary": "Tyrell seduces a rival's assistant and secretly installs spy software on his phone while he showers.",
      "story": "Furious that Scott Knowles has been named CTO instead of him, Tyrell goes after Anwar, an E Corp executive assistant, using simple Instagram stalking to learn where he hangs out. He seduces Anwar at a nightclub, and while Anwar showers, Tyrell roots Anwar's Android phone and installs spy software that gives him remote access.",
      "howItWorks": "'Stalkerware' is spy software that, once installed, quietly forwards someone's messages, location, photos and calls to another person. Installing it usually needs a few minutes with the unlocked phone, which is why physical access is so dangerous. 'Rooting' a phone removes the built-in safety locks, like taking the guardrails off a staircase, so apps can reach deeper. The real hack here is human: Tyrell used social media research and charm to get those few minutes alone with the phone.",
      "onScreen": [
        "Tyrell browsing Anwar's Instagram to find where he hangs out",
        "An Android phone being rooted",
        "A commercial spy app being installed (reviewers believe it is FlexiSPY)"
      ],
      "realism": {
        "score": 5,
        "note": "A security researcher said the installation closely matches FlexiSPY's own promotional video. Avast noted that rooting wasn't strictly necessary: physical access to the phone was all Tyrell needed."
      },
      "glossary": [
        {
          "term": "Stalkerware",
          "definition": "Hidden phone software that secretly sends someone your messages and location."
        },
        {
          "term": "Rooting",
          "definition": "Removing an Android phone's built-in restrictions to get full control."
        },
        {
          "term": "Physical access",
          "definition": "Getting your hands on a device, which often bypasses many protections."
        }
      ],
      "realWorld": [
        {
          "name": "Hacking Team breach",
          "date": "2015-07-05",
          "relation": "concurrent",
          "description": "Just three days before this episode aired, the Italian spyware maker Hacking Team was itself hacked and 400GB of its files leaked, showing which governments bought its phone and computer spying tools. Spyware was front-page news the very week Tyrell bugged Anwar's phone.",
          "sources": [
            {
              "title": "WeLiveSecurity: 400GB of info leaked from Hacking Team",
              "url": "https://welivesecurity.com/2015/07/06/400gb-info-leaked-hacking-team"
            },
            {
              "title": "Engadget: How spyware peddler Hacking Team was publicly dismantled",
              "url": "https://www.engadget.com/2015-07-09-how-spyware-peddler-hacking-team-was-publicly-dismantled.html"
            },
            {
              "title": "Wikipedia: Hacking Team",
              "url": "https://en.wikipedia.org/wiki/Hacking_Team"
            }
          ]
        },
        {
          "name": "Pegasus spyware exposed ('Million Dollar Dissident')",
          "date": "2016-08-24",
          "relation": "after",
          "description": "About a year later, researchers at Citizen Lab caught NSO Group's Pegasus spyware trying to infect a human rights activist's iPhone through a single text-message link. It showed that phone spying no longer needed Tyrell's hands-on approach: the attacker never had to touch the phone.",
          "sources": [
            {
              "title": "Citizen Lab: The Million Dollar Dissident",
              "url": "https://citizenlab.ca/2016/08/million-dollar-dissident-iphone-zero-day-nso-group-uae/"
            }
          ]
        }
      ],
      "defense": "Lock your phone with a strong PIN, never leave it unlocked with people you don't fully trust, and keep it updated. Watch for unknown apps, fast battery drain, or 'device admin' apps you didn't install.",
      "sources": [
        {
          "title": "Wikipedia: eps1.2_d3bug.mkv",
          "url": "https://en.wikipedia.org/wiki/Eps1.2_d3bug.mkv"
        },
        {
          "title": "Avast: Mr. Robot review, d3bug.mkv",
          "url": "https://blog.avast.com/2015/07/09/mr-robot-review-eps1-2d3bug-mkv"
        },
        {
          "title": "Utku Sen: Mr Robot Season 1 hack scene review (Turkish)",
          "url": "https://utkusen.substack.com/p/mr-robot-1-sezon-hack-sahnelerinin-incelemesi-66aa40bc776b"
        }
      ]
    },
    {
      "id": "s1-angela-insider-cd",
      "episode": "S01E04",
      "order": 9,
      "storyDate": null,
      "title": "Angela Becomes the Insider",
      "categories": [
        "Insider Threat",
        "Physical Access",
        "Malware"
      ],
      "difficulty": "beginner",
      "summary": "Angela uses Ollie's Allsafe ID to get into the office and run the infected CD on the company network.",
      "story": "Ollie confesses the CD blackmail to Angela instead of obeying Cisco. In Episode 4, Angela takes matters into her own hands: she uses Ollie's Allsafe ID to get into the office and runs the infected CD, sabotaging the network of the security firm that protects E Corp. The hidden trojan is not discovered until much later in the season.",
      "howItWorks": "An insider threat is when the danger comes from someone already trusted: an employee, contractor or partner. Firewalls are built to keep strangers out, but an insider already has a badge, a desk and a login. It's like a castle with huge walls where someone inside simply opens the gate. Attackers often recruit or pressure insiders with money or blackmail because it's far easier than breaking in from outside.",
      "onScreen": [
        "Ollie's Allsafe ID used to get into the office",
        "The malicious CD inserted into an Allsafe computer"
      ],
      "realism": {
        "score": 5,
        "note": "Very realistic. While the trojan still sits undetected in Allsafe's network, GeekWire points out that organizations take on average over 80 days to learn they've been breached, because modern malware is quiet and persistent."
      },
      "glossary": [
        {
          "term": "Insider threat",
          "definition": "Risk from people who already have legitimate access to an organization."
        },
        {
          "term": "Foothold",
          "definition": "An attacker's first bit of access inside a network, used to go further."
        },
        {
          "term": "Dwell time",
          "definition": "How long an attacker stays hidden in a network before being discovered."
        }
      ],
      "realWorld": [
        {
          "name": "Tesla insider ransomware plot foiled",
          "date": "2020-08-22",
          "relation": "after",
          "description": "Five years after this episode, a Russian national offered a Tesla employee $1 million to plant malware on the company's network. Unlike Angela, the employee reported it, and the FBI arrested the recruiter. It's a real case of attackers trying to buy an insider instead of hacking in.",
          "sources": [
            {
              "title": "Fortune: FBI foils Russian hacker plot at Tesla's Nevada factory",
              "url": "https://fortune.com/2020/08/28/fbi-russian-hacker-plot-tesla-factory-nevada/"
            },
            {
              "title": "SecurityWeek: Russian indicted for attempting to recruit Tesla employee to install malware",
              "url": "https://www.securityweek.com/russian-indicted-attempting-recruit-tesla-employee-install-malware/"
            }
          ]
        }
      ],
      "defense": "Companies limit access to what each person actually needs, log badge and computer activity, and block unknown discs and drives. Employees who are pressured or blackmailed should report it. Security teams can help.",
      "sources": [
        {
          "title": "Wikipedia: eps1.3_da3m0ns.mp4",
          "url": "https://en.wikipedia.org/wiki/Eps1.3_da3m0ns.mp4"
        },
        {
          "title": "GeekWire: Mr. Robot Rewind, true-to-life tech moments in episode 7",
          "url": "https://www.geekwire.com/2015/mr-robot-rewind-true-to-life-tech-moments-in-a-hack-free-episode-7/"
        },
        {
          "title": "Proofpoint: Mr. Robot hacks and how to prevent them",
          "url": "https://www.proofpoint.com/us/blog/insider-threat-management/mr-robot-hacks-and-how-prevent-them"
        }
      ]
    },
    {
      "id": "s1-steel-mountain-entry",
      "episode": "S01E05",
      "order": 10,
      "storyDate": null,
      "title": "Talking Past Steel Mountain's Front Door",
      "categories": [
        "Social Engineering",
        "OSINT",
        "Physical Access",
        "Wireless"
      ],
      "difficulty": "intermediate",
      "summary": "fsociety clones a badge, fakes a Wikipedia page, and sends a spoofed text to walk Elliot into a high-security data vault.",
      "story": "To get inside Steel Mountain, Mr. Robot clones an employee's key card in a coffee shop with an RFID reader hidden in his messenger bag. Elliot poses as a visitor with a cover identity backed by a fake online presence. Inside, he talks an employee named Bill into an unscheduled tour. When a new supervisor threatens the plan, the crew sends her a spoofed text that appears to come from her husband's phone, hoping to distract her.",
      "howItWorks": "Many office badges use older 125kHz RFID chips that simply broadcast an ID number whenever a reader is close, like shouting your house key's shape to anyone nearby. A hidden reader can record it and write it onto a blank card. SMS spoofing fakes the sender name on a text message, the way someone can write any return address on an envelope. OSINT (researching people's public posts) tells attackers which buttons to push. Put together, it's a confidence trick: technology opens the door, and people hold it open.",
      "onScreen": [
        "RFID badge cloner hidden in a messenger bag",
        "The Social-Engineer Toolkit (SET) used to send a spoofed SMS",
        "Elliot sweet-talking Steel Mountain staff"
      ],
      "realism": {
        "score": 4,
        "note": "GeekWire called the coffee-shop badge cloning 'completely accurate' and said SET 'really works as advertised.' Its nitpicks: real attackers would gather social media details with automated tools like Maltego, and Elliot seemed oddly unsure of himself, when social engineering is all about confidence."
      },
      "glossary": [
        {
          "term": "RFID",
          "definition": "Radio chips that share an ID wirelessly, used in badges, pet chips and tags."
        },
        {
          "term": "Badge cloning",
          "definition": "Copying an access card's data onto a blank card."
        },
        {
          "term": "SMS spoofing",
          "definition": "Faking who a text message appears to come from."
        },
        {
          "term": "Social engineering",
          "definition": "Manipulating people, rather than computers, to get access."
        }
      ],
      "realWorld": [
        {
          "name": "Tastic RFID Thief unveiled at Black Hat",
          "date": "2013-08-01",
          "relation": "before",
          "description": "Two years before the episode, researcher Francis Brown showed a long-range badge reader that could hide in a backpack and copy employee badges from about 3 feet away as you walked past them, almost exactly Mr. Robot's café bump.",
          "sources": [
            {
              "title": "InfoconDB: RFID Hacking, Live Free or RFID Hard (Black Hat 2013)",
              "url": "https://infocondb.org/con/black-hat/black-hat-usa-2013/rfid-hacking-live-free-or-rfid-hard"
            },
            {
              "title": "Network World: No building access card? No problem",
              "url": "https://www.networkworld.com/article/941646/no-building-access-card-no-problem-if-you-have-new-def-con-tools.html"
            }
          ]
        },
        {
          "name": "The Robin Sage experiment",
          "date": "2010-07",
          "relation": "before",
          "description": "A researcher created a completely fake online persona, 'Robin Sage', and fooled hundreds of military and security professionals into connecting and sharing information. It proves that a made-up online identity, like Elliot's Steel Mountain cover story, can be very convincing.",
          "sources": [
            {
              "title": "CSO Online: The Robin Sage experiment, fake profile fools security pros",
              "url": "https://www.csoonline.com/article/2124301/the-robin-sage-experiment--fake-profile-fools-security-pros.html"
            },
            {
              "title": "Wikipedia: Robin Sage",
              "url": "https://en.wikipedia.org/wiki/Robin_Sage"
            }
          ]
        },
        {
          "name": "2020 Twitter hack",
          "date": "2020-07-15",
          "relation": "after",
          "description": "Five years later, attackers researched Twitter employees online, then talked them into giving up access over the phone and hijacked 130 famous accounts. That's social engineering powered by OSINT, Steel Mountain-style.",
          "sources": [
            {
              "title": "Dark Reading: Twitter employees compromised in phone spear-phishing attack",
              "url": "https://www.darkreading.com/attacks-breaches/twitter-employees-compromised-in-phone-spear-phishing-attack/d/d-id/1338512"
            },
            {
              "title": "Wikipedia: 2020 Twitter account hijacking",
              "url": "https://en.wikipedia.org/wiki/2020_Twitter_account_hijacking"
            }
          ]
        }
      ],
      "defense": "Organizations should move to modern encrypted badges, check visitors' identities through official channels, and train staff to verify surprising messages by calling back. Everyone should limit how much personal detail they share publicly.",
      "sources": [
        {
          "title": "Wikipedia: eps1.4_3xpl0its.wmv",
          "url": "https://en.wikipedia.org/wiki/Eps1.4_3xpl0its.wmv"
        },
        {
          "title": "GeekWire: Mr. Robot Rewind, analyzing human exploits in a wild episode 5",
          "url": "https://www.geekwire.com/2015/mr-robot-rewind-analyzing-human-exploits-in-a-wild-episode-5/"
        },
        {
          "title": "Utku Sen: Mr Robot Season 1 hack scene review (Turkish)",
          "url": "https://utkusen.substack.com/p/mr-robot-1-sezon-hack-sahnelerinin-incelemesi-66aa40bc776b"
        }
      ]
    },
    {
      "id": "s1-steel-mountain-raspberry-pi",
      "episode": "S01E05",
      "order": 11,
      "storyDate": null,
      "title": "A Raspberry Pi in the Climate Control",
      "categories": [
        "Hardware/USB",
        "ICS/SCADA",
        "Physical Access",
        "Network Intrusion"
      ],
      "difficulty": "intermediate",
      "summary": "Elliot hides a tiny computer in Steel Mountain's heating and cooling system so fsociety can later cook E Corp's backup tapes.",
      "story": "In Episode 4, the plan is laid out: plant a Raspberry Pi on Steel Mountain's climate-control system so fsociety can later raise the temperature and destroy E Corp's magnetic tape backups. In Episode 5, Elliot gets past the front door, finds the climate-control unit tucked in a closet, connects the Pi and walks out, though not before a tense encounter with Tyrell, who knows Elliot framed Colby.",
      "howItWorks": "A Raspberry Pi is a credit-card-sized computer that costs about $35. Hidden inside a building and connected to its systems, it can give an outsider a secret door, like leaving a walkie-talkie taped under a desk. Building systems such as heating and cooling (HVAC) are often connected to networks but watched less carefully than office computers. Magnetic backup tapes are sensitive to heat, so control of the thermostat becomes control of the data.",
      "onScreen": [
        "Raspberry Pi attached to Steel Mountain's climate-control unit",
        "Steel Mountain's climate-control system (later named 'Airdream')",
        "Tape backup storage"
      ],
      "realism": {
        "score": 4,
        "note": "GeekWire called hiding a Raspberry Pi for remote access a 'great technical win', since real-world hackers have long planted small hidden devices the same way. The control unit sitting in a random closet in a bathroom was the far-fetched part."
      },
      "glossary": [
        {
          "term": "Raspberry Pi",
          "definition": "A tiny, cheap computer often used for hobby projects, and sometimes for hacking."
        },
        {
          "term": "Drop box",
          "definition": "A small device hidden inside a target's building to give remote network access."
        },
        {
          "term": "HVAC",
          "definition": "Heating, ventilation and air conditioning systems."
        },
        {
          "term": "Network segmentation",
          "definition": "Dividing a network into walled-off zones so one weak spot can't reach everything."
        }
      ],
      "realWorld": [
        {
          "name": "Target breach through an HVAC vendor",
          "date": "2013-11-15",
          "relation": "before",
          "description": "Attackers reportedly got into Target's network using login details stolen from its heating and refrigeration contractor, then stole about 40 million credit card numbers. It's the famous real case of 'the HVAC side door', which the show turned into a physical device.",
          "sources": [
            {
              "title": "NPR: HVAC firm reportedly linked to Target's data breach",
              "url": "https://www.npr.org/sections/thetwo-way/2014/02/05/272101928/u-s-hvac-firm-reportedly-linked-to-target-s-data-security-breach"
            },
            {
              "title": "SecurityWeek: Target HVAC contractor says it was breached by hackers",
              "url": "https://www.securityweek.com/target-hvac-contractor-says-it-was-breached-hackers/"
            },
            {
              "title": "Wikipedia: 2013 Target data breach",
              "url": "https://en.wikipedia.org/wiki/2013_Target_data_breach"
            }
          ]
        },
        {
          "name": "Casino hacked through a fish tank thermometer",
          "date": "2018-04",
          "relation": "after",
          "description": "In April 2018, Darktrace's CEO revealed that hackers had broken into a casino through an internet-connected fish tank thermometer and pulled out its high-roller database. A temperature gadget as the way in sounds just like Steel Mountain.",
          "sources": [
            {
              "title": "Security Affairs: Casino high-roller list stolen through a connected fish tank",
              "url": "https://securityaffairs.com/71433/hacking/fish-tank-hack.html"
            },
            {
              "title": "Techdirt: A casino was hacked through a fish tank thermometer",
              "url": "https://www.techdirt.com/2018/04/16/casino-was-hacked-thanks-to-internet-broken-things-fish-tank-thermometer"
            }
          ]
        }
      ],
      "defense": "Keep building systems and smart devices on separate networks from important data, watch for unknown devices plugging in, and physically lock equipment closets.",
      "sources": [
        {
          "title": "Wikipedia: eps1.3_da3m0ns.mp4",
          "url": "https://en.wikipedia.org/wiki/Eps1.3_da3m0ns.mp4"
        },
        {
          "title": "Wikipedia: eps1.4_3xpl0its.wmv",
          "url": "https://en.wikipedia.org/wiki/Eps1.4_3xpl0its.wmv"
        },
        {
          "title": "GeekWire: Mr. Robot Rewind, analyzing human exploits in a wild episode 5",
          "url": "https://www.geekwire.com/2015/mr-robot-rewind-analyzing-human-exploits-in-a-wild-episode-5/"
        },
        {
          "title": "Network World: No building access card? No problem with new Def Con tools",
          "url": "https://www.networkworld.com/article/941646/no-building-access-card-no-problem-if-you-have-new-def-con-tools.html"
        }
      ]
    },
    {
      "id": "s1-prison-usb-drop",
      "episode": "S01E06",
      "order": 12,
      "storyDate": null,
      "title": "Darlene's USB Drop at the Prison",
      "categories": [
        "Hardware/USB",
        "Malware",
        "Social Engineering"
      ],
      "difficulty": "beginner",
      "summary": "Darlene scatters infected USB sticks outside a prison, and a guard plugs one in, but antivirus catches it.",
      "story": "Fernando Vera has Shayla kidnapped to force Elliot to break him out of prison. Darlene builds malware and drops infected USB sticks near the prison, and a guard picks one up and plugs it into a prison computer. Antivirus blocks the off-the-shelf malware, so Elliot mocks her 'script kiddie' technique and has to find another way in.",
      "howItWorks": "A USB drop relies on curiosity: people find a lost drive and plug it in to see what's on it or who owns it. The drive can carry malware that runs when files are opened, or be specially built to pretend to be a keyboard and type commands by itself. It's the digital version of leaving a poisoned candy on the sidewalk. Antivirus often catches well-known malware, which is exactly what happened to Darlene's unmodified tool.",
      "onScreen": [
        "USB flash drives scattered near the prison",
        "A guard plugging a found drive into a prison computer",
        "Antivirus blocking the payload",
        "An unmodified, well-known backdoor payload (a security researcher identified it as Metasploit's Meterpreter)"
      ],
      "realism": {
        "score": 4,
        "note": "GeekWire praised the show for letting antivirus catch common malware. Nitpicks: seeing so many USB sticks in one small spot would make even a non-techie suspicious, and a skilled attacker would disguise the malware."
      },
      "glossary": [
        {
          "term": "USB drop",
          "definition": "Leaving infected drives where victims will find and plug them in."
        },
        {
          "term": "Script kiddie",
          "definition": "Insult for someone who uses ready-made hacking tools without understanding them."
        },
        {
          "term": "Antivirus",
          "definition": "Software that spots and blocks known malicious programs."
        },
        {
          "term": "Payload",
          "definition": "The part of malware that does the actual damage or spying."
        }
      ],
      "realWorld": [
        {
          "name": "Stuxnet discovered",
          "date": "2010-06-17",
          "relation": "before",
          "description": "Stuxnet, a cyberweapon that sabotaged Iran's nuclear centrifuges, is believed to have crossed into isolated networks on infected USB drives. It made the 'just plug it in' attack world-famous.",
          "sources": [
            {
              "title": "Wikipedia: Stuxnet",
              "url": "https://en.wikipedia.org/wiki/Stuxnet"
            },
            {
              "title": "IEEE Spectrum: The real story of Stuxnet",
              "url": "https://spectrum.ieee.org/the-real-story-of-stuxnet"
            }
          ]
        },
        {
          "name": "BadUSB research at Black Hat",
          "date": "2014-08-07",
          "relation": "before",
          "description": "Researchers showed that a USB device's own chip could be reprogrammed to secretly act as a keyboard or network card, out of reach of antivirus. This is why security pros treat every unknown USB device as dangerous.",
          "sources": [
            {
              "title": "InfoconDB: BadUSB, On Accessories that Turn Evil",
              "url": "https://infocondb.org/con/black-hat/black-hat-usa-2014/badusb-on-accessories-that-turn-evil"
            },
            {
              "title": "Computerworld: Panic, stop using USB, it's fundamentally broken",
              "url": "https://www.computerworld.com/article/2476621/malware-vulnerabilities/panic--stop-using-usb--it-s---fundamentally-broken-----badusb.html"
            },
            {
              "title": "Wikipedia: BadUSB",
              "url": "https://en.wikipedia.org/wiki/BadUSB"
            }
          ]
        },
        {
          "name": "USB drop study: 48% plug in found drives",
          "date": "2016-04",
          "relation": "after",
          "description": "Less than a year after the episode, researchers dropped 297 USB drives around a university campus and found that people plugged in and opened files on roughly half of them, the first within minutes. Science confirmed that Darlene's trick works.",
          "sources": [
            {
              "title": "Google Research: Users really do plug in USB drives they find",
              "url": "https://research.google/pubs/users-really-do-plug-in-usb-drives-they-find/"
            },
            {
              "title": "University of Illinois: IT security, strange flash drives",
              "url": "https://grainger.illinois.edu/news/media-mentions/25366"
            }
          ]
        }
      ],
      "defense": "Never plug in a USB drive you found. Hand it to IT or security. Companies can block unknown USB devices and keep antivirus up to date.",
      "sources": [
        {
          "title": "Wikipedia: eps1.5_br4ve-trave1er.asf",
          "url": "https://en.wikipedia.org/wiki/Eps1.5_br4ve-trave1er.asf"
        },
        {
          "title": "GeekWire: Mr. Robot Rewind, hunting for flaws in an intense episode 6",
          "url": "https://www.geekwire.com/2015/mr-robot-rewind-hunting-for-flaws-in-an-intense-episode-6/"
        },
        {
          "title": "Proofpoint: Mr. Robot hacks and how to prevent them",
          "url": "https://www.proofpoint.com/us/blog/insider-threat-management/mr-robot-hacks-and-how-prevent-them"
        },
        {
          "title": "Utku Sen: Mr Robot Season 1 hack scene review (Turkish)",
          "url": "https://utkusen.substack.com/p/mr-robot-1-sezon-hack-sahnelerinin-incelemesi-66aa40bc776b"
        }
      ]
    },
    {
      "id": "s1-vera-prison-break",
      "episode": "S01E06",
      "order": 13,
      "storyDate": null,
      "title": "Bluetooth to Police Car to Prison Cell Doors",
      "categories": [
        "Wireless",
        "ICS/SCADA",
        "Network Intrusion"
      ],
      "difficulty": "advanced",
      "summary": "Elliot hops from a police car's Bluetooth into the prison network and opens every cell door at once.",
      "story": "Inside the prison, Elliot finds the Wi-Fi uses WPA2, which he calls 'borderline unhackable.' He turns to a guard's police cruiser parked outside, targets its laptop over Bluetooth, downloads his attack package over FTP and uses the laptop's cellular connection to reach the prison network. That night he opens all the cells at once so Vera's escape won't stand out, and Vera walks out with the other inmates. Vera then has his brother killed, and Elliot finds Shayla dead in the brother's car trunk.",
      "howItWorks": "Bluetooth connects nearby gadgets like keyboards and headphones. If a device is left 'discoverable' and its pairing is weak, an attacker nearby may trick it into trusting a fake device. That's like convincing a door that your voice is the owner's. Once on a trusted laptop, an attacker can 'pivot' through it to other networks it connects to. Prisons use industrial controllers (PLCs) to lock and unlock doors, and if those controllers are reachable, a command can flip them all at once.",
      "onScreen": [
        "Bluetooth scanning tools (hcitool, csr_sniffer)",
        "A tool named 'PLCpackage.exe' downloaded over FTP",
        "All cell doors unlocking at once"
      ],
      "realism": {
        "score": 3,
        "note": "GeekWire called the Bluetooth step 'the least technically accurate hack of the bunch', because the sniffing tools shown can discover devices but not pretend to be a keyboard. Downloading the payload over FTP was legitimate, and hijacking industrial controllers is real, but the jump from a cop's laptop to the cell-door controllers would take far more work than shown."
      },
      "glossary": [
        {
          "term": "Bluetooth",
          "definition": "Short-range wireless tech for connecting nearby devices."
        },
        {
          "term": "Pivoting",
          "definition": "Using one hacked machine as a stepping stone to reach others."
        },
        {
          "term": "WPA2",
          "definition": "A common Wi-Fi security standard. It's strong if the password is strong."
        },
        {
          "term": "PLC",
          "definition": "A rugged mini-computer that controls machines, like door locks or motors."
        }
      ],
      "realWorld": [
        {
          "name": "Researchers show prison cell doors can be hacked",
          "date": "2011-08",
          "relation": "before",
          "description": "Inspired by Stuxnet, researchers Teague Newman, Tiffany Rad and John Strauchs showed at DEF CON 19 that the PLCs in many prisons could be made to open cell doors remotely. US officials later confirmed the risk. The show's prison break is built on this research.",
          "sources": [
            {
              "title": "Route Fifty: Stuxnet-style attack could wreak havoc at prisons, researchers say",
              "url": "https://route-fifty.com/cybersecurity/2011/08/stuxnet-style-attack-could-wreak-havoc-at-prisons-researchers-say/282357"
            },
            {
              "title": "Help Net Security: SCADA and PLC vulnerabilities in correctional facilities",
              "url": "https://www.helpnetsecurity.com/2011/12/28/scada-and-plc-vulnerabilities-in-correctional-facilities/"
            },
            {
              "title": "InfoconDB: SCADA & PLCs in Correctional Facilities (DEF CON 19)",
              "url": "https://infocondb.org/con/def-con/def-con-19/scada-plcs-in-correctional-facilities-the-nightmare-before-christmas"
            },
            {
              "title": "Route Fifty: Feds confirm prisons vulnerable to Stuxnet-like attack",
              "url": "https://www.route-fifty.com/cybersecurity/2011/11/feds-confirm-prisons-vulnerable-to-stuxnet-like-attack/282030/"
            }
          ]
        },
        {
          "name": "Jeep Cherokee hacked on the highway",
          "date": "2015-07-21",
          "relation": "concurrent",
          "description": "Eight days before this episode aired, WIRED showed researchers remotely taking control of a Jeep through its wireless entertainment system and killing it on the highway. Hacking vehicles over the air was suddenly real news the same month Elliot hacked a police car.",
          "sources": [
            {
              "title": "PBS NewsHour: Hacking researchers kill car engine on highway",
              "url": "https://www.pbs.org/newshour/show/hacking-researchers-kill-car-engine-highway-send-message-automakers"
            },
            {
              "title": "NPR: The ghost in the car may be a hacker",
              "url": "https://www.npr.org/sections/alltechconsidered/2015/07/21/424988397/the-ghost-in-the-car-may-be-a-hacker"
            },
            {
              "title": "WIRED: Hackers remotely kill a Jeep on the highway, with me in it",
              "url": "https://www.wired.com/2015/07/hackers-remotely-kill-jeep-highway/"
            }
          ]
        },
        {
          "name": "Michigan man hacks jail to free an inmate",
          "date": "2017-03",
          "relation": "after",
          "description": "About two years after the episode, Konrads Voits used phishing emails and phone calls posing as IT staff to break into Washtenaw County, Michigan's jail computer systems and tried to change records so an inmate would be released early. Staff caught it, and he was later sentenced to prison himself. Real life copied the show's goal, with social engineering instead of Bluetooth.",
          "sources": [
            {
              "title": "US DOJ: Ann Arbor man pleads guilty in computer intrusion case",
              "url": "https://www.justice.gov/usao-edmi/pr/ann-arbor-man-pleads-guilty-computer-intrusion-case"
            },
            {
              "title": "US DOJ: Ypsilanti man sentenced in computer intrusion case",
              "url": "https://www.justice.gov/usao-edmi/pr/ypsilanti-man-sentenced-computer-intrusion-case"
            }
          ]
        }
      ],
      "defense": "Turn off Bluetooth discoverability when you don't need it and keep devices updated. Facilities should keep door and machine controllers on isolated networks with no path from laptops or the internet.",
      "sources": [
        {
          "title": "Wikipedia: eps1.5_br4ve-trave1er.asf",
          "url": "https://en.wikipedia.org/wiki/Eps1.5_br4ve-trave1er.asf"
        },
        {
          "title": "GeekWire: Mr. Robot Rewind, hunting for flaws in an intense episode 6",
          "url": "https://www.geekwire.com/2015/mr-robot-rewind-hunting-for-flaws-in-an-intense-episode-6/"
        }
      ]
    },
    {
      "id": "s1-elliot-cd-stash",
      "episode": "S01E07",
      "order": 14,
      "storyDate": null,
      "title": "Elliot's Secret CD Collection",
      "categories": [
        "Cryptography",
        "Anonymity/OPSEC",
        "Forensics"
      ],
      "difficulty": "intermediate",
      "summary": "Elliot stores the records of everyone he's hacked on CDs disguised as music albums.",
      "story": "In Episode 7, Elliot finally confesses to Krista that he has been hacking everyone around him, including her. Throughout the season he burns his hacks and digital mementos onto CD-Rs labeled like music albums, so his stash looks like an ordinary music collection; the show depicts the real steganography tool DeepSound for hiding files inside audio tracks. In Episode 8, an unlabeled CD in his apartment holds family photos that reveal the man Elliot sees as Mr. Robot is his father.",
      "howItWorks": "Steganography means hiding a message inside something ordinary so nobody knows it's there. That's different from encryption, which scrambles a message so it can't be read but makes it obvious that a secret exists. Programs like DeepSound tuck files into tiny, inaudible changes in a song's audio data and lock them with a password. It's like writing a note in invisible ink between the lines of a birthday card. Anyone flipping through Elliot's CDs just sees a music collection.",
      "onScreen": [
        "CD-Rs labeled with band and album names",
        "DeepSound steganography software"
      ],
      "realism": {
        "score": 3,
        "note": "The technique and the tool are real. GeekWire still questioned the habit: saving evidence of his crimes, protected only by weak mislabeling, seems uncharacteristic of a hacker of Elliot's caliber, and the reviewer hoped he was at least encrypting the data."
      },
      "glossary": [
        {
          "term": "Steganography",
          "definition": "Hiding secret data inside an ordinary-looking file, like a song or photo."
        },
        {
          "term": "Encryption",
          "definition": "Scrambling data so only someone with the key can read it."
        },
        {
          "term": "OPSEC",
          "definition": "Operational security: habits that keep your secret activities from being discovered."
        }
      ],
      "realWorld": [
        {
          "name": "Russian 'Illegals' spy ring caught",
          "date": "2010-06-27",
          "relation": "before",
          "description": "The FBI arrested ten Russian deep-cover spies living in US suburbs. Court papers said they hid encrypted messages inside ordinary images posted on public websites, which is steganography used for real espionage.",
          "sources": [
            {
              "title": "Dark Reading: Alleged Russian spies used steganography to conceal communications",
              "url": "https://www.darkreading.com/risk/busted-alleged-russian-spies-used-steganography-to-conceal-communications/d/d-id/1133884"
            },
            {
              "title": "Wikipedia: Illegals Program",
              "url": "https://en.wikipedia.org/wiki/Illegals_Program"
            }
          ]
        },
        {
          "name": "Stegano malvertising campaign",
          "date": "2016-12-06",
          "relation": "after",
          "description": "About a year after the episode, ESET found criminals hiding malicious code in the pixels of online banner ads on major websites, shown to over a million people. Steganography had moved from spy craft to everyday cybercrime.",
          "sources": [
            {
              "title": "WeLiveSecurity: Stegano exploit kit poisoning pixels",
              "url": "https://www.welivesecurity.com/2016/12/06/stegano-exploit-kit"
            }
          ]
        }
      ],
      "defense": "Defenders use forensic tools that look for files whose size or statistics don't fit. For individuals, the lesson is OPSEC: sensitive data should be encrypted and kept only as long as truly needed.",
      "sources": [
        {
          "title": "Wikipedia: eps1.6_v1ew-s0urce.flv",
          "url": "https://en.wikipedia.org/wiki/Eps1.6_v1ew-s0urce.flv"
        },
        {
          "title": "GeekWire: Mr. Robot Rewind, true-to-life tech moments in episode 7",
          "url": "https://www.geekwire.com/2015/mr-robot-rewind-true-to-life-tech-moments-in-a-hack-free-episode-7/"
        },
        {
          "title": "Cybrary: Steganography, hide data in media files like Mr. Robot",
          "url": "https://www.cybrary.it/blog/steganography-hide-data-media-files-mr-robot-hack"
        },
        {
          "title": "Wikipedia: eps1.7_wh1ter0se.m4v",
          "url": "https://en.wikipedia.org/wiki/Eps1.7_wh1ter0se.m4v"
        }
      ]
    },
    {
      "id": "s1-gideon-honeypot",
      "episode": "S01E08",
      "order": 15,
      "storyDate": null,
      "title": "Gideon's Honeypot and Elliot's Distraction",
      "categories": [
        "Forensics",
        "Social Engineering",
        "Network Intrusion"
      ],
      "difficulty": "intermediate",
      "summary": "Allsafe sets a trap to watch the attackers, and Elliot uses a staged distraction to secretly shut it down.",
      "story": "Gideon reveals that during the Allsafe investigation he turned E Corp's hacked server into a honeypot to watch the attackers. The Dark Army leads Elliot to a Faraday cage room to meet their leader, Whiterose, who says they backed out because of the honeypot and gives him two days to shut it down. Elliot has Darlene broadcast an fsociety message to Allsafe, and while everyone is distracted, he gets into Gideon's phone and removes the honeypot's service order.",
      "howItWorks": "A honeypot is a decoy system left open on purpose so defenders can watch what attackers do, like a bait car the police leave unlocked with hidden cameras. Attackers who notice a honeypot back off, which is why the Dark Army fled. A Faraday cage is a metal-lined room that blocks radio signals, so phones inside can't call, text or be tracked. Elliot's distraction is classic social engineering: give everyone something loud to look at while the real move happens quietly.",
      "onScreen": [
        "A Faraday cage room that blocks phone signals",
        "An fsociety message broadcast to Allsafe",
        "Gideon's phone and the honeypot service order"
      ],
      "realism": {
        "score": 4,
        "note": "Honeypots and Faraday cages are real security tools, and distraction is a real social engineering tactic. The show glosses over exactly how Elliot got into Gideon's phone so quickly."
      },
      "glossary": [
        {
          "term": "Honeypot",
          "definition": "A decoy computer that lures attackers so defenders can study them."
        },
        {
          "term": "Faraday cage",
          "definition": "An enclosure that blocks radio signals, such as phone and Wi-Fi."
        },
        {
          "term": "Threat intelligence",
          "definition": "Knowledge about attackers' tools and habits, often gathered from traps like honeypots."
        }
      ],
      "realWorld": [
        {
          "name": "The Cuckoo's Egg honeypot",
          "date": "1986",
          "relation": "before",
          "description": "Starting in 1986, Berkeley astronomer Clifford Stoll traced a 75-cent accounting error to an intruder, then baited him with a fake trove of secret military documents to keep him online long enough to be traced. The hacker turned out to be selling information to the KGB. It's one of the first documented honeypots.",
          "sources": [
            {
              "title": "Wikipedia: Clifford Stoll",
              "url": "https://en.wikipedia.org/wiki/Clifford_Stoll"
            },
            {
              "title": "Wikipedia: The Cuckoo's Egg (book)",
              "url": "https://en.wikipedia.org/wiki/The_Cuckoo%27s_Egg_(book)"
            }
          ]
        },
        {
          "name": "Kaspersky reveals it was hacked by Duqu 2.0",
          "date": "2015-06-10",
          "relation": "before",
          "description": "Two months before this episode, the security company Kaspersky admitted that nation-state attackers had been hiding in its own network for months. Like Allsafe, it proved that even security firms get breached.",
          "sources": [
            {
              "title": "Kaspersky: Duqu is back, Kaspersky Lab reveals cyberattack on its corporate network",
              "url": "https://www.kaspersky.com/about/press-releases/duqu-is-back-kaspersky-lab-reveals-cyberattack-on-its-corporate-network-that-also-hit-high-profile-victims-in-western-countries-the-middle-east-and-asia"
            },
            {
              "title": "The Register: Duqu 2.0 hits Kaspersky Lab",
              "url": "https://www.theregister.com/2015/06/10/duqu2_hits_kaspersky_lab_iran_nuclear/"
            },
            {
              "title": "Wikipedia: Duqu 2.0",
              "url": "https://en.wikipedia.org/wiki/Duqu_2.0"
            }
          ]
        }
      ],
      "defense": "Defenders can use honeypots themselves to spot intruders early. Lock your phone and be extra alert when something attention-grabbing suddenly happens around you, because distractions are a favorite trick.",
      "sources": [
        {
          "title": "Wikipedia: eps1.7_wh1ter0se.m4v",
          "url": "https://en.wikipedia.org/wiki/Eps1.7_wh1ter0se.m4v"
        }
      ]
    },
    {
      "id": "s1-encrypt-delete-key",
      "episode": "S01E09",
      "order": 16,
      "storyDate": null,
      "title": "The Master Plan: Encrypt Everything, Delete the Key",
      "categories": [
        "Cryptography",
        "Malware",
        "Ransomware"
      ],
      "difficulty": "intermediate",
      "summary": "Elliot reveals fsociety's endgame: lock all of E Corp's financial records with encryption and throw away the key.",
      "story": "After realizing he has taken on the persona of his dead father, Mr. Robot, Elliot agrees to work with Tyrell at the fsociety arcade hideout. There he lays out the hack: they already have access to E Corp's financial data, the redundant backups have been taken out of the equation through Steel Mountain's hacked 'Airdream' climate system, and the files will be encrypted with a key that deletes itself. Without the key, nobody, including E Corp, can read the debt records again.",
      "howItWorks": "Encryption scrambles data using a mathematical key. Strong encryption like AES is so tough that without the key, guessing it would take longer than the age of the universe. Ransomware criminals encrypt victims' files and sell the key back. fsociety does the same thing but destroys the key, like locking every file in a safe and melting the only key. Wiping the backups first matters, because backups are how companies normally recover.",
      "onScreen": [
        "The fsociety arcade hideout at Coney Island",
        "Elliot explaining the plan to Tyrell"
      ],
      "realism": {
        "score": 4,
        "note": "The cryptography is sound and works the way ransomware does. GeekWire questioned the choice: if your goal is to destroy data, encrypting it is a waste of time, and the only reason to encrypt is if you want a chance of recovery later (which later seasons explore)."
      },
      "glossary": [
        {
          "term": "AES",
          "definition": "A widely used, very strong encryption standard."
        },
        {
          "term": "Encryption key",
          "definition": "The secret value needed to lock and unlock encrypted data."
        },
        {
          "term": "Ransomware",
          "definition": "Malware that encrypts your files and demands payment for the key."
        },
        {
          "term": "Backup",
          "definition": "A separate copy of data used to recover after loss or attack."
        }
      ],
      "realWorld": [
        {
          "name": "CryptoLocker ransomware",
          "date": "2013-09",
          "relation": "before",
          "description": "CryptoLocker was one of the first big ransomware outbreaks. It locked files with strong encryption and held the unlock key on criminals' servers until victims paid. The real-world 'encrypt it and control the key' playbook existed before the show.",
          "sources": [
            {
              "title": "Wikipedia: CryptoLocker",
              "url": "https://en.wikipedia.org/wiki/CryptoLocker"
            },
            {
              "title": "Bitdefender: On CryptoLocker and the malware delivery platform behind it",
              "url": "https://www.bitdefender.com/en-us/blog/labs/on-cryptolocker-and-the-commercial-malware-delivery-platform-behind-it"
            }
          ]
        },
        {
          "name": "WannaCry",
          "date": "2017-05-12",
          "relation": "after",
          "description": "Two years after the episode, WannaCry ransomware encrypted more than 200,000 computers worldwide, disrupting Britain's National Health Service. It showed how encryption at scale can paralyze huge organizations, like E Corp.",
          "sources": [
            {
              "title": "UK National Audit Office: Investigation, WannaCry cyber attack and the NHS",
              "url": "https://www.nao.org.uk/wp-content/uploads/2017/10/Investigation-WannaCry-cyber-attack-and-the-NHS-Summary.pdf"
            },
            {
              "title": "Wikipedia: WannaCry ransomware attack",
              "url": "https://en.wikipedia.org/wiki/WannaCry_ransomware_attack"
            }
          ]
        },
        {
          "name": "NotPetya",
          "date": "2017-06-27",
          "relation": "after",
          "description": "NotPetya looked like ransomware but was really a 'wiper': it had no working way to decrypt, so paying couldn't restore files. That's essentially fsociety's 'encrypt and throw away the key' made real, causing an estimated billions in damage worldwide.",
          "sources": [
            {
              "title": "CCDCOE: NotPetya (2017)",
              "url": "https://cyberlaw.ccdcoe.org/wiki/NotPetya_(2017)"
            },
            {
              "title": "CSO Online: 5 years after NotPetya, lessons learned",
              "url": "https://www.csoonline.com/article/3664930/5-years-after-notpetya-lessons-learned.html"
            },
            {
              "title": "Wikipedia: Petya and NotPetya",
              "url": "https://en.wikipedia.org/wiki/Petya_(malware_family)"
            }
          ]
        }
      ],
      "defense": "Keep regular backups that are offline or can't be changed, and test restoring them. Patch systems and limit admin access so malware can't spread everywhere at once.",
      "sources": [
        {
          "title": "Wikipedia: eps1.8_m1rr0r1ng.qt",
          "url": "https://en.wikipedia.org/wiki/Eps1.8_m1rr0r1ng.qt"
        },
        {
          "title": "GeekWire: Mr. Robot Rewind, perfect techie atmosphere in episode 9",
          "url": "https://www.geekwire.com/2015/mr-robot-rewind-perfect-techie-atmosphere-despite-no-hacks-in-episode-9/"
        },
        {
          "title": "GeekWire: Mr. Robot Rewind, hacking the world to pieces in the season one finale",
          "url": "https://www.geekwire.com/2015/mr-robot-rewind-hacking-the-world-to-pieces-in-the-season-one-finale/"
        }
      ]
    },
    {
      "id": "s1-five-nine-aftermath",
      "episode": "S01E10",
      "order": 17,
      "storyDate": "2015-05-09",
      "title": "Five/Nine: The Hack That Erased the Debt",
      "categories": [
        "Data Breach/Leak",
        "Forensics",
        "Anonymity/OPSEC",
        "Cryptography"
      ],
      "difficulty": "intermediate",
      "summary": "The 5/9 hack succeeds, E Corp's records are locked forever, and fsociety scrambles to erase its tracks.",
      "story": "Elliot wakes up in Tyrell's car with no memory of the last three days and learns the hack worked: E Corp's financial data is encrypted and the city is in chaos. fsociety covers its tracks by ripping out computers, drilling hard drives, running secure-delete software and burning equipment, and its video claiming credit is cheered by crowds in fsociety masks. On live TV, E Corp executive James Plouffe admits the data can't be recovered. Meanwhile Krista's ex 'Michael', really Lenny, tells her Elliot hacked him and that he identified Elliot through his microchipped dog, Flipper.",
      "howItWorks": "After an attack, hackers try to destroy the evidence investigators would use, a practice called anti-forensics. Simply deleting a file is like tearing a book's index page: the pages are still there. Secure-delete tools overwrite the data, and physically drilling or burning a drive destroys it for good. Proxies (and Tor) bounce traffic through other computers to hide your real location, like forwarding mail through several P.O. boxes. Small oversights still give people away, like Flipper's pet microchip, which is an RFID tag linked to an owner registry.",
      "onScreen": [
        "Drilling through hard drives and pulling fiber links",
        "HD Shredder secure-deletion software",
        "An incinerator for the hardware",
        "fsociety's video taking credit for the hack",
        "Crowds in fsociety masks",
        "An E Corp executive admitting on live TV that the data is unrecoverable"
      ],
      "realism": {
        "score": 4,
        "note": "GeekWire praised the proxy and secure-deletion details as accurate and the dog-microchip trail as 'pretty accurate'. It called the incinerator overkill but effective, noted that real police cyber crime units are quite rare, and pointed out that Lenny garbled the name of the Computer Fraud and Abuse Act."
      },
      "glossary": [
        {
          "term": "Anti-forensics",
          "definition": "Techniques for destroying or hiding the evidence of a hack."
        },
        {
          "term": "Secure deletion",
          "definition": "Overwriting data so it can't be recovered, unlike normal deleting."
        },
        {
          "term": "Proxy",
          "definition": "A middleman computer that forwards your traffic and hides your real address."
        },
        {
          "term": "Microchip (pet)",
          "definition": "A tiny RFID tag under a pet's skin, linked to its owner's contact info."
        }
      ],
      "realWorld": [
        {
          "name": "Rolling Jubilee wipes out medical debt",
          "date": "2012-11",
          "relation": "before",
          "description": "Strike Debt, a group born from the 2011 Occupy Wall Street movement, bought millions of dollars of medical debt for pennies and simply cancelled it. It's the legal, real-world version of fsociety's dream of freeing people from debt.",
          "sources": [
            {
              "title": "The Nation: Strike Debt abolishes $1.1 million of medical debt",
              "url": "https://www.thenation.com/article/archive/strike-debt-abolishes-11-million-medical-debt"
            },
            {
              "title": "Waging Nonviolence: Rolling Jubilee abolished nearly $4 million of student debt",
              "url": "https://wagingnonviolence.org/2014/09/rolling-jubilee-just-abolished-nearly-4-million-student-debt/"
            },
            {
              "title": "Wikipedia: Rolling Jubilee",
              "url": "https://en.wikipedia.org/wiki/Rolling_Jubilee"
            }
          ]
        },
        {
          "name": "Ashley Madison data dump",
          "date": "2015-08-18",
          "relation": "concurrent",
          "description": "About two weeks before the finale aired, hackers calling themselves the Impact Team dumped data on tens of millions of users of the cheating website Ashley Madison. GeekWire noted the finale squeezed in a last-minute reference to the 'Ashley Madison dump', a nod to the hack everyone was talking about that month.",
          "sources": [
            {
              "title": "TechCrunch: Ashley Madison data dumped",
              "url": "https://techcrunch.com/2015/08/19/ashley-madison-data-dumped"
            },
            {
              "title": "Fortra: How did Ashley Madison get hacked? (timeline)",
              "url": "https://www.fortra.com/blog/timeline-ashley-madison-hack"
            },
            {
              "title": "Wikipedia: Ashley Madison data breach",
              "url": "https://en.wikipedia.org/wiki/Ashley_Madison_data_breach"
            },
            {
              "title": "GeekWire: Mr. Robot Rewind, hacking the world to pieces in the season one finale",
              "url": "https://www.geekwire.com/2015/mr-robot-rewind-hacking-the-world-to-pieces-in-the-season-one-finale/"
            }
          ]
        },
        {
          "name": "US sanctions the real 'Evil Corp' hacking gang",
          "date": "2019-12-05",
          "relation": "after",
          "description": "Four years after the finale, the US Treasury sanctioned a Russian cybercrime group known as 'Evil Corp', which used Dridex banking malware to steal more than $100 million. The real gang shares the nickname the show gives E Corp, a reminder that the show's villain-company idea wasn't far from reality.",
          "sources": [
            {
              "title": "US Treasury: Treasury sanctions Evil Corp",
              "url": "https://home.treasury.gov/news/press-releases/sm845"
            },
            {
              "title": "Wikipedia: Evil Corp",
              "url": "https://en.wikipedia.org/wiki/Evil_Corp"
            }
          ]
        }
      ],
      "defense": "Companies keep tamper-proof logs stored off-site so attackers can't erase their tracks, and keep offline backups so encrypted data can be restored. For everyone: report cybercrime to the FBI's IC3 and keep your devices updated.",
      "sources": [
        {
          "title": "Wikipedia: eps1.9_zer0-day.avi",
          "url": "https://en.wikipedia.org/wiki/Eps1.9_zer0-day.avi"
        },
        {
          "title": "GeekWire: Mr. Robot Rewind, hacking the world to pieces in the season one finale",
          "url": "https://www.geekwire.com/2015/mr-robot-rewind-hacking-the-world-to-pieces-in-the-season-one-finale/"
        }
      ]
    }
  ]
});
