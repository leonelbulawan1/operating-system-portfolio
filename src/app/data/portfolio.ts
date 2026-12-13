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

export const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Progress Assessment', href: '/progress-assessment/' },
  { label: 'Assignments', href: '/assignments/' },
  { label: 'Laboratory Activities', href: '/laboratory-activities/' },
]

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
    subtitle: 'How the operating system manages hardware and programs',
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
  summary: string
  cover: string
  gallery: string[]
  members: string[]
  objectives: string[]
  tools: string[]
  conclusion: string
  file: string
  video?: { src: string; poster: string; title: string }
}

const group = ['Bulawan, Leonel', 'Flores, Robylyn', 'Hipos, Paul Ivan', 'Liray, Gabriel']

export const labs: Lab[] = [
  {
    number: 1,
    title: 'BIOS Exploration and Configuration',
    summary:
      'We entered the BIOS setup of a lab computer, explored the Main, Boot, Security and Advanced menus, changed settings and recorded how each change affected the system.',
    cover: '/images/portfolio/lab1-bios.webp',
    gallery: ['/images/portfolio/lab1-boot.webp', '/images/portfolio/lab1-windows.webp'],
    members: group,
    objectives: [
      'Change the system date and time and observe the effect in Windows',
      'Set the USB flash drive as the first boot device',
      'Set a supervisor password in the Security menu',
      'Change USB and integrated graphics options in the Advanced menu',
    ],
    tools: ['Desktop computer (GIGABYTE BIOS)', 'SanDisk USB flash drive'],
    conclusion:
      'The time change showed up in Windows, but the date was corrected by internet time sync (NTP). Moving the USB drive to the top of the boot order made the computer try the USB first, and the supervisor password blocked access to the BIOS without it.',
    file: '/files/Lab-Activity-1-BIOS.pdf',
  },
  {
    number: 2,
    title: 'Creating a Bootable Device Using Rufus',
    summary:
      'We made a bootable Windows USB drive with Rufus, set the UEFI boot priority, and booted from the USB to perform a mock installation of Windows.',
    cover: '/images/portfolio/lab2-rufus.webp',
    gallery: ['/images/portfolio/lab2-rufus.webp', '/images/portfolio/lab2-uefi.webp'],
    members: group,
    objectives: [
      'Identify the partition scheme used by the computer',
      'Create a bootable USB drive using Rufus',
      'Configure the BIOS/UEFI boot options',
      'Perform a mock installation of the operating system',
    ],
    tools: ['Laptop running Windows 11', 'Kingston 32 GB USB flash drive', 'Rufus 3.x', 'Windows 10 ISO image'],
    conclusion:
      'Disk Management showed the laptop uses GPT, so we chose GPT and UEFI (non-CSM) in Rufus. Changing the boot order in the UEFI settings let the laptop start from the USB drive, and the Windows Setup screen loading proved the drive was bootable.',
    file: '/files/Lab-Activity-2-Rufus.pdf',
    video: {
      src: '/videos/creating-bootable-device-rufus.mp4',
      poster: '/images/portfolio/rufus-poster.webp',
      title: 'Video: Creating a bootable device using Rufus',
    },
  },
  {
    number: 3,
    title: 'Installing Multiple Operating Systems Using Oracle VM VirtualBox',
    summary:
      'We installed Oracle VM VirtualBox and created separate virtual machines for Ubuntu Desktop, Lubuntu and Tiny Core Linux, configuring memory, processors and virtual disks for each.',
    cover: '/images/portfolio/lab3-ubuntu.webp',
    gallery: ['/images/portfolio/lab3-vbox.webp', '/images/portfolio/lab3-accessibility.webp'],
    members: ['Bulawan, Leonel C.'],
    objectives: [
      'Install and configure Oracle VM VirtualBox',
      'Download the ISO files from each OS’s official website',
      'Create three virtual machines and allocate RAM, CPUs and storage',
      'Install each OS and document the steps with screenshots',
      'Record problems, troubleshooting and difficulty of each installation',
    ],
    tools: ['Oracle VM VirtualBox 7.2', 'Ubuntu Desktop ISO', 'Lubuntu ISO', 'Tiny Core Linux ISO'],
    conclusion:
      'Choosing the right ISO and allocating memory, processors and disk space carefully matters before any installation. A memory allocation warning on the Ubuntu Desktop VM led us to lower its RAM to fit the host computer.',
    file: '/files/Lab-Activity-3-VirtualBox.pdf',
  },
]

export const heroSlides = [
  { src: '/images/portfolio/lab1-bios.webp', caption: 'Lab 1 — BIOS exploration' },
  { src: '/images/portfolio/lab2-rufus.webp', caption: 'Lab 2 — Rufus bootable USB' },
  { src: '/images/portfolio/lab2-uefi.webp', caption: 'Lab 2 — UEFI boot priority' },
  { src: '/images/portfolio/lab3-ubuntu.webp', caption: 'Lab 3 — Ubuntu in VirtualBox' },
  { src: '/images/portfolio/lab3-vbox.webp', caption: 'Lab 3 — VM configuration' },
]

// Reflections from my CS 412 Final Project (reflection portfolio).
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

export const finalProject = {
  title: 'CS 412 Final Project — Reflection Portfolio',
  desc: 'My reflections on every progress assessment and laboratory activity: what I learned, what was difficult, and how I worked through it.',
  cover: '/images/portfolio/final-project-cover.webp',
  file: '/files/CS412-Final-Project-Portfolio.pdf',
}
