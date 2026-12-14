// All portfolio content lives here. Edit this file to update the site.

export const student = {
  name: 'Leonel C. Bulawan',
  section: 'BSCS 4-1',
  course: 'CS 412 Operating Systems',
  school: 'Sorsogon State University',
  campus: 'Bulan Campus',
  college: 'College of Information and Communication Technology',
  program: 'Computer Science',
}


export type ModuleArea = { id: string; title: string; desc: string; icon: string }

// Groups used to organise the Progress Assessment page.
export const moduleAreas: ModuleArea[] = [
  { id: 'foundations', title: 'Foundations', desc: 'Operating system history and CPU architecture', icon: 'solar:cpu-bolt-bold-duotone' },
  { id: 'servers', title: 'Server Administration', desc: 'Server roles, hardware selection and installation', icon: 'solar:server-square-bold-duotone' },
  { id: 'network', title: 'Network Services', desc: 'Transport protocols and core network services', icon: 'solar:global-bold-duotone' },
  { id: 'virtualization', title: 'Virtualization', desc: 'Virtualization concepts and hypervisor platforms', icon: 'solar:layers-bold-duotone' },
]

export type Module = {
  number: number
  title: string
  area: string
  topic?: string
  questions: string[]
  file: string
}

export const modules: Module[] = [
  {
    number: 1,
    title: 'Evolution of Operating Systems',
    area: 'foundations',
    questions: [
      'How operating systems were developed',
      'How the first OS was created',
      'The 6 generations of computers, with examples',
      'Functions of the CU and ALU in the CPU',
      'Problems the CPU faces and the measures taken',
      'Steps in carrying out a CPU instruction',
    ],
    file: '/files/Module-1.pdf',
  },
  {
    number: 2,
    title: 'Server Roles and Services',
    area: 'servers',
    questions: [
      'File services — advantages and disadvantages',
      'Print services — advantages and disadvantages',
      'Web services — advantages and disadvantages',
      'Remote access — advantages and disadvantages',
      'Application servers — advantages and disadvantages',
      'Email server — advantages and disadvantages',
    ],
    file: '/files/Module-2.pdf',
  },
  {
    number: 3,
    title: 'Server Hardware and Installation',
    area: 'servers',
    questions: [
      'Hardware selection: CPU, RAM, storage, network, redundancy, scalability',
      'Operating system selection: Ubuntu Server, CentOS, Debian, Windows Server',
      'The step-by-step server installation process',
    ],
    file: '/files/Module-3.pdf',
  },
  {
    number: 4,
    title: 'TCP and UDP Protocols',
    area: 'network',
    questions: [
      'TCP as a reliable, connection-oriented protocol',
      'TCP acknowledgment and retransmission',
      'TCP compared with UDP',
      'The TCP three-way handshake',
    ],
    file: '/files/Module-4.pdf',
  },
  {
    number: 5,
    title: 'DNS and DHCP Services',
    area: 'network',
    questions: [
      'How DNS translates domain names into IP addresses',
      'Recursive resolvers, authoritative servers and iterative queries',
      'How DHCP automates IP address assignment',
    ],
    file: '/files/Module-5.pdf',
  },
  {
    number: 6,
    title: 'Server Virtualization Concepts',
    area: 'virtualization',
    questions: [
      'Impact of virtualization on traditional server setups',
      'An implementation plan for enterprise server virtualization',
    ],
    file: '/files/Module-6.pdf',
  },
  {
    number: 7,
    title: 'Hyper-V and VirtualBox Comparison',
    area: 'virtualization',
    questions: [
      'Hyper-V compared with VirtualBox',
      'Recommending a virtualization solution as an IT consultant',
    ],
    file: '/files/Module-7.pdf',
  },
]

export type Assignment = {
  title: string
  subtitle: string
  questions: { heading: string; items: string[] }[]
  file: string
}

export const assignments: Assignment[] = [
  {
    title: 'Pre-Test Essay Questions',
    subtitle: 'How an operating system coordinates hardware, programs and competing requests',
    questions: [
      {
        heading: 'The “Invisible Manager” Concept',
        items: [
          'How the OS makes several programs seem to run at the same time',
          'What would happen if applications talked to the CPU directly',
        ],
      },
      {
        heading: 'Defining the Boundary',
        items: [
          'Where hardware ends and the operating system begins',
          'Why one program cannot run on every piece of hardware without an OS',
        ],
      },
      {
        heading: 'Resource Competition',
        items: [
          'How the OS should decide which request goes first',
          'Which criteria (fairness, urgency, size) it should use',
        ],
      },
    ],
    file: '/files/Assignment-Pre-Test-Essay.pdf',
  },
]

export type Lab = {
  number: number
  title: string
  short: string
  summary: string
  photos: { src: string; caption: string }[]
  members: string[]
  objectives: string[]
  tools: string[]
  file: string
  video?: { src: string; poster: string; title: string }
}

const group = ['Bulawan, Leonel', 'Flores, Robylyn', 'Hipos, Paul Ivan', 'Liray, Gabriel']

export const labs: Lab[] = [
  {
    number: 1,
    title: 'BIOS Exploration and Configuration',
    short: 'BIOS Configuration',
    summary:
      'Explored the firmware setup of a lab computer — its Main, Boot, Security and Advanced menus — changing key settings and recording how each one affected the system.',
    photos: [
      { src: '/images/portfolio/lab1-bios.webp', caption: 'Boot settings in the GIGABYTE BIOS setup utility' },
      { src: '/images/portfolio/lab1-boot.webp', caption: 'Restarting the computer after saving the BIOS changes' },
      { src: '/images/portfolio/lab1-windows.webp', caption: 'Windows sign-in screen after the restart' },
    ],
    members: group,
    objectives: [
      'Changed the system date and time and observed the effect in Windows',
      'Set the USB flash drive as the first boot device',
      'Configured a supervisor password in the Security menu',
      'Adjusted USB and integrated graphics options in the Advanced menu',
    ],
    tools: ['Desktop computer (GIGABYTE BIOS)', 'SanDisk USB flash drive'],
    file: '/files/Lab-Activity-1-BIOS.pdf',
  },
  {
    number: 2,
    title: 'Creating a Bootable Device Using Rufus',
    short: 'Bootable USB',
    summary:
      'Prepared a bootable Windows USB drive with Rufus, matched it to the laptop’s GPT/UEFI setup, and verified it by booting into Windows Setup.',
    photos: [
      { src: '/images/portfolio/lab2-rufus.webp', caption: 'Rufus configured for GPT and UEFI (non-CSM)' },
      { src: '/images/portfolio/lab2-uefi.webp', caption: 'ASUS UEFI utility used to set the boot priority' },
    ],
    members: group,
    objectives: [
      'Identified the laptop’s partition scheme (GPT)',
      'Created a bootable Windows USB drive with Rufus',
      'Configured the UEFI boot priority',
      'Performed a mock Windows installation from the USB drive',
    ],
    tools: ['Laptop running Windows 11', 'Kingston 32 GB USB flash drive', 'Rufus 3.x', 'Windows 10 ISO image'],
    file: '/files/Lab-Activity-2-Rufus.pdf',
    video: {
      src: '/videos/creating-bootable-device-rufus.mp4',
      poster: '/images/portfolio/rufus-poster.webp',
      title: 'Screen recording of the full Rufus process',
    },
  },
  {
    number: 3,
    title: 'Installing Multiple Operating Systems Using Oracle VM VirtualBox',
    short: 'VirtualBox',
    summary:
      'Built separate virtual machines for Ubuntu Desktop, Lubuntu and Tiny Core Linux in Oracle VM VirtualBox, sizing memory, processors and storage for each.',
    photos: [
      { src: '/images/portfolio/lab3-ubuntu.webp', caption: 'Ubuntu Desktop installer running in VirtualBox' },
      { src: '/images/portfolio/lab3-vbox.webp', caption: 'Virtual machine settings for Ubuntu Desktop' },
      { src: '/images/portfolio/lab3-accessibility.webp', caption: 'Accessibility step of the Ubuntu setup' },
    ],
    members: ['Bulawan, Leonel C.'],
    objectives: [
      'Installed and configured Oracle VM VirtualBox',
      'Downloaded each ISO file from its official website',
      'Created three virtual machines and allocated RAM, CPUs and storage',
      'Installed each OS and documented every step',
      'Recorded issues, fixes and the difficulty of each installation',
    ],
    tools: ['Oracle VM VirtualBox 7.2', 'Ubuntu Desktop ISO', 'Lubuntu ISO', 'Tiny Core Linux ISO'],
    file: '/files/Lab-Activity-3-VirtualBox.pdf',
  },
]


// My reflections, from the CS 412 Final Project.
// Keyed by module / lab number.
export const moduleReflections: Record<number, string[]> = {
  1: [
    "This assessment traced the development of operating systems, from early computers that operators controlled directly through machine language and plugboards to the systems in use today. Reviewing the six generations of computers, from vacuum-tube machines such as ENIAC to personal computers such as the IBM PC, showed how each advance in hardware made more capable operating systems possible.",
    "The discussion of the CPU clarified how its main components share the work: the Control Unit directs the flow of instructions, while the Arithmetic Logic Unit performs calculations and comparisons. Explaining the fetch-decode-execute cycle was the most demanding part of the assessment, but relating each step to a simple example made the process clear. It reinforced that every component, however small, has a defined role in the operation of a computer.",
  ],
  2: [
    "This assessment examined six common server roles: file, print, web, remote access, application and email services. Each role centralizes a service so that many users can share it, such as storing files in one location for easier access and backup, or allowing several users to share a single printer over the network to reduce costs.",
    "Weighing the disadvantages of each role was equally instructive. A centralized service can leave users without access when the server fails, and it requires proper security to prevent unauthorized use. The module's discussion of server hardware, including expansion slots, color-coded RAM slots and SSDs as an alternative to HDDs, also showed that a reliable service depends on well-chosen components. Together, these lessons connected server concepts to practical situations.",
  ],
  3: [
    "This assessment showed that building a server involves more than assembling complete hardware. The CPU, RAM, storage and network connection must be balanced to deliver reliable performance, and the choice among Ubuntu Server, CentOS, Debian and Windows Server depends on the organization's needs for storage, security, stability and application support. Cost is also a real constraint, since better equipment is more expensive and not every operating system supports the same software.",
    "The installation process requires careful preparation: verifying hardware and connections, configuring BIOS/UEFI settings and, after installing the operating system, setting up drivers, network settings and security updates. Even a completed installation needs regular testing and monitoring to prevent problems. This assessment made clear that server management demands attention to detail, and that further hands-on practice will help me carry out these tasks with confidence.",
  ],
  4: [
    "This assessment explained how data travels between devices through the transport layer. TCP ensures complete and correctly ordered delivery, while UDP prioritizes speed without guaranteeing that every packet arrives. Understanding this distinction clarified why different applications rely on different protocols, depending on whether accuracy or speed matters more.",
    "The mechanisms behind TCP's reliability required the closest study. The three-way handshake of SYN, SYN-ACK and ACK establishes a connection before any data is exchanged, and the retransmission of lost packets improves reliability at the cost of occasional delays. Relating these mechanisms to browsing, file downloads, online gaming and video calls showed how much everyday internet use depends on these protocols.",
  ],
  5: [
    "This assessment covered how DNS and DHCP allow devices to connect and communicate on a network. DNS locates a website's IP address by querying root, TLD and authoritative servers, with caching used to speed up repeated lookups. DHCP simplifies network access by assigning IP addresses automatically, and its lease system allows an address to be reassigned once a device no longer needs it.",
    "The most challenging part was distinguishing the roles of recursive DNS resolvers and authoritative DNS servers, since both take part in resolving a domain name. Revisiting the module and studying each function separately before writing my answer resolved this confusion. The experience reinforced the value of understanding a concept fully before attempting to explain it, particularly for technical topics.",
  ],
  6: [
    "This assessment examined how virtualization changes the way organizations use their computing resources. Running several virtual machines on a single physical server reduces costs, power consumption and physical space. The module also introduced Microsoft Hyper-V as a platform for creating and managing virtual machines, with examples of its use in schools and businesses.",
    "The second question, which called for an implementation plan from the perspective of an IT team leader, was the most demanding. It required deciding where to begin and how to sequence each step: assessing the existing servers, selecting suitable software, testing the virtual machines and establishing backups. Completing this task gave me a clearer view of the planning and considerations involved in adopting virtualization.",
  ],
  7: [
    "This assessment compared Hyper-V and VirtualBox and showed that each serves a different purpose. Hyper-V is better suited to managing servers in an organizational environment, while VirtualBox is more accessible for testing different operating systems on a personal computer. The appropriate choice depends on the available hardware, the budget and the needs of the user.",
    "Acting as an IT consultant for a small business was the most challenging part, as it required assessing the company's needs before making a recommendation. Its budget, existing equipment and required tasks all had to be considered. This exercise demonstrated that no single virtualization solution is best for every case, and that a sound recommendation begins with a clear understanding of the situation.",
  ],
}

export const labReflections: Record<number, string[]> = {
  1: [
    "Through this laboratory task, I learned more about the BIOS and how it helps manage the basic settings of a computer. At first, I was only familiar with using a computer through Windows, so exploring the BIOS gave me a chance to understand what happens before the computer starts. I learned how to enter the BIOS setup using the F2 key and explore settings such as the date, time, boot priority, USB support, and internal graphics. One thing I learned was that changing the boot priority allows us to choose which device the computer will try to use during startup. When we selected the USB drive, the computer still opened Windows because the USB was not bootable. I also became familiar with the security settings and learned that BIOS settings should not be changed without understanding their purpose. This experience helped me become more comfortable exploring parts of the computer that I had not used before. Although some settings were new to me, following the steps helped me understand their functions. I realized that learning about the BIOS is important because it gives us a better idea of how a computer starts and how its basic settings are managed.",
  ],
  2: [
    "In this laboratory activity, I learned how to create a bootable USB drive using Rufus and how it is used to prepare a computer for an operating system installation. First, we checked the partition style of our laptop to know which settings were appropriate for the process. I became familiar with the GPT partition scheme, UEFI (non-CSM) target system, and FAT32 file system. I also learned that choosing the correct settings is important to make sure that the USB drive will work with the computer. After configuring Rufus, we started creating the bootable USB and waited until the process was completed. Once Rufus showed the READY status, we proceeded to test the USB using the BIOS boot menu of our ASUS laptop. We selected the USB drive, and it successfully opened the Windows Setup screen. This part of the activity helped me understand how a computer can start using a USB device instead of its usual operating system. Furthermore, I learned that it is important to check the bootable USB before using it for an actual installation. We did not continue with the Windows installation because we wanted to protect the laptop's existing files and system. I also realized that every step must be done carefully, especially when changing BIOS settings and preparing an installation device.",
  ],
  3: [
    "In this laboratory activity, I learned how to use Oracle VM VirtualBox to create virtual machines and prepare different operating systems for installation. At first, I was still getting familiar with the software, but as we followed the steps, I became more comfortable using it. We prepared the ISO files for Ubuntu Desktop, Lubuntu, and Tiny Core Linux. After that, we created separate virtual machines and set the amount of RAM, CPU, and storage needed for each one. I also learned that these settings should be chosen carefully because they affect how well the virtual machines work. During the Ubuntu setup, we encountered a memory warning, so we had to adjust the RAM to avoid problems while running the virtual machine. We also went through the first steps of the Ubuntu installation, including choosing the language, keyboard layout, and creating an account.",
  ],
}

export const focusAreas = [
  { icon: 'solar:cpu-bolt-bold-duotone', title: 'OS fundamentals', desc: 'CPU, scheduling and how the OS mediates hardware' },
  { icon: 'solar:server-square-bold-duotone', title: 'Servers', desc: 'Server roles, hardware and OS selection' },
  { icon: 'solar:global-bold-duotone', title: 'Network services', desc: 'TCP, UDP, DNS and DHCP' },
  { icon: 'solar:settings-minimalistic-bold-duotone', title: 'Firmware & boot', desc: 'BIOS/UEFI settings and bootable media' },
  { icon: 'solar:layers-bold-duotone', title: 'Virtualization', desc: 'VirtualBox, Hyper-V and VM resources' },
]

// Social links shown in the footer. Leave href empty to hide an account.
export const socials = [
  { label: 'GitHub', icon: 'tabler:brand-github', href: 'https://github.com/leonelbulawan1' },
  { label: 'Facebook', icon: 'tabler:brand-facebook', href: 'https://www.facebook.com/bulawan.leo' },
  { label: 'Instagram', icon: 'tabler:brand-instagram', href: 'https://www.instagram.com/leonelbulawan__/' },
  { label: 'LinkedIn', icon: 'tabler:brand-linkedin', href: 'https://www.linkedin.com/in/leonel-bulawan-97529a438/' },
]

export type NavItem = {
  label: string
  href: string
  submenu?: { label: string; desc: string; href: string }[]
}

export const navLinks: NavItem[] = [
  { label: 'Home', href: '/' },
  {
    label: 'Progress Assessment',
    href: '/progress-assessment/',
    submenu: modules.map((m) => ({
      label: `Module ${m.number}`,
      desc: m.title,
      href: `/progress-assessment/module-${m.number}/`,
    })),
  },
  { label: 'Assignments', href: '/assignments/' },
  {
    label: 'Laboratory Activities',
    href: '/laboratory-activities/',
    submenu: labs.map((l) => ({
      label: `Laboratory Activity ${l.number}`,
      desc: l.title,
      href: `/laboratory-activities/lab-${l.number}/`,
    })),
  },
]
