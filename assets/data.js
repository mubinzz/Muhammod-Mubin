/* =========================================================================
   TEMPLATE — EDIT EVERYTHING HERE.
   This DATA object is the single source of truth for every page of the site.
   Edit the text/links below and save — the
   layout, colors and animation never need to change for routine updates.
   ========================================================================= */
const DATA = {

  // ============================ BRAND / LOGO =============================
  brand: {
    initials: "MM"                            // 2-3 letters shown top-left of the sidebar (e.g. "TR")
  },

  // ================================ HERO ==================================
  // The big introduction at the very top of the page.
  hero: {
    availability: "Available for Work & Collaboration", // small pill above your name. Set to "" (empty) to hide it.
    eyebrow: "Mechatronics Engineering Undergraduate",              // small label above your name, e.g. "MECHATRONICS ENGINEER"
    line1: "Muhammod",                             // first line of your name (plain text)
    line2: "Mubin.",                            // second line of your name (shown in the gradient color)
    tagline: "I design and build robots, embedded systems, and automation solutions for people solving real-world problems.",
    ctaSecondary: "Get In Touch",              // (not shown: the hero has a single "View projects" button)
    badgeNum: "5+",                            // big number in the floating card over your photo, e.g. "7+"
    badgeLbl: "Years Experience"               // label under that number, e.g. "Robots Built"
  },

  // ================================ ABOUT =================================
  about: {
    bio: "I'm a Mechatronics student who learns by building—turning ideas into robots, prototypes, and working systems. Right now, I’m looking to collaborate with people who are building interesting things in robotics, automation, and engineering.",
    // Short fact rows shown as a table under your bio. Keep to 4 rows — add
    // or remove lines here if you need more or fewer.
    facts: [
      { k: "Based in",    v: "Khulna, Bangladesh" },              // v = the value shown, k = the label
      { k: "Focus",       v: "Robotics" },
      { k: "Currently",   v: "Learning ROS2" },
      { k: "Open to",     v: "Designing any robotics projects" }
    ],
    // Skill/tool chips shown under the facts table — add or remove entries freely.
    skills: ["ROS2", "PCB Design", "C++", "Embedded System", "SolidWorks", "Arduino", "OpenCV", "Python", "Raspberry Pi", "ESP32", "MATLAB", "SimuLink", "Control Systems", "Autonomous Driving"]
  },

  // 4 stat tiles shown under the introduction on the home page.
  // "icon" must be exactly one of: code, users, clock, rocket, award
  // "color" must be exactly one of: blue, pink, cyan, purple
  stats: [
    { icon:"code",   value:"30+", label:"Projects Built", color:"blue" },
    { icon:"users",  value:"45+", label:"People Reached",     color:"pink" },
    { icon:"award",  value:"6", label:"Accolades",          color:"cyan" },
    { icon:"rocket", value:"5+",  label:"Years of Experience",color:"purple" }
  ],

  // ============================== PROJECTS ================================
  // One object per project card. Add or delete whole lines to add/remove cards.
  //   tag      — category label shown on the card, e.g. "Robotics". The
  //              Projects page builds its filter buttons from these tags,
  //              so reuse the same spelling for projects in one category.
  //   title    — project name
  //   desc     — 1-2 sentence description
  //   stack    — small tech tags shown under the description (any number)
  //   demoUrl  — "Live Demo" button link (e.g. a YouTube video)
  //   codeUrl  — "View Code" button link (e.g. a GitHub repo)
  //   images   — photos for this project. Clicking opens them all in the
  //              photo viewer; hovering the card cycles through them.
  //              Small, fast "thumbs/" copies are used on the cards when
  //              they exist (see thumbs/README.txt); otherwise the original
  //              file is used, so new photos work without extra steps.
  //              PUT YOUR PROJECT PHOTOS HERE — e.g. save the files in an
  //              "images" folder next to this HTML file and reference them
  //              like: images:["images/lfr-1.jpg","images/lfr-2.jpg",""]
  projects: [
    { tag:"Robotics", title:"6 DOF Mobile Manipulator", desc:"A wheeled robotic platform equipped with a 6-DOF robotic arm, designed to combine autonomous navigation with object manipulation. This project explores how mobile robots can perceive, navigate, and interact with real-world environments.", stack:["ESP32","MG995 Servo","C++"], demoUrl:"#", codeUrl:"https://github.com/mubinzz/Mobile-Manipulator", images:["projects/mm1.jpeg","projects/mm2.jpeg","projects/mm3.jpeg","projects/mm4.jpeg","projects/mm5.jpeg"] },
    { tag:"Autonomous", title:"Autonomous Self driving Vehicle", desc:"A small-scale autonomous vehicle designed to perceive its surroundings and navigate without direct human control. It combines sensors, computer vision, localization, and control algorithms to explore the core technologies behind autonomous driving.", stack:["Raspberry Pi 5","RpLiDAR A3M1","Python3"], demoUrl:"#", codeUrl:"https://github.com/mubinzz/ZERO_DRIFT_WRO_Future-Engineers_2026", images:["projects/wro1.jpeg","projects/wro2.jpeg","projects/wro3.jpeg","projects/wro4.jpeg","projects/wro5.jpeg"] },
    { tag:"Competition", title:"Competitive Line Following Robot", desc:"A high-speed autonomous robot designed to follow complex tracks using sensor-based control and PID algorithms. The project focuses on precise motion control, fast decision-making, and reliable performance under competitive conditions.", stack:["Arduino Nano","C++","PlatformIO"], demoUrl:"#", codeUrl:"https://github.com/mubinzz/Competitive-LFR", images:["projects/lfr1.jpeg","projects/lfr2.jpeg","projects/lfr3.jpeg","projects/lfr4.jpeg","projects/lfr5.jpeg"] },
    { tag:"Aerial", title:"UAV Drone", desc:"A remotely controlled and autonomous aerial platform built to explore flight control, stabilization, and aerial robotics. The project provides hands-on experience with embedded systems, sensors, control algorithms, and real-time decision-making.", stack:["Pixhawk","KK2.1.5","Flysky fs-i6x"], demoUrl:"#", codeUrl:"#", images:["projects/drone1.jpeg","projects/drone2.jpeg","projects/drone3.jpeg","projects/drone4.jpeg","projects/drone5.jpeg","projects/drone6.jpeg","projects/drone7.jpeg"] },
    { tag:"Robotics", title:"Fire Fighting Bot", desc:"An autonomous robot designed to detect and locate fire, navigate toward the target, and extinguish it using an onboard suppression system. The project combines sensors, embedded control, navigation, and real-time decision-making for emergency response.", stack:["ESP32","WebServer","C++"], demoUrl:"#", codeUrl:"https://github.com/mubinzz/Fire_Fighting_Bot", images:["projects/ff1.jpeg","projects/ff2.jpeg","projects/ff3.jpeg","projects/ff4.jpeg","projects/ff5.jpeg","projects/ff6.jpeg"] },
    { tag:"Assistive", title:"Head-Operated WheelChair", desc:"A hands-free wheelchair control system that translates head movements into directional commands for mobility assistance. The project explores human-machine interaction and accessible control systems using motion sensors and motor control.", stack:["Arduino Uno R3","MPU6050","C++"], demoUrl:"#", codeUrl:"https://github.com/mubinzz/Head-Operated-Wheel-Chair", images:["projects/wc.jpeg","projects/wc1.jpeg","projects/wc2.jpeg"] },
    { tag:"Competition", title:"Micromouse Maze-Solver", desc:"A compact autonomous robot designed to explore and solve a maze using distance sensors, motion control, and maze-solving algorithms. The project focuses on precise navigation, localization, and autonomous decision-making in constrained environments.", stack:["ESP32","C++","Flood-Fill"], demoUrl:"#", codeUrl:"https://github.com/mubinzz/Micromouse_Maze_Solver", images:["projects/ms1.jpeg","projects/ms2.jpeg","projects/ms3.jpeg","projects/ms4.jpeg"] },
    { tag:"Competition", title:"Soccer Bot", desc:"An autonomous robotic platform designed to detect, approach, and interact with a soccer ball while navigating a playing field. The project combines sensing, motion control, and real-time decision-making for robotic competition.", stack:["Flysky fs-i6x","BTS7960"], demoUrl:"#", codeUrl:"https://github.com/mubinzz/Soccer-bot", images:["projects/sc1.jpeg","projects/sc2.jpeg","projects/sc3.jpeg","projects/sc4.jpeg"] },
    { tag:"IoT", title:"ESP32 Surveillance Camera Car", desc:"A remotely controlled mobile surveillance platform built around an ESP32-CAM, capable of live video monitoring while navigating through an environment. It provides hands-on experience with wireless communication, embedded systems, and robotic mobility.", stack:["ESP32 Camera","ASYNWebServer","C++"], demoUrl:"#", codeUrl:"https://github.com/mubinzz/ESP32-Cameara-Surveillance-Car", images:["projects/cc1.jpeg","projects/cc2.jpeg","projects/cc3.jpeg"] },
    { tag:"Autonomous", title:"Obstacle Avoiding Car", desc:"A small autonomous vehicle that detects obstacles in its path and adjusts its movement accordingly. The project demonstrates the fundamentals of sensor-based perception, motor control, and autonomous navigation.", stack:["ESP32","Servo Control"], demoUrl:"#", codeUrl:"https://github.com/mubinzz/Obstacle-Avoiding-Car", images:["projects/oa1.jpeg"] },
    { tag:"Competition", title:"Mini Soccer Bot", desc:"A compact robotic platform built to detect and chase a ball while performing basic soccer-playing actions. It introduces practical concepts in sensors, motor control, embedded programming, and robotic behavior.", stack:["ESP8266","Arduino IDE","C++"], demoUrl:"#", codeUrl:"https://github.com/mubinzz/Soccer-bot", images:["projects/scm1.jpeg","projects/scm2.jpeg","projects/scm3.jpeg"] },
    { tag:"IoT", title:"Robo-Guard", desc:"An ESP32-CAM-based security and firefighting robot capable of detecting fire, sending phone-call alerts, providing remote camera surveillance, and spraying water to extinguish flames. The project integrates IoT communication, computer vision, embedded control, and emergency response into a single mobile platform.", stack:["ESP32 Camera","C++"], demoUrl:"#", codeUrl:"https://github.com/mubinzz/ESP32-Cameara-Surveillance-Car", images:["projects/rg1.jpeg","projects/rg2.jpeg"] },
    { tag:"PCB Design", title:"Ir Sensor Array", desc:"A custom IR sensor array PCB designed and assembled for high-speed line-following applications. The project involved circuit design, PCB layout, component selection, soldering, and hardware testing to develop a reliable sensing system.", stack:["EasyEDA","Soldering","C++"], demoUrl:"#", codeUrl:"https://github.com/mubinzz/Ir-sensor-array", images:["projects/pcb1.jpeg","projects/pcb2.jpeg","projects/pcb3.jpeg","projects/pcb4.jpeg","projects/pcb5.jpeg"] }
  ],

  // ===================== COMPETITIONS / CERTIFICATES ======================
  // One object per award, newest first. "cert" is the link behind
  // "View certificate" — point it at a photo/PDF of the certificate once you
  // have one hosted somewhere (or leave "#" to keep the link inactive).
  // "images" — one or a few photos for this entry (the certificate, the
  // trophy, the team on stage, etc), shown large on the card. Leave [] to
  // show a placeholder icon. Add more than one and hovering the card cycles
  // through them, same as the project photos above,
  // e.g. images:["cert1.jpg","prize1.jpg"]
  competitions: [
    { title:"MicroMouse Maze-Solver", org:"Dept. of Mechatronics Engineering, KUET", place:"2nd Runner-up", year:"2026", cert:"#", images:["Certificates/ms.jpeg"] },
    { title:"Project Display", org:"St. Joseph Higher Secondary School", place:"1st Place", year:"2022", cert:"#", images:["Certificates/ps.png","Certificates/ps1.png","Certificates/ps2.jpg","Certificates/ps3.jpg","Certificates/ps4.png"] },
    { title:"Creative Talent Hunt", org:"Government of Bangladesh", place:"Finalist",  year:"2023", cert:"#", images:["Certificates/cth.jpeg","Certificates/cth1.jpg","Certificates/cth2.jpg"] },
    { title:"Student of the Year", org:"Dhaka Collegiate School", place:"Best Student",  year:"2018", cert:"#", images:["Certificates/soy.png"] },
    { title:"IT Olympiad", org:"BNMPC National Science Carnival", place:"1st Place",  year:"2022", cert:"#", images:["Certificates/it.png"] },
    { title:"Extempore Speech", org:"BNMPC National Science Carnival", place:"2nd Place",  year:"2022", cert:"#", images:["Certificates/xp.png"] },
    { title:"Science Olympiad", org:"Bangladesh Science Academy", place:"8th",  year:"2023", cert:"#", images:["Certificates/so.jpeg"] },
    { title:"Table tennis", org:"Dept. of Mechatronics Engineering, KUET", place:"1st Runner-up",  year:"2025", cert:"#", images:["Certificates/tt s.jpeg"] },
    { title:"Future Engineers", org:"World Robot Olympiad, BD", place:"Participant",  year:"2026", cert:"#", images:["Certificates/wro.jpeg"] },
    { title:"Line Following Robot", org:"Robotics and Mechatronics Engineering Club of Dhaka University, BD", place:"Participant",  year:"2025", cert:"#", images:["Certificates/lfrdu.png"] },
    { title:"Soccer Bot", org:"World Robot Olympiad, BD", place:"Participant",  year:"2026", cert:"#", images:["Certificates/sc.png"] },
    { title:"Fire Fighting Bot Competition", org:"BUET Robotics Society", place:"Participant",  year:"2026", cert:"#", images:["Certificates/ff.jpeg"] },
    { title:"Class Representative", org:"Dept. of Mechatronics Engineering, KUET", place:"",  year:"2026", cert:"#", images:["Certificates/cr.jpeg"] }
  ],

  // ================================ RESEARCH ==============================
  // One object per paper/publication. "link" points at the paper (PDF, DOI, etc.).
  // Leave the list empty ( research: [] ) to show a "work in progress" note.
  // Example entry:
  //   { title:"Paper title", meta:"Conference or journal · 2026", link:"https://doi.org/..." },
  research: [
  ],

  // ============================== BUSINESS ================================
  business: {
    name: "RoboKart",
    stat: "180+ orders delivered",         // short proof line under the name
    tagline: "Selling robotics and electronics components.",
    ctaLabel: "Visit Store",                   // button text
    ctaUrl: "https://web.facebook.com/profile.php?id=61564310084428",                                // button link — your store/page URL
    image: "rk.png"                              // optional photo/logo shown at the top of the card. Leave "" to hide it.
  },

  // ================================ YOUTUBE ===============================
  youtube: {
    name: "Bot Builders",
    stat: "99+ subscribers · 20 videos",
    tagline: "Teaching Robotics.",
    ctaLabel: "Visit Channel",                 // button text
    ctaUrl: "https://www.youtube.com/@BOT_Builders_BD",                               // button link — your channel URL
    previewVideoId: "PTFo8YlbstU"
  },

  // =============================== CONTACT ================================
  contact: {
    heading: "Let's create something great.",  // big heading in the contact box
    pitch: "Open to new roles and collaborations — reach out any time.",
    email: "ahmedmubin1610@gmail.com",                   // used by the email button AND the mailto icon
    linkedin: "https://www.linkedin.com/in/muhammod-mubin/",                              // your LinkedIn profile URL
    github: "https://github.com/mubinzz",                                // your GitHub profile URL
    youtube: "https://www.youtube.com/@BOT_Builders_BD",                               // your YouTube channel URL (reused in the icon row)
    location: "Khulna, Bangladesh"              // shown bottom-left of the footer
  },

  resumeUrl: "cv.pdf" // Link to your CV/resume PDF — powers the "View CV" buttons (opens in a new tab) in the top bar
};
/* ===================== END OF EDITABLE CONTENT ===================== */
