// Content for the individual service pages at /services/<slug>/.
// Keep claims factual: no prices, guarantees, turnaround promises or certifications
// beyond what the business has confirmed (see AGENT_TASK.md).

export type ServicePage = {
  slug: string
  seoTitle: string
  metaDescription: string
  headline: string
  intro: string
  forYouIf: string[]
  included: string[]
  faqs: { q: string; a: string }[]
  related: string[]
}

export const servicePages: ServicePage[] = [
  {
    slug: 'computer-repair',
    seoTitle: 'Computer Repair in London',
    metaDescription: 'Laptop and desktop repair in London for individuals and small businesses. Diagnosis of hardware and software faults, explained in plain English before any work starts.',
    headline: 'Computer repair in London, explained before we start.',
    intro: 'Whether your laptop will not start, your desktop has slowed to a crawl or something has simply stopped working, we find out what is actually wrong, tell you your options in plain English, and only then carry out the work you agree to.',
    forYouIf: [
      'Your computer will not turn on, will not start up, or keeps restarting',
      'It has become slow, noisy or unreliable',
      'A program, update or driver has stopped things working properly',
      'You are not sure whether it is worth repairing or replacing',
    ],
    included: [
      'Diagnosis of hardware and software faults',
      'A clear explanation of the problem and your options before any work starts',
      'Repair or replacement of failing parts, where it makes sense',
      'Operating system and software troubleshooting or reinstallation',
      'Care to protect your files throughout',
      'Advice on preventing the same problem from happening again',
    ],
    faqs: [
      { q: 'Will I lose my files?', a: 'Protecting your data is part of the job. If there is any risk to your files, we will tell you before doing anything and discuss how to keep them safe.' },
      { q: 'Is it worth repairing an older computer?', a: 'Sometimes yes, sometimes no. Once we know what is wrong we will give you an honest view of whether a repair is good value or whether replacing it makes more sense.' },
      { q: 'Do you work on both Windows and Mac?', a: 'Tell us what you have when you get in touch and we will let you know how we can help.' },
    ],
    related: ['virus-malware-removal', 'data-backup-recovery', 'hardware-checks'],
  },
  {
    slug: 'website-design',
    seoTitle: 'Website Design in London',
    metaDescription: 'Mobile-first website design for London small businesses and sole traders. Clear services, local search basics and an easy way for customers to contact you.',
    headline: 'Websites that make it easy for customers to find and contact you.',
    intro: 'We design and build clean, fast websites for small businesses and sole traders. The focus is simple: show what you do clearly, look credible on any device, and make it easy for the right customers to get in touch.',
    forYouIf: [
      'You do not have a website yet and rely on word of mouth',
      'Your current site looks dated or does not work well on phones',
      'People struggle to find your services or contact details',
      'You want something you can be proud to send customers to',
    ],
    included: [
      'Planning the pages and content around what your customers need to know',
      'Mobile-first design that works on phones, tablets and computers',
      'Clear service descriptions and calls to action',
      'A contact form or enquiry route that reaches your inbox',
      'Search engine basics: page titles, descriptions and local business details',
      'Help getting the site live on your own domain',
    ],
    faqs: [
      { q: 'Do I need to write all the content myself?', a: 'No. We can work from a conversation about your business and help shape the wording, then you check it is accurate before anything goes live.' },
      { q: 'Will it work on mobile phones?', a: 'Yes. Sites are designed for phones first, since that is how most people will find you.' },
      { q: 'Can you help with an existing website?', a: 'Yes. We can review what you have and suggest whether improving it or starting fresh makes more sense.' },
    ],
    related: ['cybersecurity-assessments', 'security-policy-development', 'desktop-customisation'],
  },
  {
    slug: 'cybersecurity-assessments',
    seoTitle: 'Cybersecurity Assessments in London',
    metaDescription: 'Practical cybersecurity assessments for London small businesses. A clear review of your devices, accounts, network and data handling with prioritised, plain-English fixes.',
    headline: 'A clear picture of your security risks, and what to fix first.',
    intro: 'Most small businesses know they should take security seriously but are not sure where their real risks are. We review how your devices, accounts, network and data are set up, then give you a prioritised list of practical fixes in plain English, not a generic checklist.',
    forYouIf: [
      'A client or partner has asked for evidence of basic cyber hygiene',
      'Your team uses a mix of personal and business devices',
      'You have never had anyone look at your security properly',
      'You want to know where to spend time and money first',
    ],
    included: [
      'A review of devices, operating system updates and installed software',
      'Account and access practices, including sign-in security and shared logins',
      'Network and Wi-Fi setup',
      'How business data is stored, shared and backed up',
      'Findings grouped by risk, with plain-English explanations',
      'A prioritised list of next steps you can act on',
    ],
    faqs: [
      { q: 'Is this only for larger businesses?', a: 'No. It is designed for small teams and sole traders who want practical advice without enterprise jargon.' },
      { q: 'Will you need access to our systems?', a: 'We agree the scope and what access is needed with you beforehand. You stay in control throughout.' },
      { q: 'What happens after the assessment?', a: 'You get clear findings and priorities. You can act on them yourself, or ask us to help with any of the fixes.' },
    ],
    related: ['security-policy-development', 'virus-malware-removal', 'data-backup-recovery'],
  },
  {
    slug: 'desktop-customisation',
    seoTitle: 'Desktop Setup and Customisation in London',
    metaDescription: 'New computer setup and desktop customisation in London. Workstations configured around how you work, with sensible security settings from day one.',
    headline: 'Computers set up around the way you actually work.',
    intro: 'A new computer, or an old one that has become cluttered, can slow you down every day. We set up and organise workstations so the software you need is ready, settings are sensible and secure, and everything is arranged around how you work.',
    forYouIf: [
      'You have a new computer, or new starters who need one',
      'Your desktop is cluttered and hard to work with',
      'Several people need consistent setups',
      'You want sensible security settings without working them out yourself',
    ],
    included: [
      'Setting up new computers and transferring what you need',
      'Installing and configuring the software you use',
      'Organising the desktop, files and shortcuts around your workflow',
      'Sensible security settings such as updates, screen lock and encryption',
      'Consistent setups across several machines',
      'A short handover so you know where everything is',
    ],
    faqs: [
      { q: 'Can you move my files from my old computer?', a: 'Yes, transferring what you need is part of setting up a new machine.' },
      { q: 'Can you set up several computers the same way?', a: 'Yes. Consistent setups make life easier for teams and for anyone supporting them later.' },
    ],
    related: ['computer-repair', 'hardware-checks', 'cybersecurity-assessments'],
  },
  {
    slug: 'virus-malware-removal',
    seoTitle: 'Virus and Malware Removal in London',
    metaDescription: 'Virus and malware removal in London. We find and remove malicious software, protect your files, and help reduce the risk of reinfection.',
    headline: 'Remove viruses and malware, and stop them coming back.',
    intro: 'Pop-ups, a suddenly slow computer, strange programs or accounts behaving oddly can all be signs of malware. We find and remove the malicious software, protect your files along the way, and then tighten things up to reduce the chance of it happening again.',
    forYouIf: [
      'You see pop-ups, unfamiliar programs or browser changes you did not make',
      'Your computer has become slow or unstable for no clear reason',
      'You clicked a suspicious link or opened an unexpected attachment',
      'Your antivirus has flagged something it cannot fix',
    ],
    included: [
      'Scanning for and removing viruses, adware and other malware',
      'Checking browsers, extensions and start-up programs',
      'Care to protect your files throughout',
      'Updating software and security settings once the system is clean',
      'Advice on which accounts to secure if anything may have been exposed',
      'Simple tips for spotting threats in future',
    ],
    faqs: [
      { q: 'Should I keep using the computer in the meantime?', a: 'If you suspect malware, it is safest to avoid signing in to banking or other important accounts on that device until it has been checked.' },
      { q: 'Will removing malware delete my files?', a: 'The aim is to remove the malicious software while keeping your files. If there is any risk, we will discuss it with you first.' },
    ],
    related: ['cybersecurity-assessments', 'data-backup-recovery', 'computer-repair'],
  },
  {
    slug: 'data-backup-recovery',
    seoTitle: 'Data Backup and Recovery in London',
    metaDescription: 'Data backup and recovery in London. Recovery attempts for lost or deleted files, and backup setups that keep your important data safe.',
    headline: 'Get your files back, and make sure they are backed up next time.',
    intro: 'Losing important files is stressful, whether it is from accidental deletion, a failing drive or corruption. We look at what can be recovered and explain your options, then help you set up backups that run in the background so you are protected in future.',
    forYouIf: [
      'You have deleted files you need',
      'A drive has failed, or your computer will not start and your files are on it',
      'You have no backup, or are not sure your backup works',
      'Your business relies on files that only exist in one place',
    ],
    included: [
      'Assessing what has happened and what can be recovered',
      'Recovery attempts from failing, damaged or corrupted drives where possible',
      'Copying recovered files to a safe location',
      'Setting up automatic backups that suit how you work',
      'Checking that backups can actually be restored',
      'Plain-English advice on keeping important files safe',
    ],
    faqs: [
      { q: 'Can all data be recovered?', a: 'Not always. It depends on what has happened to the drive. We will be honest about what is realistic once we have assessed it.' },
      { q: 'What should I do if a drive starts failing?', a: 'Stop using it as much as you can and get in touch. Continuing to use a failing drive can make recovery harder.' },
    ],
    related: ['computer-repair', 'hardware-checks', 'cybersecurity-assessments'],
  },
  {
    slug: 'hardware-checks',
    seoTitle: 'Computer Hardware Checks in London',
    metaDescription: 'Computer hardware health checks in London. We test drives, memory, temperatures and connections to catch problems before they cause downtime.',
    headline: 'Catch hardware problems before they become failures.',
    intro: 'Many computer failures give warning signs first. A hardware check looks at the key components, such as drives, memory, temperatures and connections, to spot problems early so you can deal with them on your terms rather than in an emergency.',
    forYouIf: [
      'Your computer is getting older and you rely on it',
      'It runs hot, sounds noisy or shuts down unexpectedly',
      'You are buying or passing on a second-hand machine',
      'You want peace of mind before an important project',
    ],
    included: [
      'Drive health checks',
      'Memory testing',
      'Temperature and cooling checks',
      'Checks of ports, cables and connections',
      'A plain-English summary of anything that needs attention',
      'Recommendations on what to fix now and what can wait',
    ],
    faqs: [
      { q: 'How often should I have a hardware check?', a: 'There is no fixed rule. It is worth doing if a machine is important to you, getting older, or showing any warning signs.' },
    ],
    related: ['computer-repair', 'data-backup-recovery', 'desktop-customisation'],
  },
  {
    slug: 'security-policy-development',
    seoTitle: 'Security Policy Development in London',
    metaDescription: 'Practical IT security policies for London small businesses. Clear, usable guidance on devices, access and data that your team will actually follow.',
    headline: 'Security policies your team will actually use.',
    intro: 'Good security depends on everyday habits. We help small businesses write clear, practical policies covering devices, access and data, in language your team will understand and can follow, rather than documents that sit unread in a folder.',
    forYouIf: [
      'Clients or partners are asking about your security policies',
      'Your team is growing and you need consistent rules',
      'People use personal devices for work',
      'You want simple guidance that fits how you actually operate',
    ],
    included: [
      'Understanding how your business uses devices, accounts and data',
      'Policies covering devices, access, data handling and incidents',
      'Plain-English wording your team can follow',
      'Guidance on putting the policies into practice',
      'A structure that is easy to review and update',
    ],
    faqs: [
      { q: 'Do small businesses really need security policies?', a: 'Even a short, clear policy helps everyone handle devices and data consistently, and it is increasingly something clients ask to see.' },
      { q: 'Can you combine this with a security assessment?', a: 'Yes. An assessment shows where your risks are, and policies help your team manage them day to day.' },
    ],
    related: ['cybersecurity-assessments', 'data-backup-recovery', 'desktop-customisation'],
  },
]
