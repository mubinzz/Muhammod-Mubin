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
      { k: "Open to",     v: "Designing any robotics projects" },
      { k: "Mentoring",   v: "YouTube Channel" },
      { k: "Business",    v: "Robotics Components" }
    ],
    // Education and roles, listed beside the photo in the About section.
    // title = the main line (position), sub = the smaller line under it.
    experience: [
      { title: "Education",        sub: "Khulna University of Engineering and Technology" },
      { title: "Owner & Founder",  sub: "RoboKart" },
      { title: "Senior Executive", sub: "KUET Career Club" },
      { title: "Junior Executive", sub: "Loop" },
      { title: "Trainee Member",   sub: "Team Killo Flight" }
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

/* =================== PROJECT DETAILS (project.html) ===================
   Extra detail shown on each project's own page, keyed by the project's
   exact title above. Taken from each project's GitHub README.
   Every field is optional: leave a project out and its page shows the
   basics only. hardware rows are [part, details]; code rows are [file, purpose].
   ======================================================================= */
const PROJECT_DETAILS = {
  "6 DOF Mobile Manipulator": {
    summary: "A 4WD rover carrying a 6-DOF robotic arm, all controlled from a phone browser over Wi-Fi.",
    features: [
      "The ESP32 runs its own Wi-Fi access point and serves the web control page",
      "4WD drive through an L298N driver with PWM speed control",
      "Six servos driven through a PCA9685: base, shoulder, elbow, wrist pitch, wrist roll and gripper",
      "Drive the rover and pose the arm from the same page"
    ],
    hardware: [
      ["Controller","ESP32 Dev Module"],
      ["Motor driver","L298N (ENA/ENB jumpers removed for PWM)"],
      ["Servo driver","PCA9685 16-channel (CH0 base, CH1 shoulder, CH5 elbow, CH4 wrist pitch, CH6 wrist roll, CH7 gripper)"],
      ["Servos","MG995 / MG996-class"]
    ],
    how: [
      "Connect a phone to the rover's own Wi-Fi network (RoverControl).",
      "Open the control page served by the ESP32 at 192.168.4.1.",
      "Drive the 4WD base and move each arm joint from the same page."
    ],
    code: [["RC-Rover.ino","Wi-Fi access point, web UI, drive and arm control"]],
    libraries: ["Adafruit PWM Servo Driver"]
  },

  "Autonomous Self driving Vehicle": {
    summary: "Team ZERO DRIFT's self-driving vehicle for the World Robot Olympiad 2026 (Bangladesh), Future Engineers category.",
    event: "WRO 2026 Bangladesh, Future Engineers",
    features: [
      "Two-board design: a Raspberry Pi 5 for perception and decisions, an ESP32 for real-time control",
      "360° RPLIDAR mapping of walls and pillars",
      "Camera-based red / green pillar detection with OpenCV",
      "PID wall following, corner turns and pillar avoidance",
      "Separate code for the Open Challenge and the Obstacle Challenge",
      "Calibration tools for motor, servo, encoder, camera field of view and HSV colours, plus unit tests"
    ],
    hardware: [
      ["Main computer","Raspberry Pi 5: perception and decision making"],
      ["LiDAR","RPLIDAR A3M1: 360° distance scanning"],
      ["Camera","Pi Camera Module 3: red / green pillar detection"],
      ["Controller","ESP32 DevKit: motor, servo, encoder and IMU control"],
      ["Drive","N20 300 RPM encoder motor + TB6612FNG driver"],
      ["Steering","MG90S servo"],
      ["IMU","MPU6050 for heading and turn tracking"],
      ["Power","3S 1100 mAh LiPo with XL4016 and LM2596 buck converters (separate 5 V rails for the Pi and the servo)"]
    ],
    how: [
      "The LiDAR and camera feed the Raspberry Pi, which finds the walls and the coloured pillars.",
      "The Pi decides how to drive: follow the wall, turn the corner or pass a pillar on the correct side.",
      "It sends commands to the ESP32 over USB serial, so Linux timing jitter never reaches the motors.",
      "The ESP32 runs the drive motor, steering servo, encoder counting and IMU heading in real time."
    ],
    code: [
      ["src/pi/challenges/","Entry points for the Open and Obstacle Challenges"],
      ["src/pi/perception/","LiDAR processing, camera processing, pillar detection"],
      ["src/pi/control/","PID controller, wall following, corner turns, pillar avoidance"],
      ["src/pi/calibration/","Motor, servo, encoder, camera and HSV tuning tools"],
      ["src/esp32_firmware/","Main controller firmware and per-component test sketches"],
      ["models/","FreeCAD 3D models for the chassis, mounts and gears"]
    ],
    libraries: ["Python","OpenCV","Picamera2","gpiozero","FreeCAD"],
    note: "The chassis design is inspired by Team KMIDS-GFM's open-source WRO vehicle. The electronics and all code are the team's own."
  },

  "Competitive Line Following Robot": {
    summary: "High-speed PID line follower with a 14-sensor array, an OLED menu system and programmable path memory.",
    features: [
      "14-channel IR array read through an analog multiplexer",
      "PID steering with Kp / Ki / Kd tunable on the robot and saved to EEPROM",
      "On-board OLED menu with 12 modes, including line follow, calibration, sensor display, rotation test and sonar display",
      "Custom path mode: records the turn decision at each node and replays it on competition tracks",
      "Handles inverse (white-on-black) lines and detects obstacles with an ultrasonic sensor",
      "Two-button interface: short press to move, long press to select or go back"
    ],
    hardware: [
      ["Controller","Arduino Nano"],
      ["Sensors","14× IR sensor array on a custom PCB via analog MUX, HC-SR04 sonar"],
      ["Display","SSD1306 128×64 OLED (I²C)"],
      ["Motors","2× DC gear motors with an H-bridge driver"]
    ],
    how: [
      "Calibrate the sensor array on the track from the OLED menu.",
      "The robot reads all 14 sensors, works out how far it is off the line and corrects with PID.",
      "In custom path mode it counts nodes and plays back the recorded turn at each one."
    ],
    code: [
      ["Custom_Path_LFR.ino","Pin map, globals, setup and loop"],
      ["sensor.ino","Sensor reading and calibration"],
      ["PID.ino","Error calculation and PID control"],
      ["menu / display / input .ino","OLED menu and button handling"],
      ["path.ino / NODES.ino","Node counting and custom path playback"],
      ["eeprom.ino","Saving PID values, thresholds and paths"]
    ],
    libraries: ["SSD1306Ascii","NewPing"],
    related: "Ir Sensor Array"
  },

  "Fire Fighting Bot": {
    overview: "A radio-controlled fire fighting robot with a pan/tilt water nozzle and a relay-switched pump, built for the BUET Robotics Society competition.",
    summary: "Drive it, aim the nozzle and switch the pump, all from one Flysky transmitter.",
    event: "BUET Robotics Society competition",
    features: [
      "5-channel RC control: steering, throttle, nozzle X/Y and pump switch",
      "2-axis servo-aimed water nozzle",
      "Relay-driven water pump",
      "Live channel and motion status on the serial monitor for debugging"
    ],
    hardware: [
      ["Controller","ESP32"],
      ["Radio","Flysky transmitter + receiver (5 channels)"],
      ["Motor driver","L298N"],
      ["Actuators","2× servos for the nozzle, water pump switched by a relay"]
    ],
    code: [["fire_fighting_bot.ino","RC input decoding, drive, servo and pump logic"]],
    libraries: ["ESP32Servo"]
  },

  "Head-Operated WheelChair": {
    summary: "Hands-free wheelchair control: tilt your head to drive. An MPU6050 tracks head angle and an Arduino drives high-current BTS7960 motor drivers.",
    features: [
      "Gyro readings integrated into head tilt angles",
      "Tilt forward or back to drive, left or right to turn",
      "Configurable dead zone (30° by default) ignores small head movements",
      "Adjustable motor speed (PWM 0–255)"
    ],
    hardware: [
      ["Controller","Arduino Uno R3"],
      ["Sensor","MPU6050 (I²C) mounted on headgear"],
      ["Motor drivers","2× BTS7960 high-current drivers"]
    ],
    how: [
      "The MPU6050 on the headgear measures how the head is tilted.",
      "Small movements inside the dead zone are ignored.",
      "A clear tilt forward, back, left or right becomes a drive command for the two motors."
    ],
    code: [["Head_Operated_Wheel_Chair.ino","Sensor fusion, tilt detection and motor control"]],
    libraries: ["TinyMPU6050"],
    note: "This is a prototype. A real wheelchair needs an emergency stop, speed limiting and fail-safe behaviour before anyone rides it."
  },

  "Micromouse Maze-Solver": {
    overview: "A compact ESP32 micromouse that explores a maze using time-of-flight wall sensing, encoder odometry and gyro-locked 90° turns.",
    summary: "It moves one cell at a time, following the left-hand wall, with a full OLED menu for tuning.",
    features: [
      "3× VL53L0X time-of-flight sensors (left, front, right)",
      "Left-hand wall-following navigation, one cell at a time",
      "Gyro-controlled 90° turns with fine trim for accuracy",
      "Wheel encoders track the distance of each cell (44 mm wheels)",
      "Startup wall scan averages 20 readings and shows L/F/R on the OLED before the first move",
      "OLED menu for run, sensor view, PID tuning, settings and gear test, with settings saved in EEPROM"
    ],
    hardware: [
      ["Controller","ESP32"],
      ["Sensors","3× VL53L0X ToF, MPU6050 IMU, 2× wheel encoders"],
      ["Motor driver","TB6612-style dual H-bridge"],
      ["Interface","SSD1306 OLED, 2 buttons, buzzer"]
    ],
    code: [["micromouse_maze_solver.ino","Sensors, motion control, navigation and menu"]],
    libraries: ["VL53L0X (Pololu)","MPU6050","Adafruit SSD1306 / GFX"]
  },

  "Mini Soccer Bot": {
    summary: "A Wi-Fi controlled soccer robot. The ESP8266 hosts its own access point and a touch-friendly controller page you open on your phone.",
    features: [
      "Creates its own Wi-Fi network, so no router or app is needed",
      "Built-in HTML/JS controller page stored in flash",
      "Forward, backward, left, right and stop, with a speed slider",
      "Differential drive through an L298N driver (10-bit PWM)"
    ],
    hardware: [
      ["Controller","NodeMCU ESP8266"],
      ["Motor driver","L298N"],
      ["Drive","2× DC gear motors"]
    ],
    how: [
      "Connect a phone to the SoccerBot Wi-Fi network.",
      "Open the controller page (usually 192.168.4.1).",
      "Drive with the on-screen buttons and set the speed with the slider."
    ],
    code: [["main.ino","Wi-Fi access point, web server, controller page and motor logic"]],
    libraries: ["ESP8266WiFi","ESP8266WebServer"]
  },

  "ESP32 Surveillance Camera Car": {
    summary: "A Wi-Fi surveillance car built on an ESP32-CAM: live video, driving controls, a pan/tilt camera mount and a headlight, all in a browser.",
    features: [
      "Live camera stream in the browser",
      "Drive controls over WebSocket on an async web server",
      "Pan/tilt camera on two servos",
      "Dimmable LED headlight"
    ],
    hardware: [
      ["Controller","AI-Thinker ESP32-CAM"],
      ["Motor driver","L298N / dual H-bridge"],
      ["Servos","2× SG90 for pan and tilt"]
    ],
    code: [
      ["Camera_Car_with_PanTilt_Control.ino","Camera, web server, motor and servo control"],
      ["Camera Car With PanTilt Control.png","Wiring diagram"]
    ],
    libraries: ["ESPAsyncWebServer","AsyncTCP","ESP32Servo"]
  },

  "Obstacle Avoiding Car": {
    summary: "A 4-wheel autonomous robot built with an ESP32, an HC-SR04 ultrasonic sensor and an L298N motor driver.",
    features: [
      "Autonomous movement with 4-wheel drive",
      "Ultrasonic obstacle detection (20 cm threshold by default, adjustable)",
      "PWM speed control through the L298N enable pins",
      "Real-time distance readings on the serial monitor",
      "No external libraries needed"
    ],
    hardware: [
      ["Controller","ESP32 Development Board"],
      ["Sensor","HC-SR04 ultrasonic, ECHO through a 1 kΩ / 2 kΩ divider for 3.3 V logic"],
      ["Motor driver","L298N dual H-bridge"],
      ["Drive","4× DC gear motors (left and right pairs wired together)"],
      ["Power","Battery for the motors, buck converter for the ESP32, common ground"]
    ],
    how: [
      "Measure the distance ahead with the ultrasonic sensor.",
      "If the path is clear, drive forward.",
      "If an obstacle is within 20 cm: stop, back up, turn right and carry on.",
      "Repeat continuously."
    ],
    code: [["obstacle_avoiding_robot.ino","Distance sensing and motor control"]],
    next: "Planned upgrades: three ultrasonic sensors or a servo-mounted scanner, wheel encoders, PID motor control, and later LiDAR, IMU and ROS 2 for full autonomous navigation."
  },

  "Ir Sensor Array": {
    summary: "A custom IR reflectance sensor array PCB for high-speed line-following robots, with schematic, layout, 3D render and fabrication files.",
    features: [
      "Designed for the Competitive Line Following Robot",
      "Full PCB layout exported as PDF",
      "3D render and board preview included"
    ],
    code: [
      ["PCB.pdf","PCB layout / fabrication drawing"],
      ["IR array.png","Board preview"],
      ["3d ir array.png","3D render"]
    ],
    related: "Competitive Line Following Robot"
  }
};
/* ===================== END OF EDITABLE CONTENT ===================== */
