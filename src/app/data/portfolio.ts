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


export type Module = {
  number: number
  title: string
  topic: string
  questions: string[]
  file: string
}

export const modules: Module[] = [
  {
    number: 1,
    title: 'Evolution & Introduction to Operating Systems',
    topic: 'History of OS, computer generations, CPU',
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
    title: 'Server Overview',
    topic: 'Server roles',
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
    title: 'System Installation A',
    topic: 'Server hardware, OS selection, installation',
    questions: [
      'Hardware selection: CPU, RAM, storage, network, redundancy, scalability',
      'Operating system selection: Ubuntu Server, CentOS, Debian, Windows Server',
      'The step-by-step server installation process',
    ],
    file: '/files/Module-3.pdf',
  },
  {
    number: 4,
    title: 'Network Protocols and Services A',
    topic: 'TCP and UDP',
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
    title: 'Network Protocols and Services B',
    topic: 'DNS and DHCP',
    questions: [
      'How DNS translates domain names into IP addresses',
      'Recursive resolvers, authoritative servers and iterative queries',
      'How DHCP automates IP address assignment',
    ],
    file: '/files/Module-5.pdf',
  },
  {
    number: 6,
    title: 'Virtualization A',
    topic: 'Server virtualization',
    questions: [
      'Impact of virtualization on traditional server setups',
      'An implementation plan for enterprise server virtualization',
    ],
    file: '/files/Module-6.pdf',
  },
  {
    number: 7,
    title: 'Virtualization B',
    topic: 'Hyper-V and VirtualBox',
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
    "Through this progress assessment, I learned how operating systems developed from simple systems to the ones we use today. For example, early computers used vacuum tubes and were large and difficult to operate, while modern computers can run different programs with the help of operating systems. I also learned about the six generations of computers, such as ENIAC in the first generation and IBM PC in the fourth generation. These examples helped me understand how computers have improved over time.",
    "Furthermore, I learned about the important parts of the CPU, especially the Control Unit (CU) and Arithmetic Logic Unit (ALU). I understood that the CU controls instructions, while the ALU performs calculations and comparisons. For example, when adding two numbers using a calculator, the CU directs the process while the ALU performs the addition. I also learned about the fetch-decode-execute cycle, which explains how the CPU gets, understands, and follows instructions.",
    "Answering this assessment helped me understand the basic functions of a computer more clearly. Some questions required me to think carefully, especially when explaining how the CPU works. However, by answering each question, I was able to connect the lessons to simple examples. I realized that even the small parts of a computer have important roles in making it work properly.",
  ],
  2: [
    "This progress assessment gave me a clearer idea of how servers support everyday computer tasks. I found it interesting that several users can share one printer through print services and access files through a file server. I also learned how expansion slots allow additional hardware to be installed and how RAM slot colors help guide proper installation. Moreover, the discussion about HDDs helped me understand that an SSD can serve as an alternative storage device. These lessons helped me see how different server features and computer components are useful in real situations.",
  ],
  3: [
    "One thing I learned from this assessment is that building a server requires more than just having complete computer parts. I now understand why the CPU, RAM, storage, and network connection must work together to provide good performance. I also learned that choosing between Ubuntu Server, CentOS, Debian, and Windows Server depends on the needs of the organization. For example, some servers need more storage and memory, while others need better security and stability. I realized that these choices can also be difficult because better equipment can be expensive, and not all operating systems support the same applications.",
    "What I found important in this lesson is the proper process of installing and maintaining a server. Before installation, the hardware and connections must be checked, and the BIOS/UEFI settings must be properly configured. After installing the operating system, drivers, network settings, and security updates must also be prepared. I realized that even after completing all these steps, problems can still happen if the server is not tested and monitored regularly. Although these tasks may require extra time and effort, they are necessary to keep the server working properly. This assessment helped me understand that server management requires careful work and that I still need more hands-on experience to become confident in doing these tasks.",
  ],
  4: [
    "What I found interesting in this progress assessment is how information travels from one device to another without us noticing the processes behind it. Before answering the assessment, I knew that devices could communicate through networks, but I did not fully understand the role of TCP and UDP. I learned that TCP focuses on delivering complete and properly arranged data, while UDP allows faster communication even without guaranteeing that every packet arrives. This helped me understand why different online activities use different protocols depending on their needs.",
    "The part that required more attention from me was understanding how TCP confirms a connection and handles missing data. The three-way handshake, which involves SYN, SYN-ACK, and ACK, helped me see how two devices prepare before exchanging information. I also learned that retransmitting lost packets improves reliability but can sometimes cause delays. Through this assessment, I realized that even simple activities like browsing websites, downloading files, playing online games, and making video calls depend on network processes. It made me appreciate how important these protocols are in keeping our everyday digital activities working properly.",
  ],
  5: [
    "After completing this progress assessment, I learned how DNS and DHCP help devices connect and communicate through a network. In the first question, I understood how DNS finds the IP address of a website by asking different DNS servers, such as root servers, TLD servers, and authoritative DNS servers. I also learned that caching helps make website searches faster. Meanwhile, DHCP makes connecting to a network easier because it automatically gives devices their own IP addresses. I also found out that DHCP uses a lease, which allows an IP address to be used by another device when it is no longer needed. These lessons helped me understand the processes that happen whenever we use the internet.",
    "One challenge I personally experienced was having difficulty explaining the difference between recursive DNS resolvers and authoritative DNS servers. At first, I was confused because both are involved in finding a website's IP address, and I found it difficult to explain their separate roles in my own words. I had to go back to the module, read the discussion again, and take time to understand each function before writing my answer. Through this experience, I realized that I should not rush when answering technical questions because understanding the lesson first makes it easier to explain what I have learned.",
  ],
  6: [
    "In this progress assessment, I learned how virtualization works and how it helps companies use their computer systems. I understood that several virtual machines can run on one physical server, which can help save money, power, and space. I also learned about Microsoft Hyper-V and how it is used to create and manage virtual machines. The examples in the lesson helped me understand how this can be used in places like schools and companies.",
    "The second question was a little difficult for me because I had to explain the steps I would take if I were leading an IT team. I had a hard time deciding how to start and organize my ideas. I thought about checking the servers, choosing the right software, testing the virtual machines, and making backups. After answering the questions, I had a clearer idea of how virtualization works and what needs to be considered when using it.",
  ],
  7: [
    "One thing I learned from this assessment is that Hyper-V and VirtualBox have different uses. Before answering the questions, I did not fully understand why someone would choose one over the other. I learned that Hyper-V is more useful for managing company servers, while VirtualBox is easier to use for trying different operating systems. I also understood that the right choice depends on the computer, budget, and needs of the user.",
    "I found it hard to answer the part where I had to act as an IT consultant for a small business. I needed to think about what the company needed before recommending a program. I considered how much money it could spend, what computers it already had, and what tasks it needed to do. This made me realize that there is no single program that is best for everyone. We need to understand the situation first before making a choice.",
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
