/* ============================================================
   ElectroBasics — Tutorials / Learn Data
   ============================================================ */

const TUTORIALS = [
  {
    id: 'arduino-uno-getting-started',
    title: 'How to Use an Arduino Uno',
    slug: 'arduino-uno-getting-started',
    category: 'Microcontrollers',
    difficulty: 'Beginner',
    duration: '30 min',
    description: 'Complete beginner\'s guide to the Arduino Uno. Learn how to install the IDE, upload your first sketch, and blink an LED.',
    topics: ['IDE setup', 'Uploading sketches', 'Digital output', 'Blink LED'],
    relatedProducts: ['arduino-uno-r3', 'arduino-starter-kit']
  },
  {
    id: 'build-robot-car',
    title: 'Build Your First Robot Car',
    slug: 'build-robot-car',
    category: 'Robotics',
    difficulty: 'Intermediate',
    duration: '2 hours',
    description: 'Step-by-step guide to assembling a 2WD robot car with obstacle avoidance using an ultrasonic sensor and Arduino.',
    topics: ['Chassis assembly', 'Motor driver wiring', 'HC-SR04 sensor', 'Obstacle avoidance code'],
    relatedProducts: ['robotics-starter-kit', 'hc-sr04', 'l298n-motor-driver']
  },
  {
    id: 'beginners-guide-sensors',
    title: "Beginner's Guide to Sensors",
    slug: 'beginners-guide-sensors',
    category: 'Sensors',
    difficulty: 'Beginner',
    duration: '45 min',
    description: 'Learn the basics of electronic sensors — how they work, how to wire them, and how to read their data in Arduino code.',
    topics: ['What is a sensor?', 'Digital vs analog sensors', 'DHT11 tutorial', 'PIR motion sensor'],
    relatedProducts: ['sensor-pack', 'dht11', 'pir-sensor']
  },
  {
    id: 'esp32-wifi-iot',
    title: 'ESP32 Wi-Fi & IoT Basics',
    slug: 'esp32-wifi-iot',
    category: 'IoT',
    difficulty: 'Intermediate',
    duration: '1 hour',
    description: 'Connect the ESP32 to Wi-Fi, publish sensor data to a web server, and control output pins remotely from a browser.',
    topics: ['Wi-Fi setup', 'HTTP server', 'MQTT basics', 'Remote LED control'],
    relatedProducts: ['esp32-dev-board', 'iot-starter-kit']
  },
  {
    id: 'oled-display-tutorial',
    title: 'Using an OLED Display with Arduino',
    slug: 'oled-display-tutorial',
    category: 'Displays',
    difficulty: 'Beginner',
    duration: '25 min',
    description: 'Display text, numbers, and simple graphics on a 128×64 OLED display using the Adafruit SSD1306 library.',
    topics: ['I2C wiring', 'Library install', 'Text & numbers', 'Drawing graphics'],
    relatedProducts: ['oled-display', 'arduino-uno-r3']
  },
  {
    id: 'soldering-basics',
    title: 'Soldering for Complete Beginners',
    slug: 'soldering-basics',
    category: 'Skills',
    difficulty: 'Beginner',
    duration: '20 min',
    description: 'Learn how to solder safely and effectively. Covers tools, technique, common mistakes, and tips for perfect joints every time.',
    topics: ['Tools needed', 'Safety tips', 'Basic soldering technique', 'Common mistakes'],
    relatedProducts: ['soldering-iron-kit', 'multimeter']
  },
  {
    id: 'servo-motor-control',
    title: 'Controlling Servo Motors with Arduino',
    slug: 'servo-motor-control',
    category: 'Robotics',
    difficulty: 'Beginner',
    duration: '20 min',
    description: 'Learn how to control servo motor angle using the Arduino Servo library. Build a simple pan-tilt system.',
    topics: ['Servo wiring', 'Servo library', 'Sweep example', 'Potentiometer control'],
    relatedProducts: ['sg90-servo', 'arduino-uno-r3']
  },
  {
    id: 'relay-home-automation',
    title: 'Home Automation with Relay Modules',
    slug: 'relay-home-automation',
    category: 'Modules',
    difficulty: 'Intermediate',
    duration: '40 min',
    description: 'Control mains-powered appliances safely with relay modules and Arduino. Build a smart switch with timer functionality.',
    topics: ['Relay wiring safety', 'AC load control', 'Scheduled switching', 'Remote control'],
    relatedProducts: ['relay-1ch', 'relay-4ch', 'esp32-dev-board']
  },
  {
    id: 'micropython-pico',
    title: 'MicroPython on Raspberry Pi Pico',
    slug: 'micropython-pico',
    category: 'Microcontrollers',
    difficulty: 'Beginner',
    duration: '35 min',
    description: 'Get started with MicroPython on the Raspberry Pi Pico. Flash firmware, use Thonny IDE, and build your first project.',
    topics: ['Flashing MicroPython', 'Thonny IDE setup', 'GPIO control', 'First project'],
    relatedProducts: ['raspberry-pi-pico']
  },
  {
    id: 'reading-sensor-data',
    title: 'Reading and Displaying Sensor Data',
    slug: 'reading-sensor-data',
    category: 'Sensors',
    difficulty: 'Beginner',
    duration: '30 min',
    description: 'Combine a DHT11/22 sensor with an OLED display to build a weather station that shows live temperature and humidity.',
    topics: ['DHT wiring', 'DHT library', 'OLED output', 'Serial Monitor'],
    relatedProducts: ['dht22', 'oled-display', 'arduino-uno-r3']
  },
  {
    id: 'using-multimeter',
    title: 'How to Use a Multimeter',
    slug: 'using-multimeter',
    category: 'Skills',
    difficulty: 'Beginner',
    duration: '15 min',
    description: 'Master the basics of a digital multimeter. Measure voltage, resistance, and continuity to debug your circuits like a pro.',
    topics: ['Meter settings', 'Voltage measurement', 'Resistance measurement', 'Continuity test'],
    relatedProducts: ['multimeter']
  },
  {
    id: 'l298n-motor-driver-guide',
    title: 'L298N Motor Driver Complete Guide',
    slug: 'l298n-motor-driver-guide',
    category: 'Modules',
    difficulty: 'Beginner',
    duration: '30 min',
    description: 'Learn to wire and program the L298N dual H-bridge motor driver to control DC motor direction and speed with PWM.',
    topics: ['Wiring diagram', 'Direction control', 'PWM speed control', 'Robot car code'],
    relatedProducts: ['l298n-motor-driver', 'dc-motor-wheel', 'arduino-uno-r3']
  }
];

const TUTORIAL_CATEGORIES = ['All', 'Microcontrollers', 'Sensors', 'Robotics', 'IoT', 'Displays', 'Modules', 'Skills'];

function getTutorialsByCategory(category) {
  if (category === 'All') return TUTORIALS;
  return TUTORIALS.filter(t => t.category === category);
}

function getTutorialsByDifficulty(difficulty) {
  return TUTORIALS.filter(t => t.difficulty === difficulty);
}
