window.MR_ROBOT_DATA = window.MR_ROBOT_DATA || [];
window.MR_ROBOT_DATA.push({
  "season": 3,
  "title": "Season 3",
  "year": 2017,
  "episodes": [
    {
      "code": "S03E01",
      "number": 1,
      "title": "eps3.0_power-saver-mode.h",
      "airDate": "2017-10-11"
    },
    {
      "code": "S03E02",
      "number": 2,
      "title": "eps3.1_undo.gz",
      "airDate": "2017-10-18"
    },
    {
      "code": "S03E03",
      "number": 3,
      "title": "eps3.2_legacy.so",
      "airDate": "2017-10-25"
    },
    {
      "code": "S03E04",
      "number": 4,
      "title": "eps3.3_metadata.par2",
      "airDate": "2017-11-01"
    },
    {
      "code": "S03E05",
      "number": 5,
      "title": "eps3.4_runtime-error.r00",
      "airDate": "2017-11-08"
    },
    {
      "code": "S03E06",
      "number": 6,
      "title": "eps3.5_kill-process.inc",
      "airDate": "2017-11-15"
    },
    {
      "code": "S03E07",
      "number": 7,
      "title": "eps3.6_fredrick+tanya.chk",
      "airDate": "2017-11-22"
    },
    {
      "code": "S03E08",
      "number": 8,
      "title": "eps3.7_dont-delete-me.ko",
      "airDate": "2017-11-29"
    },
    {
      "code": "S03E09",
      "number": 9,
      "title": "eps3.8_stage3.torrent",
      "airDate": "2017-12-06"
    },
    {
      "code": "S03E10",
      "number": 10,
      "title": "shutdown -r",
      "airDate": "2017-12-13"
    }
  ],
  "events": [
    {
      "id": "s3-ctf-backdoor-takeback",
      "episode": "S03E01",
      "order": 1,
      "storyDate": null,
      "title": "Taking back the UPS backdoor at a blackout hacker meetup",
      "categories": [
        "Network Intrusion",
        "Exploit",
        "Anonymity/OPSEC"
      ],
      "difficulty": "intermediate",
      "summary": "During a citywide blackout, Elliot uses an underground hacker meetup's internet connection to take over the Stage 2 backdoor and wipe it.",
      "story": "Elliot is recovering from being shot and wants to stop Stage 2, the plan to blow up an E Corp building full of paper records. The city is blacked out, so Darlene takes him to a hacker meetup running a DEF CON-style Capture the Flag contest. Elliot wins a Minesweeper challenge in about two minutes to earn time on a connected machine. He takes over the internet domain the backdoor 'phones home' to by changing its record at a Chinese domain registrar, then uses shred to delete the backdoor files on E Corp's server.",
      "howItWorks": "Malware often checks in with a 'command-and-control' (C2) server at a fixed web address, like a spy who calls the same phone number for orders. Whoever controls that address controls the malware. Elliot seizes the address by getting into the domain registrar, the company that says which server a web address points to. That is like changing the forwarding address at the post office so the spy's letters come to you. Once he controls it, he talks to the backdoor himself and securely deletes it. The Minesweeper win is based on a real CTF puzzle where the game's save files could be tampered with.",
      "onScreen": [
        "DEF CON-style CTF scoreboard",
        "Minesweeper CTF challenge (based on the real 29C3 CTF task)",
        "rwwwshell (old web-based reverse shell script)",
        "shred overwriting files three times",
        "Chinese domain registrar admin page"
      ],
      "realism": {
        "score": 3,
        "note": "The CTF puzzle and the tools are real, and registrar hijacks do happen. The show skips how Elliot got into the registrar, which reviewers called a little too 'Hollywood', and he solves the puzzle impossibly fast. Internet access during a full blackout is a stretch, though backup generators make it possible."
      },
      "glossary": [
        {
          "term": "Capture the Flag (CTF)",
          "definition": "A hacking contest where teams solve security puzzles to find hidden 'flags' for points."
        },
        {
          "term": "Command-and-control (C2)",
          "definition": "The server that sends orders to malware after it infects a machine."
        },
        {
          "term": "Domain registrar",
          "definition": "A company that registers web addresses and controls where they point."
        },
        {
          "term": "Backdoor",
          "definition": "A hidden way into a system that skips the normal login."
        }
      ],
      "realWorld": [
        {
          "name": "29C3 CTF Minesweeper challenge",
          "date": "2012-12-27",
          "relation": "before",
          "description": "The show's Minesweeper puzzle matches a real challenge from the CTF at the 29th Chaos Communication Congress, where players attacked the game's save/load feature. Mr. Robot borrowed it almost five years later.",
          "sources": [
            {
              "title": "CTFtime: 29c3 CTF - minesweeper task",
              "url": "https://ctftime.org/task/193"
            },
            {
              "title": "CTFtime: 29c3 CTF event (Dec 27-29, 2012)",
              "url": "https://ctftime.org/event/57"
            },
            {
              "title": "Habr: Mr. Robot's Minesweeper and the 29C3 CTF task (in Russian)",
              "url": "https://habr.com/en/articles/351360"
            }
          ]
        },
        {
          "name": "Brazilian bank DNS hijack",
          "date": "2016-10-22",
          "relation": "before",
          "description": "Criminals took over a Brazilian bank's account at its domain registrar and redirected its websites to fake copies for about five hours. Kaspersky reported it in April 2017. It is the same idea as Elliot hijacking the backdoor's domain at the registrar, and GeekWire's review of the episode cites this case.",
          "sources": [
            {
              "title": "Dark Reading: Cybercriminals Seized Control of Brazilian Bank for 5 Hours",
              "url": "https://www.darkreading.com/cyberattacks-data-breaches/cybercriminals-seized-control-of-brazilian-bank-for-5-hours"
            },
            {
              "title": "Schneier on Security: Hacking a Brazilian bank",
              "url": "https://www.schneier.com/blog/archives/2017/04/hacking_a_brazi.html"
            }
          ]
        }
      ],
      "defense": "Turn on two-factor authentication and 'registrar lock' for your domain names so nobody can quietly move them. Security teams should watch for changes to their DNS records.",
      "sources": [
        {
          "title": "GeekWire: Mr. Robot Rewind: Hacking a DEF CON CTF in the lights-out season 3 premiere",
          "url": "https://www.geekwire.com/2017/mr-robot-rewind-hacking-def-con-ctf-lights-season-3-premiere/"
        },
        {
          "title": "Wikipedia: eps3.0_power-saver-mode.h",
          "url": "https://en.wikipedia.org/wiki/Eps3.0_power-saver-mode.h"
        }
      ]
    },
    {
      "id": "s3-onstar-suv-kill",
      "episode": "S03E01",
      "order": 2,
      "storyDate": null,
      "title": "Killing an FBI SUV's engine with one phone call",
      "categories": [
        "Social Engineering",
        "OSINT"
      ],
      "difficulty": "beginner",
      "summary": "Irving stops a chasing FBI SUV by posing as a police detective and getting OnStar to shut down its engine.",
      "story": "Elliot and Darlene end up in a car with Irving, the Dark Army's fixer, with an FBI SUV on their tail. Irving has Elliot read off the SUV's plate, and Darlene looks it up in a police-style database on a laptop Irving hands her, which returns the vehicle ID number (VIN). Irving then calls OnStar, pretends to be a detective with a badge number, and has the SUV's engine disabled. In episode 9 Elliot appears to turn the same trick on Irving's own car.",
      "howItWorks": "Many modern cars have a built-in cellular connection, and services like GM's OnStar can slow down or block the engine of a stolen car when police ask. That is a real safety feature. The weak spot is people, not code: if a caller sounds like a police officer and has the right details, such as a VIN, staff may go along. Getting someone to do something by pretending to be someone else is called pretexting, a kind of social engineering. It is like calling a locksmith and claiming to be the homeowner.",
      "onScreen": [
        "Fake 'NYSP' plate lookup website",
        "Phone call to OnStar",
        "Irving taping over a car's microphones (episode 9)"
      ],
      "realism": {
        "score": 4,
        "note": "OnStar really can slow or block stolen cars at police request, so reviewers called the attack totally plausible. It is unclear how Irving got into a protected police database."
      },
      "glossary": [
        {
          "term": "Social engineering",
          "definition": "Tricking people, not computers, into giving access or information."
        },
        {
          "term": "Pretexting",
          "definition": "Inventing a believable story or role, like 'I'm a detective,' to get help."
        },
        {
          "term": "VIN",
          "definition": "Vehicle Identification Number, a car's unique serial number."
        },
        {
          "term": "Telematics",
          "definition": "A car's built-in internet connection used for tracking and remote services."
        }
      ],
      "realWorld": [
        {
          "name": "OnStar used to end a police chase for the first time",
          "date": "2009-10-18",
          "relation": "before",
          "description": "In October 2009 police in Visalia, California asked OnStar to remotely slow a carjacked Chevy Tahoe, and the suspect was caught. News reports called it the first time OnStar's new slowdown service had been used to end a chase. This is the real feature Irving abuses.",
          "sources": [
            {
              "title": "Phys.org: High-speed chase ends when OnStar halts stolen SUV",
              "url": "https://phys.org/news/2009-10-high-speed-onstar-halts-stolen-suv.html"
            },
            {
              "title": "Jalopnik: Five Years Later, OnStar Still Slowing Down Car Thieves",
              "url": "https://jalopnik.com/five-years-later-onstar-still-slowing-down-car-thieves-1443862076"
            }
          ]
        },
        {
          "name": "Jeep Cherokee hacked on the highway",
          "date": "2015-07-21",
          "relation": "before",
          "description": "Researchers Charlie Miller and Chris Valasek remotely took control of a Jeep on a highway through its entertainment system, which led to a 1.4 million vehicle recall. It showed that connected cars can be controlled from far away.",
          "sources": [
            {
              "title": "NPR: The Ghost In The Car May Be A Hacker",
              "url": "https://www.npr.org/sections/alltechconsidered/2015/07/21/424988397/the-ghost-in-the-car-may-be-a-hacker"
            },
            {
              "title": "Dark Reading: Chrysler Recalls 1.4 Million Vehicles After Jeep Hacking Demo",
              "url": "https://www.darkreading.com/vulnerabilities---threats/chrysler-recalls-14-million-vehicles-after-jeep-hacking-demo-/d/d-id/1321463"
            }
          ]
        }
      ],
      "defense": "Companies should verify callers through a known channel, for example by calling the police department back on its official number, before taking a drastic action. Car owners should install their car's software updates.",
      "sources": [
        {
          "title": "GeekWire: Mr. Robot Rewind: Hacking a DEF CON CTF in the lights-out season 3 premiere",
          "url": "https://www.geekwire.com/2017/mr-robot-rewind-hacking-def-con-ctf-lights-season-3-premiere/"
        },
        {
          "title": "GeekWire: Mr. Robot Rewind: Pwning the Dark Army in Episode 9",
          "url": "https://www.geekwire.com/2017/mr-robot-rewind-pwning-dark-army-episode-9/"
        }
      ]
    },
    {
      "id": "s3-shodan-tomcat-recon",
      "episode": "S03E01",
      "order": 3,
      "storyDate": null,
      "title": "Mr. Robot searches Shodan for E Corp's exposed servers",
      "categories": [
        "OSINT"
      ],
      "difficulty": "beginner",
      "summary": "Mr. Robot uses Shodan, a search engine for internet-connected devices, to list E Corp's public Apache Tomcat servers.",
      "story": "The backdoor is gone, but Mr. Robot, Elliot's other personality, is still set on Stage 2. He types a Shodan search for E Corp machines running Apache Tomcat web server software. This is reconnaissance: making a shopping list of possible ways in. It sets up the Apache Struts evidence Elliot finds in episode 4.",
      "howItWorks": "Google indexes web pages. Shodan scans the internet and indexes the devices themselves: servers, webcams, routers, even industrial controllers. It records what software and version each one reports. If an organization runs an old version with a known flaw, anyone can find it in seconds. It is like a directory listing every house with the brand and age of its front-door lock. Attackers use it to pick targets, and defenders use it to see what they've accidentally exposed.",
      "onScreen": [
        "Shodan.io search: org:\"Evil Corp\" product:\"Apache Tomcat\"",
        "List of matching server IP addresses"
      ],
      "realism": {
        "score": 5,
        "note": "This is exactly how real attackers and penetration testers do reconnaissance. Shodan is real, the search syntax is real, and finding a company's exposed servers takes seconds. One small slip: the query says 'Evil Corp' rather than E Corp."
      },
      "glossary": [
        {
          "term": "Reconnaissance (recon)",
          "definition": "Gathering information about a target before trying to break in."
        },
        {
          "term": "Shodan",
          "definition": "A search engine that finds internet-connected devices and the software they run."
        },
        {
          "term": "Apache Tomcat",
          "definition": "Popular free software that runs Java web applications."
        }
      ],
      "realWorld": [
        {
          "name": "CNN calls Shodan 'the scariest search engine on the Internet'",
          "date": "2013-04-08",
          "relation": "before",
          "description": "CNN showed Shodan turning up traffic lights, security cameras and heating systems openly reachable online, years before Mr. Robot used it on screen.",
          "sources": [
            {
              "title": "CNN Money: Shodan, the scariest search engine on the Internet (archived)",
              "url": "https://web.archive.org/web/20150114004518/http://money.cnn.com/2013/04/08/technology/security/shodan/index.html"
            },
            {
              "title": "Wikipedia: Shodan (website)",
              "url": "https://en.wikipedia.org/wiki/Shodan_(website)"
            }
          ]
        },
        {
          "name": "Mirai botnet takes down Dyn",
          "date": "2016-10-21",
          "relation": "before",
          "description": "Hacked cameras and DVRs, found by scanning the internet for devices with default passwords, flooded DNS provider Dyn and knocked major sites offline. It is the dark side of what Shodan reveals: exposed devices get attacked.",
          "sources": [
            {
              "title": "KrebsOnSecurity: Hacked Cameras, DVRs Powered Today's Massive Internet Outage",
              "url": "https://krebsonsecurity.com/2016/10/hacked-cameras-dvrs-powered-todays-massive-internet-outage/"
            },
            {
              "title": "Wikipedia: 2016 Dyn cyberattack",
              "url": "https://en.wikipedia.org/wiki/2016_Dyn_cyberattack"
            }
          ]
        }
      ],
      "defense": "Search Shodan for your own organization to see what is publicly exposed, and patch or hide anything that doesn't need to be online.",
      "sources": [
        {
          "title": "GeekWire: Mr. Robot Rewind: Hacking a DEF CON CTF in the lights-out season 3 premiere",
          "url": "https://www.geekwire.com/2017/mr-robot-rewind-hacking-def-con-ctf-lights-season-3-premiere/"
        }
      ]
    },
    {
      "id": "s3-phishing-braddock",
      "episode": "S03E02",
      "order": 4,
      "storyDate": null,
      "title": "Elliot phishes an E Corp manager from the inside",
      "categories": [
        "Phishing",
        "Social Engineering",
        "Insider Threat"
      ],
      "difficulty": "beginner",
      "summary": "Now an E Corp employee, Elliot clones the company login page to steal his manager's password, then exposes the managers' crimes.",
      "story": "Elliot takes a security job at E Corp to make sure Stage 2 fails. He lures his manager, Braddock, to a fake copy of E Corp's webmail login page and captures the password Braddock types in. Braddock's email shows he is installing rootkits on E Corp smart devices and selling customer data, and Elliot tips off the FBI. He then shoulder-surfs Braddock's replacement, McCleery, whose email shows he is altering car firmware to hide emissions.",
      "howItWorks": "Phishing is a fake message that tricks you into handing over secrets. Here the bait is a link to a page that looks exactly like the real company login. When the victim types a username and password, the fake page saves them for the attacker. It is like a fake ATM front glued over a real one. Shoulder surfing is even simpler: watching someone type their password. Elliot uses the Social Engineer Toolkit's 'Credential Harvester', a real security-testing tool that copies a login page.",
      "onScreen": [
        "Social Engineer Toolkit (SET) Credential Harvester",
        "Cloned Outlook Web Access login page",
        "tail command reading the harvester log"
      ],
      "realism": {
        "score": 4,
        "note": "Cloned-login phishing is one of the most common real attacks, and SET is a real tool. Reading a password over someone's shoulder from across the room is lucky, since most apps hide passwords as dots, but not impossible."
      },
      "glossary": [
        {
          "term": "Phishing",
          "definition": "A fake email or message designed to trick you into giving up passwords or clicking something harmful."
        },
        {
          "term": "Credential harvesting",
          "definition": "Collecting usernames and passwords, often through fake login pages."
        },
        {
          "term": "Shoulder surfing",
          "definition": "Looking over someone's shoulder to see their password or PIN."
        },
        {
          "term": "Multi-factor authentication (MFA)",
          "definition": "Needing a second proof, like a phone code, in addition to a password."
        }
      ],
      "realWorld": [
        {
          "name": "John Podesta phishing email",
          "date": "2016-03-19",
          "relation": "before",
          "description": "Clinton campaign chairman John Podesta got a fake Google security alert with a shortened link to a fake login page, and his Gmail password was stolen. A single cloned login page led to a historic leak.",
          "sources": [
            {
              "title": "Vice/Motherboard: How Hackers Broke Into John Podesta and Colin Powell's Gmail Accounts",
              "url": "https://www.vice.com/en/article/how-hackers-broke-into-john-podesta-and-colin-powells-gmail-accounts/"
            },
            {
              "title": "Fortune: Clinton email phishing attack",
              "url": "https://fortune.com/2016/10/29/clinton-email-phishing-attack/"
            }
          ]
        },
        {
          "name": "Google Docs phishing worm",
          "date": "2017-05-03",
          "relation": "before",
          "description": "A fake 'Google Docs' app spread in a few hours to what may have been up to about a million users (Google said fewer than 0.1% of Gmail users) by tricking them into granting access to their Gmail. It skipped passwords entirely, showing how phishing keeps evolving.",
          "sources": [
            {
              "title": "SANS ISC: OAUTH phishing against Google Docs - beware!",
              "url": "https://isc.sans.edu/diary/22372"
            },
            {
              "title": "PCWorld: Sneaky Gmail phishing attack fools with fake Google Docs app",
              "url": "https://www.pcworld.com/article/3194366/sneaky-gmail-phishing-attack-fools-with-fake-google-docs-app.html"
            },
            {
              "title": "The Next Web: Massive Google Docs phishing attack",
              "url": "https://thenextweb.com/news/massive-google-docs-phishing-attack-currently-sweeping-internet"
            }
          ]
        },
        {
          "name": "Volkswagen 'Dieselgate' defeat device",
          "date": "2015-09-18",
          "relation": "before",
          "description": "McCleery's crime, hiding emissions with car firmware, mirrors the real Volkswagen scandal. The EPA found software in VW diesels that cheated emissions tests.",
          "sources": [
            {
              "title": "NPR: Volkswagen Used 'Defeat Device' To Skirt Emissions Rules, EPA Says",
              "url": "https://www.npr.org/sections/thetwo-way/2015/09/18/441467960/volkswagen-used-defeat-device-to-skirt-emissions-rules-epa-says"
            },
            {
              "title": "EPA: Learn About Volkswagen Violations",
              "url": "https://www.epa.gov/vw/learn-about-volkswagen-violations"
            }
          ]
        }
      ],
      "defense": "Turn on multi-factor authentication, use a password manager (it won't autofill on a fake site), and check the real web address before logging in.",
      "sources": [
        {
          "title": "GeekWire: Mr. Robot Rewind: Backdooring a monitor for FBI surveillance in Episode Two",
          "url": "https://www.geekwire.com/2017/mr-robot-rewind-backdooring-monitor-fbi-surveillance-episode-two/"
        },
        {
          "title": "Wikipedia: eps3.1_undo.gz",
          "url": "https://en.wikipedia.org/wiki/Eps3.1_undo.gz"
        }
      ]
    },
    {
      "id": "s3-ups-signed-firmware",
      "episode": "S03E02",
      "order": 5,
      "storyDate": null,
      "title": "Elliot locks the UPS batteries behind digital signatures",
      "categories": [
        "Cryptography",
        "Hardware/USB",
        "ICS/SCADA"
      ],
      "difficulty": "intermediate",
      "summary": "Elliot patches the UPS backup-battery firmware so it only accepts updates digitally signed by E Corp, and moves the paper records out of harm's way.",
      "story": "The Stage 2 plan is to push bad firmware to the UPS backup batteries so they overcharge and explode, destroying E Corp's paper records. Elliot changes the UPS firmware so it accepts only updates carrying a valid E Corp digital signature. He also talks a manager into digitizing the paper records and quietly ships them away from the target building. This is why the Dark Army later needs E Corp's signing keys.",
      "howItWorks": "Firmware is the low-level software built into a device, like a battery backup unit. A digital signature works like a wax seal only the real company can make. The device checks the seal before installing an update and rejects anything without it. If only E Corp's secret key can create a valid seal, attackers can't push their own firmware, unless they steal the key. Elliot uses IDA Pro, a disassembler that turns compiled code back into something people can read, to make the change.",
      "onScreen": [
        "IDA Pro disassembler with the UPS firmware file open"
      ],
      "realism": {
        "score": 3,
        "note": "Signed firmware is real and important. But signature checking normally has to be built in by the manufacturer, often anchored in hardware. Bolting it onto existing firmware with a quick patch, as Elliot does, would be a very tall order."
      },
      "glossary": [
        {
          "term": "Firmware",
          "definition": "Software built into a hardware device that controls how it works."
        },
        {
          "term": "UPS",
          "definition": "Uninterruptible Power Supply: a big battery that keeps equipment running during a power cut."
        },
        {
          "term": "Digital signature",
          "definition": "A math-based seal proving a file came from a specific sender and wasn't changed."
        },
        {
          "term": "Disassembler",
          "definition": "A tool that turns machine code back into readable instructions."
        }
      ],
      "realWorld": [
        {
          "name": "CCleaner supply-chain attack",
          "date": "2017-09-18",
          "relation": "concurrent",
          "description": "About a month before this episode, Cisco Talos revealed that a backdoored CCleaner update had been shipped from the company's official servers carrying a valid digital signature. A signature only protects you if the signing process itself isn't compromised, which is the hole the Dark Army goes after.",
          "sources": [
            {
              "title": "Cisco Talos: CCleanup: A Vast Number of Machines at Risk",
              "url": "https://blog.talosintelligence.com/avast-distributes-malware/"
            },
            {
              "title": "Malwarebytes: Infected CCleaner downloads from official servers",
              "url": "https://www.malwarebytes.com/blog/news/2017/09/infected-ccleaner-downloads-from-official-servers"
            }
          ]
        },
        {
          "name": "ASUS ShadowHammer supply-chain attack",
          "date": "2019-03-25",
          "relation": "after",
          "description": "About 17 months after the episode, it came out that attackers had pushed backdoored ASUS updates signed with ASUS's own certificates. The show's 'steal the signing power, then push poisoned updates' plot happened for real.",
          "sources": [
            {
              "title": "Securelist: Operation ShadowHammer",
              "url": "https://securelist.com/operation-shadowhammer-a-high-profile-supply-chain-attack/90380/"
            },
            {
              "title": "Schneier on Security: Malware Installed in Asus Computers through Hacked Update Process",
              "url": "https://www.schneier.com/blog/archives/2019/03/malware_install.html"
            }
          ]
        },
        {
          "name": "TLStorm: APC Smart-UPS flaws",
          "date": "2022-03-08",
          "relation": "after",
          "description": "More than four years after Mr. Robot's UPS plot, Armis showed that real APC Smart-UPS units could be hacked remotely, partly because of weak firmware-update checks, and that a unit could be physically damaged. The show was ahead of the curve.",
          "sources": [
            {
              "title": "SecurityWeek: Millions of APC Smart-UPS Devices Can Be Remotely Hacked, Damaged",
              "url": "https://www.securityweek.com/millions-apc-smart-ups-devices-can-be-remotely-hacked-damaged"
            },
            {
              "title": "The Register: TLStorm APC UPS critical zero-days",
              "url": "https://www.theregister.com/2022/03/09/tlstorm_apc_ups_critical_zero_days/"
            }
          ]
        }
      ],
      "defense": "Buy devices that verify signed firmware, keep firmware updated, and guard signing keys in dedicated hardware with strict access controls.",
      "sources": [
        {
          "title": "GeekWire: Mr. Robot Rewind: Backdooring a monitor for FBI surveillance in Episode Two",
          "url": "https://www.geekwire.com/2017/mr-robot-rewind-backdooring-monitor-fbi-surveillance-episode-two/"
        },
        {
          "title": "Wikipedia: eps3.1_undo.gz",
          "url": "https://en.wikipedia.org/wiki/Eps3.1_undo.gz"
        },
        {
          "title": "GeekWire: Mr. Robot Rewind (Season 2 finale): the UPS battery plot is set up",
          "url": "https://www.geekwire.com/2016/mr-robot-rewind-pwning-battery-backups-explosive-season-finale/"
        }
      ]
    },
    {
      "id": "s3-ecoin-five-nine-accord",
      "episode": "S03E02",
      "order": 6,
      "storyDate": null,
      "title": "E Coin and the Five/Nine Economic Accord",
      "categories": [
        "Crypto/Blockchain"
      ],
      "difficulty": "beginner",
      "summary": "After fsociety's hack wiped out debt records, E Corp pushes its own digital currency, E Coin, as the world's replacement for money.",
      "story": "At the G20 summit in Antalya, Phillip Price announces that most countries have signed the 'Five/Nine Economic Accord', which would let E Coin be used as currency. China opposes it. Zhang (Whiterose) punishes Price by ordering Stage 2 to coincide with the UN vote on China's annexation of the Congo, and in episode 7 he claims the attacks will even benefit E Coin. The hack meant to free people from a corporation ends up handing that corporation more control over money itself.",
      "howItWorks": "A digital currency exists only as entries in a computer ledger. Bitcoin's ledger is a blockchain copied by thousands of computers so no single company controls it. E Coin is the opposite: a currency run by one corporation that can see, approve and freeze every payment. Think of the difference between cash, which anyone can hand to anyone, and a gift card that only works where one company allows. Whoever runs the ledger holds enormous power over the economy and people's privacy.",
      "onScreen": [
        "News coverage of the G20 summit and the economic accord",
        "E Coin branding"
      ],
      "realism": {
        "score": 3,
        "note": "A corporation launching a global currency and governments adopting it within months is fiction. But a big tech company did try to launch its own global currency a couple of years later, and regulators reacted much like the show imagined."
      },
      "glossary": [
        {
          "term": "Cryptocurrency",
          "definition": "Digital money tracked with cryptography instead of a bank's books."
        },
        {
          "term": "Blockchain",
          "definition": "A shared ledger copied across many computers so records are hard to fake."
        },
        {
          "term": "Centralized currency",
          "definition": "Money controlled by one organization that can approve or block transactions."
        }
      ],
      "realWorld": [
        {
          "name": "Bitcoin hits a record near $20,000",
          "date": "2017-12-17",
          "relation": "after",
          "description": "Two months after this episode, and just days after the season finale, Bitcoin peaked just under $20,000 and crypto mania hit the mainstream. E Coin's storyline aired right as the public was first paying attention to digital currencies.",
          "sources": [
            {
              "title": "Fortune: Bitcoin Hits a New Record High, But Stops Short of $20,000",
              "url": "https://fortune.com/crypto/2017/12/17/bitcoin-record-high-short-of-20000/"
            }
          ]
        },
        {
          "name": "Facebook announces Libra",
          "date": "2019-06-18",
          "relation": "after",
          "description": "Twenty months after this episode, Facebook announced Libra, a global digital currency backed by a tech giant. Lawmakers worldwide immediately warned that a corporation should not control money. That is the exact fear E Coin dramatized.",
          "sources": [
            {
              "title": "Marketplace: Facebook's new cryptocurrency prompts regulation concerns",
              "url": "https://www.marketplace.org/2019/06/18/facebooks-new-cryptocurrency-prompts-regulation-concerns"
            },
            {
              "title": "The Block: Global regulators and politicians react to Facebook's Libra",
              "url": "https://www.theblock.co/post/28280/global-regulators-and-politicians-react-to-facebooks-libra-cryptocurrency-initiative"
            }
          ]
        }
      ],
      "defense": "Understand who controls any digital money you use, what data it collects, and whether it can freeze your funds. Don't keep all your savings in a single company-run system.",
      "sources": [
        {
          "title": "Wikipedia: eps3.1_undo.gz",
          "url": "https://en.wikipedia.org/wiki/Eps3.1_undo.gz"
        },
        {
          "title": "Wikipedia: eps3.6_fredrick+tanya.chk",
          "url": "https://en.wikipedia.org/wiki/Eps3.6_fredrick%2Btanya.chk"
        }
      ]
    },
    {
      "id": "s3-monitor-darkly-bug",
      "episode": "S03E02",
      "order": 7,
      "storyDate": null,
      "title": "Darlene bugs Elliot's monitor for the FBI",
      "categories": [
        "Surveillance",
        "Hardware/USB",
        "Insider Threat",
        "Forensics"
      ],
      "difficulty": "intermediate",
      "summary": "Working as an FBI informant, Darlene plants a bug that hacks Elliot's computer monitor and sends screenshots of his screen to Agent DiPierro.",
      "story": "Darlene has secretly been working for the FBI. While Elliot sleeps, she plants a bug, and Dom DiPierro starts receiving screenshots of his screen every few seconds. Elliot suspects a rootkit, boots from a clean Kali Linux USB and scans his drive with Rootkit Hunter, but finds nothing because the bug isn't in his computer at all. He works out what happened and confronts Darlene at her safe house.",
      "howItWorks": "Your monitor has its own tiny computer inside that draws menus like brightness controls. Researchers showed that its firmware could be rewritten so the monitor itself can read every pixel or change what you see. Your PC's antivirus never notices, because the spy lives in the screen. It is like a security guard who reads every letter before passing it on. A producer suggested a USB Armory, a tiny computer on a USB stick, could deliver the exploit and send screenshots out over a cellular modem.",
      "onScreen": [
        "Kali Linux live USB",
        "rkhunter (Rootkit Hunter)",
        "cnc_receiver.py on the FBI's laptop",
        "Folder of PNG screenshots named 'monitor darkly'",
        "USB Armory (mentioned by producers)"
      ],
      "realism": {
        "score": 4,
        "note": "Monitor firmware hacks are real and the code is public. The 'send screenshots over a network' part isn't in the public code and would need extra work, and the real exploit needs physical access, which Darlene has."
      },
      "glossary": [
        {
          "term": "Rootkit",
          "definition": "Malware built to hide itself deep in a system so normal tools can't see it."
        },
        {
          "term": "Live USB",
          "definition": "A complete operating system on a USB stick that you boot instead of your normal one."
        },
        {
          "term": "Informant",
          "definition": "Someone secretly passing information to law enforcement, often under pressure."
        },
        {
          "term": "On-Screen Display (OSD) controller",
          "definition": "The chip in a monitor that draws its menus and can touch every pixel."
        }
      ],
      "realWorld": [
        {
          "name": "'A Monitor Darkly' at DEF CON 24",
          "date": "2016-08",
          "relation": "before",
          "description": "Red Balloon Security showed a hacked Dell monitor changing what users saw, for example faking an on-screen indicator, and published the code. The show named the FBI's screenshot folder after this talk.",
          "sources": [
            {
              "title": "GitHub: redballoonshenanigans/monitordarkly",
              "url": "https://github.com/redballoonshenanigans/monitordarkly"
            },
            {
              "title": "Computerworld: PC monitor hack manipulates pixels for malicious effect",
              "url": "https://www.computerworld.com/article/1670224/pc-monitor-hack-manipulates-pixels-for-malicious-effect.html"
            }
          ]
        },
        {
          "name": "NSA ANT catalog leak (RAGEMASTER)",
          "date": "2013-12-29",
          "relation": "before",
          "description": "Leaked NSA documents described RAGEMASTER, a tiny implant hidden in a monitor cable that let nearby agents see a target's screen. Governments had been spying on screens long before Darlene did.",
          "sources": [
            {
              "title": "NPR: Report Details NSA's Alleged High-Tech Tricks For Snaring Data",
              "url": "https://www.npr.org/sections/thetwo-way/2013/12/30/258392543/report-details-nsas-high-tech-tricks-for-snaring-data"
            },
            {
              "title": "TechCrunch: New Leaks Detail How The NSA's TAO And ANT Units Spy On Devices",
              "url": "https://techcrunch.com/2013/12/29/nsa-leaks-spiegel-tao-ant-units"
            },
            {
              "title": "Wikipedia: ANT catalog",
              "url": "https://en.wikipedia.org/wiki/ANT_catalog"
            }
          ]
        },
        {
          "name": "LulzSec leader 'Sabu' revealed as FBI informant",
          "date": "2012-03-06",
          "relation": "before",
          "description": "Hector Monsegur, leader of the hacking group LulzSec, secretly worked for the FBI after his arrest and helped convict his peers. Darlene being pressured into informing on Elliot echoes this real betrayal.",
          "sources": [
            {
              "title": "Al Jazeera: Top LulzSec hacker was FBI informant",
              "url": "https://www.aljazeera.com/news/2012/3/7/top-lulzsec-hacker-was-fbi-informant"
            },
            {
              "title": "Wikipedia: Hector Monsegur",
              "url": "https://en.wikipedia.org/wiki/Hector_Monsegur"
            }
          ]
        }
      ],
      "defense": "Control physical access to your devices, and when you suspect a compromise, scan from a clean, trusted system. Remember that peripherals like monitors and keyboards have firmware too.",
      "sources": [
        {
          "title": "GeekWire: Mr. Robot Rewind: Backdooring a monitor for FBI surveillance in Episode Two",
          "url": "https://www.geekwire.com/2017/mr-robot-rewind-backdooring-monitor-fbi-surveillance-episode-two/"
        },
        {
          "title": "Wikipedia: eps3.1_undo.gz",
          "url": "https://en.wikipedia.org/wiki/Eps3.1_undo.gz"
        }
      ]
    },
    {
      "id": "s3-five-nine-flashback-fuxsocy",
      "episode": "S03E03",
      "order": 8,
      "storyDate": "2015-05-09",
      "title": "Flashback: fuxsocy.py, femtocells and Tyrell's battery research",
      "categories": [
        "Ransomware",
        "Malware",
        "Wireless"
      ],
      "difficulty": "intermediate",
      "summary": "A flashback to the night of the Five/Nine hack shows the script that encrypted E Corp's data, the femtocell attack kit used against the FBI, and Tyrell's research for Stage 2.",
      "story": "The episode fills in Tyrell's missing time. On the night of Five/Nine, fuxsocy.py, Darlene's script, starts encrypting E Corp's files across the network, and its key is deleted. We see the 'EnableAttack' femtocell kit that Angela later ran inside the FBI's offices. Hidden in the woods by the Dark Army, Tyrell researches how lead-acid batteries behave, groundwork for Stage 2.",
      "howItWorks": "Ransomware scrambles files with encryption, and only a secret key can unscramble them. Normally criminals keep the key to sell it back. fsociety deleted it on purpose, so nobody could pay to get the data back, which makes it a 'wiper' in disguise. A femtocell is a mini cell tower for a home or office. If it's hacked, nearby phones connect to it automatically, like a fake Wi-Fi hotspot, and their traffic can be spied on. Tyrell works logged in as 'root', the all-powerful admin account, which is a security no-no.",
      "onScreen": [
        "fuxsocy.py using SCP to reach other machines",
        "./EnableAttack femtopwn",
        "femtopwn_config.sh, knox_rce_init.sh, passive_discovery.sh, implant_deploy.sh",
        "Lead-acid battery documentation",
        "Baby-monitor webcam feed",
        "Desktop logged in as root"
      ],
      "realism": {
        "score": 4,
        "note": "The scripts and commands are clean and plausible, and femtocell hacks are real. Experts point out that simply shredding files would be easier than encrypting them and deleting the key. Working as root is a slip, and the batteries' explosive power is overstated."
      },
      "glossary": [
        {
          "term": "Ransomware",
          "definition": "Malware that locks your files with encryption and demands payment."
        },
        {
          "term": "Wiper",
          "definition": "Malware meant to destroy data permanently, sometimes dressed up as ransomware."
        },
        {
          "term": "Femtocell",
          "definition": "A small personal cell tower that phones connect to automatically."
        },
        {
          "term": "Root",
          "definition": "The all-powerful administrator account on Linux/Unix systems."
        }
      ],
      "realWorld": [
        {
          "name": "Bad Rabbit ransomware outbreak",
          "date": "2017-10-24",
          "relation": "concurrent",
          "description": "The day before this episode aired, Bad Rabbit ransomware hit Russia and Ukraine, disrupting Kiev's metro and Odessa's airport. Mass encryption of an organization was front-page news that very week.",
          "sources": [
            {
              "title": "Council on Foreign Relations: Bad Rabbit",
              "url": "https://www.cfr.org/cyber-operations/bad-rabbit/"
            },
            {
              "title": "Securelist: Bad Rabbit ransomware",
              "url": "https://securelist.com/bad-rabbit-ransomware/82851"
            }
          ]
        },
        {
          "name": "NotPetya",
          "date": "2017-06-27",
          "relation": "before",
          "description": "NotPetya looked like ransomware, but its encryption couldn't actually be undone, much like fuxsocy's deleted key. It crippled companies like Maersk and caused an estimated $10 billion in damage, four months before this episode.",
          "sources": [
            {
              "title": "Wired: The Untold Story of NotPetya, the Most Devastating Cyberattack in History",
              "url": "https://www.wired.com/story/notpetya-cyberattack-ukraine-russia-code-crashed-the-world/"
            },
            {
              "title": "CSO: 5 years after NotPetya, lessons learned",
              "url": "https://www.csoonline.com/article/3664930/5-years-after-notpetya-lessons-learned.html"
            }
          ]
        },
        {
          "name": "Verizon femtocell hacked by researchers",
          "date": "2013-07-15",
          "relation": "before",
          "description": "iSEC Partners researchers turned a Verizon femtocell into a spy station that captured nearby phones' calls and texts, then presented it at Black Hat. The real basis for fsociety's femtocell attack.",
          "sources": [
            {
              "title": "NBC News: Researchers hack Verizon device, turn it into mobile spy station",
              "url": "https://www.nbcnews.com/technolog/researchers-hack-verizon-device-turn-it-mobile-spy-station-6C10637030"
            },
            {
              "title": "The Register: Femtocell exploit",
              "url": "https://www.theregister.com/2013/08/01/femtocell_exploit/"
            }
          ]
        }
      ],
      "defense": "Keep offline backups that malware can't reach. Use everyday accounts, not admin/root. Be wary of unknown cell or Wi-Fi equipment appearing in your space.",
      "sources": [
        {
          "title": "GeekWire: Mr. Robot Rewind: Booby-Trapping Femtocells from the Forest in Episode 3",
          "url": "https://www.geekwire.com/2017/mr-robot-rewind-booby-trapping-femtocells-forest-episode-3/"
        },
        {
          "title": "Wikipedia: eps3.2_legacy.so",
          "url": "https://en.wikipedia.org/wiki/Eps3.2_legacy.so"
        }
      ]
    },
    {
      "id": "s3-struts-ecoin-exploit",
      "episode": "S03E04",
      "order": 9,
      "storyDate": null,
      "title": "Evidence of an Apache Struts break-in on E Coin servers",
      "categories": [
        "Exploit",
        "Network Intrusion",
        "Forensics"
      ],
      "difficulty": "intermediate",
      "summary": "Elliot digs through E Corp's server logs and finds signs that attackers broke into E Coin's web servers through an old Apache Struts flaw.",
      "story": "Elliot suspects Mr. Robot and the Dark Army are still moving on Stage 2. He reads the logs of the E Corp Tomcat servers that run E Coin services and spots strange web requests using a 'redirect:' trick. That pattern matches a known Apache Struts bug from 2013. It ties back to the Tomcat servers Mr. Robot found with Shodan.",
      "howItWorks": "Apache Struts is a building block many company websites are made from. In 2013 a flaw was found where specially crafted web addresses could make the server run the attacker's commands, like a receptionist who obeys any note slipped under the door. A fix came out right away, but companies that never installed it stayed vulnerable for years. Every web request leaves a line in a log file, so investigators can spot the odd requests afterward, like footprints in snow.",
      "onScreen": [
        "Apache Tomcat Web Application Manager for E Coin services",
        "Tomcat log open in Vim with GET requests using 'redirect:'",
        "Apache Struts S2-016 security advisory in a browser tab"
      ],
      "realism": {
        "score": 5,
        "note": "The log entries match a real, well-known Struts flaw (CVE-2013-2251) that has public exploit tools. Big companies still running a two-year-old unpatched flaw in 2015 is sadly realistic."
      },
      "glossary": [
        {
          "term": "Vulnerability",
          "definition": "A flaw in software that lets someone do something they shouldn't."
        },
        {
          "term": "Patch",
          "definition": "A software update that fixes a flaw."
        },
        {
          "term": "CVE",
          "definition": "A public ID number given to a known security flaw, like CVE-2013-2251."
        },
        {
          "term": "Log file",
          "definition": "A running record of everything a system or server does."
        }
      ],
      "realWorld": [
        {
          "name": "Equifax breach",
          "date": "2017-09-07",
          "relation": "before",
          "description": "Equifax disclosed that it had been breached through a different Apache Struts flaw (CVE-2017-5638) that it hadn't patched for months, exposing data on about 147 million people. The breach was disclosed about eight weeks before this episode, and the show chose the same software.",
          "sources": [
            {
              "title": "Wikipedia: 2017 Equifax data breach",
              "url": "https://en.wikipedia.org/wiki/2017_Equifax_data_breach"
            },
            {
              "title": "SC Media: Equifax to pay up to $425 million for breach in FTC settlement",
              "url": "https://www.scmagazine.com/news/equifax-to-pay-up-to-425-million-for-breach-in-ftc-settlement"
            }
          ]
        },
        {
          "name": "Apache Struts S2-016 (CVE-2013-2251) published",
          "date": "2013-07",
          "relation": "before",
          "description": "Apache rated this flaw critical and urged an immediate upgrade. It is the exact bug that matches the log entries on Elliot's screen.",
          "sources": [
            {
              "title": "Apache Struts Security Bulletin S2-016",
              "url": "https://struts.apache.org/docs/s2-016.html"
            },
            {
              "title": "Tenable: CVE-2013-2251",
              "url": "https://www.tenable.com/cve/CVE-2013-2251"
            },
            {
              "title": "NVD: CVE-2013-2251",
              "url": "https://nvd.nist.gov/vuln/detail/CVE-2013-2251"
            }
          ]
        }
      ],
      "defense": "Patch internet-facing software fast, keep an inventory of every server you run, and monitor logs for odd requests.",
      "sources": [
        {
          "title": "GeekWire: Mr. Robot Rewind: Finding Dark Army's Exploits in Episode 4",
          "url": "https://www.geekwire.com/2017/mr-robot-rewind-finding-dark-armys-exploits-episode-4/"
        }
      ]
    },
    {
      "id": "s3-fbi-traces-video",
      "episode": "S03E04",
      "order": 10,
      "storyDate": null,
      "title": "The FBI traces a fake fsociety video through upload logs",
      "categories": [
        "Forensics",
        "Anonymity/OPSEC",
        "OSINT",
        "Surveillance"
      ],
      "difficulty": "beginner",
      "summary": "The FBI tracks a new fsociety video to the person who uploaded it by getting the video site's connection logs, while Elliot uses old-school spy tricks to avoid being watched.",
      "story": "A new threatening fsociety video appears. The FBI gets a court order for Vimeo's connection logs, follows the uploader's IP address to a home address, and arrests the man who posted it. Dom links him to Whiterose and becomes convinced the Dark Army is real, though her partner thinks Whiterose is a myth. Meanwhile Elliot, paranoid about bugs, digs through mail and trash for clues, picks the lock on Darlene's door, and plays white noise to cover their conversation.",
      "howItWorks": "Every time you upload something, the website records your IP address, a number that identifies your internet connection like a return address on an envelope. With a court order, police can ask the website for that number and then ask the internet provider whose account it belongs to. Photos can also carry hidden 'metadata', such as the GPS location where they were taken. Dumpster diving is simply searching trash for names and clues. White-noise devices make it harder for hidden microphones to pick up speech.",
      "onScreen": [
        "FBI discussing Vimeo connection logs obtained by court order",
        "Elliot sorting through trash and mail",
        "Lock picking",
        "White-noise audio jammer"
      ],
      "realism": {
        "score": 5,
        "note": "Getting upload logs by court order, then tracing an IP to a person, is standard police work; only the speed is generous. The odd part is that the Dark Army's uploader skipped the VPN, Tor and metadata scrubbing fsociety always used."
      },
      "glossary": [
        {
          "term": "IP address",
          "definition": "A number that identifies a device's internet connection."
        },
        {
          "term": "Metadata",
          "definition": "Data about data, like when, where and on what device a photo was taken."
        },
        {
          "term": "Subpoena / court order",
          "definition": "A legal demand forcing a company to hand over records."
        },
        {
          "term": "OPSEC",
          "definition": "Operational security: habits that keep you from revealing who or where you are."
        }
      ],
      "realWorld": [
        {
          "name": "Hacker caught through photo GPS metadata",
          "date": "2012-04",
          "relation": "before",
          "description": "In April 2012 it emerged that the FBI had identified CabinCr3w hacker Higinio Ochoa partly from GPS coordinates hidden in a photo he posted online. A real case of metadata unmasking a hacker who thought he was anonymous.",
          "sources": [
            {
              "title": "eSecurity Planet: FBI Used Metadata to Catch CabinCr3w Hacker",
              "url": "https://www.esecurityplanet.com/threats/fbi-used-metadata-to-catch-cabincr3w-hacker"
            },
            {
              "title": "SiliconANGLE: FBI staying abreast of hacker case leads to capture",
              "url": "https://siliconangle.com/2012/04/13/fbi-staying-abreast-of-hacker-case-leads-to-capture/"
            }
          ]
        }
      ],
      "defense": "Remove location data from photos before sharing them, shred sensitive mail, and remember that your IP address can lead back to you.",
      "sources": [
        {
          "title": "GeekWire: Mr. Robot Rewind: Finding Dark Army's Exploits in Episode 4",
          "url": "https://www.geekwire.com/2017/mr-robot-rewind-finding-dark-armys-exploits-episode-4/"
        },
        {
          "title": "Wikipedia: eps3.3_metadata.par2",
          "url": "https://en.wikipedia.org/wiki/Eps3.3_metadata.par2"
        }
      ]
    },
    {
      "id": "s3-hsm-heist-riot",
      "episode": "S03E05",
      "order": 11,
      "storyDate": null,
      "title": "The HSM heist during the E Corp riot",
      "categories": [
        "Cryptography",
        "Physical Access",
        "Insider Threat",
        "Network Intrusion",
        "Social Engineering"
      ],
      "difficulty": "advanced",
      "summary": "Using a riot as cover, Angela copies the keys inside E Corp's hardware security module, the vault holding the keys that sign UPS firmware, so the Dark Army can get past Elliot's defenses.",
      "story": "In the episode built to look like one continuous shot, Elliot watches E Corp's logs in Kibana and sees a blocked UPS firmware update, plus attackers moving between machines with a renamed Mimikatz. He talks his way onto a coworker's PC by posing as IT. Meanwhile protesters storm E Corp, a distraction that serves the Dark Army. Angela uses a partition password, hardware key tokens and a PIN to clone the HSM's keys onto a backup device and hands it over to the Dark Army.",
      "howItWorks": "An HSM (hardware security module) is a locked, tamper-resistant box that stores a company's most important secret keys, like a bank vault for the seal used to sign firmware. It is designed so that no single person can take the keys. You need several physical tokens, PINs and authorized accounts, like a launch system needing two keys turned at once. Angela doesn't break the HSM. She collects every required piece through theft and insider access, then uses the vendor's own backup feature. Before that, the attackers stole login tickets by hopping from computer to computer, which is called lateral movement.",
      "onScreen": [
        "Kibana / ELK log dashboard",
        "PuTTY terminal",
        "Windows logs showing net view, net use, klist",
        "Renamed Mimikatz (mimi.exe) for pass-the-ticket",
        "SafeNet Luna G5 backup HSM",
        "Red and black PED keys (hardware tokens) and a remote PIN entry device",
        "USB drive with a batch script (eHSM_clone.bat)"
      ],
      "realism": {
        "score": 3,
        "note": "The steps follow the vendor's published HSM backup process and the hardware is real, as are the lateral-movement logs. But finding the red key in someone's purse, a black key left plugged in, and getting the PIN and partition password so quickly strain belief."
      },
      "glossary": [
        {
          "term": "HSM (Hardware Security Module)",
          "definition": "A tamper-resistant device that stores and uses secret cryptographic keys."
        },
        {
          "term": "Signing key",
          "definition": "The secret used to create digital signatures that devices trust."
        },
        {
          "term": "Lateral movement",
          "definition": "An attacker hopping from one compromised computer to others inside a network."
        },
        {
          "term": "Mimikatz",
          "definition": "A real tool that pulls passwords and login tickets out of Windows memory."
        },
        {
          "term": "Separation of duties",
          "definition": "Requiring several people for a sensitive task so no one person can do it alone."
        }
      ],
      "realWorld": [
        {
          "name": "RSA SecurID breach",
          "date": "2011-03",
          "relation": "before",
          "description": "Attackers broke into security company RSA and stole data about its login tokens, which was then linked to an attack on defense contractor Lockheed Martin. Stealing the 'master secrets' behind security hardware to attack someone else is the same playbook as the HSM heist.",
          "sources": [
            {
              "title": "Hackaday: RSA SecurID breach leads to intrusion at Lockheed Martin",
              "url": "https://hackaday.com/2011/05/28/rsa-securid-breach-leads-to-intrusion-at-lockheed-martin"
            },
            {
              "title": "The Register: Lockheed Martin SecurID hack",
              "url": "https://www.theregister.com/2011/06/06/lockheed_martin_securid_hack"
            }
          ]
        },
        {
          "name": "NotPetya",
          "date": "2017-06-27",
          "relation": "before",
          "description": "NotPetya combined the leaked EternalBlue exploit with Mimikatz-style password theft to jump from machine to machine, the same kind of lateral movement Elliot spots in E Corp's logs.",
          "sources": [
            {
              "title": "Wikipedia: Mimikatz",
              "url": "https://en.wikipedia.org/wiki/Mimikatz"
            },
            {
              "title": "MITRE ATT&CK: Pass the Ticket (T1550.003)",
              "url": "https://attack.mitre.org/techniques/T1550/003/"
            },
            {
              "title": "Wikipedia: Petya (malware family)",
              "url": "https://en.wikipedia.org/wiki/Petya_(malware_family)"
            }
          ]
        },
        {
          "name": "Microsoft signing key stolen by Storm-0558",
          "date": "2023-07-11",
          "relation": "after",
          "description": "Over five years after this episode, Microsoft disclosed that China-linked hackers had obtained one of its signing keys and used it to forge access to government email accounts. A stolen signing key became a real master key, just like the Dark Army's prize.",
          "sources": [
            {
              "title": "Microsoft: Results of major technical investigations for Storm-0558 key acquisition",
              "url": "https://www.microsoft.com/en-us/msrc/blog/2023/09/results-of-major-technical-investigations-for-storm-0558-key-acquisition"
            },
            {
              "title": "TechTarget: How Storm-0558 hackers stole an MSA key from Microsoft",
              "url": "https://techtarget.com/searchsecurity/news/366551281/How-Storm-0558-hackers-stole-an-MSA-key-from-Microsoft"
            }
          ]
        }
      ],
      "defense": "Lock up hardware tokens or keep them on you, require multiple people for key operations, watch logs for credential theft, and train staff to question 'IT support' callers.",
      "sources": [
        {
          "title": "GeekWire: Mr. Robot Rewind: Hacking an HSM during a riot in Episode 5",
          "url": "https://www.geekwire.com/2017/mr-robot-rewind-hacking-hsm-riot-episode-5/"
        },
        {
          "title": "Wikipedia: eps3.4_runtime-error.r00",
          "url": "https://en.wikipedia.org/wiki/Eps3.4_runtime-error.r00"
        },
        {
          "title": "Vice: A Roundtable of Hackers Dissects Mr. Robot Season 3 Episode 5",
          "url": "https://www.vice.com/en/article/a-roundtable-of-hackers-dissects-mr-robot-season-3-episode-5-runtime-error"
        }
      ]
    },
    {
      "id": "s3-ups-firmware-showdown",
      "episode": "S03E06",
      "order": 12,
      "storyDate": null,
      "title": "Elliot vs. Mr. Robot: the UPS firmware showdown",
      "categories": [
        "Physical Access",
        "Cryptography",
        "ICS/SCADA",
        "Insider Threat"
      ],
      "difficulty": "intermediate",
      "summary": "Locked out of E Corp, Elliot sneaks into the target facility to swap the Dark Army's poisoned UPS firmware for clean firmware while his own alter ego fights him at every step.",
      "story": "Now that the Dark Army has signed malicious firmware with E Corp's stolen keys, Elliot pickpockets a guard's keycard and gets into the target building. He checks signatures, shreds the bad files, downloads clean firmware and verifies its fingerprints. Each time he tries to copy it to the UPS server, Mr. Robot takes over and stops him, at one point adding a firewall rule that blocks Elliot's own connection. Elliot gets through a keypad-locked door to the battery room and plans to trigger the fire-suppression system to flush out the explosive gas.",
      "howItWorks": "A hash is a file's fingerprint: change one byte and the fingerprint changes completely. Elliot compares fingerprints to be sure nobody tampered with his clean firmware, a smart move when you don't trust your own other half. GPG checks digital signatures. Here it passes even on the evil firmware, because the Dark Army used E Corp's real stolen keys. A firewall is a bouncer that decides which network connections may pass, and Mr. Robot uses one to lock Elliot out.",
      "onScreen": [
        "gpg --verify on firmware files",
        "shred",
        "wget",
        "unzip",
        "sha256sum --check",
        "scp",
        "PuTTY on an 'rt_admin' machine",
        "SSH",
        "Firewall rule blocking 192.251.0.0/16 (fw.fwl)",
        "Keycard/keypad reader",
        "Battery room fire suppression"
      ],
      "realism": {
        "score": 4,
        "note": "The commands are real and used correctly, and badge theft is believable. The firewall syntax and keypad hack can't be fully confirmed, and it's unclear where the working 'rt_admin' account came from."
      },
      "glossary": [
        {
          "term": "Hash",
          "definition": "A short fingerprint of a file used to check that it hasn't changed."
        },
        {
          "term": "GPG",
          "definition": "GNU Privacy Guard, free software for encrypting and signing files."
        },
        {
          "term": "Firewall",
          "definition": "Software or hardware that blocks or allows network connections based on rules."
        },
        {
          "term": "SSH",
          "definition": "Secure Shell, an encrypted way to control another computer remotely."
        }
      ],
      "realWorld": [
        {
          "name": "TLStorm: APC Smart-UPS flaws",
          "date": "2022-03-08",
          "relation": "after",
          "description": "More than four years later, Armis showed that real UPS units could be taken over remotely and physically damaged, partly because of weaknesses in how they accepted firmware updates. Elliot's nightmare scenario was confirmed in the lab.",
          "sources": [
            {
              "title": "SecurityWeek: Millions of APC Smart-UPS Devices Can Be Remotely Hacked, Damaged",
              "url": "https://www.securityweek.com/millions-apc-smart-ups-devices-can-be-remotely-hacked-damaged"
            },
            {
              "title": "TechTarget: Researchers uncover vulnerabilities in APC Smart-UPS devices",
              "url": "https://www.techtarget.com/searchsecurity/news/252514305/Researchers-uncover-vulnerabilities-in-APC-Smart-UPS-devices"
            }
          ]
        },
        {
          "name": "ASUS ShadowHammer supply-chain attack",
          "date": "2019-03-25",
          "relation": "after",
          "description": "Malicious ASUS updates passed signature checks because they were signed with ASUS's own certificates. Like Elliot's GPG check passing on the Dark Army's firmware, a valid signature doesn't mean safe if the key is compromised.",
          "sources": [
            {
              "title": "Securelist: Operation ShadowHammer",
              "url": "https://securelist.com/operation-shadowhammer-a-high-profile-supply-chain-attack/90380/"
            }
          ]
        }
      ],
      "defense": "Verify signatures and hashes, but also protect the signing keys themselves. Limit who can physically reach critical equipment rooms, and keep firewall rules up to date.",
      "sources": [
        {
          "title": "GeekWire: Mr. Robot Rewind: Fighting over UPS firmware in Episode 6",
          "url": "https://www.geekwire.com/2017/mr-robot-rewind-fighting-ups-firmware-episode-6/"
        },
        {
          "title": "Wikipedia: eps3.5_kill-process.inc",
          "url": "https://en.wikipedia.org/wiki/Eps3.5_kill-process.inc"
        }
      ]
    },
    {
      "id": "s3-stage2-71-buildings",
      "episode": "S03E06",
      "order": 13,
      "storyDate": null,
      "title": "Stage 2: 71 E Corp buildings explode",
      "categories": [
        "ICS/SCADA",
        "Malware",
        "Hardware/USB"
      ],
      "difficulty": "intermediate",
      "summary": "Stage 2 turns out to be far bigger than one building: 71 E Corp facilities that held the paper records are blown up, killing thousands.",
      "story": "Elliot leaves thinking he has stopped the attack. Then the news breaks: 71 E Corp buildings, where the paper records had been moved, have exploded. The Dark Army used his own rerouting of the records against him. The bombings kill about 4,000 people, the public blames fsociety, and the season turns dark.",
      "howItWorks": "Lead-acid batteries, the kind in cars and big UPS systems, give off hydrogen gas when they are overcharged. Hydrogen is very flammable. The show's idea is that hacked firmware forces the batteries to overcharge, gas builds up in a closed room, and a spark sets it off. This is a cyber-physical attack: code that causes real physical damage. It is like hacking a thermostat to cook a room instead of just changing a number on a screen.",
      "onScreen": [
        "UPS battery rooms",
        "Breaking news footage of explosions at 71 E Corp facilities"
      ],
      "realism": {
        "score": 2,
        "note": "Overcharged lead-acid batteries really do produce hydrogen, and hackers have physically damaged equipment before. But hardware safety cutoffs, ventilation and fire codes make building-leveling blasts at 71 sites at once extremely unlikely. GeekWire's technical reviewer called the batteries' explosive power overstated."
      },
      "glossary": [
        {
          "term": "Cyber-physical attack",
          "definition": "A hack that causes damage in the physical world, not just to data."
        },
        {
          "term": "ICS (Industrial Control System)",
          "definition": "Computers that run physical equipment like power plants, factories and pipelines."
        },
        {
          "term": "Safety instrumented system",
          "definition": "An independent system that shuts equipment down safely when something goes wrong."
        }
      ],
      "realWorld": [
        {
          "name": "Aurora Generator Test",
          "date": "2007-03-04",
          "relation": "before",
          "description": "Idaho National Laboratory showed that a cyberattack could make a huge diesel generator shake, smoke and break itself. The footage aired on CNN later that year and proved code can destroy machines.",
          "sources": [
            {
              "title": "CBS News: Video shows hacker attack on power grid",
              "url": "https://www.cbsnews.com/news/video-shows-hacker-attack-on-power-grid"
            },
            {
              "title": "Redmond Magazine: US Video Shows Simulated Hacker Attack",
              "url": "https://redmondmag.com/articles/2007/09/27/us-video-shows-simulated-hacker-attack.aspx"
            },
            {
              "title": "Wikipedia: Aurora Generator Test",
              "url": "https://en.wikipedia.org/wiki/Aurora_Generator_Test"
            }
          ]
        },
        {
          "name": "German steel mill cyberattack",
          "date": "2014-12",
          "relation": "before",
          "description": "Germany's BSI reported that hackers got into a steel mill's control systems through spear-phishing, and a blast furnace couldn't be shut down properly, causing 'massive damage.' One of the few confirmed cases of hacking causing physical destruction.",
          "sources": [
            {
              "title": "PBS NOVA: Cyber Attack on German Steel Mill Leads to 'Massive' Real World Damage",
              "url": "https://www.pbs.org/wgbh/nova/article/cyber-attack-german-steel-mill-leads-massive-real-world-damage"
            },
            {
              "title": "Computerworld: Cyberattack on German steel factory causes massive damage",
              "url": "https://www.computerworld.com/article/1488727/cyberattack-on-german-steel-factory-causes-massive-damage.html"
            }
          ]
        },
        {
          "name": "Triton malware disclosed",
          "date": "2017-12-14",
          "relation": "concurrent",
          "description": "About a month after this episode, FireEye revealed TRITON, malware that targeted the safety systems of an industrial plant, the systems meant to prevent explosions. Real attackers were going after the last line of physical safety, just as the show imagined.",
          "sources": [
            {
              "title": "Google Cloud (Mandiant): Attackers Deploy New ICS Attack Framework TRITON",
              "url": "https://cloud.google.com/blog/topics/threat-intelligence/attackers-deploy-new-ics-attack-framework-triton"
            },
            {
              "title": "Wikipedia: Triton (malware)",
              "url": "https://en.wikipedia.org/wiki/Triton_(malware)"
            }
          ]
        }
      ],
      "defense": "Keep industrial and building systems off the open internet, keep physical safety cutoffs that software can't override, and separate control networks from office networks.",
      "sources": [
        {
          "title": "Wikipedia: eps3.5_kill-process.inc",
          "url": "https://en.wikipedia.org/wiki/Eps3.5_kill-process.inc"
        },
        {
          "title": "GeekWire: Mr. Robot Rewind: Fighting over UPS firmware in Episode 6",
          "url": "https://www.geekwire.com/2017/mr-robot-rewind-fighting-ups-firmware-episode-6/"
        },
        {
          "title": "GeekWire: Mr. Robot Rewind: Booby-Trapping Femtocells from the Forest in Episode 3",
          "url": "https://www.geekwire.com/2017/mr-robot-rewind-booby-trapping-femtocells-forest-episode-3/"
        },
        {
          "title": "Wikipedia: eps3.6_fredrick+tanya.chk",
          "url": "https://en.wikipedia.org/wiki/Eps3.6_fredrick%2Btanya.chk"
        }
      ]
    },
    {
      "id": "s3-framing-mobley-trenton",
      "episode": "S03E07",
      "order": 14,
      "storyDate": null,
      "title": "The Dark Army frames Mobley and Trenton with a fake plane hack",
      "categories": [
        "Forensics",
        "Exploit",
        "Anonymity/OPSEC"
      ],
      "difficulty": "intermediate",
      "summary": "The Dark Army stages computers full of fake 'evidence' of an air traffic control attack to pin Stage 2 on fsociety members Mobley and Trenton.",
      "story": "Pressed by the FBI, Tyrell names Mobley and Trenton as the attackers. Dark Army agents hold the pair in Arizona, and Grant tells them the best sacrifice is suicide; when the FBI raids the house, both are found dead from gunshots to the head. Their computers show research into attacking the FAA's systems: searches for Oracle WebLogic vulnerabilities, FAA network documents, and real exploit scripts. The Dark Army also plants false evidence linking fsociety to Iran, and the FBI takes the bait.",
      "howItWorks": "Investigators often decide who did a hack by looking at clues left on computers: tools, search history, the language in the code. Those clues can be faked. Planting misleading evidence to frame someone else is called a 'false flag', like a burglar leaving someone else's gloves at the scene. The exploit scripts shown are real tools for a 2015 Java flaw in WebLogic servers. Their presence makes the frame-up look convincing, even though no attack on planes ever happened.",
      "onScreen": [
        "CVE database search for Oracle WebLogic",
        "FAA NEMS and FTI network documents",
        "SearchSploit (Kali Linux)",
        "weblogic.py (exploit for CVE-2015-4852)",
        "serializekiller.py",
        "Bike combination lock in the opening scene"
      ],
      "realism": {
        "score": 4,
        "note": "The research steps and scripts are real. Calling exploit scripts 'malware' is a mistake, and the FAA's mostly private network would be very hard to reach from outside. Planting false evidence is very real."
      },
      "glossary": [
        {
          "term": "False flag",
          "definition": "Disguising an attack so it looks like someone else did it."
        },
        {
          "term": "Attribution",
          "definition": "Figuring out who was behind a cyberattack."
        },
        {
          "term": "Exploit",
          "definition": "Code or a technique that takes advantage of a vulnerability."
        },
        {
          "term": "Scapegoat",
          "definition": "Someone blamed for something they didn't do."
        }
      ],
      "realWorld": [
        {
          "name": "WikiLeaks Vault 7 'Marble' framework",
          "date": "2017-03-31",
          "relation": "before",
          "description": "WikiLeaks published what it said was a CIA tool for hiding the origin of malware, including adding foreign-language text. Experts debated whether it was really for framing others, but it put false attribution in the headlines months before this episode.",
          "sources": [
            {
              "title": "SecurityWeek: WikiLeaks Releases CIA Tool Used to Impede Malware Attribution",
              "url": "https://www.securityweek.com/wikileaks-releases-cia-tool-used-impede-malware-attribution/"
            },
            {
              "title": "BetaNews: WikiLeaks Marble Framework CIA source code",
              "url": "https://betanews.com/2017/03/31/wikileaks-marble-framework-cia-source-code/"
            }
          ]
        },
        {
          "name": "Olympic Destroyer false flags",
          "date": "2018-02-09",
          "relation": "after",
          "description": "Less than three months after this episode, malware disrupted the PyeongChang Winter Olympics opening ceremony, and Kaspersky found it had been deliberately seeded with clues pointing to North Korea. A real-world version of the Dark Army planting evidence that points at another country.",
          "sources": [
            {
              "title": "Securelist: OlympicDestroyer is here to trick the industry",
              "url": "https://securelist.com/olympicdestroyer-is-here-to-trick-the-industry/84295"
            },
            {
              "title": "Axios: Report: Olympic Destroyer malware a false flag operation",
              "url": "https://www.axios.com/2018/03/08/olympic-destroyer"
            }
          ]
        },
        {
          "name": "WebLogic flaw mass-exploited for crypto mining",
          "date": "2018-01",
          "relation": "after",
          "description": "Within weeks of the season ending, after exploit code went public in December 2017, attackers mass-exploited a newer Oracle WebLogic flaw (CVE-2017-10271) to plant cryptocurrency miners on unpatched servers. The software the show picked was a real, active target.",
          "sources": [
            {
              "title": "Google Cloud (Mandiant): CVE-2017-10271 Used to Deliver CryptoMiners",
              "url": "https://cloud.google.com/blog/topics/threat-intelligence/cve-2017-10271-used-deliver-cryptominers-overview-techniques-used-post-exploitation-and-pre-mining"
            },
            {
              "title": "SecurityWeek: Oracle WebLogic Server Flaw Exploited to Deliver Crypto Miners",
              "url": "https://www.securityweek.com/oracle-weblogic-server-flaw-exploited-deliver-crypto-miners/"
            },
            {
              "title": "SANS ISC: Campaign uses WebLogic exploit to deploy a Monero miner",
              "url": "https://isc.sans.edu/diary/23191"
            }
          ]
        }
      ],
      "defense": "Investigators should treat easy-looking clues with suspicion and confirm attribution with several independent sources. Organizations should patch servers like WebLogic promptly.",
      "sources": [
        {
          "title": "GeekWire: Mr. Robot Rewind: Phony plane hacking in a shocking Episode 7",
          "url": "https://www.geekwire.com/2017/mr-robot-rewind-phony-plane-hacking-shocking-episode-7/"
        },
        {
          "title": "Wikipedia: eps3.6_fredrick+tanya.chk",
          "url": "https://en.wikipedia.org/wiki/Eps3.6_fredrick%2Btanya.chk"
        }
      ]
    },
    {
      "id": "s3-secure-destruction-trenton-email",
      "episode": "S03E08",
      "order": 15,
      "storyDate": null,
      "title": "Elliot destroys his hardware, then finds Trenton's last email",
      "categories": [
        "Forensics",
        "Cryptography",
        "Anonymity/OPSEC",
        "Social Engineering"
      ],
      "difficulty": "beginner",
      "summary": "In despair, Elliot wipes and physically destroys his computer, but an email from the late Trenton reveals hidden keyloggers that might undo the Five/Nine hack.",
      "story": "Elliot burns his files on Trenton and Mobley to CDs labeled as music albums, runs shred, drills his hard drive, snaps his RAM and pulls chips from the motherboard while planning to end his life. Trenton's younger brother Mohammed 'social engineers' Elliot into taking him to the movies by pretending to be locked out, and it saves Elliot's life. Afterward Elliot logs into ProtonMail and finds an email from Trenton. It says Romero had planted hardware keyloggers on fsociety's arcade computers, which might have recorded what was needed to undo the encryption.",
      "howItWorks": "Deleting a file normally just removes its label, like tearing the index card out of a library catalog while the book stays on the shelf. Tools like shred overwrite the actual data so it can't be recovered. Drilling the drive makes sure. Memory chips can briefly hold data even after power is cut (the 'cold boot' effect), so snapping them is extra caution. A hardware keylogger is a tiny device between keyboard and computer that records every key pressed, including passwords and secret keys.",
      "onScreen": [
        "CDs labeled 'Bruce Springsteen Magic' and 'DJ Mobley'",
        "shred",
        "Drilling a hard drive",
        "Snapping RAM sticks",
        "Removing the Ethernet and (possibly) BIOS chips",
        "ProtonMail inbox with Trenton's email"
      ],
      "realism": {
        "score": 4,
        "note": "Overwriting with shred and drilling a drive are real best practices, though drilling after shred is paranoid. Pulling the network and BIOS chips is overkill. Keyloggers capturing secret keys is very real."
      },
      "glossary": [
        {
          "term": "Secure deletion",
          "definition": "Overwriting data so it can't be recovered, not just hiding it."
        },
        {
          "term": "Keylogger",
          "definition": "Software or a small device that records every key you type."
        },
        {
          "term": "Cold boot attack",
          "definition": "Reading leftover data from memory chips right after a computer is switched off."
        },
        {
          "term": "End-to-end encryption",
          "definition": "Only the sender and recipient can read a message, not even the email provider."
        }
      ],
      "realWorld": [
        {
          "name": "FBI keylogger used against Nicodemo Scarfo",
          "date": "1999-05",
          "relation": "before",
          "description": "With a warrant, the FBI secretly put a keystroke logger on a mob suspect's computer to capture his PGP encryption password, and it worked. Romero's keyloggers are the same idea: capture the key as it's typed.",
          "sources": [
            {
              "title": "EPIC: United States v. Scarfo",
              "url": "https://archive.epic.org/crypto/scarfo.html"
            },
            {
              "title": "The Register: Mafia trial to test FBI spying technology",
              "url": "https://www.theregister.com/2000/12/06/mafia_trial_to_test_fbi/"
            }
          ]
        },
        {
          "name": "'Lest We Remember' cold boot attacks",
          "date": "2008-02-21",
          "relation": "before",
          "description": "Princeton-led researchers showed that memory chips keep data for seconds to minutes after power-off, longer when chilled, enough to steal disk encryption keys. That's why snapping RAM isn't totally crazy.",
          "sources": [
            {
              "title": "USENIX Security 2008: Lest We Remember: Cold Boot Attacks on Encryption Keys",
              "url": "https://www.usenix.org/legacy/event/sec08/tech/full_papers/halderman/halderman_html/"
            },
            {
              "title": "EFF press release (Feb 21, 2008)",
              "url": "https://www.eff.org/press/archives/2008/02/21-0"
            }
          ]
        },
        {
          "name": "Morgan Stanley fined $35M over un-wiped drives",
          "date": "2022-09-20",
          "relation": "after",
          "description": "Nearly five years later, the SEC fined Morgan Stanley because old devices containing customer data were resold without being properly wiped. Elliot's obsessive data destruction is a lesson big companies still learn the hard way.",
          "sources": [
            {
              "title": "CBS News: Morgan Stanley fined $35 million for failing to protect customer data",
              "url": "https://www.cbsnews.com/news/morgan-stanley-35-million-sec-fine"
            },
            {
              "title": "Fortune: Morgan Stanley fined $35 million after customer data auctioned off online",
              "url": "https://fortune.com/2022/09/21/morgan-stanley-fined-35-million-after-customer-data-auctioned-off-online/"
            }
          ]
        }
      ],
      "defense": "Before selling or recycling a device, use a secure-wipe tool or a certified destruction service, and turn on full-disk encryption so leftover data is useless.",
      "sources": [
        {
          "title": "GeekWire: Mr. Robot Rewind: Social engineering saves in Episode 8",
          "url": "https://www.geekwire.com/2017/mr-robot-rewind-social-engineering-saves-episode-8/"
        },
        {
          "title": "Wikipedia: eps3.7_dont-delete-me.ko",
          "url": "https://en.wikipedia.org/wiki/Eps3.7_dont-delete-me.ko"
        },
        {
          "title": "CERN: CERN inspires entrepreneurs for email encryption (ProtonMail)",
          "url": "https://home.cern/cern-inspires-entrepreneurs-email-encryption/"
        }
      ]
    },
    {
      "id": "s3-darlene-rfid-sentinel",
      "episode": "S03E09",
      "order": 16,
      "storyDate": null,
      "title": "Darlene tries to skim Dom's badge to reach FBI evidence",
      "categories": [
        "Physical Access",
        "Wireless",
        "Social Engineering"
      ],
      "difficulty": "beginner",
      "summary": "To get at the keylogger evidence tracked in the FBI's Sentinel system, Darlene tries to secretly copy Agent DiPierro's ID badge with a long-range RFID reader, then goes after her safe.",
      "story": "Romero's keyloggers sit in FBI evidence, tracked in Sentinel, the FBI's tightly secured case-management system. At a bar, Darlene uses a hidden Tastic RFID Thief to try to read Dom's access badge from a few feet away, but the skim fails. She ends up at Dom's apartment, watches Dom enter her safe's code, and later opens it to take the badge. Dom catches her in the act.",
      "howItWorks": "Many office badges use RFID, a radio chip that answers when a reader is nearby. Older badges send the same number every time, with no secret handshake. A hidden, powerful reader can grab that number from a few feet away and copy it onto a blank card, like photocopying a key from across the room. Watching someone enter a combination is just shoulder surfing again. Both attacks target physical security, the locks and badges guarding computers.",
      "onScreen": [
        "Tastic RFID Thief (concealed long-range badge reader)",
        "FBI Sentinel system",
        "Dom's keypad safe"
      ],
      "realism": {
        "score": 4,
        "note": "The Tastic RFID Thief is a real, publicly documented penetration-testing tool, and showing the skim fail is honest. Sentinel is a real FBI system."
      },
      "glossary": [
        {
          "term": "RFID",
          "definition": "Radio-frequency identification: chips that share an ID number by radio."
        },
        {
          "term": "Badge cloning",
          "definition": "Copying an access card's data onto another card."
        },
        {
          "term": "Physical security",
          "definition": "Protecting buildings and hardware with locks, guards and badges."
        }
      ],
      "realWorld": [
        {
          "name": "Tastic RFID Thief unveiled at Black Hat",
          "date": "2013-08-01",
          "relation": "before",
          "description": "Bishop Fox's Fran Brown showed a weaponized badge reader that could steal 125 kHz badge data from up to about 3 feet away, hidden in a bag. The same device Darlene uses.",
          "sources": [
            {
              "title": "Bishop Fox: RFID Hacking Tools",
              "url": "https://bishopfox.com/tools/rfid-hacking-2/attack-tools"
            },
            {
              "title": "InfoconDB: RFID Hacking: Live Free or RFID Hard (Black Hat USA 2013)",
              "url": "https://infocondb.org/con/black-hat/black-hat-usa-2013/rfid-hacking-live-free-or-rfid-hard"
            }
          ]
        }
      ],
      "defense": "Use modern encrypted badges, carry them in an RFID-blocking sleeve, and shield PINs and safe combinations when typing them.",
      "sources": [
        {
          "title": "GeekWire: Mr. Robot Rewind: Pwning the Dark Army in Episode 9",
          "url": "https://www.geekwire.com/2017/mr-robot-rewind-pwning-dark-army-episode-9/"
        },
        {
          "title": "Wikipedia: eps3.8_stage3.torrent",
          "url": "https://en.wikipedia.org/wiki/Eps3.8_stage3.torrent"
        }
      ]
    },
    {
      "id": "s3-elliot-pwns-dark-army",
      "episode": "S03E09",
      "order": 17,
      "storyDate": null,
      "title": "Elliot hacks the Dark Army with a booby-trapped PDF",
      "categories": [
        "Malware",
        "Exploit",
        "Forensics",
        "Network Intrusion",
        "Rootkit"
      ],
      "difficulty": "advanced",
      "summary": "Elliot finds the Dark Army's hidden malware on his laptop, then fuzzes a PDF reader to find a new bug and uses a malicious PDF to break into their botnet.",
      "story": "Elliot stops Irving's car, apparently with the same OnStar trick, to force a meeting with the Dark Army, where an agent plugs a USB stick into his laptop. Elliot examines a memory image of his laptop with Volatility and finds a rogue library, loaded through /etc/ld.so.preload, that downloads code from a Dark Army server. He fuzzes Evince, a Linux PDF reader, until it crashes, crafts a malicious PDF and gets a Dark Army operator to open it. He tunnels into their private network, pulls a login from a keylogger file named /dev/nu11, and gets into their botnet control panel.",
      "howItWorks": "Memory forensics means taking a snapshot of a computer's working memory to find malware hiding from normal tools, like checking a room with a UV light. Fuzzing throws huge amounts of random junk at a program to see what makes it crash. A crash can point to a hidden flaw, like shaking a lock thousands of ways until it pops. A file crafted to trigger that flaw can run hidden code when opened, which is why 'just a PDF' can be dangerous. A botnet panel is the dashboard criminals use to control many infected machines.",
      "onScreen": [
        "Volatility Framework (memory forensics)",
        "/etc/ld.so.preload",
        "American Fuzzy Lop (afl-fuzz)",
        "GDB debugger",
        "Evince PDF reader",
        "SSH dynamic port forwarding to 172.17.0.x",
        "/dev/nu11 keylogger file filtered with sed and grep",
        "Botnet web control panel (like Zeus/Citadel)"
      ],
      "realism": {
        "score": 3,
        "note": "Every tool and technique is real, and the order is how a pro would think. But fuzzing, finding and weaponizing a new bug takes days or weeks, not a montage, and the memory capture step is never shown."
      },
      "glossary": [
        {
          "term": "Fuzzing",
          "definition": "Automatically feeding random inputs to a program to find crashes and bugs."
        },
        {
          "term": "Zero-day",
          "definition": "A flaw the software maker doesn't know about yet, so there's no fix."
        },
        {
          "term": "Memory forensics",
          "definition": "Analyzing a snapshot of a computer's RAM to find hidden activity."
        },
        {
          "term": "Botnet",
          "definition": "A network of infected computers controlled by one attacker."
        },
        {
          "term": "LD_PRELOAD / ld.so.preload",
          "definition": "A Linux feature that loads a chosen library into every program, which rootkits abuse."
        }
      ],
      "realWorld": [
        {
          "name": "Evince comic-book command-injection flaw (CVE-2017-1000083)",
          "date": "2017-07-13",
          "relation": "before",
          "description": "About five months before the episode, a real bug was disclosed in Evince, the very reader Elliot fuzzes: a crafted comic-book file could run commands when opened. So the reader the show targets had recently had a real flaw.",
          "sources": [
            {
              "title": "Red Hat: CVE-2017-1000083",
              "url": "https://access.redhat.com/security/cve/CVE-2017-1000083"
            },
            {
              "title": "oss-security mailing list: Evince CVE-2017-1000083",
              "url": "https://openwall.com/lists/oss-security/2017/07/13/5"
            }
          ]
        },
        {
          "name": "Symbiote Linux malware",
          "date": "2022-06",
          "relation": "after",
          "description": "In 2022 researchers found 'Symbiote', Linux malware that hides by loading into every process through LD_PRELOAD, the same trick as the Dark Army implant Elliot uncovers. The show depicted the technique years earlier.",
          "sources": [
            {
              "title": "BlackBerry: Symbiote, a nearly impossible to detect Linux threat (archived)",
              "url": "https://web.archive.org/web/20231209032015/https://blogs.blackberry.com/en/2022/06/symbiote-a-new-nearly-impossible-to-detect-linux-threat"
            },
            {
              "title": "The Register: Symbiote Linux malware",
              "url": "https://www.theregister.com/2022/06/10/symbiote_linux_malware/"
            }
          ]
        }
      ],
      "defense": "Keep PDF and document readers updated, don't open unexpected attachments, and let security teams use memory forensics to spot rootkits.",
      "sources": [
        {
          "title": "GeekWire: Mr. Robot Rewind: Pwning the Dark Army in Episode 9",
          "url": "https://www.geekwire.com/2017/mr-robot-rewind-pwning-dark-army-episode-9/"
        },
        {
          "title": "Wikipedia: eps3.8_stage3.torrent",
          "url": "https://en.wikipedia.org/wiki/Eps3.8_stage3.torrent"
        }
      ]
    },
    {
      "id": "s3-luks-lyrics-crack",
      "episode": "S03E10",
      "order": 18,
      "storyDate": null,
      "title": "An FBI insider and a password made of song lyrics",
      "categories": [
        "Insider Threat",
        "Password Cracking",
        "Cryptography"
      ],
      "difficulty": "intermediate",
      "summary": "With Dom forced to become the Dark Army's new FBI mole, Elliot downloads images of Romero's keyloggers from Sentinel and cracks their encryption using a wordlist of song lyrics.",
      "story": "Santiago, the Dark Army's mole in the FBI, is killed by Irving, who then threatens Dom's family to make her his new informant. Dom logs into Sentinel and hands control to Elliot, who downloads images of Romero's four USB keyloggers. Their storage is locked with LUKS disk encryption. Elliot builds a custom wordlist from lyrics by artists Romero liked and brute-forces the password, which turns out to be a song lyric.",
      "howItWorks": "A dictionary attack tries a list of likely passwords instead of every possible combination. Smart attackers build lists from what they know about the target: pets, birthdays, favorite songs. It's like guessing a friend's PIN from their birthday instead of trying all 10,000 options. LUKS is Linux's standard disk encryption, and it's strong. It only fell here because the password was guessable. An insider threat is a trusted person with real access who misuses it, which bypasses almost every technical defense.",
      "onScreen": [
        "FBI Sentinel login",
        "cryptsetup luksDump",
        "bruteforce-luks with 8 threads",
        "getlyrics.py building a lyrics wordlist",
        "lsblk / ls finding keylog.txt"
      ],
      "realism": {
        "score": 3,
        "note": "Personalized wordlists are a real, effective technique. But the crack works suspiciously fast, and the lyric had to match exactly, including formatting. The coerced-insider setup is very realistic."
      },
      "glossary": [
        {
          "term": "Dictionary attack",
          "definition": "Guessing passwords from a list of likely words or phrases."
        },
        {
          "term": "Wordlist",
          "definition": "A file of candidate passwords used for guessing."
        },
        {
          "term": "LUKS",
          "definition": "Linux Unified Key Setup, the standard way to encrypt disks on Linux."
        },
        {
          "term": "Insider threat",
          "definition": "Danger from someone inside an organization who abuses legitimate access."
        }
      ],
      "realWorld": [
        {
          "name": "Robert Hanssen, FBI mole, arrested",
          "date": "2001-02-18",
          "relation": "before",
          "description": "FBI agent Robert Hanssen spied for Moscow for about 20 years from inside the Bureau, and the FBI calls him one of the most damaging spies in its history. A real FBI mole, like Santiago and then Dom.",
          "sources": [
            {
              "title": "FBI History: Robert Hanssen",
              "url": "https://www.fbi.gov/history/famous-cases/robert-hanssen"
            },
            {
              "title": "Wikipedia: Robert Hanssen",
              "url": "https://en.wikipedia.org/wiki/Robert_Hanssen"
            }
          ]
        },
        {
          "name": "Twitter employees charged with spying for Saudi Arabia",
          "date": "2019-11-06",
          "relation": "after",
          "description": "Two years after the finale, the Justice Department charged two ex-Twitter staffers with using their internal access to pull private data on Saudi critics for a foreign government. Trusted insiders turned against their own systems.",
          "sources": [
            {
              "title": "Axios: Former Twitter employees charged with spying on behalf of Saudi Arabia",
              "url": "https://www.axios.com/2019/11/06/twitter-employees-saudi-arabia-spying-doj"
            },
            {
              "title": "CNBC: Two former Twitter employees spied for Saudi Arabia, DOJ charges",
              "url": "https://www.cnbc.com/2019/11/06/two-former-twitter-employees-spied-for-saudi-arabia-doj-charges.html"
            }
          ]
        }
      ],
      "defense": "Use long, random passphrases that aren't tied to your life. Organizations can catch insiders with data-loss prevention and alerts on unusual behavior by trusted users.",
      "sources": [
        {
          "title": "GeekWire: Mr. Robot Rewind: Rewinding the 5/9 hack in a stunning season finale",
          "url": "https://www.geekwire.com/2017/mr-robot-rewind-rewinding-5-9-hack-stunning-season-finale/"
        },
        {
          "title": "Wikipedia: shutdown -r (Mr. Robot)",
          "url": "https://en.wikipedia.org/wiki/Shutdown_-r_(Mr._Robot)"
        },
        {
          "title": "Hollywood Reporter: Mr. Robot Season 3 Finale, Explained",
          "url": "https://www.hollywoodreporter.com/tv/tv-news/mr-robot-season-3-finale-explained-1067636/"
        }
      ]
    },
    {
      "id": "s3-stego-keygen-undo",
      "episode": "S03E10",
      "order": 19,
      "storyDate": null,
      "title": "Hidden in a Back to the Future photo: the keys to undo Five/Nine",
      "categories": [
        "Cryptography",
        "Forensics",
        "Ransomware"
      ],
      "difficulty": "advanced",
      "summary": "Elliot discovers Mr. Robot secretly kept a way to regenerate E Corp's encryption keys, hidden inside an image on a CD, and uses it to start reversing the Five/Nine hack.",
      "story": "The decrypted keylogger data shows that Romero didn't create the encryption keys, and Elliot realizes Mr. Robot did and hid them. He pulls images out of a music CD with DeepSound and analyzes a Back to the Future picture (IMG_5528.jpg) with steganography tools. Inside is a Python script that regenerates the key. He runs it as keygen.py and sends the result to E Corp's recovery email, beginning to undo the hack. In the same episode, Angela learns from Price that he is her father.",
      "howItWorks": "Steganography is hiding a secret inside something ordinary, like invisible ink in a birthday card. In digital images, each pixel's color is a number, and changing the very last bit of each number shifts the color too slightly for eyes to notice. Those tiny changes can spell out a hidden message or file. Encryption hides what a message says. Steganography hides that a message exists at all. With the right key, data locked by ransomware-style encryption can be restored.",
      "onScreen": [
        "DeepSound (hides files inside audio)",
        "IMG_5528.jpg (Back to the Future still)",
        "lsb.py (least-significant-bit analysis)",
        "xxd hex dump",
        "stepic (steganography tool)",
        "keygen.py output",
        "Email to E Corp's recovery alias",
        "ROT-13 message on a Red Wheelbarrow BBQ flyer"
      ],
      "realism": {
        "score": 4,
        "note": "The steganography tools are real and used correctly, and the recovered Python code looks accurate and workable. The coincidence of the keys being one CD away is drama, and there's a small mismatch between the code's prompt ('File:') and what appears on screen ('Input filename:')."
      },
      "glossary": [
        {
          "term": "Steganography",
          "definition": "Hiding secret data inside ordinary files like photos or music."
        },
        {
          "term": "Least significant bit (LSB)",
          "definition": "The last, smallest digit of a number; changing it barely alters a pixel's color."
        },
        {
          "term": "Decryption key",
          "definition": "The secret needed to turn scrambled data back into readable form."
        },
        {
          "term": "Hex dump",
          "definition": "A view of a file's raw bytes as hexadecimal numbers."
        }
      ],
      "realWorld": [
        {
          "name": "Russian 'Illegals' spy ring caught",
          "date": "2010-06-27",
          "relation": "before",
          "description": "When the FBI broke up a Russian sleeper-agent ring, it said the spies had hidden messages inside ordinary images posted on public websites. Real spies did what Mr. Robot did with his photo.",
          "sources": [
            {
              "title": "Dark Reading: Busted Alleged Russian Spies Used Steganography To Conceal Communications",
              "url": "https://www.darkreading.com/risk/busted-alleged-russian-spies-used-steganography-to-conceal-communications/d/d-id/1133884"
            },
            {
              "title": "Wikipedia: Illegals Program",
              "url": "https://en.wikipedia.org/wiki/Illegals_Program"
            }
          ]
        },
        {
          "name": "TeslaCrypt master decryption key released",
          "date": "2016-05",
          "relation": "before",
          "description": "The TeslaCrypt ransomware gang shut down and published its master key after a researcher asked, letting ESET build a free decryptor. Like Elliot's keygen, one released key undid a mass-encryption attack.",
          "sources": [
            {
              "title": "SecurityWeek: TeslaCrypt Authors Close Shop, Release Master Decryption Key",
              "url": "https://www.securityweek.com/teslacrypt-authors-close-shop-release-master-decryption-key"
            },
            {
              "title": "ESET: ESET Releases Decryptor for Recent Variants of TeslaCrypt Ransomware",
              "url": "https://www.eset.com/us/about/newsroom/press-releases/eset-releases-decryptor-for-recent-variants-of-teslacrypt-ransomware/"
            }
          ]
        },
        {
          "name": "WanaKiwi recovers WannaCry keys",
          "date": "2017-05-19",
          "relation": "before",
          "description": "A week after WannaCry hit, researchers released WanaKiwi, which could sometimes rebuild WannaCry decryption keys from leftover data in memory if the PC hadn't been rebooted. Recovering 'lost' keys to undo ransomware really happens.",
          "sources": [
            {
              "title": "GitHub: gentilkiwi/wanakiwi",
              "url": "https://github.com/gentilkiwi/wanakiwi"
            },
            {
              "title": "Malwarebytes: WannaDecrypt your files? The WannaCry solution, for some",
              "url": "https://blog.malwarebytes.com/cybercrime/2017/05/wannadecrypt-your-files/"
            }
          ]
        }
      ],
      "defense": "Keep offline, tested backups so you never depend on recovering an attacker's key. Security tools can scan for steganography where data leaks are a concern.",
      "sources": [
        {
          "title": "GeekWire: Mr. Robot Rewind: Rewinding the 5/9 hack in a stunning season finale",
          "url": "https://www.geekwire.com/2017/mr-robot-rewind-rewinding-5-9-hack-stunning-season-finale/"
        },
        {
          "title": "Wikipedia: shutdown -r (Mr. Robot)",
          "url": "https://en.wikipedia.org/wiki/Shutdown_-r_(Mr._Robot)"
        },
        {
          "title": "Hollywood Reporter: Mr. Robot Season 3 Finale, Explained",
          "url": "https://www.hollywoodreporter.com/tv/tv-news/mr-robot-season-3-finale-explained-1067636/"
        }
      ]
    }
  ]
});
