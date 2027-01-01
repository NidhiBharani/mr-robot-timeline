window.MR_ROBOT_DATA = window.MR_ROBOT_DATA || [];
window.MR_ROBOT_DATA.push({
  "season": 2,
  "title": "Season 2",
  "year": 2016,
  "episodes": [
    {
      "code": "S02E01",
      "number": 1,
      "title": "eps2.0_unm4sk-pt1.tc",
      "airDate": "2016-07-13"
    },
    {
      "code": "S02E02",
      "number": 2,
      "title": "eps2.0_unm4sk-pt2.tc",
      "airDate": "2016-07-13"
    },
    {
      "code": "S02E03",
      "number": 3,
      "title": "eps2.1_k3rnel-pan1c.ksd",
      "airDate": "2016-07-20"
    },
    {
      "code": "S02E04",
      "number": 4,
      "title": "eps2.2_init_1.asec",
      "airDate": "2016-07-27"
    },
    {
      "code": "S02E05",
      "number": 5,
      "title": "eps2.3_logic-b0mb.hc",
      "airDate": "2016-08-03"
    },
    {
      "code": "S02E06",
      "number": 6,
      "title": "eps2.4_m4ster-s1ave.aes",
      "airDate": "2016-08-10"
    },
    {
      "code": "S02E07",
      "number": 7,
      "title": "eps2.5_h4ndshake.sme",
      "airDate": "2016-08-17"
    },
    {
      "code": "S02E08",
      "number": 8,
      "title": "eps2.6_succ3ss0r.p12",
      "airDate": "2016-08-24"
    },
    {
      "code": "S02E09",
      "number": 9,
      "title": "eps2.7_init_5.fve",
      "airDate": "2016-08-31"
    },
    {
      "code": "S02E10",
      "number": 10,
      "title": "eps2.8_h1dden-pr0cess.axx",
      "airDate": "2016-09-07"
    },
    {
      "code": "S02E11",
      "number": 11,
      "title": "eps2.9_pyth0n-pt1.p7z",
      "airDate": "2016-09-14"
    },
    {
      "code": "S02E12",
      "number": 12,
      "title": "eps2.9_pyth0n-pt2.p7z",
      "airDate": "2016-09-21"
    }
  ],
  "events": [
    {
      "id": "s2-five-nine-encryption-flashback",
      "episode": "S02E01",
      "order": 1,
      "storyDate": "2015-05-09",
      "title": "Flashback: flipping the 5/9 encryption switch",
      "categories": [
        "Network Intrusion",
        "Malware",
        "Cryptography"
      ],
      "difficulty": "intermediate",
      "summary": "A flashback shows the moment Elliot logs into a backdoored E Corp server and runs the script that encrypts the company's data.",
      "story": "The season opens by rewinding to the night of the 5/9 hack. Elliot and Tyrell Wellick meet at fsociety's arcade, and Elliot coordinates with the Dark Army over IRC. He then connects to an E Corp server he backdoored in Season 1 and launches a Python script. That one command starts scrambling E Corp's records, the event that throws the whole world into chaos.",
      "howItWorks": "A backdoor is a secret entrance an attacker leaves behind so they can come back later without breaking in again, like a key copied and hidden under the doormat. Elliot uses SSH, a normal tool admins use to control servers remotely, to walk through that hidden door as the all-powerful 'root' user. Once inside, he runs a program that encrypts files: it locks every document with a mathematical key that only the attacker holds. Without that key the data is just noise. The scary part is that the final step is tiny (one command) because all the hard work of getting access was done weeks earlier.",
      "onScreen": [
        "SSH login as root to a backdoored E Corp server",
        "IRC chat with the Dark Army",
        "Running a Python script with ./ from the command line"
      ],
      "realism": {
        "score": 4,
        "note": "Security reviewers praised the terminal details as accurate, down to how a program is launched. What the show compresses is the scale: encrypting a global company's data and its backups simultaneously would take enormous preparation and coordination."
      },
      "glossary": [
        {
          "term": "Backdoor",
          "definition": "A hidden way into a system that skips the normal login, left behind by an attacker (or a careless developer)."
        },
        {
          "term": "SSH",
          "definition": "Secure Shell, a standard tool for typing commands on a remote computer over an encrypted connection."
        },
        {
          "term": "Root",
          "definition": "The all-powerful administrator account on Linux/Unix systems."
        },
        {
          "term": "IRC",
          "definition": "Internet Relay Chat, an old-school text chat system still popular with hackers."
        }
      ],
      "realWorld": [
        {
          "name": "Shamoon wiper attack on Saudi Aramco",
          "date": "2012-08-15",
          "relation": "before",
          "description": "Nearly four years before the episode, attackers wiped data on roughly 30,000 workstations at one of the world's largest oil companies in a single coordinated strike, a real-world taste of a 'flip the switch' attack on a corporate giant's data.",
          "sources": [
            {
              "title": "Wikipedia: Shamoon",
              "url": "https://en.wikipedia.org/wiki/Shamoon"
            },
            {
              "title": "CFR: Compromise of Saudi Aramco and RasGas",
              "url": "https://www.cfr.org/cyber-operations/compromise-of-saudi-aramco-and-rasgas"
            }
          ]
        },
        {
          "name": "NotPetya",
          "date": "2017-06-27",
          "relation": "after",
          "description": "Almost a year AFTER this episode aired, NotPetya posed as ransomware but effectively destroyed data at companies worldwide, spreading through networks with stolen credentials, much like the show's vision of a company-crippling encryption event.",
          "sources": [
            {
              "title": "CISA Alert TA17-181A: Petya Ransomware",
              "url": "https://www.cisa.gov/news-events/alerts/2017/07/01/petya-ransomware"
            },
            {
              "title": "Microsoft: Technical analysis of NotPetya",
              "url": "https://www.microsoft.com/en-us/security/blog/2017/10/03/advanced-threat-analytics-security-research-network-technical-analysis-notpetya/"
            }
          ]
        }
      ],
      "defense": "Companies hunt for unknown accounts and remote-access tools (backdoors), limit who can log in as administrator, and keep offline backups that an attacker on the network cannot reach.",
      "sources": [
        {
          "title": "GeekWire: Mr. Robot Rewind, premiere promises continued hackuracy",
          "url": "https://www.geekwire.com/2016/mr-robot-rewind-premiere-promises-continued-hackuracy-season-2/"
        },
        {
          "title": "Wikipedia: eps2.0_unm4sk-pt1.tc",
          "url": "https://en.wikipedia.org/wiki/Eps2.0_unm4sk-pt1.tc"
        }
      ]
    },
    {
      "id": "s2-smart-home-takeover",
      "episode": "S02E01",
      "order": 2,
      "storyDate": null,
      "title": "Smart home turned haunted house",
      "categories": [
        "Wireless",
        "Network Intrusion",
        "Surveillance"
      ],
      "difficulty": "beginner",
      "summary": "fsociety hijacks the connected gadgets in E Corp lawyer Susan Jacobs' home until she flees, then moves in.",
      "story": "Susan Jacobs, E Corp's general counsel, has her smartwatch fitness app crash mid-jog, then comes home to a house with a mind of its own. The alarm won't turn off, lights flicker, music blasts at full volume, the shower turns scalding and the thermostat makes the house freezing cold. A figure who looks like Darlene is seen in the park with a laptop and a wireless device with antennas. Susan moves out, and fsociety turns her house into their new headquarters.",
      "howItWorks": "A 'smart home' is full of small computers: thermostats, lights, speakers and alarms that listen for commands over Wi-Fi or Bluetooth. Each one is like a door into the house's network, and many ship with weak default passwords or buggy software that is rarely updated. If an attacker controls one device, or the hub or app that controls all of them, they can send the same commands the owner would. Think of it as someone finding the universal remote for your house. The show never explains exactly how fsociety got in, but the general idea of abusing insecure smart devices is very real.",
      "onScreen": [
        "Smartwatch fitness app crashing mid-jog",
        "Smart alarm, thermostat, lights, shower and media system misbehaving",
        "Darlene-like figure in the park with a laptop and an antenna rig"
      ],
      "realism": {
        "score": 3,
        "note": "Reviewers called the idea plausible because IoT devices often have default passwords and bugs, but the exact method is never shown, and an all-in-one luxury smart home like Susan's would be unusually connected."
      },
      "glossary": [
        {
          "term": "IoT (Internet of Things)",
          "definition": "Everyday objects, like cameras, thermostats or fridges, that are connected to the internet."
        },
        {
          "term": "Default password",
          "definition": "The password a device ships with from the factory, often the same for every unit and easy to look up."
        },
        {
          "term": "Firmware",
          "definition": "The built-in software that runs a gadget."
        }
      ],
      "realWorld": [
        {
          "name": "Mirai botnet takes down Dyn",
          "date": "2016-10-21",
          "relation": "after",
          "description": "About three months AFTER this episode, a botnet of hijacked cameras, DVRs and other devices, many taken over with default passwords, was used to knock major sites like Twitter and Spotify offline. The show's warning about insecure smart gadgets came true at internet scale.",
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
        },
        {
          "name": "Ring camera intrusion in Mississippi",
          "date": "2019-12",
          "relation": "after",
          "description": "Over three years AFTER the episode, an intruder logged into a family's newly installed Ring camera in Mississippi and talked to their 8-year-old daughter in her bedroom. Ring blamed reused passwords and the family had not turned on two-factor authentication: a real version of a home turned against its owners.",
          "sources": [
            {
              "title": "ABC7: Ring security camera hacker speaks to 8-year-old girl through device",
              "url": "https://abc7.com/ring-security-cameras-studio-city-hacker-camera-hacked/5750794"
            },
            {
              "title": "WCPO: Hacker accessed Ring security camera, harassed 8-year-old",
              "url": "https://www.wcpo.com/news/national/a-hacker-accessed-a-familys-ring-security-camera-and-told-their-8-year-old-daughter-he-was-santa-claus"
            }
          ]
        }
      ],
      "defense": "Change default passwords, turn on two-factor authentication for smart-home apps, install firmware updates, and put smart gadgets on a separate guest Wi-Fi network.",
      "sources": [
        {
          "title": "GeekWire: Mr. Robot Rewind, premiere",
          "url": "https://www.geekwire.com/2016/mr-robot-rewind-premiere-promises-continued-hackuracy-season-2/"
        },
        {
          "title": "Mic: Understanding the Terror of the Internet of Things",
          "url": "https://mic.com/articles/148688/mr-robot-season-2-premiere-recap-understanding-the-terror-of-the-internet-of-things"
        }
      ]
    },
    {
      "id": "s2-ecorp-bank-ransomware",
      "episode": "S02E01",
      "order": 3,
      "storyDate": null,
      "title": "Ransomware hits an E Corp bank from the inside",
      "categories": [
        "Ransomware",
        "Insider Threat",
        "Hardware/USB",
        "Social Engineering"
      ],
      "difficulty": "beginner",
      "summary": "Darlene builds a ransomware USB stick, Mobley (who has a job at an E Corp bank branch) unleashes it, and fsociety demands $5.9 million.",
      "story": "Screens at an E Corp bank branch suddenly announce that files are encrypted and a ransom must be paid; E Corp's lawyer later tells the bosses the hackers want $5.9 million for the clients' records. Behind the scenes, Darlene used the Social-Engineer Toolkit to prepare a USB stick that delivers CryptoWall ransomware, and Mobley, working inside the branch, set it off. He then plays the IT guy 'troubleshooting' the very infection he started.",
      "howItWorks": "Ransomware is malware that locks (encrypts) your files and demands payment for the key, like a burglar who doesn't steal your stuff but puts a padlock on every drawer and sells you the key. It usually gets in through a phishing email or an infected file, but here it is carried in by an insider on a USB stick, which skips most outside defenses. Once running, it can spread to shared drives and other computers. Victims are left choosing between paying criminals or restoring from backups.",
      "onScreen": [
        "Social-Engineer Toolkit (SET) used to build the payload",
        "CryptoWall ransomware on bank computers",
        "USB stick handed to Mobley",
        "Mobley pressing Alt-F4 and Ctrl-Shift-Esc while 'fixing' it"
      ],
      "realism": {
        "score": 4,
        "note": "Reviewers called the scene fairly accurate and CryptoWall is real ransomware. One nitpick: Darlene appears to use SET's web-attack module rather than the option meant for infected USB drives."
      },
      "glossary": [
        {
          "term": "Ransomware",
          "definition": "Malware that encrypts your files and demands payment to unlock them."
        },
        {
          "term": "Insider threat",
          "definition": "A risk that comes from someone who already has trusted access, like an employee."
        },
        {
          "term": "Payload",
          "definition": "The part of an attack that actually does the damage once delivered."
        }
      ],
      "realWorld": [
        {
          "name": "Hollywood Presbyterian Medical Center pays ransom",
          "date": "2016-02-17",
          "relation": "before",
          "description": "Five months before the episode, a Los Angeles hospital paid 40 bitcoin (about $17,000) to unlock its encrypted systems, one of the first big public ransomware payouts.",
          "sources": [
            {
              "title": "NPR: LA Hospital Pays Hackers Nearly $17,000 To Restore Computer Network",
              "url": "https://www.npr.org/sections/thetwo-way/2016/02/17/467149625/la-hospital-pays-hackers-nearly-17-000-to-restore-computer-network"
            }
          ]
        },
        {
          "name": "WannaCry",
          "date": "2017-05-12",
          "relation": "after",
          "description": "Less than a year AFTER the episode, WannaCry ransomware hit over 200,000 computers in 100+ countries and disrupted the UK's NHS, showing ransomware could paralyze huge institutions just like in the show.",
          "sources": [
            {
              "title": "UK National Audit Office: Investigation, WannaCry cyber attack and the NHS",
              "url": "https://www.nao.org.uk/reports/investigation-wannacry-cyber-attack-and-the-nhs/"
            },
            {
              "title": "Wikipedia: WannaCry ransomware attack",
              "url": "https://en.wikipedia.org/wiki/WannaCry_ransomware_attack"
            }
          ]
        }
      ],
      "defense": "Keep regular offline backups, patch systems, block unknown USB devices on work computers, and limit what each employee account can touch.",
      "sources": [
        {
          "title": "GeekWire: Mr. Robot Rewind, premiere",
          "url": "https://www.geekwire.com/2016/mr-robot-rewind-premiere-promises-continued-hackuracy-season-2/"
        },
        {
          "title": "Wikipedia: eps2.0_unm4sk-pt1.tc",
          "url": "https://en.wikipedia.org/wiki/Eps2.0_unm4sk-pt1.tc"
        }
      ]
    },
    {
      "id": "s2-ransom-bonfire",
      "episode": "S02E02",
      "order": 4,
      "storyDate": null,
      "title": "The $5.9 million ransom bonfire",
      "categories": [
        "Ransomware",
        "Anonymity/OPSEC"
      ],
      "difficulty": "beginner",
      "summary": "E Corp's CTO Scott Knowles delivers the ransom in cash and is forced to set it on fire while wearing an fsociety mask.",
      "story": "E Corp decides to pay, and CTO Scott Knowles brings the $5.9 million in cash to a park. A biker drops off a backpack holding a lighter and an fsociety mask with a note: wear me, then burn the money. A phone call warns him he has ten seconds or the clients' records will be deleted, so he lights the pile while Darlene watches from the crowd. fsociety never wanted the cash; they wanted to humiliate E Corp in public.",
      "howItWorks": "Most real ransomware gangs ask for cryptocurrency, not cash, because it can be sent instantly without meeting in person. The handover is the riskiest moment for any extortionist, since police can follow the money. fsociety sidesteps that by refusing to take anything, turning the ransom into a public statement. It is a reminder that paying a ransom never guarantees what the attacker will actually do, and that some attackers are after attention or damage rather than money.",
      "onScreen": [
        "Backpack with lighter and fsociety mask delivered by a biker",
        "Scott Knowles burning the money in public"
      ],
      "realism": {
        "score": 3,
        "note": "Hacktivists demanding a symbolic ransom fits the show's story, but real ransomware almost always demands cryptocurrency and rarely involves physical cash drops."
      },
      "glossary": [
        {
          "term": "Ransom",
          "definition": "Money demanded to undo harm or release something held hostage."
        },
        {
          "term": "Hacktivism",
          "definition": "Hacking done to make a political or social statement rather than for profit."
        }
      ],
      "realWorld": [
        {
          "name": "Colonial Pipeline ransomware attack",
          "date": "2021-05-07",
          "relation": "after",
          "description": "Almost five years AFTER the episode, Colonial Pipeline paid 75 bitcoin (about $4.4 million) to ransomware criminals; a month later the FBI traced and seized most of it, proving that following the money really is the attacker's weak spot.",
          "sources": [
            {
              "title": "NPR: U.S. Recovers Some Of The Ransom Paid To Colonial Pipeline Hackers",
              "url": "https://www.npr.org/2021/06/08/1004269895/u-s-recovers-some-of-the-ransom-paid-to-colonial-pipeline-hackers"
            },
            {
              "title": "Wikipedia: Colonial Pipeline ransomware attack",
              "url": "https://en.wikipedia.org/wiki/Colonial_Pipeline_ransomware_attack"
            }
          ]
        }
      ],
      "defense": "Have an incident-response plan and tested backups so you are never forced to pay, and report attacks to law enforcement quickly so payments can be traced.",
      "sources": [
        {
          "title": "Wikipedia: eps2.0_unm4sk-pt2.tc",
          "url": "https://en.wikipedia.org/wiki/Eps2.0_unm4sk-pt2.tc"
        },
        {
          "title": "Wikipedia: List of Mr. Robot episodes",
          "url": "https://en.wikipedia.org/wiki/List_of_Mr._Robot_episodes"
        }
      ]
    },
    {
      "id": "s2-romero-booby-trapped-pc",
      "episode": "S02E03",
      "order": 5,
      "storyDate": null,
      "title": "Romero's self-destructing computer",
      "categories": [
        "Forensics",
        "Anonymity/OPSEC",
        "Hardware/USB"
      ],
      "difficulty": "intermediate",
      "summary": "At Romero's murder scene, an FBI tech plugs a USB device into his PC and the machine bursts into flames.",
      "story": "After Romero is found dead, FBI agent Dom DiPierro arrives as a colleague plugs a USB device into Romero's computer to start a forensic exam. Dom asks whether anyone checked for modified ports, and a second later the computer catches fire. The episode also flashes back to Mobley recruiting Romero because fsociety 'needs a phreaker', an old-school phone-system hacker.",
      "howItWorks": "When investigators find a computer that is still on, they try to copy its memory and files before it locks or shuts down, a bit like photographing a crime scene before anything moves. Privacy-obsessed users sometimes set traps: software that watches the USB ports and instantly shuts down (or wipes) the machine if anything is plugged in or unplugged. Romero's trap goes further and physically destroys the hardware, which is the show's dramatic twist. The real lesson is that both sides race over the few seconds when a computer is seized.",
      "onScreen": [
        "FBI forensic USB device plugged into Romero's PC",
        "Dom asking about modified ports",
        "PC bursting into flames"
      ],
      "realism": {
        "score": 2,
        "note": "Live forensic collection is realistic (tools like Microsoft's COFEE exist), and USB 'kill switch' scripts like USBKill are real, but a booby-trapped PC literally setting itself on fire is the show's dramatic stretch."
      },
      "glossary": [
        {
          "term": "Digital forensics",
          "definition": "Collecting and analyzing data from devices as evidence."
        },
        {
          "term": "Anti-forensics",
          "definition": "Tricks used to stop investigators from recovering data."
        },
        {
          "term": "Phreaking",
          "definition": "Early hacking of the telephone network, famously using whistles or tone boxes."
        }
      ],
      "realWorld": [
        {
          "name": "USBKill released",
          "date": "2015-05",
          "relation": "before",
          "description": "About a year before the episode, a developer released USBKill, a script that shuts a computer down the moment its USB ports change. It was built to defeat police seizures, a real (non-flaming) version of Romero's trap.",
          "sources": [
            {
              "title": "The Register: USBKill laptops to beat the heat",
              "url": "https://www.theregister.com/2015/05/05/usbkills_laptops_to_beat_the_heat/"
            },
            {
              "title": "Wikipedia: USBKill",
              "url": "https://en.wikipedia.org/wiki/USBKill"
            }
          ]
        },
        {
          "name": "Silk Road shut down, founder arrested",
          "date": "2013-10-01",
          "relation": "before",
          "description": "FBI agents arrested Silk Road's founder in a San Francisco library, staging a distraction so they could grab his laptop while it was open and unlocked, before he could shut it or encrypt anything. It is the classic example of why investigators race to capture a running machine.",
          "sources": [
            {
              "title": "Wikipedia: Ross Ulbricht",
              "url": "https://en.wikipedia.org/wiki/Ross_Ulbricht"
            }
          ]
        }
      ],
      "defense": "For regular people, the takeaway is simpler: turn on full-disk encryption and lock your screen whenever you step away, so a grabbed device reveals nothing.",
      "sources": [
        {
          "title": "GeekWire: Mr. Robot Rewind, tech and security moments in episode 3",
          "url": "https://www.geekwire.com/2016/mr-robot-rewind-closer-look-tech-security-moments-hack-free-episode-3/"
        }
      ]
    },
    {
      "id": "s2-ray-bitcoin-wallet-theft",
      "episode": "S02E03",
      "order": 6,
      "storyDate": null,
      "title": "Ray's Bitcoin service keeps getting robbed",
      "categories": [
        "Crypto/Blockchain",
        "Network Intrusion"
      ],
      "difficulty": "beginner",
      "summary": "Ray's mysterious online Bitcoin service is drained every time his tech guy brings it back online.",
      "story": "Elliot's new acquaintance Ray has a stake in getting an online Bitcoin service running again. Each time his IT guy restores it, unknown attackers steal Bitcoin from it. The IT guy mentions 'hot' and 'cold' wallets, setting up why Ray will soon ask Elliot for help.",
      "howItWorks": "A Bitcoin wallet is really just a secret key, a long password that proves you own your coins. A 'hot' wallet keeps that key on a computer connected to the internet, which is convenient but like keeping your cash in a store's open till. A 'cold' wallet keeps the key offline (on paper or a disconnected device), like a safe in the back room. If attackers break into a server holding hot-wallet keys, they can send the coins anywhere, and Bitcoin transactions cannot be reversed.",
      "onScreen": [
        "Discussion of hot vs. cold wallets",
        "Bitcoin service being restored and drained"
      ],
      "realism": {
        "score": 4,
        "note": "Reviewers noted Bitcoin thefts from internet-connected wallets are common; the hot vs. cold wallet explanation is accurate."
      },
      "glossary": [
        {
          "term": "Bitcoin",
          "definition": "A digital currency with no bank in the middle; ownership is proven with secret keys."
        },
        {
          "term": "Hot wallet",
          "definition": "Crypto keys stored on an internet-connected device: handy but riskier."
        },
        {
          "term": "Cold wallet",
          "definition": "Crypto keys stored offline, much harder to steal remotely."
        }
      ],
      "realWorld": [
        {
          "name": "Bitfinex hack",
          "date": "2016-08-02",
          "relation": "concurrent",
          "description": "Less than two weeks after the episode aired, hackers stole 119,756 bitcoin (about $72 million at the time) from the Bitfinex exchange's online wallets, sending Bitcoin's price tumbling. Real life echoed Ray's problem almost immediately.",
          "sources": [
            {
              "title": "Fortune: Bitcoin Worth $72M Was Stolen in Bitfinex Exchange Hack",
              "url": "https://fortune.com/2016/08/03/bitcoin-stolen-bitfinex-hack-hong-kong/"
            },
            {
              "title": "Wikipedia: 2016 Bitfinex hack",
              "url": "https://en.wikipedia.org/wiki/2016_Bitfinex_hack"
            }
          ]
        }
      ],
      "defense": "Keep most crypto in cold storage, use hardware wallets with backups of your recovery phrase, and never leave large balances on exchanges or servers you don't control.",
      "sources": [
        {
          "title": "GeekWire: Mr. Robot Rewind, episode 3",
          "url": "https://www.geekwire.com/2016/mr-robot-rewind-closer-look-tech-security-moments-hack-free-episode-3/"
        }
      ]
    },
    {
      "id": "s2-darlene-affiliate-hijack",
      "episode": "S02E04",
      "order": 7,
      "storyDate": null,
      "title": "Darlene's food-delivery referral hustle",
      "categories": [
        "Network Intrusion",
        "Exploit"
      ],
      "difficulty": "intermediate",
      "summary": "Darlene brags that she hacked the proxy behind her boyfriend Cisco's phone carrier so his food-delivery app orders credit her referral link.",
      "story": "In a small character moment, Darlene explains a petty hack: 'I hacked Postmate's proxy that supports the APN for my boyfriend's cell carrier,' so delivery-app requests get rewritten to use her affiliate link and she collects the credit. Elsewhere in the episode, Elliot chats with Darlene over IRC and works from Ray's step-by-step notes for moving his website to a new server, and the name 'Operation Berenstain' comes up for the first time.",
      "howItWorks": "A proxy is a middleman that your internet traffic passes through, like a mail room that handles your letters before they go out. If someone controls that middleman, they can read or quietly change what passes through: this is called a man-in-the-middle attack. Darlene simply swaps one referral ID for another in the web addresses going by. The same trick can be used for much worse, like injecting ads or stealing logins on unencrypted connections.",
      "onScreen": [
        "Darlene describing a proxy / APN rewrite",
        "PuTTY SSH session and BitchX IRC client on Elliot's screen",
        "Tor and Nginx install notes for Ray's server"
      ],
      "realism": {
        "score": 3,
        "note": "Affiliate hijacking and URL rewriting are real; reviewers doubted that changing a carrier's phone network (APN) settings is as easy as Darlene implies, since carriers often lock them."
      },
      "glossary": [
        {
          "term": "Proxy",
          "definition": "A go-between server that forwards your internet traffic."
        },
        {
          "term": "Man-in-the-middle (MITM)",
          "definition": "An attacker secretly sitting between two parties, reading or changing messages."
        },
        {
          "term": "Affiliate link",
          "definition": "A link with a code that credits someone with a reward when you buy."
        },
        {
          "term": "APN",
          "definition": "Access Point Name: the phone setting that tells your device how to connect to the carrier's data network."
        }
      ],
      "realWorld": [
        {
          "name": "Lenovo Superfish",
          "date": "2015-02-19",
          "relation": "before",
          "description": "About 17 months before the episode, Lenovo laptops were found shipping with adware that acted as a man-in-the-middle on users' web traffic to inject ads, breaking HTTPS security. The US government issued an alert telling users to remove it.",
          "sources": [
            {
              "title": "CISA Alert TA15-051A: Lenovo Superfish Adware Vulnerable to HTTPS Spoofing",
              "url": "https://www.cisa.gov/news-events/alerts/2015/02/20/lenovo-superfish-adware-vulnerable-https-spoofing"
            },
            {
              "title": "Wikipedia: Superfish",
              "url": "https://en.wikipedia.org/wiki/Superfish"
            }
          ]
        }
      ],
      "defense": "Use HTTPS everywhere, keep phone network settings locked, and be suspicious of profiles or apps that install their own certificates or proxies.",
      "sources": [
        {
          "title": "GeekWire: Mr. Robot Rewind, checking vulnerabilities in episode 4",
          "url": "https://www.geekwire.com/2016/mr-robot-rewind-checking-vulnerabilities-episode-4/"
        },
        {
          "title": "Avast: Mr. Robot Review eps2.2_init1.asec",
          "url": "https://blog.avast.com/mr.-robot-review-eps2.2_init1.asec"
        }
      ]
    },
    {
      "id": "s2-android-zero-day-femtocell-plan",
      "episode": "S02E05",
      "order": 8,
      "storyDate": null,
      "title": "Elliot's plan to hack the FBI's phones",
      "categories": [
        "Exploit",
        "Wireless",
        "Surveillance"
      ],
      "difficulty": "advanced",
      "summary": "Elliot writes an Android exploit and plans a rogue mini cell tower (femtocell) to take over the FBI agents' phones inside E Corp's building.",
      "story": "The FBI has set up shop inside E Corp's offices to investigate 5/9. Elliot writes out Ruby exploit code using 'Android zero days' to 'own the FBI standard-issue smartphone' and describes a 'femtocell delivery system' to get it onto the agents' phones. Darlene will need someone with building access to plant the device near the FBI: Angela.",
      "howItWorks": "A femtocell is a small cell tower that carriers sell to boost signal at home; it plugs into your internet connection. Phones automatically connect to the strongest nearby tower, so a hacked femtocell can quietly become the 'tower' for every phone around it, like a fake post office that all mail in the neighborhood gets routed through. From there an attacker can see traffic and push an exploit, code that abuses a software bug, onto the phones. A 'zero-day' is a bug the vendor doesn't know about yet, so no patch exists.",
      "onScreen": [
        "Ruby exploit code closely matching a real Metasploit module",
        "'KNOX Browser RCE' (a 2014 Samsung KNOX flaw) on screen",
        "Femtocell device"
      ],
      "realism": {
        "score": 4,
        "note": "Reviewers found it largely accurate: the code matched a real Metasploit module for a 2014 Samsung KNOX bug (so not truly a zero-day), and femtocell hacking had been publicly demonstrated. They noted planting a femtocell is harder than Darlene suggests, since it needs power and a wired connection."
      },
      "glossary": [
        {
          "term": "Femtocell",
          "definition": "A tiny personal cell tower that connects to the internet to boost phone signal."
        },
        {
          "term": "Zero-day",
          "definition": "A software flaw unknown to the vendor, so there is no fix yet."
        },
        {
          "term": "Exploit",
          "definition": "Code that takes advantage of a bug to make software do something it shouldn't."
        },
        {
          "term": "Metasploit",
          "definition": "A popular toolkit security testers use to run known exploits."
        }
      ],
      "realWorld": [
        {
          "name": "Verizon femtocell hacked by researchers",
          "date": "2013-07-15",
          "relation": "before",
          "description": "Three years before the episode, researchers at iSEC Partners showed they could turn a hacked Verizon femtocell into a spy station that captured calls, texts and photos from nearby phones, the exact idea Elliot uses.",
          "sources": [
            {
              "title": "NBC News: Researchers hack Verizon device, turn it into mobile spy station",
              "url": "https://www.nbcnews.com/technolog/researchers-hack-verizon-device-turn-it-mobile-spy-station-6C10637030"
            },
            {
              "title": "The Register: Hackers crack femtocells to pwn then clone phones",
              "url": "https://www.theregister.com/2013/08/01/femtocell_exploit/"
            }
          ]
        },
        {
          "name": "Apple vs. FBI encryption fight",
          "date": "2016-02-16",
          "relation": "before",
          "description": "Months before the episode, a court ordered Apple to help the FBI unlock the San Bernardino shooter's iPhone; the FBI eventually paid an outside party for a hack. It made headlines that phones are a battleground and that unpatched flaws are valuable.",
          "sources": [
            {
              "title": "EFF: Apple Challenges FBI All Writs Act Order",
              "url": "https://www.eff.org/cases/apple-challenges-fbi-all-writs-act-order"
            },
            {
              "title": "MIT Technology Review: Apple vows to fight the feds",
              "url": "https://www.technologyreview.com/2016/02/17/246676/apple-vows-to-fight-the-feds-in-the-battle-over-encryption/"
            },
            {
              "title": "NPR: FBI explains why it won't disclose how it unlocked iPhone",
              "url": "https://www.npr.org/sections/alltechconsidered/2016/04/27/475925946/fbi-explains-why-it-wont-disclose-how-it-unlocked-iphone"
            }
          ]
        }
      ],
      "defense": "Install phone updates promptly, watch for unexpected 'network extender' notices, and organizations can scan for rogue cell or Wi-Fi devices on their premises.",
      "sources": [
        {
          "title": "GeekWire: Mr. Robot Rewind, owning the FBI in episode 5",
          "url": "https://www.geekwire.com/2016/mr-robot-rewind-owning-fbi-episode-5/"
        },
        {
          "title": "Avast: Mr. Robot review eps2.3_logic_b0mb.hc",
          "url": "https://blog.avast.com/mr.-robot-review-eps2.3_logic_b0mb.hc"
        }
      ]
    },
    {
      "id": "s2-ray-dark-market",
      "episode": "S02E05",
      "order": 9,
      "storyDate": null,
      "title": "Ray's hidden marketplace (a Silk Road copy)",
      "categories": [
        "Anonymity/OPSEC",
        "Crypto/Blockchain",
        "Network Intrusion"
      ],
      "difficulty": "intermediate",
      "summary": "Elliot moves Ray's website to a new server and discovers it's a dark-web black market selling drugs, weapons and worse.",
      "story": "Elliot fixes Ray's site, installing Tor and unpacking backups of the 'Marketplace' and its Tor configuration onto a new server. Despite Ray's warning, he pokes around and finds the 'Midland City Marketplace' sells drugs, guns, hitmen and even human trafficking. Elliot pushes back, and Ray's thugs beat him in the street; two episodes later Elliot tips off the FBI about the market.",
      "howItWorks": "Tor is software that bounces your connection through several volunteer computers, each only knowing the next hop, like passing a sealed envelope through a chain of strangers so nobody sees both sender and recipient. Websites can also hide inside Tor as 'onion services', so even their physical location is concealed. Black markets use this, plus cryptocurrency, to sell illegal goods. But hiding the server is not the same as being invisible: mistakes by operators often reveal them.",
      "onScreen": [
        "Tor installed and updated from the command line",
        "Compressed backups of the 'Marketplace' site and Tor config unpacked on a new server",
        "Admin login under the name 'Dread Pirate Roberts', the Silk Road founder's alias"
      ],
      "realism": {
        "score": 4,
        "note": "Reviewers said the setup is grounded in reality and clearly modeled on Silk Road. GeekWire's review of the previous episode noted that the site-migration instructions skipped the hard part: setting up secure Bitcoin wallets."
      },
      "glossary": [
        {
          "term": "Tor",
          "definition": "A free network that hides who you are by routing traffic through several relays."
        },
        {
          "term": "Dark web",
          "definition": "Websites only reachable through tools like Tor, often used for anonymity."
        },
        {
          "term": "Onion service",
          "definition": "A website hosted inside Tor, with an address ending in .onion."
        }
      ],
      "realWorld": [
        {
          "name": "Silk Road shut down, founder arrested",
          "date": "2013-10-01",
          "relation": "before",
          "description": "Nearly three years before the episode, the FBI seized Silk Road and arrested its founder Ross Ulbricht ('Dread Pirate Roberts'), the real model for Ray's market.",
          "sources": [
            {
              "title": "TechCrunch: FBI Seizes Deep Web Black Market Silk Road, Arrests Owner",
              "url": "https://techcrunch.com/2013/10/02/fbi-seize-deep-web-marketplace-silk-road-arrest-owner/"
            },
            {
              "title": "Wikipedia: Silk Road (marketplace)",
              "url": "https://en.wikipedia.org/wiki/Silk_Road_(marketplace)"
            }
          ]
        },
        {
          "name": "AlphaBay and Hansa takedown",
          "date": "2017-07-20",
          "relation": "after",
          "description": "About a year AFTER the episode, US and European police took down AlphaBay, a market far bigger than Silk Road, and secretly ran the Hansa market to catch users. Ray-style markets kept appearing, and kept getting busted.",
          "sources": [
            {
              "title": "NPR: Justice Department Announces 'Largest Darknet Takedown In History'",
              "url": "https://www.npr.org/sections/thetwo-way/2017/07/20/538309613/justice-department-announces-largest-darknet-takedown-in-history"
            },
            {
              "title": "Malwarebytes: Hansa Market on dark web seized by Dutch police",
              "url": "https://www.malwarebytes.com/blog/security-world/2017/07/hansa-market-dark-web-controlled-dutch-police/"
            }
          ]
        }
      ],
      "defense": "For everyday users: anonymity tools like Tor are legal and useful for privacy, but buying from dark markets is both illegal and risky; scams and police stings are common.",
      "sources": [
        {
          "title": "GeekWire: Mr. Robot Rewind, episode 5",
          "url": "https://www.geekwire.com/2016/mr-robot-rewind-owning-fbi-episode-5/"
        },
        {
          "title": "Wikipedia: List of Mr. Robot episodes",
          "url": "https://en.wikipedia.org/wiki/List_of_Mr._Robot_episodes"
        },
        {
          "title": "GeekWire: Mr. Robot Rewind, checking vulnerabilities in episode 4",
          "url": "https://www.geekwire.com/2016/mr-robot-rewind-checking-vulnerabilities-episode-4/"
        }
      ]
    },
    {
      "id": "s2-angela-fbi-femtocell-plant",
      "episode": "S02E06",
      "order": 10,
      "storyDate": null,
      "title": "Angela plants the femtocell on the FBI's floor",
      "categories": [
        "Physical Access",
        "Hardware/USB",
        "Wireless",
        "Social Engineering"
      ],
      "difficulty": "intermediate",
      "summary": "Coached by Darlene and Mobley, Angela sneaks onto the FBI floor at E Corp, plugs in the rogue femtocell, and rescues the hack with a USB boot when the connection drops.",
      "story": "While Elliot drifts through a sitcom-style hallucination, Angela rehearses hacker commands she barely understands. Darlene distracts a hotel maid, copies her master keycard with a tiny gadget to get into a room facing E Corp, and aims a directional Wi-Fi antenna out the window. Angela plants the femtocell, but the link drops, so she boots a computer from a USB stick running Kali Linux and follows Darlene's instructions to reset it, just as Dom walks in.",
      "howItWorks": "Physical access beats a lot of digital security: once a device is plugged in inside a building, it is already past the firewall, like a guest let in through the front door. Angela's backup tools show two classic USB tricks. A 'live USB' lets you start a computer from a stick, running a completely different operating system without touching the hard drive. A 'Rubber Ducky' looks like a flash drive but pretends to be a keyboard, typing pre-written commands at superhuman speed. Darlene's keycard trick works because old magnetic-stripe cards just store data that can be read and replayed.",
      "onScreen": [
        "Femtocell apparently running OpenWRT, with Angela practicing from Kali Linux",
        "Commands 'EnableAttack' and 'femtopwn' (likely custom scripts)",
        "USB Rubber Ducky given as backup",
        "MagSpoof used to copy and replay a hotel maid's master keycard",
        "Yagi 'cantenna' Wi-Fi antenna on a tripod by the window",
        "Kali Linux live boot from USB"
      ],
      "realism": {
        "score": 4,
        "note": "Reviewers called the tools and commands very true to life. The weak spot is having Angela memorize commands; a real attacker would hand her a one-click script."
      },
      "glossary": [
        {
          "term": "Kali Linux",
          "definition": "A free operating system packed with security-testing tools."
        },
        {
          "term": "Live USB",
          "definition": "A USB stick you can boot a computer from without installing anything."
        },
        {
          "term": "USB Rubber Ducky",
          "definition": "A gadget that looks like a flash drive but acts as a keyboard that types commands automatically."
        },
        {
          "term": "MagSpoof",
          "definition": "A small device by Samy Kamkar that imitates a magnetic-stripe card."
        },
        {
          "term": "Yagi antenna",
          "definition": "A directional antenna that focuses Wi-Fi signal in one direction for longer range."
        }
      ],
      "realWorld": [
        {
          "name": "USB drop study: 48% plug in found drives",
          "date": "2016-04",
          "relation": "before",
          "description": "A few months before the episode, researchers dropped 297 USB sticks on a university campus; people plugged in and opened files on about 48% of them. Physical USB attacks really do work.",
          "sources": [
            {
              "title": "University of Illinois: IT security, strange flash drives",
              "url": "https://grainger.illinois.edu/news/media-mentions/25366"
            }
          ]
        },
        {
          "name": "MagSpoof released by Samy Kamkar",
          "date": "2015-11",
          "relation": "before",
          "description": "The keycard gadget Darlene uses is real: hacker Samy Kamkar published MagSpoof, which can wirelessly imitate a magnetic-stripe card, about nine months before the episode.",
          "sources": [
            {
              "title": "Hackaday: Defeating Chip And PIN With Bits Of Wire (MagSpoof)",
              "url": "https://hackaday.com/2015/11/25/defeating-chip-and-pin-with-bits-of-wire"
            },
            {
              "title": "Gizmodo: This Tiny Device Can Wirelessly Spoof Magnetic Stripe Readers",
              "url": "https://gizmodo.com/this-tiny-device-can-wirelessly-spoof-magnetic-stripe-r-1744584039"
            }
          ]
        }
      ],
      "defense": "Never plug in unknown USB devices, lock down which USB devices work computers accept, escort visitors, and have staff challenge anyone doing something odd in restricted areas.",
      "sources": [
        {
          "title": "GeekWire: Mr. Robot Rewind, fsociety's hack-filled cyber heist in episode 6",
          "url": "https://www.geekwire.com/2016/mr-robot-rewind-analyzing-fsocietys-hack-filled-cyber-heist-episode-6/"
        },
        {
          "title": "Avast: Mr. Robot review eps2.4_m4ster-s1ave.aes",
          "url": "https://blog.avast.com/mr.-robot-review-eps2.4_m4ster-s1ave.aes"
        }
      ]
    },
    {
      "id": "s2-cctv-wipe-lateral-movement",
      "episode": "S02E07",
      "order": 11,
      "storyDate": null,
      "title": "\"We just owned the FBI\": erasing the evidence",
      "categories": [
        "Network Intrusion",
        "Forensics",
        "Privilege Escalation"
      ],
      "difficulty": "advanced",
      "summary": "From the planted femtocell, fsociety reaches deeper into E Corp's network and the 23rd-floor security footage of Angela disappears.",
      "story": "Darlene uses ifconfig to bring the femtocell's wireless back up, completing the hack, and fsociety declares 'We just owned the FBI.' Dom finds the surveillance video from the 23rd floor corrupted or deleted, and an exam of Angela's computer is expected to turn up nothing because she used a live USB. Elsewhere, Elliot finishes restoring Ray's marketplace server, then tips off the FBI, and the episode reveals that Elliot's 'routine' has really been life in prison.",
      "howItWorks": "Many company networks are 'hard and crunchy on the outside, soft and chewy in the middle': strong walls at the edge, but once inside, machines trust each other. Attackers use one compromised device as a stepping stone to others, called lateral movement, like a burglar who gets into the lobby and then tries every unlocked office door. Reaching the camera system would still require finding a flaw or stolen passwords for it. Meanwhile, booting from a live USB leaves very little on the computer's own disk for investigators to find.",
      "onScreen": [
        "ifconfig used to bring the femtocell's wireless back up",
        "Corrupted 23rd-floor surveillance footage",
        "Nginx config edited in nano and bound to 127.0.0.1 on Ray's server"
      ],
      "realism": {
        "score": 3,
        "note": "Reviewers said the idea is plausible but the show skips the hard, slow part: finding a way into the surveillance system, which would take far longer than shown. They also flagged that Ray's site was bound to localhost, which clashes with the show later implying the site was reachable without Tor."
      },
      "glossary": [
        {
          "term": "Lateral movement",
          "definition": "Hopping from one hacked computer to others inside the same network."
        },
        {
          "term": "Pivoting",
          "definition": "Using a compromised machine as a launch point to reach systems you couldn't reach directly."
        },
        {
          "term": "Localhost (127.0.0.1)",
          "definition": "A computer's address for talking to itself; services bound to it aren't reachable from outside."
        }
      ],
      "realWorld": [
        {
          "name": "Target breach through an HVAC vendor",
          "date": "2013-11-15",
          "relation": "before",
          "description": "Attackers got into retailer Target's network using credentials stolen from a heating-and-cooling contractor, then moved laterally to the payment systems and stole about 40 million cards: the real-world poster child for 'get in small, move inside'.",
          "sources": [
            {
              "title": "KrebsOnSecurity: Target Hackers Broke in Via HVAC Company",
              "url": "https://krebsonsecurity.com/2014/02/target-hackers-broke-in-via-hvac-company/"
            },
            {
              "title": "NPR: HVAC firm reportedly linked to Target's data breach",
              "url": "https://www.npr.org/sections/thetwo-way/2014/02/05/272101928/u-s-hvac-firm-reportedly-linked-to-target-s-data-security-breach"
            }
          ]
        },
        {
          "name": "FBI and DHS employee data dumped",
          "date": "2016-02-08",
          "relation": "before",
          "description": "Six months before the episode, a hacker who claimed access to a Justice Department system published contact details for roughly 20,000 FBI and 9,000 DHS employees: a real case of hackers embarrassing federal law enforcement.",
          "sources": [
            {
              "title": "Fortune: Hacker Leaks 29,000 FBI Agents and DHS Staffers' Info",
              "url": "https://fortune.com/2016/02/09/fbi-dhs-info-hack/"
            }
          ]
        }
      ],
      "defense": "Split networks into separate zones (segmentation), require extra authentication for sensitive systems like cameras, and monitor for unusual internal connections, not just attacks from outside.",
      "sources": [
        {
          "title": "GeekWire: Mr. Robot Rewind, unreliable narrator but mostly reliable tech in episode 7",
          "url": "https://www.geekwire.com/2016/mr-robot-rewind-unreliable-narrator-mostly-reliable-tech-episode-7/"
        },
        {
          "title": "Wikipedia: eps2.5_h4ndshake.sme",
          "url": "https://en.wikipedia.org/wiki/Eps2.5_h4ndshake.sme"
        }
      ]
    },
    {
      "id": "s2-stagefright-mobley",
      "episode": "S02E08",
      "order": 12,
      "storyDate": null,
      "title": "Flashback: Trenton hacks Mobley's phone with Stagefright",
      "categories": [
        "Exploit",
        "Malware",
        "Phishing"
      ],
      "difficulty": "intermediate",
      "summary": "In a flashback to when they first meet, Trenton sends Mobley a booby-trapped link and takes over his Android phone with the real Stagefright exploit.",
      "story": "The episode opens with Trenton and Mobley meeting at a coffee shop, each sizing the other up. Trenton sends Mobley a link to a fake mobile speed-test site, which delivers a malicious media file to his Nexus phone. His phone then connects back to her laptop, giving her a peek inside, and the two hackers become allies.",
      "howItWorks": "Stagefright was the name of the part of Android that processes video and audio files. In 2015 researchers found bugs in it that let a specially crafted media file run the attacker's code, just by being processed. That means simply loading a webpage or receiving a message could hand over your phone, like a poisoned letter that harms you when the envelope is opened. Once the code runs, the phone 'calls home' to the attacker's computer, which is waiting for connections. Google patched it, but many phones stayed unpatched for a long time.",
      "onScreen": [
        "Fake mobile speed-test website",
        "Public Stagefright exploit code",
        "A listener waiting for connections from the infected phone",
        "Mobley's Nexus phone"
      ],
      "realism": {
        "score": 4,
        "note": "Reviewers confirmed the exploit is real and publicly available, and the show fittingly gave Mobley a Nexus, the phone the public exploit targeted."
      },
      "glossary": [
        {
          "term": "Stagefright",
          "definition": "A family of 2015 Android media bugs that let a booby-trapped video take over a phone."
        },
        {
          "term": "Drive-by download",
          "definition": "An attack that infects you just by visiting a webpage."
        },
        {
          "term": "Reverse connection",
          "definition": "When a hacked device reaches out to the attacker's computer, which avoids firewalls that block incoming connections."
        }
      ],
      "realWorld": [
        {
          "name": "Stagefright disclosed",
          "date": "2015-07-27",
          "relation": "before",
          "description": "Zimperium researchers revealed the Stagefright bugs about a year before the episode, warning that up to 95% of Android devices (around 950 million) were exposed. The show used the actual public exploit.",
          "sources": [
            {
              "title": "Zimperium: Experts Found a Unicorn in the Heart of Android",
              "url": "https://zimperium.com/blog/experts-found-a-unicorn-in-the-heart-of-android"
            },
            {
              "title": "Wikipedia: Stagefright (bug)",
              "url": "https://en.wikipedia.org/wiki/Stagefright_(bug)"
            }
          ]
        }
      ],
      "defense": "Keep your phone's software up to date, buy phones that get regular security patches, and don't open links from strangers.",
      "sources": [
        {
          "title": "GeekWire: Mr. Robot Rewind, fsociety's hacking rampage in episode 8",
          "url": "https://www.geekwire.com/2016/mr-robot-rewind-analyzing-fsocietys-hacking-rampage-episode-8/"
        },
        {
          "title": "Avast: Mr. Robot review eps2.6_succ3ss0r.p12",
          "url": "https://blog.avast.com/mr.-robot-review-eps2.6_succ3ss0r.p12"
        }
      ]
    },
    {
      "id": "s2-fbi-conference-call-berenstain",
      "episode": "S02E08",
      "order": 13,
      "storyDate": null,
      "title": "Eavesdropping on the FBI and exposing Berenstain",
      "categories": [
        "Surveillance",
        "Data Breach/Leak"
      ],
      "difficulty": "beginner",
      "summary": "Using access from the FBI phone hack, fsociety finds a conference-call code, listens in, and learns about Operation Berenstain, an illegal mass-surveillance program.",
      "story": "With the FBI's phones compromised, fsociety finds an internal email containing the dial-in code for an FBI conference call and quietly joins it. They learn about Berenstain, a secret program that illegally surveilled about three million people as part of the 5/9 investigation, including backdooring phones, with companies like E Corp, Google, Apple and Verizon implicated. fsociety then exposes it.",
      "howItWorks": "Many conference calls are protected only by a dial-in number and a code sent around by email. Anyone who sees that email can join, like a party where the only security is knowing the address. With a big call full of beeps and names, an extra silent listener is easy to miss. The bigger theme is mass surveillance: governments collecting huge amounts of data on ordinary people, often with help from the companies that run our phones and email.",
      "onScreen": [
        "Stolen internal FBI email with a conference-call code",
        "fsociety listening in silently",
        "Discussion of 'Operation Berenstain'"
      ],
      "realism": {
        "score": 4,
        "note": "Reviewers found joining a call with a stolen code very plausible and pointed to a nearly identical real leak in 2012."
      },
      "glossary": [
        {
          "term": "Mass surveillance",
          "definition": "Watching or collecting data on huge numbers of people, not just suspects."
        },
        {
          "term": "Whistleblower",
          "definition": "Someone who exposes wrongdoing inside an organization."
        }
      ],
      "realWorld": [
        {
          "name": "Anonymous leaks FBI-Scotland Yard call",
          "date": "2012-02-03",
          "relation": "before",
          "description": "Hacktivists from Anonymous released a recording of an FBI and Scotland Yard conference call about investigating hackers, apparently after getting hold of the emailed invite, almost exactly what fsociety does.",
          "sources": [
            {
              "title": "Al Jazeera: Hacker group Anonymous publicises FBI call",
              "url": "https://www.aljazeera.com/news/2012/2/3/hacker-group-anonymous-publicises-fbi-call"
            },
            {
              "title": "Foreign Policy: Anonymous leaks FBI-Scotland Yard conference call",
              "url": "https://foreignpolicy.com/2012/02/03/anonymous-leaks-fbi-scotland-yard-conference-call/"
            }
          ]
        },
        {
          "name": "Snowden reveals PRISM",
          "date": "2013-06-06",
          "relation": "before",
          "description": "Edward Snowden's leaks revealed NSA programs collecting data via major tech companies, the clear inspiration for Berenstain's tech-company complicity.",
          "sources": [
            {
              "title": "Wikipedia: PRISM",
              "url": "https://en.wikipedia.org/wiki/PRISM"
            },
            {
              "title": "History.com: Edward Snowden discloses U.S. government operations",
              "url": "https://www.history.com/this-day-in-history/june-5/edward-snowden-discloses-u-s-government-operations"
            }
          ]
        },
        {
          "name": "Yahoo scanned emails for US intelligence",
          "date": "2016-10-04",
          "relation": "after",
          "description": "About six weeks AFTER the episode, Reuters reported that Yahoo had built software to scan all incoming customer email at the request of US intelligence, a real-world story that sounded a lot like Berenstain.",
          "sources": [
            {
              "title": "Fortune: Yahoo Reportedly Spied on Millions of Mail Users",
              "url": "https://fortune.com/2016/10/04/yahoo-mail-spying-software/"
            },
            {
              "title": "Engadget: Yahoo reportedly gave US government access to all users' emails",
              "url": "https://www.engadget.com/2016/10/04/yahoo-mail-nsa-fbi/"
            }
          ]
        }
      ],
      "defense": "Use unique, per-meeting codes or PINs and waiting rooms for sensitive calls, announce every participant, and treat meeting invites as confidential.",
      "sources": [
        {
          "title": "GeekWire: Mr. Robot Rewind, episode 8",
          "url": "https://www.geekwire.com/2016/mr-robot-rewind-analyzing-fsocietys-hacking-rampage-episode-8/"
        },
        {
          "title": "Wikipedia: eps2.6_succ3ss0r.p12",
          "url": "https://en.wikipedia.org/wiki/Eps2.6_succ3ss0r.p12"
        }
      ]
    },
    {
      "id": "s2-susan-devices-takeover-video",
      "episode": "S02E08",
      "order": 14,
      "storyDate": null,
      "title": "Taking over Susan's accounts, then scrubbing the video",
      "categories": [
        "Physical Access",
        "Password Cracking",
        "Anonymity/OPSEC",
        "Data Breach/Leak"
      ],
      "difficulty": "beginner",
      "summary": "When Susan Jacobs returns home, fsociety holds her captive and raids her laptop and phone, then strips identifying data from their new video before uploading it via Tor.",
      "story": "Susan Jacobs walks back into her house and finds fsociety there; they lock her up and search her devices for leverage. They plug tools into her laptop and phone, reset her admin password, and use 'forgot password' links and a password on a sticky note to get into her accounts. The standoff ends with Darlene stunning Susan with a taser and Susan dying. Trenton strips the metadata from fsociety's new video and uploads it through the Tor Browser, while Mobley messages Trenton on Wickr and wipes his own phone.",
      "howItWorks": "With a computer in hand, an attacker can boot it from a USB stick and change the Windows password files directly, like taking the hinges off a locked door instead of picking the lock. 'Forgot password' links are another weak spot: if one account can reset another, owning the first gives you both. On the way out, Trenton cleans the video's metadata, hidden labels inside files that can reveal the camera, time and location. Tor then hides where the upload came from.",
      "onScreen": [
        "Offline NT Password & Registry Editor",
        "Unnamed Android data-recovery tools",
        "Password on a sticky note",
        "ffmpeg used to strip video metadata",
        "Tor Browser upload to Vimeo",
        "Wickr encrypted messaging"
      ],
      "realism": {
        "score": 4,
        "note": "Reviewers summed it up as 'physical access is king.' They doubted fsociety could easily beat a modern encrypted phone lock screen, but the laptop reset, password-reset chaining and metadata scrubbing are all realistic."
      },
      "glossary": [
        {
          "term": "Metadata",
          "definition": "Data about data, like when, where and with what device a photo or video was made."
        },
        {
          "term": "Account takeover",
          "definition": "An attacker gaining control of someone else's online account."
        },
        {
          "term": "Password reset chaining",
          "definition": "Using one hijacked account (usually email) to reset passwords on others."
        }
      ],
      "realWorld": [
        {
          "name": "Sarah Palin's Yahoo email hacked",
          "date": "2008-09-16",
          "relation": "before",
          "description": "A student took over the vice-presidential candidate's email using the 'forgot password' feature and answers to security questions found online, the same weak spot fsociety abuses.",
          "sources": [
            {
              "title": "Wikipedia: Sarah Palin email hack",
              "url": "https://en.wikipedia.org/wiki/Sarah_Palin_email_hack"
            }
          ]
        },
        {
          "name": "John McAfee located by photo metadata",
          "date": "2012-12-03",
          "relation": "before",
          "description": "A magazine photo of the fugitive tech millionaire still contained GPS coordinates in its metadata, revealing he was in Guatemala: exactly why Trenton scrubs fsociety's video.",
          "sources": [
            {
              "title": "NPR: Betrayed By Metadata, John McAfee Admits He's Really In Guatemala",
              "url": "https://www.npr.org/sections/thetwo-way/2012/12/04/166487197/betrayed-by-metadata-john-mcafee-admits-hes-really-in-guatemala"
            }
          ]
        }
      ],
      "defense": "Encrypt your laptop's disk, use a strong phone passcode, never write passwords on sticky notes, turn on two-factor authentication, and strip location data before sharing photos.",
      "sources": [
        {
          "title": "GeekWire: Mr. Robot Rewind, episode 8",
          "url": "https://www.geekwire.com/2016/mr-robot-rewind-analyzing-fsocietys-hacking-rampage-episode-8/"
        },
        {
          "title": "Avast: Mr. Robot review eps2.6_succ3ss0r.p12",
          "url": "https://blog.avast.com/mr.-robot-review-eps2.6_succ3ss0r.p12"
        },
        {
          "title": "Wikipedia: eps2.6_succ3ss0r.p12",
          "url": "https://en.wikipedia.org/wiki/Eps2.6_succ3ss0r.p12"
        }
      ]
    },
    {
      "id": "s2-angela-rubber-ducky-mimikatz",
      "episode": "S02E09",
      "order": 15,
      "storyDate": null,
      "title": "Angela steals her boss's password with a Rubber Ducky",
      "categories": [
        "Insider Threat",
        "Hardware/USB",
        "Social Engineering",
        "Privilege Escalation"
      ],
      "difficulty": "intermediate",
      "summary": "Angela talks her way past a receptionist, plugs a Rubber Ducky into her boss's PC, and grabs his password from memory to dig up E Corp's buried toxic-waste evidence.",
      "story": "Now working in E Corp's risk management department, Angela social-engineers the receptionist outside her boss Joseph's office and plugs a Rubber Ducky into his computer. It pulls his password from memory and saves it to a tiny memory card, which she reads on her own PC before logging in as him. She finds proof that the Washington Township toxic leak was never fixed and passes it to federal regulators.",
      "howItWorks": "A Rubber Ducky looks like a flash drive, but the computer thinks it is a keyboard, so it can 'type' a whole script in seconds. Here, the script runs Mimikatz, a famous tool that pulls passwords out of Windows' memory, where a logged-in user's credentials can linger. It is like finding the house key still in the lock. The catch: if the boss's computer had locked itself, the Ducky couldn't type into it, which is why automatic screen locks matter.",
      "onScreen": [
        "USB Rubber Ducky with micro SD card",
        "Mimikatz output showing the boss's password",
        "Angela logging in as her boss"
      ],
      "realism": {
        "score": 3,
        "note": "Reviewers said the Mimikatz output is accurate and a Ducky could do this in seconds, but only if the PC was unlocked; most companies auto-lock idle machines within minutes."
      },
      "glossary": [
        {
          "term": "Mimikatz",
          "definition": "A widely used tool that extracts passwords and login tokens from Windows memory."
        },
        {
          "term": "Keystroke injection",
          "definition": "A device pretending to be a keyboard to type commands automatically."
        },
        {
          "term": "Credential",
          "definition": "Anything that proves who you are to a system, like a password."
        }
      ],
      "realWorld": [
        {
          "name": "NotPetya",
          "date": "2017-06-27",
          "relation": "after",
          "description": "About ten months AFTER the episode, the NotPetya malware used a modified Mimikatz to grab Windows passwords from memory and jump across corporate networks worldwide, the same tool Angela uses, at global scale.",
          "sources": [
            {
              "title": "CISA Alert TA17-181A: Petya Ransomware",
              "url": "https://www.cisa.gov/news-events/alerts/2017/07/01/petya-ransomware"
            },
            {
              "title": "Microsoft: Technical analysis of NotPetya",
              "url": "https://www.microsoft.com/en-us/security/blog/2017/10/03/advanced-threat-analytics-security-research-network-technical-analysis-notpetya/"
            }
          ]
        }
      ],
      "defense": "Lock your screen every time you step away (Windows+L), set short auto-lock timers, block unknown USB devices, and use Windows protections that keep passwords out of memory.",
      "sources": [
        {
          "title": "GeekWire: Mr. Robot Rewind, Elliot pwns Dark Army phones in episode 9",
          "url": "https://www.geekwire.com/2016/mr-robot-rewind-elliot-pwns-dark-army-phones-episode-9/"
        },
        {
          "title": "HackerOne: Fact or Fiction, eps2.7_init_5.fve",
          "url": "https://www.hackerone.com/blog/fact-or-fiction-mr-robot-eps27init5fve"
        },
        {
          "title": "Wikipedia: eps2.7_init_5.fve",
          "url": "https://en.wikipedia.org/wiki/Eps2.7_init_5.fve"
        }
      ]
    },
    {
      "id": "s2-sim-card-spy-xun",
      "episode": "S02E09",
      "order": 16,
      "storyDate": null,
      "title": "Bugging a Dark Army phone through its SIM card",
      "categories": [
        "Surveillance",
        "Exploit",
        "Cryptography"
      ],
      "difficulty": "advanced",
      "summary": "Freshly out of jail, Elliot uses a hacker phone to crack a Dark Army officer's SIM card and turn his phone into a listening device.",
      "story": "Elliot is released after 86 days, and Darlene picks him up with bad news: Trenton and Mobley have gone missing. To learn what the Dark Army is planning, Elliot uses a Pwn Phone to target Xun, Cisco's Dark Army contact, cracking his SIM card and planting spyware that switches on the microphone. They overhear that 'Stage 2' is Elliot's own plan.",
      "howItWorks": "Your SIM card is a tiny computer with its own secret key, and carriers can send it silent update messages over the air. Researchers showed in 2013 that some older SIMs used weak encryption (DES), so an attacker could trick the card into revealing enough to crack its key, then send it malicious code. Think of it as copying the master key to the phone's ID badge. The show's scripts are fictional, and jumping from the SIM to the phone's microphone is much harder than shown.",
      "onScreen": [
        "Pwnie Express Pwn Phone (Kali Linux on Android)",
        "Fictional 'CrackSIM' and 'PwnPHONE' scripts",
        "Target phone number"
      ],
      "realism": {
        "score": 2,
        "note": "Grounded in real SIM-rooting research, but reviewers pointed out it depends on cracking old DES keys and SIM code runs in a tight Java sandbox, so turning on the mic this way is a big stretch."
      },
      "glossary": [
        {
          "term": "SIM card",
          "definition": "The small chip that identifies your phone to the mobile network."
        },
        {
          "term": "OTA (over-the-air) update",
          "definition": "A remote update sent to a device through the network, here via special text messages."
        },
        {
          "term": "DES",
          "definition": "An old 1970s encryption standard that is now considered weak."
        },
        {
          "term": "Spyware",
          "definition": "Malware that secretly watches or listens to the victim."
        }
      ],
      "realWorld": [
        {
          "name": "Karsten Nohl roots SIM cards",
          "date": "2013-07-21",
          "relation": "before",
          "description": "Three years before the episode, security researcher Karsten Nohl showed that SIM cards using old DES encryption could be cracked via a crafted text message and loaded with malware, estimating up to 750 million vulnerable phones. The show's 'CrackSIM' appears to be based on this research.",
          "sources": [
            {
              "title": "Threatpost: Weak Encryption Enables SIM Card Root Attack",
              "url": "https://threatpost.com/weak-encryption-enables-sim-card-root-attack/101557"
            },
            {
              "title": "The Register: Researcher cracks SIM crypto to own phones via SMS",
              "url": "https://www.theregister.co.uk/2013/07/21/researcher_cracks_sim_crypto_to_own_phones_via_sms/"
            }
          ]
        },
        {
          "name": "Pegasus spyware exposed ('Million Dollar Dissident')",
          "date": "2016-08-24",
          "relation": "concurrent",
          "description": "A week before the episode aired, researchers revealed that commercial spyware called Pegasus used three unknown iPhone flaws ('Trident'), triggered by a text-message link, to try to take over an activist's phone, including its microphone. Apple rushed out a patch.",
          "sources": [
            {
              "title": "Wikipedia: Pegasus (spyware)",
              "url": "https://en.wikipedia.org/wiki/Pegasus_(spyware)"
            },
            {
              "title": "Trend Micro: Apple Releases Patch After Discovery of Three Zero-Day Vulnerabilities",
              "url": "https://www.trendmicro.com/vinfo/ph/security/news/mobile-safety/apple-promptly-releases-patch-after-zero-day-vulnerabilities-discovered"
            }
          ]
        }
      ],
      "defense": "Keep your phone updated, don't tap links in unexpected texts, and if you're a likely target (journalist, activist) use features like Apple's Lockdown Mode.",
      "sources": [
        {
          "title": "GeekWire: Mr. Robot Rewind, episode 9",
          "url": "https://www.geekwire.com/2016/mr-robot-rewind-elliot-pwns-dark-army-phones-episode-9/"
        },
        {
          "title": "HackerOne: Fact or Fiction, eps2.7_init_5.fve",
          "url": "https://www.hackerone.com/blog/fact-or-fiction-mr-robot-eps27init5fve"
        },
        {
          "title": "Wikipedia: eps2.7_init_5.fve",
          "url": "https://en.wikipedia.org/wiki/Eps2.7_init_5.fve"
        }
      ]
    },
    {
      "id": "s2-fake-police-exigent-request",
      "episode": "S02E10",
      "order": 17,
      "storyDate": null,
      "title": "Elliot poses as the police to trace a phone",
      "categories": [
        "Social Engineering",
        "OSINT",
        "Anonymity/OPSEC",
        "Surveillance"
      ],
      "difficulty": "beginner",
      "summary": "To find Tyrell, Elliot fakes an emergency police request so phone carriers hand over a mystery caller's location.",
      "story": "Joanna Wellick asks Elliot to find Tyrell, and Elliot agrees to trace the blocked-number calls she has been getting. He builds a Pringles-can Wi-Fi antenna to borrow a stranger's internet, looks up the NYPD's emergency phone-record request paperwork, and sends a spoofed fax that appears to come from the police. The trace leads to a residence, though Mr. Sutherland doubts Tyrell is there.",
      "howItWorks": "Normally police need a warrant to get phone records, but in emergencies (someone could be hurt right now) carriers will hand data over quickly. Elliot exploits that shortcut by pretending to be the police, like calling a bank and claiming to be the account holder's lawyer. He fakes the fax's 'from' details and sends it over an internet phone line so it can't easily be traced to him. The tech is simple; the real hack is abusing trust in a uniform.",
      "onScreen": [
        "Pringles 'cantenna' with a USB Wi-Fi adapter",
        "Someone else's Wi-Fi used to hide his tracks",
        "Mock 'Mobile Law Enforcement Legal Compliance Guide'",
        "HylaFAX command with spoofed sender headers",
        "IAXmodem (ttyIAX) fax over VoIP",
        "Prepaid burner phones"
      ],
      "realism": {
        "score": 4,
        "note": "Reviewers rated the HylaFAX command and fax-over-VoIP path accurate. They said the can antenna would be directional but not boost range much, and that carrier tower data usually gives only an approximate location."
      },
      "glossary": [
        {
          "term": "Exigent circumstances",
          "definition": "An emergency that lets police skip the usual warrant process."
        },
        {
          "term": "Spoofing",
          "definition": "Faking who a message, call or fax appears to come from."
        },
        {
          "term": "Pretexting",
          "definition": "Inventing a believable story or role to trick someone into handing over information."
        },
        {
          "term": "Cantenna",
          "definition": "A homemade directional Wi-Fi antenna built from a can."
        }
      ],
      "realWorld": [
        {
          "name": "Fake emergency data requests fool Apple and Meta",
          "date": "2022-03-30",
          "relation": "after",
          "description": "About five and a half years AFTER this episode, reporters revealed that hackers had used hacked police email accounts to send fake 'emergency' data requests, and Apple and Meta handed over customer addresses and phone numbers. The show anticipated this exact trick.",
          "sources": [
            {
              "title": "Bloomberg: Apple, Meta Gave User Data to Hackers Who Forged Legal Requests",
              "url": "https://www.bloomberg.com/news/articles/2022-03-30/apple-meta-gave-user-data-to-hackers-who-forged-legal-requests"
            },
            {
              "title": "Gizmodo: Fake Cops Stole User Data From Meta and Apple",
              "url": "https://gizmodo.com/fake-cops-stole-user-data-from-meta-and-apple-1848727857"
            }
          ]
        }
      ],
      "defense": "Organizations should verify any urgent request by calling back on a known, official number; individuals should never act on caller ID, email headers or 'official' faxes alone.",
      "sources": [
        {
          "title": "GeekWire: Mr. Robot Rewind, social engineering and a Pringles cantenna in episode 10",
          "url": "https://www.geekwire.com/2016/mr-robot-rewind-exciting-episode-10-features-social-engineering-pringles-cantenna/"
        },
        {
          "title": "Wikipedia: eps2.8_h1dden-pr0cess.axx",
          "url": "https://en.wikipedia.org/wiki/Eps2.8_h1dden-pr0cess.axx"
        }
      ]
    },
    {
      "id": "s2-ecoin-ledger-pitch",
      "episode": "S02E11",
      "order": 18,
      "storyDate": null,
      "title": "Price pitches Ecoin to replace the dollar",
      "categories": [
        "Crypto/Blockchain"
      ],
      "difficulty": "beginner",
      "summary": "E Corp CEO Phillip Price uses the post-5/9 chaos to push Ecoin, a company-run digital currency with a private ledger, as official money.",
      "story": "With trust in banks collapsed after 5/9, E Corp's Ecoin keeps gaining users. Price leans on a fictional version of Treasury Secretary Jack Lew to make Ecoin an official currency backed by the dollar, arguing Bitcoin is unregulated, has hit its transaction limits and has much of its mining controlled from China, and dangling control of Ecoin's private ledger. Meanwhile Angela is taken to meet Whiterose and given a strange test on an old Commodore 64.",
      "howItWorks": "A ledger is a record of who owns what money, like a bank's account book. Bitcoin uses a public ledger (the blockchain) that anyone can view and nobody single-handedly controls. Ecoin, by contrast, uses a private ledger run by one company, which means E Corp (and whoever it lets in) controls the books. That's the show's warning: digital money can be convenient, but whoever runs the ledger holds enormous power.",
      "onScreen": [
        "Ecoin news coverage and adoption",
        "Price's Bitcoin vs. Ecoin pitch",
        "Commodore 64 commands LOAD\"$\",8, LIST and LOAD\"LAND OF ECODELIA\",8,1 then RUN in Angela's test"
      ],
      "realism": {
        "score": 3,
        "note": "Reviewers said Price's points about Bitcoin's limits and Chinese mining concentration were real at the time; a single corporation's coin becoming official money is the fictional leap."
      },
      "glossary": [
        {
          "term": "Ledger",
          "definition": "A record of transactions showing who owns what."
        },
        {
          "term": "Blockchain",
          "definition": "A shared public ledger that many computers keep in sync."
        },
        {
          "term": "Private ledger",
          "definition": "A ledger controlled by one organization rather than the public."
        }
      ],
      "realWorld": [
        {
          "name": "Facebook announces Libra",
          "date": "2019-06-18",
          "relation": "after",
          "description": "About three years AFTER this episode, Facebook announced Libra, a corporate-backed digital currency for its billions of users. Regulators worldwide pushed back over the idea of a giant company running its own money, which sounded a lot like Ecoin; the project was later renamed Diem and abandoned.",
          "sources": [
            {
              "title": "Fortune: Facebook Announces Project Libra",
              "url": "https://fortune.com/2019/06/18/facebook-project-libra-cryptocurrency-fb-coin/"
            },
            {
              "title": "Wikipedia: Diem (digital currency)",
              "url": "https://en.wikipedia.org/wiki/Diem_(digital_currency)"
            }
          ]
        }
      ],
      "defense": "Before using any digital currency or payment app, check who controls it, whether it is regulated, and what happens to your money if the company fails.",
      "sources": [
        {
          "title": "GeekWire: Mr. Robot Rewind, code-cracking episode 11",
          "url": "https://www.geekwire.com/2016/mr-robot-rewind-code-cracking-mysterious-mind-bending-episode-11/"
        },
        {
          "title": "GeekWire: Mr. Robot Rewind, episode 4 (Ecoin strategy)",
          "url": "https://www.geekwire.com/2016/mr-robot-rewind-checking-vulnerabilities-episode-4/"
        }
      ]
    },
    {
      "id": "s2-bbq-flyer-cipher",
      "episode": "S02E11",
      "order": 19,
      "storyDate": null,
      "title": "Cracking the coded BBQ flyer",
      "categories": [
        "Cryptography"
      ],
      "difficulty": "beginner",
      "summary": "Elliot watches Mr. Robot pull a flyer full of numbers from the mail and decode a simple substitution cipher that leads to a phone number and a meeting place.",
      "story": "In a lucid-dream sequence, Elliot secretly watches Mr. Robot find a barbecue flyer covered in coded numbers. Mr. Robot works out that it is a simple substitution cipher, decodes it step by step, and follows the puzzle trail to a phone number that gives him a meeting location. By the end of the episode he watches Tyrell get into his cab.",
      "howItWorks": "A substitution cipher swaps each letter for another symbol, like a secret decoder ring from a cereal box. A clue is the number of different symbols: if there are no more than 26, each probably stands for one letter. A Caesar (shift) cipher, such as ROT13, just slides the alphabet along a fixed number of places, so trying all 25 possible shifts cracks it in seconds. That is why these ciphers are puzzles, not real security: modern encryption like AES relies on keys far too big to guess.",
      "onScreen": [
        "Number-coded BBQ flyer",
        "Shift cipher (ROT13) decoding",
        "Puzzle chain ending in a phone number"
      ],
      "realism": {
        "score": 4,
        "note": "Reviewers said the solving steps are realistic and mirror real hacker-conference puzzles; the lesson is that such codes are 'security by obscurity', not real encryption."
      },
      "glossary": [
        {
          "term": "Cipher",
          "definition": "A method for scrambling a message so only people who know the trick can read it."
        },
        {
          "term": "Substitution cipher",
          "definition": "A code where each letter is replaced by another letter, number or symbol."
        },
        {
          "term": "ROT13",
          "definition": "A Caesar cipher that shifts each letter 13 places along the alphabet."
        },
        {
          "term": "Security through obscurity",
          "definition": "Relying on a method staying secret instead of on strong math."
        }
      ],
      "realWorld": [
        {
          "name": "DEF CON 22 badge challenge by 1o57",
          "date": "2014-08",
          "relation": "before",
          "description": "Two years before the episode, the famous puzzle-maker 1o57's badge challenge at the DEF CON 22 hacker conference had players chain together classic ciphers and clues, much like the show's step-by-step flyer puzzle.",
          "sources": [
            {
              "title": "GeekWire: Mr. Robot Rewind, code-cracking episode 11",
              "url": "https://www.geekwire.com/2016/mr-robot-rewind-code-cracking-mysterious-mind-bending-episode-11/"
            },
            {
              "title": "Wikipedia: ROT13",
              "url": "https://en.wikipedia.org/wiki/ROT13"
            }
          ]
        }
      ],
      "defense": "Never rely on homemade codes to protect anything important; use well-tested encryption (like the end-to-end encryption in modern messaging apps) instead.",
      "sources": [
        {
          "title": "GeekWire: Mr. Robot Rewind, code-cracking episode 11",
          "url": "https://www.geekwire.com/2016/mr-robot-rewind-code-cracking-mysterious-mind-bending-episode-11/"
        },
        {
          "title": "Wikipedia: List of Mr. Robot episodes",
          "url": "https://en.wikipedia.org/wiki/List_of_Mr._Robot_episodes"
        }
      ]
    },
    {
      "id": "s2-stage-two-ups-firmware",
      "episode": "S02E12",
      "order": 20,
      "storyDate": null,
      "title": "Stage 2: turning battery backups into bombs",
      "categories": [
        "ICS/SCADA",
        "Malware",
        "Network Intrusion",
        "Privilege Escalation"
      ],
      "difficulty": "advanced",
      "summary": "Elliot realizes Stage 2 is his own plan: malicious firmware on E Corp's backup-power batteries designed to overcharge them and blow up the building holding the company's paper records.",
      "story": "Elliot finally remembers what 'Stage 2' is. With 5/9 having encrypted E Corp's digital records, the company is consolidating its paper records into one building; the plan uses the femtocell foothold to reach the network-connected uninterruptible power supplies (UPS) there and push malicious firmware to them. The firmware disables charging safety limits so the batteries release explosive hydrogen gas, then creates a spark to ignite it. Elliot shreds the firmware file, but before he can stop the plan, Tyrell shoots him.",
      "howItWorks": "A UPS is a big battery that keeps computers running during a power cut, and many have network-connected management cards. Firmware is the software that tells that battery how to behave, including safety rules like 'stop charging when full.' If an attacker replaces that firmware, they can try to remove the safety rules, like disconnecting the shut-off valve on a water heater. Overcharged lead-acid batteries really can release hydrogen gas. This moves hacking from stealing data to causing physical damage, the domain of attacks on industrial systems.",
      "onScreen": [
        "Femtocell used as a rogue access point into E Corp's network",
        "Lateral movement implied (credential sniffing, pass-the-hash)",
        "Malicious firmware update for UPS units",
        "binwalk and radare2 used on a real APC UPS firmware image",
        "shred used to securely delete files"
      ],
      "realism": {
        "score": 2,
        "note": "Reviewers rated the tools and network access as plausible and the hydrogen risk as real, but doubted firmware alone could defeat hardware safeguards or that a UPS battery fire could level a building with fire suppression."
      },
      "glossary": [
        {
          "term": "UPS",
          "definition": "Uninterruptible power supply: a battery backup that keeps equipment running during outages."
        },
        {
          "term": "Firmware",
          "definition": "Low-level software built into hardware that controls how it works."
        },
        {
          "term": "Pass-the-hash",
          "definition": "Logging in with a stolen scrambled version of a password instead of the password itself."
        },
        {
          "term": "ICS",
          "definition": "Industrial control systems: computers that control physical machinery."
        }
      ],
      "realWorld": [
        {
          "name": "Ukraine power grid hack",
          "date": "2015-12-23",
          "relation": "before",
          "description": "Less than a year before the finale, hackers remotely switched off substations in Ukraine, cutting power to about 230,000 people, the first publicly confirmed cyberattack to cause a blackout.",
          "sources": [
            {
              "title": "Wikipedia: 2015 Ukraine power grid hack",
              "url": "https://en.wikipedia.org/wiki/2015_Ukraine_power_grid_hack"
            },
            {
              "title": "CISA ICS Alert IR-ALERT-H-16-056-01: Cyber-Attack Against Ukrainian Critical Infrastructure",
              "url": "https://www.cisa.gov/news-events/ics-alerts/ir-alert-h-16-056-01"
            }
          ]
        },
        {
          "name": "Triton malware disclosed",
          "date": "2017-12-14",
          "relation": "after",
          "description": "About 15 months AFTER the finale, investigators revealed Triton, malware built to disable the safety systems at a Saudi petrochemical plant: a real attempt to switch off the safeguards that prevent explosions, the core idea of Stage 2.",
          "sources": [
            {
              "title": "Wikipedia: Triton (malware)",
              "url": "https://en.wikipedia.org/wiki/Triton_(malware)"
            },
            {
              "title": "MIT Technology Review: Triton is the world's most murderous malware",
              "url": "https://www.technologyreview.com/2019/03/05/103328/cybersecurity-critical-infrastructure-triton-malware/"
            }
          ]
        },
        {
          "name": "CISA warns of attacks on UPS devices",
          "date": "2022-03-29",
          "relation": "after",
          "description": "Years AFTER the finale, US agencies warned that attackers were breaking into internet-connected UPS devices, often through unchanged default usernames and passwords: the very kind of equipment Stage 2 targets.",
          "sources": [
            {
              "title": "CISA: Mitigating Attacks Against Uninterruptable Power Supply Devices",
              "url": "https://www.cisa.gov/news-events/alerts/2022/03/29/mitigating-attacks-against-uninterruptable-power-supply-devices"
            }
          ]
        }
      ],
      "defense": "Keep device management interfaces off the internet, change default passwords, only install vendor-signed firmware, and back up safety limits with physical (non-software) cutoffs.",
      "sources": [
        {
          "title": "GeekWire: Mr. Robot Rewind, pwning battery backups in the explosive season finale",
          "url": "https://www.geekwire.com/2016/mr-robot-rewind-pwning-battery-backups-explosive-season-finale/"
        },
        {
          "title": "Wikipedia: List of Mr. Robot episodes",
          "url": "https://en.wikipedia.org/wiki/List_of_Mr._Robot_episodes"
        }
      ]
    }
  ]
});
