window.MR_ROBOT_DATA = window.MR_ROBOT_DATA || [];
window.MR_ROBOT_DATA.push({
  "season": 4,
  "title": "Season 4",
  "year": 2019,
  "episodes": [
    {
      "code": "S04E01",
      "number": 1,
      "title": "401 Unauthorized",
      "airDate": "2019-10-06"
    },
    {
      "code": "S04E02",
      "number": 2,
      "title": "402 Payment Required",
      "airDate": "2019-10-13"
    },
    {
      "code": "S04E03",
      "number": 3,
      "title": "403 Forbidden",
      "airDate": "2019-10-20"
    },
    {
      "code": "S04E04",
      "number": 4,
      "title": "404 Not Found",
      "airDate": "2019-10-27"
    },
    {
      "code": "S04E05",
      "number": 5,
      "title": "405 Method Not Allowed",
      "airDate": "2019-11-03"
    },
    {
      "code": "S04E06",
      "number": 6,
      "title": "406 Not Acceptable",
      "airDate": "2019-11-10"
    },
    {
      "code": "S04E07",
      "number": 7,
      "title": "407 Proxy Authentication Required",
      "airDate": "2019-11-17"
    },
    {
      "code": "S04E08",
      "number": 8,
      "title": "408 Request Timeout",
      "airDate": "2019-11-24"
    },
    {
      "code": "S04E09",
      "number": 9,
      "title": "409 Conflict",
      "airDate": "2019-12-01"
    },
    {
      "code": "S04E10",
      "number": 10,
      "title": "410 Gone",
      "airDate": "2019-12-08"
    },
    {
      "code": "S04E11",
      "number": 11,
      "title": "eXit",
      "airDate": "2019-12-15"
    },
    {
      "code": "S04E12",
      "number": 12,
      "title": "whoami",
      "airDate": "2019-12-22"
    },
    {
      "code": "S04E13",
      "number": 13,
      "title": "Hello, Elliot",
      "airDate": "2019-12-22"
    }
  ],
  "events": [
    {
      "id": "s4-freddy-lomax-blackmail-inbox",
      "episode": "S04E01",
      "order": 1,
      "storyDate": null,
      "title": "Blackmailing a lawyer for his inbox",
      "categories": [
        "Social Engineering",
        "Phishing",
        "Data Breach/Leak"
      ],
      "difficulty": "beginner",
      "summary": "Elliot uses a damaging secret to pressure lawyer Freddy Lomax into copying his entire email inbox onto a USB stick.",
      "story": "At his law firm's Christmas party, Freddy Lomax is handed an envelope containing a video that incriminates him in a serious crime, and Mr. Robot phones to say it will go to the FBI and his family unless he cooperates. Freddy is told to copy his email inbox onto a USB flash drive, and (as the hackers reviewing the episode noted) to click a link that helps frame him as the source of the breach. The emails reveal that Whiterose moves money through Cyprus National Bank. Freddy meets Elliot on a train at Grand Central, but when Dark Army agents close in, he takes his own life.",
      "howItWorks": "Sometimes the easiest way into a system is to get someone with access to open the door for you. Instead of breaking into the law firm's servers, Elliot finds leverage over one employee and makes him do the copying. Outlook can keep a whole mailbox in a single archive file (a .pst file), so one file can hold years of secrets. Think of it like pressuring a bank teller into handing over the vault key instead of drilling through the wall. The hackers reviewing the episode also discussed a 'dead man's switch', a setup that releases information automatically unless its owner keeps checking in, and noted that for blackmail the victim only has to believe one exists.",
      "onScreen": [
        "Envelope with a blackmail video handed over at the party",
        "Cheap prepaid 'dumb' burner phone (Tracfone-style) delivered to Freddy",
        "Link Freddy is told to click, used to frame him for the breach",
        "Outlook .pst inbox archive copied to a USB thumb drive",
        "Iceweasel browser (Debian's renamed Firefox) on Elliot's laptop",
        "Inbox-search tool called 'Expansion Inbox' that the panel had never heard of"
      ],
      "realism": {
        "score": 4,
        "note": "Very realistic. Many big email leaks start as a .pst archive, and pressuring an insider is a classic tactic. The panel noted the link and copied emails mainly served to frame Freddy and give a cover story for the breach."
      },
      "glossary": [
        {
          "term": "Extortion",
          "definition": "Forcing someone to do something by threatening to reveal or harm them."
        },
        {
          "term": ".pst file",
          "definition": "A single file in which Microsoft Outlook can store a whole mailbox."
        },
        {
          "term": "Dead man's switch",
          "definition": "A system that does something automatically, like publishing files, if its owner stops checking in."
        },
        {
          "term": "Burner phone",
          "definition": "A cheap prepaid phone used briefly so it can't easily be tied to your identity."
        }
      ],
      "realWorld": [
        {
          "name": "Panama Papers leak",
          "date": "2016-04-03",
          "relation": "before",
          "description": "About 11.5 million internal files from the offshore law firm Mossack Fonseca exposed how wealthy people hid money in shell companies. Freddy's firm plays a similar part in the show: a law firm whose inbox holds the money secrets of a wealthy hidden group.",
          "sources": [
            {
              "title": "ICIJ: Giant Leak of Offshore Financial Records Exposes Global Array of Crime and Corruption",
              "url": "https://www.icij.org/investigations/panama-papers/20160403-panama-papers-global-overview/"
            },
            {
              "title": "Wikipedia: Panama Papers",
              "url": "https://en.wikipedia.org/wiki/Panama_Papers"
            }
          ]
        },
        {
          "name": "Ashley Madison breach extortion wave",
          "date": "2015-08",
          "relation": "before",
          "description": "After hackers dumped Ashley Madison's user data in August 2015, criminals emailed users demanding bitcoin to keep their secrets quiet. It shows how stolen secrets turn into leverage over people, which is how Elliot handles Freddy.",
          "sources": [
            {
              "title": "Wikipedia: Ashley Madison data breach",
              "url": "https://en.wikipedia.org/wiki/Ashley_Madison_data_breach"
            },
            {
              "title": "Trend Micro: New Extortion Campaign Threatens Victims of the 2015 Ashley Madison Breach",
              "url": "https://www.trendmicro.com/vinfo/us/security/news/cybercrime-and-digital-threats/new-extortion-campaign-threatens-victims-of-the-2015-ashley-madison-breach"
            }
          ]
        }
      ],
      "defense": "Companies should alert on unusually large mailbox exports and limit copying sensitive data to USB drives. If someone is threatening you, report it to law enforcement instead of complying, because obeying rarely ends the threats.",
      "sources": [
        {
          "title": "VICE: A Roundtable of Hackers Dissects 'Mr. Robot' Season 4 Episode 1: 'Unauthorized'",
          "url": "https://www.vice.com/en/article/a-roundtable-of-hackers-dissects-mr-robot-season-4-episode-1-unauthorized"
        },
        {
          "title": "Wikipedia: 401 Unauthorized (Mr. Robot)",
          "url": "https://en.wikipedia.org/wiki/401_Unauthorized_(Mr._Robot)"
        }
      ]
    },
    {
      "id": "s4-grand-central-camera-tracking",
      "episode": "S04E01",
      "order": 2,
      "storyDate": null,
      "title": "Watching Grand Central through its own cameras",
      "categories": [
        "Surveillance",
        "Network Intrusion",
        "Anonymity/OPSEC"
      ],
      "difficulty": "intermediate",
      "summary": "Elliot steers Freddy through Grand Central Terminal while watching through the station's security cameras, and both worry about what can track them.",
      "story": "Elliot sends Freddy to Grand Central with a burner phone and has him leave behind devices that could be tracked. Elliot appears to watch the station through its security cameras and meets Freddy on a train. Dark Army agents follow them anyway, and the meeting ends with Freddy's death.",
      "howItWorks": "Many security cameras are connected to networks, and a lot of them still use factory usernames and passwords, like a front door locked with a key everyone owns. If someone can reach a camera's admin page, they may be able to watch its feed or even move it. Tracking also works the other way: phones keep checking in with cell towers, and some ID badges send out Bluetooth signals, so a person can be followed by the gadgets in their pocket. Leaving devices behind is about cutting those invisible trails. The hackers reviewing the episode pointed out that Freddy's work badge carried a Bluetooth symbol, so it could still have given him away.",
      "onScreen": [
        "Prepaid flip phone (Tracfone-style) bought with cash",
        "Camera-control app labelled 'CamSec', which the panel could not find and thought was made for TV",
        "Bluetooth logo on Freddy's access badge",
        "Kali Linux, which the panel noted can run from a USB stick with persistence"
      ],
      "realism": {
        "score": 3,
        "note": "Cameras with default passwords and weak admin pages are very real, but steering a major station's pan-tilt-zoom cameras would normally need access to its operations network. The panel guessed at default credentials or an old, weakly secured network."
      },
      "glossary": [
        {
          "term": "Default credentials",
          "definition": "The factory username and password a device ships with, which many owners never change."
        },
        {
          "term": "OPSEC",
          "definition": "Operational security: habits that stop you from leaking clues about what you're doing."
        },
        {
          "term": "Bluetooth Low Energy beacon",
          "definition": "A tiny radio that constantly announces itself, which can be used to locate the item it's attached to."
        }
      ],
      "realWorld": [
        {
          "name": "Mirai botnet takes down Dyn",
          "date": "2016-10-21",
          "relation": "before",
          "description": "Malware called Mirai logged into huge numbers of cameras and video recorders using a short list of factory-default passwords, then used them to flood the internet company Dyn and take down big sites. The weakness behind the Grand Central scene, insecure networked cameras, had already been proven at massive scale.",
          "sources": [
            {
              "title": "Krebs on Security: Hacked Cameras, DVRs Powered Today's Massive Internet Outage",
              "url": "https://krebsonsecurity.com/2016/10/hacked-cameras-dvrs-powered-todays-massive-internet-outage/"
            },
            {
              "title": "Wikipedia: Mirai (malware)",
              "url": "https://en.wikipedia.org/wiki/Mirai_(malware)"
            }
          ]
        },
        {
          "name": "Verkada security-camera breach",
          "date": "2021-03-09",
          "relation": "after",
          "description": "About 17 months after this episode aired, hackers used an exposed administrator login to view live feeds from roughly 150,000 Verkada cameras in hospitals, jails, schools and company offices. It was a real version of Elliot watching through somebody else's security cameras.",
          "sources": [
            {
              "title": "The Register: 150k CCTV cameras exposed in Verkada breach",
              "url": "https://www.theregister.com/2021/03/10/150k_cctv_cameras_verkada_breach/"
            },
            {
              "title": "CBS News: Hack of Verkada exposes footage from 150,000 cameras",
              "url": "https://www.cbsnews.com/news/verkada-hack-tesla-nissan-equinox-cloudflare"
            }
          ]
        }
      ],
      "defense": "Change default passwords on every camera and smart device, keep their firmware updated, and keep them off the open internet. Remember that phones, badges and smartwatches can all give away where you are.",
      "sources": [
        {
          "title": "VICE: A Roundtable of Hackers Dissects 'Mr. Robot' Season 4 Episode 1: 'Unauthorized'",
          "url": "https://www.vice.com/en/article/a-roundtable-of-hackers-dissects-mr-robot-season-4-episode-1-unauthorized"
        },
        {
          "title": "Wikipedia: 401 Unauthorized (Mr. Robot)",
          "url": "https://en.wikipedia.org/wiki/401_Unauthorized_(Mr._Robot)"
        }
      ]
    },
    {
      "id": "s4-darlene-modified-signal",
      "episode": "S04E02",
      "order": 3,
      "storyDate": null,
      "title": "Darlene's homemade Signal tracker",
      "categories": [
        "Malware",
        "Surveillance",
        "Anonymity/OPSEC"
      ],
      "difficulty": "intermediate",
      "summary": "Darlene secretly installs a modified version of the Signal messaging app on Elliot's phone so it reports his location to her.",
      "story": "After Darlene confesses to killing Susan Jacobs, she and Elliot agree to go after Whiterose together. Darlene, who learned Elliot's unlock pattern by watching over his shoulder, installs a customized Signal app on his phone that quietly shares his GPS location with her. Viewers spotted that the app's download link, 'REFSTEVORQ', is Base64 for 'DARLENE'.",
      "howItWorks": "Signal is open source, which means anyone can download its code, change it and build their own version. That openness lets experts check the app for flaws, but it also means a modified copy can look and feel like the real thing while doing something extra in secret, like reporting where you are. It's like someone handing back your house key after quietly copying it. Warning signs include your contacts' 'safety numbers' changing or an app that didn't come from the official store. Shoulder surfing, simply watching someone type a PIN or swipe a pattern, is often the easiest way to get into a phone in the first place.",
      "onScreen": [
        "Modified Signal Android app (APK) sideloaded onto Elliot's phone",
        "Android unlock pattern learned by shoulder surfing",
        "Download URL 'REFSTEVORQ' (Base64 for 'DARLENE')",
        "Darlene saved in Elliot's contacts as 'Dolores Haze', her old chat-room handle"
      ],
      "realism": {
        "score": 4,
        "note": "Very plausible. Anyone with some time could rebuild Signal with an extra feature from its public code. The panel noted the reinstall would change Elliot's safety numbers, a detectable sign, and recommended privacy screens against shoulder surfing."
      },
      "glossary": [
        {
          "term": "Open source",
          "definition": "Software whose code is public, so anyone can read, change or rebuild it."
        },
        {
          "term": "APK",
          "definition": "The install file for an Android app."
        },
        {
          "term": "Sideloading",
          "definition": "Installing an app from outside the official app store."
        },
        {
          "term": "Shoulder surfing",
          "definition": "Spying on someone's screen or keypad by looking over their shoulder."
        }
      ],
      "realWorld": [
        {
          "name": "ANOM: the FBI's booby-trapped 'secure' phone app",
          "date": "2021-06-08",
          "relation": "after",
          "description": "Nearly two years after this episode, police revealed that ANOM, an encrypted chat app sold to criminals as ultra-secure, had been secretly run by the FBI, which read millions of messages. Like Darlene's version of Signal, it was a trusted-looking messaging app that reported back to someone else.",
          "sources": [
            {
              "title": "NPR: Drug rings' favorite new encrypted platform had one flaw: the FBI controlled it",
              "url": "https://www.npr.org/2021/06/08/1004332551/drug-rings-platform-operation-trojan-shield-anom-operation-greenlight"
            },
            {
              "title": "Wikipedia: Operation Trojan Shield",
              "url": "https://en.wikipedia.org/wiki/Operation_Trojan_Shield"
            }
          ]
        },
        {
          "name": "Trojanized 'Signal Plus' app spies on users",
          "date": "2023-08-30",
          "relation": "after",
          "description": "ESET researchers found a fake 'Signal Plus Messenger' app, built from Signal's real open-source code with spyware added, in Google Play and the Samsung Galaxy Store. The show depicted this kind of modified-Signal trick almost four years earlier.",
          "sources": [
            {
              "title": "ESET WeLiveSecurity: BadBazaar espionage tool targets Android users via trojanized Signal and Telegram apps",
              "url": "https://www.welivesecurity.com/en/eset-research/badbazaar-espionage-tool-targets-android-users-trojanized-signal-telegram-apps/"
            }
          ]
        }
      ],
      "defense": "Only install messaging apps from official stores, lock your phone with a PIN rather than an easy-to-see pattern, and pay attention when the app warns that a contact's safety number has changed.",
      "sources": [
        {
          "title": "VICE: Hackers Dissect 'Mr. Robot' Season 4 Episode 2: 'Payment Required'",
          "url": "https://vice.com/en/article/hackers-dissect-mr-robot-season-4-episode-2-payment-required"
        },
        {
          "title": "Wikipedia: 402 Payment Required (Mr. Robot)",
          "url": "https://en.wikipedia.org/wiki/402_Payment_Required_(Mr._Robot)"
        }
      ]
    },
    {
      "id": "s4-ss7-phone-network",
      "episode": "S04E03",
      "order": 4,
      "storyDate": null,
      "title": "SS7: the phone network's leaky backbone",
      "categories": [
        "Network Intrusion",
        "Surveillance"
      ],
      "difficulty": "advanced",
      "summary": "During an argument over who handles what in the bank plan, Darlene says Elliot was supposed to get the SS7 license, a nod to the old system phone carriers use to talk to each other.",
      "story": "While Elliot and Darlene plan their raid on Cyprus National Bank, Darlene complains that Elliot was supposed to get the 'SS7 license'. The line is only a passing mention, but it points to a real way attackers intercept text messages and locate phones, which matters because many real banks have relied on text-message codes to confirm logins and payments.",
      "howItWorks": "SS7 is the behind-the-scenes messaging system phone companies around the world use to route calls and texts and to let your phone roam abroad. It was designed decades ago, when only a handful of trusted phone companies were connected, so it largely believes whatever it's told. Anyone who gets access, for example by posing as a small carrier, can sometimes ask the network to forward someone's texts or reveal where their phone is. Picture the postal service rerouting your mail just because someone filled out a change-of-address form in your name. This is why text-message codes are among the weakest kinds of two-factor login.",
      "onScreen": [
        "Darlene's line that Elliot was supposed to get the SS7 license",
        "Planning around Cyprus National Bank's two-factor login"
      ],
      "realism": {
        "score": 4,
        "note": "SS7 abuse is real and has been used by criminals. The hard part, which the show skips, is getting access to the SS7 network at all; the panel noted that convincing carriers you are a new carrier, with paperwork, is one way in."
      },
      "glossary": [
        {
          "term": "SS7",
          "definition": "Signalling System No. 7, the decades-old system phone carriers use to route calls and texts between each other."
        },
        {
          "term": "Two-factor authentication (2FA)",
          "definition": "Needing a second proof, like a code, on top of your password to log in."
        },
        {
          "term": "SMS",
          "definition": "Ordinary text messages, which aren't end-to-end encrypted."
        }
      ],
      "realWorld": [
        {
          "name": "Thieves drain German bank accounts via SS7",
          "date": "2017-05-03",
          "relation": "before",
          "description": "In May 2017 German media reported that criminals had used malware to steal bank customers' login details earlier that year, then abused SS7 to redirect the one-time text codes to themselves and empty the accounts. It was one of the first publicly confirmed criminal uses of SS7 against banking 2FA, the same weakness the show hints at.",
          "sources": [
            {
              "title": "Graham Cluley: Bank robbers exploited SS7 weaknesses to drain 2SV-protected accounts",
              "url": "https://grahamcluley.com/bank-robbers-exploited-ss7-weaknesses-drain-2sv-protected-accounts/"
            },
            {
              "title": "Dark Reading: SS7 Flaws Exploited in Attacks Against Mobile Users' Bank Accounts",
              "url": "https://www.darkreading.com/mobile-security/ss7-flaws-exploited-in-attacks-against-mobile-users-bank-accounts"
            }
          ]
        }
      ],
      "defense": "Wherever you can, use an authenticator app or a hardware security key instead of text-message codes, especially for banking and email.",
      "sources": [
        {
          "title": "VICE: A Roundtable of Hackers Dissects 'Mr. Robot' Season 4 Episode 3: 'Forbidden'",
          "url": "https://www.vice.com/en/article/a-roundtable-of-hackers-dissects-mr-robot-season-4-episode-3-forbidden"
        },
        {
          "title": "Wikipedia: Signalling System No. 7",
          "url": "https://en.wikipedia.org/wiki/Signalling_System_No._7"
        }
      ]
    },
    {
      "id": "s4-olivia-social-engineering-token",
      "episode": "S04E03",
      "order": 5,
      "storyDate": null,
      "title": "Getting close to Olivia for her security token",
      "categories": [
        "Social Engineering",
        "Insider Threat"
      ],
      "difficulty": "beginner",
      "summary": "To get past Cyprus National Bank's two-factor login, Elliot befriends bank employee Olivia Cortez and gets the one-time code from her security fob.",
      "story": "Darlene learns that Susan Jacobs's contact at Cyprus National Bank is Olivia Cortez, a recovering addict who shares custody of her son. Elliot meets her at a bar while she waits for a Christmas date, and they end up at her apartment. While she sleeps, he gets the one-time passcode he needs from her security fob and sends it to Darlene.",
      "howItWorks": "Many companies protect remote logins with two-factor authentication: something you know (a password) plus something you have (a small hardware 'fob' that shows a new code every minute or so). Hardware tokens are much stronger than text messages because nobody can intercept them remotely. Their weak point is the person holding one. If an attacker can get physically close to the owner, the token can be used. It's like a door that needs both a PIN and a key: very hard to break, unless someone wins the trust of the person with the key. Security people call this 'hacking the human'.",
      "onScreen": [
        "Olivia's hardware one-time-password fob",
        "Elliot reading the code while Olivia sleeps and sending it to Darlene"
      ],
      "realism": {
        "score": 4,
        "note": "Social engineering is how many real breaches begin. The panel summed up the approach as 'hack the human' and noted a hardware fob is stronger than phone-based codes, though the lucky timing of the date is classic TV plotting."
      },
      "glossary": [
        {
          "term": "Social engineering",
          "definition": "Manipulating people, rather than computers, into giving up access or information."
        },
        {
          "term": "Hardware token",
          "definition": "A small physical device that generates one-time login codes."
        },
        {
          "term": "One-time password (OTP)",
          "definition": "A code that works only once or for a short time."
        }
      ],
      "realWorld": [
        {
          "name": "RSA SecurID breach",
          "date": "2011-03",
          "relation": "before",
          "description": "In March 2011 hackers broke into RSA, maker of the most popular hardware login tokens, after an employee opened a booby-trapped email. Stolen token data was later linked to an attack on defense contractor Lockheed Martin, and RSA offered to replace customers' tokens. Even 'something you have' can fail once attackers go after the people and systems around it.",
          "sources": [
            {
              "title": "Wikipedia: RSA SecurID",
              "url": "https://en.wikipedia.org/wiki/RSA_SecurID"
            }
          ]
        },
        {
          "name": "MGM Resorts help-desk social engineering",
          "date": "2023-09",
          "relation": "after",
          "description": "Almost four years after this episode, the group Scattered Spider reportedly talked its way into MGM's network with a roughly 10-minute phone call. The attack disrupted MGM's casinos and hotels. It shows the same lesson as Elliot and Olivia: strong logins can be bypassed through trusting people.",
          "sources": [
            {
              "title": "NBC News: Scattered Spider hackers behind MGM attack",
              "url": "https://www.nbcnews.com/tech/security/mgm-las-vegas-hackers-scattered-spider-rcna105238"
            },
            {
              "title": "Barracuda: Cybersecurity Threat Advisory: Cyberattacks on MGM Resorts",
              "url": "https://blog.barracuda.com/2023/09/21/cybersecurity-threat-advisory-cyberattacks-MGM-Resorts"
            }
          ]
        }
      ],
      "defense": "Keep security tokens and keys with you, train staff to recognize manipulation, and prefer phishing-resistant keys that also need a PIN or fingerprint.",
      "sources": [
        {
          "title": "VICE: A Roundtable of Hackers Dissects 'Mr. Robot' Season 4 Episode 3: 'Forbidden'",
          "url": "https://www.vice.com/en/article/a-roundtable-of-hackers-dissects-mr-robot-season-4-episode-3-forbidden"
        },
        {
          "title": "Wikipedia: 403 Forbidden (Mr. Robot)",
          "url": "https://en.wikipedia.org/wiki/403_Forbidden_(Mr._Robot)"
        }
      ]
    },
    {
      "id": "s4-olivia-laptop-sticky-keys",
      "episode": "S04E03",
      "order": 6,
      "storyDate": null,
      "title": "The Sticky Keys trick on Olivia's laptop",
      "categories": [
        "Physical Access",
        "Privilege Escalation",
        "Password Cracking"
      ],
      "difficulty": "intermediate",
      "summary": "Elliot uses a well-known Windows trick to get into Olivia's locked work laptop and copies her saved bank VPN login.",
      "story": "Elliot picks the lock on Olivia's drawer to reach her work laptop. From a recovery screen, he swaps the Windows 'Sticky Keys' helper for a command prompt so he can reset her admin password at the login screen. He then copies her Firefox profile, which holds the saved credentials for the bank's VPN, and opens it on his Kali Linux machine. Even then he still needs her physical token to finish logging in.",
      "howItWorks": "Windows lets you open accessibility helpers, like Sticky Keys (press Shift five times), from the login screen before anyone has signed in. If someone with physical access swaps that helper for the command prompt, the shortcut opens a powerful command window instead, which can be used to reset passwords. It's like replacing the 'help' button in a lobby with a master key. Browsers that save passwords keep them in a profile folder, and if that folder is copied without strong protection, the passwords can be pulled out. That's why full-disk encryption with a startup PIN matters so much when a laptop might be left alone.",
      "onScreen": [
        "Lock-picking Olivia's desk drawer",
        "Fake 'E Operating System Error Recovery' screen modelled on Windows Error Recovery",
        "Notepad's Open File dialog used to rename sethc.exe and cmd.exe",
        "Admin password reset from the login screen",
        "Firefox profile with VPN credentials moved to Kali Linux",
        "ffpass tool used to extract saved Firefox passwords"
      ],
      "realism": {
        "score": 5,
        "note": "Very accurate. The Sticky Keys swap is a well-known technique real attackers use. The panel spotted one slip: the ffpass tool dates to around 2018, after the show's 2015 setting. Default BitLocker with no startup PIN may not stop this kind of attack."
      },
      "glossary": [
        {
          "term": "Sticky Keys",
          "definition": "A Windows accessibility feature (Shift x5) that can be opened before you log in."
        },
        {
          "term": "Full-disk encryption",
          "definition": "Scrambling the whole drive so it's unreadable without the right key or PIN."
        },
        {
          "term": "VPN",
          "definition": "Virtual Private Network, an encrypted tunnel that lets remote workers reach the company's internal network."
        },
        {
          "term": "Evil maid attack",
          "definition": "Tampering with a device that's been left unattended, such as in a hotel room."
        }
      ],
      "realWorld": [
        {
          "name": "'Evil Maid' attack demonstrated",
          "date": "2009-10",
          "relation": "before",
          "description": "Researcher Joanna Rutkowska's team showed that someone with a few minutes alone with a laptop, like a hotel maid, could undermine disk encryption using a USB stick. Elliot's raid on Olivia's unattended laptop is a textbook evil-maid scenario.",
          "sources": [
            {
              "title": "Schneier on Security: 'Evil Maid' Attacks on Encrypted Hard Drives",
              "url": "https://www.schneier.com/blog/archives/2009/10/evil_maid_attac.html"
            },
            {
              "title": "Wikipedia: Evil maid attack",
              "url": "https://en.wikipedia.org/wiki/Evil_maid_attack"
            }
          ]
        },
        {
          "name": "Colonial Pipeline ransomware attack",
          "date": "2021-05-07",
          "relation": "after",
          "description": "Ransomware attackers got into Colonial Pipeline using a single compromised VPN password on an old account that had no multi-factor protection, causing fuel shortages across the US East Coast. Stealing a saved VPN login was exactly Elliot's goal, but Olivia's token still stood in his way. Colonial's account had no such second factor.",
          "sources": [
            {
              "title": "Al Jazeera: Hackers breached Colonial Pipeline with one compromised password",
              "url": "https://www.aljazeera.com/economy/2021/6/4/hackers-breached-colonial-pipeline-with-one-compromised-password"
            }
          ]
        }
      ],
      "defense": "Turn on full-disk encryption with a startup PIN, never leave a work laptop unlocked or unattended, avoid saving important passwords in the browser without a master password, and require multi-factor login for VPNs.",
      "sources": [
        {
          "title": "VICE: A Roundtable of Hackers Dissects 'Mr. Robot' Season 4 Episode 3: 'Forbidden'",
          "url": "https://www.vice.com/en/article/a-roundtable-of-hackers-dissects-mr-robot-season-4-episode-3-forbidden"
        },
        {
          "title": "MITRE ATT&CK T1546.008: Accessibility Features",
          "url": "https://attack.mitre.org/techniques/T1546/008"
        }
      ]
    },
    {
      "id": "s4-dark-army-bug-van",
      "episode": "S04E04",
      "order": 7,
      "storyDate": "2015-12-24",
      "title": "The Dark Army's listening van",
      "categories": [
        "Surveillance",
        "Wireless",
        "Anonymity/OPSEC"
      ],
      "difficulty": "intermediate",
      "summary": "The Dark Army listens in on Elliot's apartment from a white van, while the heroes make basic privacy mistakes of their own.",
      "story": "On Christmas Eve, a Dark Army agent eavesdrops on Elliot and Tyrell from a white van parked outside Elliot's apartment, recording the audio on a laptop. Tyrell knocks the agent out and the two take the van. Meanwhile, Darlene vents the bank plan into a voicemail, and Dom chats in an IRC group over a protocol with no built-in encryption, both risky moves.",
      "howItWorks": "A radio bug is a tiny microphone that broadcasts what it hears, like a baby monitor someone else is listening to. A software-defined radio (SDR) is a cheap USB radio receiver that a computer can tune to many frequencies, so a van nearby can pick up a signal and record it. Spies can even listen without a bug, for example by bouncing a laser off a window that vibrates with sound. The other half of this episode is about leaks people create themselves: voicemails are stored by phone carriers, and chat systems like IRC often aren't encrypted, so a lock icon doesn't always mean what you think.",
      "onScreen": [
        "White surveillance van parked outside",
        "Audacity audio editor recording the audio",
        "rtl_tcp (software-defined radio streaming tool) in a terminal",
        "Adium chat client connected to IRC (the panel noted Freenode)",
        "Darlene's voicemail rant"
      ],
      "realism": {
        "score": 4,
        "note": "The panel found the van setup plausible and the on-screen tools real. They called Darlene's voicemail an OPSEC failure and noted Dom's private chats didn't appear to use OTR encryption despite a lock icon."
      },
      "glossary": [
        {
          "term": "Bug",
          "definition": "A hidden microphone or transmitter used for spying."
        },
        {
          "term": "Software-defined radio (SDR)",
          "definition": "A radio whose tuning is done in software, letting a cheap device listen to many frequencies."
        },
        {
          "term": "IRC",
          "definition": "Internet Relay Chat, an old group-chat system that isn't end-to-end encrypted by default."
        }
      ],
      "realWorld": [
        {
          "name": "'Lamphone': eavesdropping by watching a light bulb",
          "date": "2020-06",
          "relation": "after",
          "description": "About eight months after this episode, Ben-Gurion University researchers showed they could recover speech in a room from 25 meters away by measuring a hanging bulb's tiny vibrations through a telescope, with no bug needed. The hackers discussing this episode had raised a similar idea: using a laser on a window to listen in.",
          "sources": [
            {
              "title": "Ben-Gurion University: Spies Can Eavesdrop by Watching a Light Bulb's Vibrations",
              "url": "https://cyber.bgu.ac.il/spies-can-eavesdrop-by-watching-a-light-bulbs-vibrations/"
            },
            {
              "title": "Sophos: Eavesdroppers can use light bulbs to listen in from afar (archived)",
              "url": "https://web.archive.org/web/20250228120849/https://news.sophos.com/en-us/2020/06/16/eavesdroppers-can-use-light-bulbs-to-listen-in-from-afar/"
            }
          ]
        }
      ],
      "defense": "For truly sensitive conversations, assume a room could be bugged. Use end-to-end encrypted apps like Signal rather than voicemail or plain chat, and don't say private plans out loud in public.",
      "sources": [
        {
          "title": "VICE: A Roundtable of Hackers Dissects 'Mr. Robot' Season 4 Episode 4: 'File Not Found'",
          "url": "https://www.vice.com/en/article/a-roundtable-of-hackers-dissects-mr-robot-season-4-episode-4-file-not-found"
        },
        {
          "title": "Wikipedia: 404 Not Found (Mr. Robot)",
          "url": "https://en.wikipedia.org/wiki/404_Not_Found_(Mr._Robot)"
        }
      ]
    },
    {
      "id": "s4-virtual-realty-break-in",
      "episode": "S04E05",
      "order": 8,
      "storyDate": "2015-12-25",
      "title": "The silent data-center heist at Virtual Realty",
      "categories": [
        "Physical Access",
        "Hardware/USB",
        "ICS/SCADA",
        "Social Engineering"
      ],
      "difficulty": "intermediate",
      "summary": "In a nearly wordless episode, Elliot and Darlene break into the company that hosts Cyprus National Bank's servers using a fake ID, hacked cameras and a 3D-printed fingerprint.",
      "story": "On Christmas Day, Elliot and Darlene pose as employees to get into Virtual Realty, which hosts Cyprus National Bank's servers. Darlene uses a forged ID card and distractions like a dropped purse, Elliot takes the cameras offline with a firmware update, and they use a 3D-printed fingerprint to reach the servers. When they are nearly caught, Elliot triggers a power outage to cover their escape; police chase him through Central Park before Darlene picks him up. The episode has almost no spoken dialogue.",
      "howItWorks": "Digital security often rests on physical security: if someone can walk into the server room, many protections stop mattering. Buildings run on networked systems like badge readers, cameras and power controllers, and if those use weak passwords such as 'admin/admin', an intruder can add themselves as an employee or switch off a camera. Fingerprint scanners can sometimes be fooled by a fake finger copied from a print left on glass, much like making a mold of a key. Darlene's dropped purse and confident act show that people are often the weakest lock in the building.",
      "onScreen": [
        "AlphaCard Pilot ID-card printer making Darlene's fake badge",
        "Camera maintenance panel with an admin/admin login",
        "Firmware update (0/152) taking the elevator camera offline",
        "3D-printed fingerprint mold from a .gcode file",
        "Elliot opening a combination lock from his laptop",
        "PLC/building controls used to cut power",
        "Lock picking"
      ],
      "realism": {
        "score": 3,
        "note": "The panel called the admin/admin login and firmware-update trick '100% realistic' and said the building would fail most audits. Opening a combination lock wirelessly and breaking into every system with no scouting were called unrealistic."
      },
      "glossary": [
        {
          "term": "Data center",
          "definition": "A building full of servers that companies rent space in to run their systems."
        },
        {
          "term": "Firmware",
          "definition": "The built-in software that runs a device like a camera or router."
        },
        {
          "term": "Biometrics",
          "definition": "Using body features like fingerprints or faces to verify identity."
        },
        {
          "term": "PLC",
          "definition": "Programmable Logic Controller, a small industrial computer that controls physical equipment like power or doors."
        }
      ],
      "realWorld": [
        {
          "name": "Galaxy S10 fingerprint sensor fooled by a 3D print",
          "date": "2019-04",
          "relation": "before",
          "description": "An Imgur user going by darkshark photographed his fingerprint from a wine glass, 3D-printed a copy and unlocked his Samsung Galaxy S10. The panel reviewing this episode mentioned this case, about seven months before the show's fake-fingerprint trick.",
          "sources": [
            {
              "title": "SamMobile: Galaxy S10's ultrasonic fingerprint sensor fooled by 3D printed fingerprint",
              "url": "https://sammobile.com/2019/04/05/galaxy-s10s-ultrasonic-fingerprint-sensor-fooled-3d-printed-fingerprint"
            },
            {
              "title": "9to5Google: Galaxy S10 fingerprint sensor fooled by 3D print",
              "url": "https://9to5google.com/2019/04/08/galaxy-s10-fingerprint-sensor-3d-print/"
            }
          ]
        },
        {
          "name": "Coalfire pen-testers arrested breaking into an Iowa courthouse",
          "date": "2019-09-11",
          "relation": "before",
          "description": "Two security testers hired to test an Iowa courthouse's physical security were arrested inside it after midnight, about two months before this episode aired. It made the real-world work of authorized break-ins, the legal version of scenes like this one, national news. The charges were later dropped.",
          "sources": [
            {
              "title": "Krebs on Security: Iowa Prosecutors Drop Charges Against Men Hired to Test Their Security",
              "url": "https://krebsonsecurity.com/2020/01/iowa-prosecutors-drop-charges-against-men-hired-to-test-their-security/"
            },
            {
              "title": "The Register: Pentesters arrested in Iowa courthouse",
              "url": "https://www.theregister.com/2019/09/13/pentest_arrest_coalfire/"
            }
          ]
        }
      ],
      "defense": "Change default passwords on building systems, keep them on a separate network, check badges against the employee database rather than by eye, and combine fingerprints with a PIN or card for sensitive rooms.",
      "sources": [
        {
          "title": "VICE: Hackers Dissect 'Mr. Robot' Season 4 Episode 5: 'Method Not Allowed'",
          "url": "https://vice.com/en/article/a-roundtable-of-hackers-dissects-mr-robot-season-4-episode-5-method-not-allowed"
        },
        {
          "title": "Wikipedia: 405 Method Not Allowed (Mr. Robot)",
          "url": "https://en.wikipedia.org/wiki/405_Method_Not_Allowed_(Mr._Robot)"
        }
      ]
    },
    {
      "id": "s4-olivia-vishing-proxy",
      "episode": "S04E06",
      "order": 9,
      "storyDate": "2015-12-25",
      "title": "Forcing a login: Olivia's phone call to her boss",
      "categories": [
        "Social Engineering",
        "Phishing",
        "Network Intrusion"
      ],
      "difficulty": "intermediate",
      "summary": "Elliot can watch the bank's proxy server but needs a higher-level login, so he forces Olivia to talk her boss into logging in.",
      "story": "Elliot reveals to Olivia that he hacked her and that her bank's clients are tied to the Deus Group, and he coerces her into helping by threatening her custody of her son. Elliot can see traffic passing through the bank's corporate proxy, but he is running out of time, so Olivia phones her boss with an invented emergency to get him to log in. Elliot captures the boss's password and gains access to Cyprus National Bank, and the pressure pushes Olivia to a breaking point.",
      "howItWorks": "A proxy is a middleman server that company traffic passes through, like a mailroom every letter goes through. If an attacker controls that mailroom, they can see credentials as people log in, but they have to wait for the right person to sign in. 'Vishing' (voice phishing) speeds that up by using a phone call to talk someone into acting now. A familiar voice plus urgency ('this can't wait until after Christmas') makes people skip their usual caution. The episode also shows the human cost: the person used as a pawn is a victim too.",
      "onScreen": [
        "Bank's corporate proxy showing login traffic",
        "Olivia's coerced phone call to her manager",
        "Captured manager credentials"
      ],
      "realism": {
        "score": 4,
        "note": "The panel found it plausible: watching logins pass through a proxy is realistic, and the phone call is simply a faster way to get the right person to sign in. They noted Olivia had to invent a convincing emergency because it was Christmastime."
      },
      "glossary": [
        {
          "term": "Vishing",
          "definition": "Voice phishing: tricking someone over the phone into giving up access or information."
        },
        {
          "term": "Proxy server",
          "definition": "A middleman computer that relays network traffic for other computers."
        },
        {
          "term": "Credential harvesting",
          "definition": "Collecting usernames and passwords, often as people type them in."
        }
      ],
      "realWorld": [
        {
          "name": "2020 Twitter hack",
          "date": "2020-07-15",
          "relation": "after",
          "description": "Eight months after this episode, attackers phoned Twitter employees, posed as Twitter staff and got logins to admin tools. They then hijacked accounts like Barack Obama's and Elon Musk's for a bitcoin scam. It was a large-scale, real version of getting a target to log in over the phone.",
          "sources": [
            {
              "title": "Wikipedia: 2020 Twitter account hijacking",
              "url": "https://en.wikipedia.org/wiki/2020_Twitter_account_hijacking"
            },
            {
              "title": "Dark Reading: Twitter Employees Compromised in Phone Spear-Phishing Attack",
              "url": "https://www.darkreading.com/attacks-breaches/twitter-employees-compromised-in-phone-spear-phishing-attack"
            }
          ]
        }
      ],
      "defense": "Verify any unexpected phone request by calling back on a known number, never log in or reset a password because a caller asks, and use phishing-resistant multi-factor login so stolen passwords alone aren't enough.",
      "sources": [
        {
          "title": "VICE: Hackers Dissect 'Mr. Robot' Season 4 Episode 6: 'Not Acceptable'",
          "url": "https://vice.com/en/article/hackers-dissect-mr-robot-season-4-episode-6-not-acceptable"
        },
        {
          "title": "Wikipedia: 406 Not Acceptable (Mr. Robot)",
          "url": "https://en.wikipedia.org/wiki/406_Not_Acceptable_(Mr._Robot)"
        }
      ]
    },
    {
      "id": "s4-phone-wipe-sim-swap",
      "episode": "S04E06",
      "order": 10,
      "storyDate": "2015-12-25",
      "title": "Wiping phones, verifying callers and SIM-swap fears",
      "categories": [
        "Anonymity/OPSEC",
        "Cryptography",
        "Forensics"
      ],
      "difficulty": "intermediate",
      "summary": "Darlene quickly wipes her phone before the Dark Army can use it, and Dom verifies a call with her Dark Army handler by exchanging code words.",
      "story": "Dom captures Darlene, and Dark Army handler Janice orders Dom to kill her, threatening Dom's family. Dom and her handler confirm their encrypted call is safe by each reading out one of two verification words. When Janice demands Darlene's phone, Darlene says she has already wiped it. The hackers discussing the episode pointed out that the Dark Army could also try SIM swapping to take over Darlene's number.",
      "howItWorks": "A factory reset on a modern encrypted phone throws away the key that unlocks your data, making the old data unreadable, like burning the only key to a safe. 'Short authentication strings' are a few words both people read aloud on an encrypted call. If someone is secretly in the middle, the words won't match. 'SIM swapping' is when a criminal persuades your phone carrier to move your number to their SIM card so they receive your calls and text codes. Signal's 'registration lock' PIN blocks that by requiring a secret PIN before your account can be set up on a new phone.",
      "onScreen": [
        "Darlene's quickly wiped Android phone (the panel suggested fastboot)",
        "Two-word verification on Dom's encrypted call with her handler"
      ],
      "realism": {
        "score": 4,
        "note": "The panel said Dom and her handler did the word check 'exactly the way you're supposed to'. Fast wiping is realistic on modern phones. They noted Signal's registration lock did not yet exist in the show's time period."
      },
      "glossary": [
        {
          "term": "SIM swap",
          "definition": "Tricking a carrier into moving your phone number to an attacker's SIM card."
        },
        {
          "term": "Factory reset",
          "definition": "Erasing a phone back to its original state."
        },
        {
          "term": "Man-in-the-middle",
          "definition": "An attacker secretly sitting between two people and relaying or reading their messages."
        },
        {
          "term": "Registration lock",
          "definition": "A Signal PIN required before your account can be set up on a new device."
        }
      ],
      "realWorld": [
        {
          "name": "Jack Dorsey's Twitter account hijacked via SIM swap",
          "date": "2019-08-30",
          "relation": "before",
          "description": "About ten weeks before this episode, attackers took over Twitter CEO Jack Dorsey's phone number and used it to post offensive tweets from his account. It brought SIM swapping into the mainstream shortly before the final season began.",
          "sources": [
            {
              "title": "TechCrunch: A hacker has compromised Jack Dorsey's Twitter account",
              "url": "https://techcrunch.com/2019/08/30/someone-hacked-jack-dorseys-own-twitter-account/"
            },
            {
              "title": "CNBC: Hack of Jack Dorsey's Twitter account highlights SIM swapping threat",
              "url": "https://www.cnbc.com/2019/09/06/hack-of-jack-dorseys-twitter-account-highlights-sim-swapping-threat.html"
            }
          ]
        }
      ],
      "defense": "Set a PIN or port-out lock with your mobile carrier, turn on Signal's registration lock, and verify safety numbers with important contacts in person.",
      "sources": [
        {
          "title": "VICE: Hackers Dissect 'Mr. Robot' Season 4 Episode 6: 'Not Acceptable'",
          "url": "https://vice.com/en/article/hackers-dissect-mr-robot-season-4-episode-6-not-acceptable"
        },
        {
          "title": "Wikipedia: 406 Not Acceptable (Mr. Robot)",
          "url": "https://en.wikipedia.org/wiki/406_Not_Acceptable_(Mr._Robot)"
        },
        {
          "title": "Signal Support: Signal PIN and Registration Lock",
          "url": "https://support.signal.org/hc/en-us/articles/360007059792"
        }
      ]
    },
    {
      "id": "s4-why-rob-cyprus-bank",
      "episode": "S04E07",
      "order": 11,
      "storyDate": null,
      "title": "Why rob an offshore bank? The plan behind the heist",
      "categories": [
        "Data Breach/Leak",
        "Crypto/Blockchain"
      ],
      "difficulty": "beginner",
      "summary": "In a hack-free episode centered on Vera, the reason for the Cyprus National Bank plan comes into focus: hit the Deus Group where its money lives.",
      "story": "Fernando Vera holds Elliot and Krista captive and tries to recruit Elliot, forcing long-buried memories of childhood abuse to the surface. There is no real hacking in the episode; at one point Elliot shows his laptop, which one panelist guessed held documents about the money he planned to take from Whiterose's backers. Krista eventually stabs Vera.",
      "howItWorks": "Offshore banks in places with strict secrecy can let wealthy clients hide who really owns money, often through layers of 'shell companies' that exist only on paper. That secrecy is what makes such banks attractive to people avoiding taxes or sanctions, and it's why the show's Deus Group parks money at Cyprus National Bank. A hacker who gets inside one gets both the money trail and the leverage of exposure. Think of a locked filing cabinet that only works as long as nobody else can read the labels. Elliot's plan targets both the money and the secrecy.",
      "onScreen": [
        "Elliot's laptop, briefly shown to his captors"
      ],
      "realism": {
        "score": 3,
        "note": "The hackers reviewing the episode called it hack-free and talked about the kidnapping and therapy, plus the Cayman National Bank heist and how anonymous crypto payments are. The idea of a hacktivist robbing an offshore bank to hurt the powerful had a real parallel in the news that same week."
      },
      "glossary": [
        {
          "term": "Offshore bank",
          "definition": "A bank in another country, often a low-tax, high-secrecy one, used to hold money away from home authorities."
        },
        {
          "term": "Shell company",
          "definition": "A company that exists on paper mainly to hold money or hide its true owner."
        },
        {
          "term": "Hacktivist",
          "definition": "Someone who hacks for political or social causes."
        }
      ],
      "realWorld": [
        {
          "name": "Phineas Fisher's Cayman National Bank hack goes public",
          "date": "2019-11",
          "relation": "concurrent",
          "description": "In November 2019, the month this episode aired, more than 2TB of data from Cayman National Bank's Isle of Man branch was published, and the hacktivist Phineas Fisher released a manifesto about the hack (which happened in 2016) claiming 'I robbed a bank and gave the money away.' The bank confirmed the breach but said it found no financial loss to customers or itself. The panel discussing this episode talked about it directly.",
          "sources": [
            {
              "title": "VICE: Offshore Bank Targeted by Phineas Fisher Confirms It Was Hacked",
              "url": "https://vice.com/en/article/offshore-bank-targeted-phineas-fisher-confirms-hack-cayman-national-bank"
            },
            {
              "title": "Wikipedia: Phineas Fisher",
              "url": "https://en.wikipedia.org/wiki/Phineas_Fisher"
            }
          ]
        },
        {
          "name": "Cyprus banking crisis and 'bail-in'",
          "date": "2013-03",
          "relation": "before",
          "description": "In March 2013, a rescue deal for Cyprus's banks imposed losses on large deposits at Bank of Cyprus and Laiki Bank, many of which belonged to foreign, especially Russian, clients. It made Cyprus widely known as a home for offshore money, which gives real-world context for the show's choice of a Cypriot bank (the show never says this was its inspiration).",
          "sources": [
            {
              "title": "Wikipedia: 2012-2013 Cypriot financial crisis",
              "url": "https://en.wikipedia.org/wiki/2012%E2%80%932013_Cypriot_financial_crisis"
            },
            {
              "title": "Carnegie Endowment: The Cypriot Euro Crisis Is Also About Germany and Russia",
              "url": "https://carnegieendowment.org/europe/strategic-europe/2013/03/the-cypriot-euro-crisis-is-also-about-germany-and-russia"
            }
          ]
        }
      ],
      "defense": "Banks protect themselves with layered access controls, monitoring of staff with privileged access, and approval from several people for large transfers. Regulators push for transparency about who really owns accounts.",
      "sources": [
        {
          "title": "VICE: Hackers Dissect 'Mr. Robot' Season 4 Episode 7: 'Proxy Authentication Required'",
          "url": "https://www.vice.com/en/article/hackers-dissect-mr-robot-season-4-episode-7-proxy-authentication-required"
        },
        {
          "title": "Wikipedia: 407 Proxy Authentication Required (Mr. Robot)",
          "url": "https://en.wikipedia.org/wiki/407_Proxy_Authentication_Required_(Mr._Robot)"
        }
      ]
    },
    {
      "id": "s4-crypto-mixer-script",
      "episode": "S04E08",
      "order": 12,
      "storyDate": null,
      "title": "Elliot's buggy money-laundering script",
      "categories": [
        "Crypto/Blockchain",
        "Anonymity/OPSEC",
        "Surveillance"
      ],
      "difficulty": "intermediate",
      "summary": "After Vera's death, a Python script of Elliot's for pushing the soon-to-be-stolen money through a crypto 'mixer' appears on screen, while Darlene uses her Signal tracker to find him.",
      "story": "Elliot and Krista flee after Vera's death. On screen, Elliot's script for moving the Deus Group money through a tumbler into a list of new wallet addresses appears, and viewers who froze the frame found it full of bugs. Meanwhile Janice holds Darlene and Dom captive and forces Darlene to reveal Elliot's location; Darlene sets her wiped phone back up with her modified Signal, which still receives Elliot's location pings, but he has already left Krista's apartment.",
      "howItWorks": "Cryptocurrency transactions are recorded on a public ledger, so money can be followed from wallet to wallet. A 'mixer' or 'tumbler' pools coins from many people and pays out different coins, so it's hard to tell which output came from which input, like dropping marked bills into a giant laundromat and taking out unmarked ones. Scripts automate this across many fresh wallets. In most countries, using a mixer to hide stolen money is itself money laundering, and investigators have become good at tracing it anyway.",
      "onScreen": [
        "Python script with functions like coinCoins() and cleanCoins()",
        "Mixed Python 2 and Python 3 print statements, plus a misspelled '__main__'",
        "curl called through os.system() and subprocess",
        "Output: a list of newly generated wallet addresses",
        "Darlene's phone running her modified Signal client"
      ],
      "realism": {
        "score": 3,
        "note": "Developers on the panel found a syntax error, mismatched function names and mixed Python versions, so the script wouldn't run as shown. The mixer concept itself is very real, and the panel explained the reinstalled Signal client simply resumed sending location pings."
      },
      "glossary": [
        {
          "term": "Mixer / tumbler",
          "definition": "A service that blends cryptocurrency from many users to hide where coins came from."
        },
        {
          "term": "Wallet address",
          "definition": "A public string of characters that can receive cryptocurrency, like an account number."
        },
        {
          "term": "Blockchain",
          "definition": "A public, shared ledger recording every cryptocurrency transaction."
        },
        {
          "term": "Money laundering",
          "definition": "Disguising where illegally obtained money came from."
        }
      ],
      "realWorld": [
        {
          "name": "Helix bitcoin mixer operator charged",
          "date": "2020-02",
          "relation": "after",
          "description": "About eleven weeks after this episode, US prosecutors charged Larry Harmon with running Helix, a darknet bitcoin mixer the Justice Department said laundered over $300 million. The case showed that mixers can be traced and their operators prosecuted.",
          "sources": [
            {
              "title": "US DOJ: Ohio Resident Charged with Operating Darknet-Based Bitcoin 'Mixer,' Which Laundered Over $300 Million",
              "url": "https://www.justice.gov/opa/pr/ohio-resident-charged-operating-darknet-based-bitcoin-mixer-which-laundered-over-300-million"
            }
          ]
        },
        {
          "name": "US Treasury sanctions Tornado Cash",
          "date": "2022-08-08",
          "relation": "after",
          "description": "The US Treasury sanctioned the mixer Tornado Cash, saying it had laundered more than $7 billion since 2019, including money stolen in big crypto heists. It was a clear sign that the kind of tool Elliot relies on had become a top government target.",
          "sources": [
            {
              "title": "US Treasury: U.S. Treasury Sanctions Notorious Virtual Currency Mixer Tornado Cash",
              "url": "https://home.treasury.gov/news/press-releases/jy0916"
            }
          ]
        }
      ],
      "defense": "For everyday users: treat anyone who asks you to 'clean' crypto or route payments through mixers as a scammer. Exchanges protect themselves by flagging funds that came through mixers.",
      "sources": [
        {
          "title": "VICE: Hackers Dissect 'Mr. Robot' Season 4 Episode 8: 'Request Timeout'",
          "url": "https://vice.com/en/article/hackers-dissect-mr-robot-season-4-episode-8-request-timeout"
        },
        {
          "title": "Wikipedia: 408 Request Timeout (Mr. Robot)",
          "url": "https://en.wikipedia.org/wiki/408_Request_Timeout_(Mr._Robot)"
        }
      ]
    },
    {
      "id": "s4-telco-phishing-keyservers",
      "episode": "S04E09",
      "order": 13,
      "storyDate": null,
      "title": "Phishing the phone company",
      "categories": [
        "Phishing",
        "OSINT",
        "Network Intrusion"
      ],
      "difficulty": "intermediate",
      "summary": "Elliot collects telecom employees' email addresses from public PGP key directories, phishes their passwords and uses them to reach the carrier's cell-site systems.",
      "story": "To read the Deus Group's phone traffic during the heist, Elliot needs access to the cell network. He pulls telecom staff email addresses from public PGP keyservers, sends them phishing emails, and tries the stolen credentials on the carrier's VPN, hoping someone reused a password. That gives him access to a nearby cell tower, which he uses to find Whiterose's phone number.",
      "howItWorks": "OSINT (open-source intelligence) means gathering facts that are already public, like names on LinkedIn or email addresses in online directories, to plan an attack. PGP keyservers are public phone books for encryption keys, and each key lists an email address. With a list of the right employees, an attacker sends convincing fake emails that lead to look-alike login pages, then tries the captured passwords on the company's real remote-access system. It's like getting the staff directory, then mailing everyone a fake 'please confirm your badge' letter.",
      "onScreen": [
        "Searching PGP keyservers for telecom employees' emails",
        "Phishing emails to carrier staff",
        "Stolen credentials tried on the telco's VPN",
        "Cell-tower access used to find Whiterose's number"
      ],
      "realism": {
        "score": 3,
        "note": "Phishing staff and relying on password reuse is very realistic. The panel was more doubtful about the keyserver step, since few companies publish staff PGP keys."
      },
      "glossary": [
        {
          "term": "OSINT",
          "definition": "Open-source intelligence: information collected from public sources."
        },
        {
          "term": "PGP keyserver",
          "definition": "A public directory where people publish their email encryption keys."
        },
        {
          "term": "Credential reuse",
          "definition": "Trying a stolen password on other systems in case it works there too."
        }
      ],
      "realWorld": [
        {
          "name": "Twilio staff phished; Signal accounts exposed",
          "date": "2022-08",
          "relation": "after",
          "description": "Attackers sent text-message phishing to employees of Twilio, the company that sends Signal's verification codes, and got into its customer-support console. About 1,900 Signal users' phone numbers could have been re-registered to another device. It's a real case of phishing a telecom provider's staff to get at phones, much like Elliot's move.",
          "sources": [
            {
              "title": "Malwarebytes: Nearly 2,000 Signal users affected by Twilio phishing attack",
              "url": "https://www.malwarebytes.com/blog/news/2022/08/nearly-2000-signal-users-compromised-after-twilio-phishing-attack"
            },
            {
              "title": "TechCrunch: Signal says 1,900 users' phone numbers exposed by Twilio breach",
              "url": "https://techcrunch.com/2022/08/15/signal-phone-number-exposed-twilio/"
            },
            {
              "title": "Twilio: Incident report, employee and customer account compromise",
              "url": "https://www.twilio.com/en-us/blog/august-2022-social-engineering-attack"
            }
          ]
        }
      ],
      "defense": "Use unique passwords, phishing-resistant multi-factor login on all remote-access systems, and training that teaches staff to check where a login link really goes.",
      "sources": [
        {
          "title": "VICE: Hackers Dissect 'Mr. Robot' Season 4 Episode 9: 'Conflict'",
          "url": "https://www.vice.com/en/article/hackers-dissect-mr-robot-season-4-episode-9-conflict/"
        },
        {
          "title": "Wikipedia: 409 Conflict (Mr. Robot)",
          "url": "https://en.wikipedia.org/wiki/409_Conflict_(Mr._Robot)"
        }
      ]
    },
    {
      "id": "s4-deus-group-exposed",
      "episode": "S04E09",
      "order": 14,
      "storyDate": null,
      "title": "Darlene exposes the Deus Group and summons a flash mob",
      "categories": [
        "Data Breach/Leak",
        "Social Engineering"
      ],
      "difficulty": "beginner",
      "summary": "Darlene releases an fsociety video exposing the secret Deus Group meeting, and the crowds that show up slow the members down long enough for the heist to finish.",
      "story": "Mid-heist, a news broadcast shows Darlene in an fsociety mask exposing the Deus Group, revealing the restaurant where it is meeting and posting its private files. Crowds flood the surrounding streets, stalling members who might otherwise stop the transfers. The leaked files set up the next episode, when Zhang's identity as Whiterose becomes public.",
      "howItWorks": "Publishing secret information about powerful people, called leaking or, when it targets specific individuals, doxxing, can change events in the physical world. Here the leak works as a tool: by telling the public where the meeting is, Darlene creates a human traffic jam that buys the hackers time. Social media can gather a crowd in minutes, like pulling a fire alarm with a megaphone. Leaks like this raise real questions about privacy, public interest and the risk of harming the wrong people.",
      "onScreen": [
        "Darlene's fsociety video exposing the Deus Group",
        "Crowds swarming the streets around the venue",
        "News coverage of the leak"
      ],
      "realism": {
        "score": 4,
        "note": "The panel liked the 'flash mob' idea as a creative and believable delay tactic. Big leaks really do trigger instant crowds and news cycles."
      },
      "glossary": [
        {
          "term": "Doxxing",
          "definition": "Publishing private identifying information about specific people, usually without consent."
        },
        {
          "term": "Leak",
          "definition": "Releasing confidential information to the public."
        },
        {
          "term": "Flash mob",
          "definition": "A crowd that gathers quickly after an online call to show up."
        }
      ],
      "realWorld": [
        {
          "name": "Pandora Papers expose world leaders' hidden wealth",
          "date": "2021-10-03",
          "relation": "after",
          "description": "Nearly two years after this episode, journalists published reporting on 11.9 million leaked files exposing offshore dealings of 35 current and former world leaders. Darlene's exposure of a secret billionaire network had a large, real counterpart.",
          "sources": [
            {
              "title": "ICIJ: Pandora Papers investigation",
              "url": "https://icij.org/investigations/pandora-papers"
            },
            {
              "title": "Wikipedia: Pandora Papers",
              "url": "https://en.wikipedia.org/wiki/Pandora_Papers"
            }
          ]
        }
      ],
      "defense": "For individuals: limit how much personal information (address, schedule, phone) is publicly searchable. For organizations: assume confidential meeting details can leak, and plan around that.",
      "sources": [
        {
          "title": "VICE: Hackers Dissect 'Mr. Robot' Season 4 Episode 9: 'Conflict'",
          "url": "https://www.vice.com/en/article/hackers-dissect-mr-robot-season-4-episode-9-conflict/"
        },
        {
          "title": "Wikipedia: 409 Conflict (Mr. Robot)",
          "url": "https://en.wikipedia.org/wiki/409_Conflict_(Mr._Robot)"
        }
      ]
    },
    {
      "id": "s4-garage-door-replay",
      "episode": "S04E09",
      "order": 15,
      "storyDate": null,
      "title": "Darlene's garage-door radio replay",
      "categories": [
        "Wireless",
        "Hardware/USB"
      ],
      "difficulty": "beginner",
      "summary": "Darlene records a garage remote's radio signal as a guard uses it, then replays it to shut the Deus Group's cars in.",
      "story": "At the Deus Group's new meeting venue, Darlene uses a HackRF radio controlled by a Raspberry Pi to capture the signal when a security guard presses 'close' on the garage remote. She then blocks the restaurant's garage, trapping the members' cars while crowds flood the streets.",
      "howItWorks": "Many remotes for gates, garages and cars send a short radio 'password' when you press the button. If that code never changes, anyone with a suitable radio can record it and play it back, like taping someone's secret knock and playing the tape at the door. Newer systems use 'rolling codes' that change on every press, but clever tricks that block one signal while recording it have beaten some of those too. Raspberry Pi mini-computers and software-defined radios like the HackRF make these experiments affordable, which is why they turn up so often in the show.",
      "onScreen": [
        "HackRF software-defined radio",
        "Raspberry Pi controlling the radio",
        "Capture of the guard pressing 'close' on the garage remote"
      ],
      "realism": {
        "score": 5,
        "note": "Highly realistic for older fixed-code remotes. Security researchers have demonstrated replay attacks like this many times with inexpensive hardware."
      },
      "glossary": [
        {
          "term": "Replay attack",
          "definition": "Recording a valid signal or message and resending it later to trick a system."
        },
        {
          "term": "Rolling code",
          "definition": "A remote-control code that changes every time so old recordings stop working."
        },
        {
          "term": "HackRF",
          "definition": "A popular software-defined radio that can both receive and transmit."
        }
      ],
      "realWorld": [
        {
          "name": "Samy Kamkar's RollJam unlocks cars and garages",
          "date": "2015-08",
          "relation": "before",
          "description": "At DEF CON 2015, researcher Samy Kamkar showed a roughly $32 gadget that jams and records key-fob signals, defeating many cars and garage openers, including some rolling-code ones. It was a real, cheap version of Darlene's trick four years before the episode.",
          "sources": [
            {
              "title": "WIRED: This $30 Gadget Unlocks Cars and Opens Garages",
              "url": "https://www.wired.com/2015/08/hackers-tiny-device-unlocks-cars-opens-garages/"
            },
            {
              "title": "Tom's Hardware: More Car Hacks From DefCon 23",
              "url": "https://www.tomshardware.com/news/more-car-hacks-defcon,29796.html"
            }
          ]
        }
      ],
      "defense": "Use garage openers and car fobs with modern rolling or encrypted codes, update older openers, and don't rely on a remote alone for anything valuable.",
      "sources": [
        {
          "title": "VICE: Hackers Dissect 'Mr. Robot' Season 4 Episode 9: 'Conflict'",
          "url": "https://www.vice.com/en/article/hackers-dissect-mr-robot-season-4-episode-9-conflict/"
        },
        {
          "title": "Wikipedia: 409 Conflict (Mr. Robot)",
          "url": "https://en.wikipedia.org/wiki/409_Conflict_(Mr._Robot)"
        }
      ]
    },
    {
      "id": "s4-imsi-catcher-sms-heist",
      "episode": "S04E09",
      "order": 16,
      "storyDate": null,
      "title": "The Deus Group heist: fake cell towers and stolen 2FA codes",
      "categories": [
        "Surveillance",
        "Wireless",
        "Data Breach/Leak",
        "Crypto/Blockchain"
      ],
      "difficulty": "advanced",
      "summary": "During the Deus Group meeting, Elliot and Darlene intercept members' text-message codes to empty their Cyprus National Bank accounts and bankrupt the Dark Army.",
      "story": "Darlene brings an IMSI catcher to the new venue to grab members' phone traffic, while Elliot works the cell tower at the first location. The team matches captured phone numbers against hashed numbers in the bank's stolen database, linking phones to all 100 target accounts, and uses the intercepted text-message codes to approve the transfers. Afterwards Zhang shoots Price dead, and police raid Whiterose's residence.",
      "howItWorks": "An IMSI catcher (often called a 'Stingray') is a fake cell tower. Phones connect to whichever tower seems strongest, so a nearby fake one can pull them in and pass their traffic along while reading what isn't encrypted, such as text messages. Bank login codes sent by SMS can be read by whoever intercepts the text. The bank stored phone numbers as 'hashes' (scrambled fingerprints), so the team scrambled each captured number the same way and looked for a match to know which code belonged to which account. It's like checking a stolen key against a box of labeled locks.",
      "onScreen": [
        "Homemade IMSI catcher (the panel suggested a Raspberry Pi 3 with a LimeSDR)",
        "Bank SQL database with account numbers, names and hashed phone numbers",
        "Intercepted SMS 2FA codes used to approve transfers for 100 accounts"
      ],
      "realism": {
        "score": 3,
        "note": "Fake towers, weak SMS codes and hash matching are all real, and one panelist said an equivalent of the phone-number matching was one of the first things pulled from the data Phineas Fisher took from Cayman National Bank. They doubted a bank would let that much money move at once, said real transfers would need SWIFT, and called fast crypto laundering unrealistic."
      },
      "glossary": [
        {
          "term": "IMSI catcher / Stingray",
          "definition": "A fake cell tower that tricks nearby phones into connecting to it."
        },
        {
          "term": "Hash",
          "definition": "A one-way scramble of data that always gives the same output for the same input."
        },
        {
          "term": "SWIFT",
          "definition": "The global messaging network banks use to send international transfers."
        }
      ],
      "realWorld": [
        {
          "name": "Bangladesh Bank SWIFT heist",
          "date": "2016-02-04",
          "relation": "before",
          "description": "Hackers used malware to send fraudulent SWIFT transfer orders from Bangladesh's central bank account at the New York Fed over a weekend. They attempted close to $1 billion in transfers and got away with about $81 million. Like the Deus Group robbery, it showed that the biggest bank heists now happen through computers, timed for when staff aren't watching.",
          "sources": [
            {
              "title": "Wikipedia: Bangladesh Bank robbery",
              "url": "https://en.wikipedia.org/wiki/Bangladesh_Bank_robbery"
            },
            {
              "title": "Fortune: These Cyber Thieves Hacked the Heart of the Global Financial System",
              "url": "https://fortune.com/2016/04/25/cyber-thieves-bangladesh-swift/"
            }
          ]
        }
      ],
      "defense": "Replace SMS login codes with an authenticator app or security key, and banks should require extra confirmation and limits for large or account-emptying transfers.",
      "sources": [
        {
          "title": "VICE: Hackers Dissect 'Mr. Robot' Season 4 Episode 9: 'Conflict'",
          "url": "https://www.vice.com/en/article/hackers-dissect-mr-robot-season-4-episode-9-conflict/"
        },
        {
          "title": "Wikipedia: 409 Conflict (Mr. Robot)",
          "url": "https://en.wikipedia.org/wiki/409_Conflict_(Mr._Robot)"
        },
        {
          "title": "EFF: Cell-Site Simulators / IMSI Catchers",
          "url": "https://sls.eff.org/technologies/cell-site-simulators-imsi-catchers"
        }
      ]
    },
    {
      "id": "s4-ecoin-redistribution",
      "episode": "S04E10",
      "order": 17,
      "storyDate": null,
      "title": "Giving the Deus Group's money to everyone",
      "categories": [
        "Crypto/Blockchain",
        "Data Breach/Leak"
      ],
      "difficulty": "intermediate",
      "summary": "Darlene transfers a large part of the stolen Deus Group fortune to everyone with an eCoin account, while the news reveals Zhang is Whiterose.",
      "story": "News reports reveal, from the leaked files, that Zhang is Whiterose. On the road to Boston, Darlene stops in a park and sends a large part of the Deus Group's money to everyone with an eCoin account, which she sees as justice. Elliot reviews plans from the drive Price gave them and decides to go alone to the Washington Township plant.",
      "howItWorks": "Spreading money across millions of wallets makes it almost impossible to claw back, because the 'stolen goods' are now in everyone's pockets, like scattering marked bills all over a city. eCoin, E Corp's fictional digital currency, is run by one company, so in the show's world someone with inside access could list every active wallet. Real cryptocurrencies like Bitcoin are decentralized, which means nobody holds such a list, and moving billions at once would be noticed.",
      "onScreen": [
        "TV news coverage of the leak naming Zhang as Whiterose",
        "Darlene sending the money out from a laptop",
        "Plans from Price's drive about Whiterose's machine"
      ],
      "realism": {
        "score": 2,
        "note": "One panelist chalked the even payout up to 'movie magic', while another argued it could work because E Corp can see inside every eCoin wallet, so a list of active wallets could be obtained."
      },
      "glossary": [
        {
          "term": "eCoin",
          "definition": "E Corp's fictional cryptocurrency in Mr. Robot."
        },
        {
          "term": "Centralized currency",
          "definition": "Digital money controlled by one company or authority that can see and change balances."
        },
        {
          "term": "Robin Hood hack",
          "definition": "Stealing from the rich and redistributing to the public, usually for political reasons."
        }
      ],
      "realWorld": [
        {
          "name": "Phineas Fisher's Cayman National Bank hack goes public",
          "date": "2019-11",
          "relation": "concurrent",
          "description": "Weeks before this episode aired, Phineas Fisher's manifesto claimed the hacker had robbed a bank and given the money away, the same Robin Hood idea Darlene acts out here. The claim is the hacker's own; the bank said it found no financial loss.",
          "sources": [
            {
              "title": "Wikipedia: Phineas Fisher",
              "url": "https://en.wikipedia.org/wiki/Phineas_Fisher"
            },
            {
              "title": "Tom's Hardware: Leaker Claims to Have Published 2TB of Data From Cayman National Bank",
              "url": "https://www.tomshardware.com/news/cayman-islands-national-bank-hack-2tb"
            }
          ]
        },
        {
          "name": "Poly Network $610M crypto heist and return",
          "date": "2021-08-10",
          "relation": "after",
          "description": "About 20 months after this episode, a hacker took about $610 million from the crypto platform Poly Network, then returned almost all of it. It's a real example of a giant crypto theft turning into a public statement rather than plain profit.",
          "sources": [
            {
              "title": "Wikipedia: Poly Network exploit",
              "url": "https://en.wikipedia.org/wiki/Poly_Network_exploit"
            },
            {
              "title": "CNBC: Poly Network hacker returns remaining cryptocurrency",
              "url": "https://www.cnbc.com/2021/08/23/poly-network-hacker-returns-remaining-cryptocurrency.html"
            }
          ]
        }
      ],
      "defense": "If money unexpectedly appears in your account or wallet, don't spend or forward it, because it may be stolen or part of a scam. Report it to your bank or exchange.",
      "sources": [
        {
          "title": "VICE: Hackers Dissect 'Mr. Robot' Season 4 Episode 10: 'Gone'",
          "url": "https://www.vice.com/en/article/hackers-dissect-mr-robot-season-4-episode-10-gone"
        },
        {
          "title": "Wikipedia: 410 Gone (Mr. Robot)",
          "url": "https://en.wikipedia.org/wiki/410_Gone_(Mr._Robot)"
        }
      ]
    },
    {
      "id": "s4-darlene-smashes-alexa",
      "episode": "S04E10",
      "order": 18,
      "storyDate": null,
      "title": "Darlene vs. the smart speaker",
      "categories": [
        "Surveillance",
        "Anonymity/OPSEC"
      ],
      "difficulty": "beginner",
      "summary": "Visiting Dom before they try to leave the country, Darlene destroys Dom's Amazon Alexa, a nod to fears that smart speakers are always listening.",
      "story": "Darlene visits Dom at home and urges her to run away with her. While there, she destroys Dom's Alexa, telling Dom it is not a real friend. It's played partly as a joke, but it fits the season's theme that ordinary gadgets can turn into surveillance tools. Later, at Boston's Logan Airport, Irving finds the pair and tells them the Dark Army is no longer pursuing them.",
      "howItWorks": "Smart speakers listen continuously for a 'wake word' like 'Alexa' and only send audio to the cloud after hearing it, at least in theory. Misheard wake words mean bits of private conversation sometimes get recorded and uploaded anyway. Those recordings can be stored, reviewed by people and possibly requested by investigators. Having one in a hideout is like inviting a polite note-taker into a secret meeting.",
      "onScreen": [
        "Dom's Amazon Alexa destroyed by Darlene"
      ],
      "realism": {
        "score": 4,
        "note": "Real smart speakers don't stream everything, but accidental recordings and human review of clips are documented. The panel joked that Alexa was siphoning everyone's information to Amazon and called the scene a highlight."
      },
      "glossary": [
        {
          "term": "Wake word",
          "definition": "The phrase, like 'Alexa', that tells a smart speaker to start recording and responding."
        },
        {
          "term": "Smart speaker",
          "definition": "An internet-connected speaker with a voice assistant built in."
        },
        {
          "term": "Cloud",
          "definition": "Company servers on the internet where your data is stored and processed."
        }
      ],
      "realWorld": [
        {
          "name": "Amazon staff found to be listening to Alexa recordings",
          "date": "2019-04-10",
          "relation": "before",
          "description": "Bloomberg reported that thousands of Amazon workers and contractors listened to Alexa clips to improve the assistant, something Amazon had not clearly disclosed. Eight months later, Darlene's distrust on screen reflected that real news.",
          "sources": [
            {
              "title": "CNBC: Amazon has thousands of people listening to snippets of Alexa chats",
              "url": "https://www.cnbc.com/2019/04/10/amazon-has-thousands-of-people-listening-to-snippets-of-alexa-chats.html"
            },
            {
              "title": "Engadget: An Amazon employee might have listened to your Alexa recording",
              "url": "https://www.engadget.com/2019-04-11-amazon-alexa-voice-recording-human-review.html"
            }
          ]
        }
      ],
      "defense": "Use the smart speaker's mute button, review and delete stored voice history in the app, and opt out of human review of recordings.",
      "sources": [
        {
          "title": "VICE: Hackers Dissect 'Mr. Robot' Season 4 Episode 10: 'Gone'",
          "url": "https://www.vice.com/en/article/hackers-dissect-mr-robot-season-4-episode-10-gone"
        },
        {
          "title": "Wikipedia: 410 Gone (Mr. Robot)",
          "url": "https://en.wikipedia.org/wiki/410_Gone_(Mr._Robot)"
        }
      ]
    },
    {
      "id": "s4-washington-township-usb-attack",
      "episode": "S04E11",
      "order": 19,
      "storyDate": null,
      "title": "A USB 'rubber ducky' inside the power plant",
      "categories": [
        "Hardware/USB",
        "ICS/SCADA",
        "Malware",
        "Ransomware"
      ],
      "difficulty": "advanced",
      "summary": "At the Washington Township plant, Elliot plugs in a tiny keystroke-injecting USB board to launch malware, but Whiterose's machine still pushes the plant toward meltdown.",
      "story": "Elliot confronts Whiterose at the Washington Township plant, where her machine is about to be switched on. He plugs a Digispark board into a computer, and it types commands that start a program ('fuxor') which encrypts system files. Along the way he plays a retro text adventure game on an Apple //e, where a door code turns out to be 0509, the date of the 5/9 hack. Whiterose triggers a meltdown and dies, and Elliot finds himself in a seemingly perfect alternate world.",
      "howItWorks": "Computers trust keyboards completely. A 'rubber ducky' is a tiny USB gadget that pretends to be a keyboard and types pre-written commands at superhuman speed, like a robot sitting down at an unlocked desk and typing for you. Industrial sites such as power plants often use 'air gaps', meaning no internet connection, but a USB device carried in by hand can cross that gap, which is famously how Stuxnet is believed to have reached Iran's nuclear site. The 0509 door code is a lesson too: codes based on meaningful dates are easy to guess.",
      "onScreen": [
        "Digispark (ATtiny85) USB board acting as a keystroke injector",
        "PowerShell command being typed automatically",
        "'fuxor' program encrypting the /bin directory after gathering entropy",
        "Apple //e running a text adventure game",
        "Door code 0509 (the 5/9 hack date)"
      ],
      "realism": {
        "score": 2,
        "note": "The USB keystroke attack is very real, and machines that accept random USB keyboards are a known weakness. The panel said Elliot's malware was closer to simple ransomware than to Stuxnet, 'a knife to a gunfight', and that it had no real effect: the meltdown was effectively inevitable once Whiterose switched on the machine."
      },
      "glossary": [
        {
          "term": "Rubber ducky / HID attack",
          "definition": "A USB device that poses as a keyboard to type commands automatically."
        },
        {
          "term": "Air gap",
          "definition": "Keeping a computer network physically disconnected from the internet."
        },
        {
          "term": "ICS/SCADA",
          "definition": "Industrial control systems that run physical equipment like power plants and pipelines."
        },
        {
          "term": "Ransomware",
          "definition": "Malware that encrypts files so they can't be used, usually to demand payment."
        }
      ],
      "realWorld": [
        {
          "name": "Stuxnet discovered",
          "date": "2010-06-17",
          "relation": "before",
          "description": "Stuxnet, the first widely known cyberweapon to cause physical damage, was discovered in June 2010 and is widely believed to have crossed into Iran's air-gapped Natanz facility on infected USB drives. The panel pointed out that Elliot's simple malware is nowhere near Stuxnet's sophistication, and that Stuxnet targeted uranium enrichment rather than a power plant.",
          "sources": [
            {
              "title": "CSO Online: Stuxnet explained: The first known cyberweapon",
              "url": "https://csoonline.com/article/562691/stuxnet-explained-the-first-known-cyberweapon.html"
            },
            {
              "title": "Wikipedia: Stuxnet",
              "url": "https://en.wikipedia.org/wiki/Stuxnet"
            }
          ]
        },
        {
          "name": "New Orleans ransomware emergency",
          "date": "2019-12-13",
          "relation": "concurrent",
          "description": "Two days before 'eXit' aired, New Orleans declared a state of emergency and shut down city computers after a ransomware attack. The hackers reviewing the episode compared Elliot's encrypting malware to ransomware hitting cities like New Orleans and Baltimore.",
          "sources": [
            {
              "title": "TechCrunch: New Orleans declares state of emergency following ransomware attack",
              "url": "https://techcrunch.com/2019/12/14/new-orleans-declares-state-of-emergency-following-ransomware-attack"
            },
            {
              "title": "Engadget: New Orleans declares state of emergency following cyberattack",
              "url": "https://www.engadget.com/2019-12-14-new-orleans-cyberattack.html"
            }
          ]
        }
      ],
      "defense": "Block or allowlist USB devices on critical machines, alert security staff when a new keyboard-type device is plugged in, and never plug in USB sticks you find or didn't buy yourself.",
      "sources": [
        {
          "title": "VICE: Hackers Dissect 'Mr. Robot' Season 4 Episode 11: 'eXit'",
          "url": "https://www.vice.com/en/article/hackers-dissect-mr-robot-season-4-episode-11-exit"
        },
        {
          "title": "Wikipedia: List of Mr. Robot episodes",
          "url": "https://en.wikipedia.org/wiki/List_of_Mr._Robot_episodes"
        }
      ]
    }
  ]
});
