/* ============================================================
   ElectroBasics — Product Catalog
   ============================================================ */

const PRODUCTS = [

  /* ── MICROCONTROLLERS ─────────────────────────────────── */
  {
    id: 'arduino-uno-r3',
    name: 'Arduino Uno R3',
    category: 'microcontrollers',
    price: 12.99,
    originalPrice: 16.99,
    rating: 4.8,
    reviews: 1247,
    badge: 'Best Seller',
    description: 'The ultimate beginner microcontroller. The Arduino Uno R3 is based on the ATmega328P and is compatible with thousands of libraries, shields, and tutorials. Perfect for your first project.',
    features: [
      'ATmega328P microcontroller @ 16 MHz',
      '14 digital I/O pins (6 with PWM output)',
      '6 analog input pins (10-bit ADC)',
      '32KB Flash, 2KB SRAM, 1KB EEPROM',
      'USB-B connector for programming & power',
      'Compatible with Arduino IDE & PlatformIO',
      'Operating voltage: 5V'
    ],
    inStock: true,
    tags: ['arduino', 'microcontroller', 'beginner', 'popular', 'atmel']
  },
  {
    id: 'arduino-nano',
    name: 'Arduino Nano',
    category: 'microcontrollers',
    price: 9.99,
    originalPrice: 12.99,
    rating: 4.7,
    reviews: 893,
    badge: 'Popular',
    description: 'The compact version of Arduino Uno. Same power in a tiny breadboard-friendly form factor. Great for space-constrained projects.',
    features: [
      'ATmega328P microcontroller @ 16 MHz',
      '22 digital I/O pins (6 PWM)',
      '8 analog input pins',
      'Mini-USB connector',
      'Breadboard-compatible (30 pins)',
      'Operating voltage: 5V'
    ],
    inStock: true,
    tags: ['arduino', 'microcontroller', 'compact', 'beginner']
  },
  {
    id: 'esp32-dev-board',
    name: 'ESP32 Dev Board',
    category: 'microcontrollers',
    price: 8.49,
    originalPrice: 11.99,
    rating: 4.9,
    reviews: 2134,
    badge: 'Top Rated',
    description: 'The ESP32 is a powerful dual-core microcontroller with built-in Wi-Fi and Bluetooth. Perfect for IoT projects, home automation, and wireless communication.',
    features: [
      'Dual-core Xtensa LX6 @ 240 MHz',
      'Built-in Wi-Fi 802.11 b/g/n',
      'Bluetooth 4.2 + BLE',
      '34 GPIO pins',
      '12-bit ADC, 2× DAC',
      '4MB Flash memory',
      'Deep sleep mode for battery projects'
    ],
    inStock: true,
    tags: ['esp32', 'wifi', 'bluetooth', 'iot', 'microcontroller']
  },
  {
    id: 'esp8266-nodemcu',
    name: 'ESP8266 NodeMCU',
    category: 'microcontrollers',
    price: 5.99,
    originalPrice: 8.49,
    rating: 4.6,
    reviews: 1581,
    badge: 'Great Value',
    description: 'Budget-friendly Wi-Fi microcontroller. The ESP8266 NodeMCU is ideal for simple IoT projects and Wi-Fi-connected sensors. Programmable via Arduino IDE.',
    features: [
      'ESP8266 @ 80/160 MHz',
      'Built-in Wi-Fi 802.11 b/g/n',
      '4MB Flash memory',
      '11 digital I/O pins',
      '1 analog input pin',
      'Micro-USB connector',
      'Lua & Arduino IDE support'
    ],
    inStock: true,
    tags: ['esp8266', 'wifi', 'iot', 'microcontroller', 'budget']
  },
  {
    id: 'raspberry-pi-pico',
    name: 'Raspberry Pi Pico',
    category: 'microcontrollers',
    price: 4.99,
    originalPrice: 6.99,
    rating: 4.8,
    reviews: 987,
    badge: 'New',
    description: 'The Raspberry Pi Pico is a low-cost, high-performance microcontroller based on the RP2040 chip. Supports MicroPython and C/C++.',
    features: [
      'RP2040 dual-core Cortex-M0+ @ 133 MHz',
      '264KB SRAM, 2MB Flash',
      '26 multi-function GPIO pins',
      '2× SPI, 2× I2C, 2× UART',
      '3× 12-bit ADC',
      'MicroPython & C/C++ support',
      'Micro-USB connector'
    ],
    inStock: true,
    tags: ['rp2040', 'pico', 'micropython', 'microcontroller']
  },

  /* ── SENSORS ──────────────────────────────────────────── */
  {
    id: 'dht11',
    name: 'DHT11 Temperature & Humidity Sensor',
    category: 'sensors',
    price: 2.49,
    originalPrice: 3.99,
    rating: 4.4,
    reviews: 2341,
    badge: 'Best Seller',
    description: 'Entry-level temperature and humidity sensor. The DHT11 is easy to use and compatible with Arduino and Raspberry Pi. Great for weather stations and climate monitoring.',
    features: [
      'Temperature range: 0–50°C (±2°C)',
      'Humidity range: 20–80% RH (±5%)',
      'Single-wire digital interface',
      'Sampling rate: 1Hz',
      'Supply voltage: 3.3V–5V',
      '3-pin module with pull-up resistor'
    ],
    inStock: true,
    tags: ['temperature', 'humidity', 'sensor', 'beginner', 'dht']
  },
  {
    id: 'dht22',
    name: 'DHT22 Temperature & Humidity Sensor',
    category: 'sensors',
    price: 4.99,
    originalPrice: 6.99,
    rating: 4.7,
    reviews: 1456,
    badge: 'Upgraded',
    description: 'More accurate version of the DHT11 with wider measurement range. Ideal for projects requiring precise climate data.',
    features: [
      'Temperature range: -40–80°C (±0.5°C)',
      'Humidity range: 0–100% RH (±2–5%)',
      'Single-wire digital interface',
      'Sampling rate: 0.5Hz',
      'Supply voltage: 3.3V–5V'
    ],
    inStock: true,
    tags: ['temperature', 'humidity', 'sensor', 'accurate', 'dht']
  },
  {
    id: 'hc-sr04',
    name: 'HC-SR04 Ultrasonic Distance Sensor',
    category: 'sensors',
    price: 1.99,
    originalPrice: 3.49,
    rating: 4.6,
    reviews: 3102,
    badge: 'Popular',
    description: 'Measure distances from 2cm to 400cm using ultrasonic waves. Essential for obstacle avoidance in robots and proximity detection projects.',
    features: [
      'Measurement range: 2cm – 400cm',
      'Accuracy: ±3mm',
      'Trigger pulse: 10µs TTL',
      'Operating frequency: 40 kHz',
      'Supply voltage: 5V',
      '4-pin interface (VCC, Trig, Echo, GND)'
    ],
    inStock: true,
    tags: ['ultrasonic', 'distance', 'sensor', 'robotics', 'beginner']
  },
  {
    id: 'pir-sensor',
    name: 'PIR Motion Sensor Module',
    category: 'sensors',
    price: 2.99,
    originalPrice: 4.49,
    rating: 4.5,
    reviews: 1789,
    badge: null,
    description: 'Passive Infrared (PIR) sensor detects human motion within a range of up to 7 meters. Perfect for security systems, automated lighting, and presence detection.',
    features: [
      'Detection range: up to 7m',
      'Detection angle: 120°',
      'Adjustable sensitivity and delay',
      'Output: digital HIGH/LOW',
      'Supply voltage: 5V–20V',
      'Built-in Fresnel lens'
    ],
    inStock: true,
    tags: ['pir', 'motion', 'infrared', 'sensor', 'security']
  },
  {
    id: 'mq2-gas-sensor',
    name: 'MQ-2 Gas Sensor Module',
    category: 'sensors',
    price: 3.49,
    originalPrice: 4.99,
    rating: 4.3,
    reviews: 876,
    badge: null,
    description: 'Detects combustible gases including LPG, methane, propane, hydrogen, and smoke. Great for fire alarms and gas leak detectors.',
    features: [
      'Detects: LPG, methane, propane, smoke',
      'Detection range: 200–10000 ppm',
      'Both analog and digital output',
      'Adjustable threshold via potentiometer',
      'Supply voltage: 5V',
      'Fast response time'
    ],
    inStock: true,
    tags: ['gas', 'smoke', 'sensor', 'safety', 'mq2']
  },
  {
    id: 'ldr-module',
    name: 'LDR Light Sensor Module',
    category: 'sensors',
    price: 1.49,
    originalPrice: 2.49,
    rating: 4.4,
    reviews: 1234,
    badge: 'Budget Pick',
    description: 'Light-Dependent Resistor module for detecting ambient light levels. Use it for auto-dimming lights, day/night detection, and solar tracking.',
    features: [
      'Analog + digital output',
      'Adjustable threshold (potentiometer)',
      'Sensitivity range: bright to dark',
      'Supply voltage: 3.3V–5V',
      'Compact module with mounting hole',
      'LED power indicator'
    ],
    inStock: true,
    tags: ['light', 'ldr', 'sensor', 'beginner', 'analog']
  },
  {
    id: 'soil-moisture-sensor',
    name: 'Soil Moisture Sensor Module',
    category: 'sensors',
    price: 2.29,
    originalPrice: 3.49,
    rating: 4.2,
    reviews: 654,
    badge: null,
    description: 'Measure soil moisture levels for plant watering systems and agriculture projects. Includes both analog and digital output.',
    features: [
      'Analog + digital output',
      'Adjustable threshold',
      'Nickel-plated corrosion resistant probes',
      'Supply voltage: 3.3V–5V',
      'Compact control board',
      'LED status indicator'
    ],
    inStock: true,
    tags: ['soil', 'moisture', 'sensor', 'agriculture', 'plants']
  },

  /* ── MODULES ──────────────────────────────────────────── */
  {
    id: 'relay-1ch',
    name: 'Relay Module 1-Channel 5V',
    category: 'modules',
    price: 2.49,
    originalPrice: 3.99,
    rating: 4.5,
    reviews: 1567,
    badge: null,
    description: 'Control high-voltage appliances (up to 250V AC / 10A) with your microcontroller. Optocoupler isolated for safety.',
    features: [
      'Relay rating: 250V AC / 10A, 30V DC / 10A',
      'Control voltage: 5V',
      'Optocoupler isolation',
      'Active LOW trigger',
      'Status LED indicator',
      'Screw terminal for AC connection'
    ],
    inStock: true,
    tags: ['relay', 'module', 'high voltage', 'control', 'automation']
  },
  {
    id: 'relay-4ch',
    name: 'Relay Module 4-Channel 5V',
    category: 'modules',
    price: 5.99,
    originalPrice: 8.49,
    rating: 4.6,
    reviews: 987,
    badge: 'Popular',
    description: 'Control 4 independent high-voltage circuits. Perfect for home automation, smart switches, and multi-device control systems.',
    features: [
      '4 independent relay channels',
      'Relay rating: 250V AC / 10A',
      'Control voltage: 5V',
      'Optocoupler isolation per channel',
      'Active LOW trigger (selectable)',
      'Individual status LEDs'
    ],
    inStock: true,
    tags: ['relay', 'module', 'home automation', 'control', '4-channel']
  },
  {
    id: 'l298n-motor-driver',
    name: 'L298N Motor Driver Module',
    category: 'modules',
    price: 3.99,
    originalPrice: 5.99,
    rating: 4.6,
    reviews: 2134,
    badge: 'Best Seller',
    description: 'Dual H-Bridge motor driver to control 2 DC motors or 1 stepper motor. Essential for robot cars and motor control projects.',
    features: [
      'Controls 2 DC motors or 1 stepper',
      'Max current: 2A per channel',
      'Input voltage: 5V–35V',
      'Logic voltage: 5V',
      'PWM speed control',
      'Built-in 5V regulator (for Arduino power)',
      'Enable pins for speed control'
    ],
    inStock: true,
    tags: ['motor driver', 'l298n', 'dc motor', 'stepper', 'robotics']
  },
  {
    id: 'oled-display',
    name: 'OLED Display 0.96" I2C (128×64)',
    category: 'modules',
    price: 4.99,
    originalPrice: 7.49,
    rating: 4.8,
    reviews: 1876,
    badge: 'Top Rated',
    description: 'Crisp, high-contrast OLED display for showing sensor readings, menus, and graphics. Uses only 2 wires (I2C) to connect.',
    features: [
      'Resolution: 128×64 pixels',
      'Interface: I2C (SDA + SCL)',
      'Driver chip: SSD1306',
      'Supply voltage: 3.3V–5V',
      'Self-illuminating (no backlight needed)',
      'Compatible with Adafruit SSD1306 library',
      'Viewing angle: >160°'
    ],
    inStock: true,
    tags: ['oled', 'display', 'i2c', 'screen', 'ssd1306']
  },
  {
    id: '7seg-display',
    name: '4-Digit 7-Segment Display (TM1637)',
    category: 'modules',
    price: 2.99,
    originalPrice: 4.49,
    rating: 4.5,
    reviews: 743,
    badge: null,
    description: 'Show numbers and letters on a bright LED 7-segment display. Uses TM1637 driver — only 2 wires needed. Great for clocks and counters.',
    features: [
      '4-digit 7-segment LED display',
      'Driver: TM1637',
      'Interface: 2-wire (CLK + DIO)',
      'Supply voltage: 3.3V–5V',
      'Adjustable brightness (8 levels)',
      'Includes colon for clock display',
      'Red LED color'
    ],
    inStock: true,
    tags: ['7-segment', 'display', 'tm1637', 'clock', 'counter']
  },
  {
    id: 'buzzer-module',
    name: 'Active Buzzer Module',
    category: 'modules',
    price: 1.29,
    originalPrice: 1.99,
    rating: 4.3,
    reviews: 892,
    badge: null,
    description: 'Add audio alerts and beep sounds to your projects. Active buzzer requires no tone library — just set the pin HIGH to sound it.',
    features: [
      'Active buzzer (no external oscillator needed)',
      'Operating voltage: 3.3V–5V',
      'Sound level: ~85dB',
      'Frequency: ~2.3 kHz',
      '3-pin module (VCC, I/O, GND)',
      'Compact module with S/- markings'
    ],
    inStock: true,
    tags: ['buzzer', 'audio', 'alert', 'sound', 'beginner']
  },

  /* ── ROBOTICS ─────────────────────────────────────────── */
  {
    id: 'sg90-servo',
    name: 'SG90 Micro Servo Motor',
    category: 'robotics',
    price: 2.99,
    originalPrice: 4.49,
    rating: 4.5,
    reviews: 2567,
    badge: 'Best Seller',
    description: 'Lightweight micro servo motor with 180° rotation range. Essential for robot arms, pan-tilt camera mounts, and any project requiring precise angular control.',
    features: [
      'Rotation: 0° to 180°',
      'Torque: 1.8 kg·cm @ 4.8V',
      'Speed: 0.1 sec/60° @ 4.8V',
      'Control: PWM signal',
      'Supply voltage: 4.8V–6V',
      'Weight: 9g',
      'Includes 3 horns and mounting screws'
    ],
    inStock: true,
    tags: ['servo', 'motor', 'robotics', 'sg90', 'actuator']
  },
  {
    id: 'dc-motor-wheel',
    name: 'DC Motor + Wheel Set (2 pcs)',
    category: 'robotics',
    price: 5.49,
    originalPrice: 7.99,
    rating: 4.4,
    reviews: 1123,
    badge: null,
    description: 'Pair of TT DC gear motors with matching wheels. The standard choice for DIY robot cars. Works great with L298N motor driver.',
    features: [
      '2× TT DC gearbox motors',
      '2× matching rubber wheels',
      'Gear ratio: 1:48',
      'Operating voltage: 3V–6V',
      'Speed: ~100 RPM @ 5V',
      'Torque: ~800 g·cm',
      'Shaft: 3mm D-shape'
    ],
    inStock: true,
    tags: ['dc motor', 'wheel', 'robotics', 'robot car', 'tt motor']
  },
  {
    id: 'robot-car-chassis',
    name: 'Robot Car Chassis Kit',
    category: 'robotics',
    price: 12.99,
    originalPrice: 17.99,
    badge: 'Kit',
    rating: 4.7,
    reviews: 876,
    description: 'Complete 2WD acrylic robot car chassis with motors, wheels, castor wheel, and mounting hardware. Add your own microcontroller and motor driver to complete your robot.',
    features: [
      'Acrylic platform (2 layers)',
      '2× TT DC gear motors',
      '2× rubber wheels + castor wheel',
      'Battery holder included',
      'Pre-drilled mounting holes',
      'Includes all screws and standoffs',
      'Dimensions: 26×17×8 cm'
    ],
    inStock: true,
    tags: ['chassis', 'robot car', 'kit', '2wd', 'robotics']
  },

  /* ── TOOLS ────────────────────────────────────────────── */
  {
    id: 'soldering-iron-kit',
    name: 'Soldering Iron Kit 60W',
    category: 'tools',
    price: 18.99,
    originalPrice: 24.99,
    rating: 4.6,
    reviews: 1432,
    badge: 'Must Have',
    description: 'Complete beginner soldering kit with adjustable temperature iron, solder, stand, and accessories. Everything you need to start soldering safely.',
    features: [
      '60W adjustable temperature iron (200–450°C)',
      'Digital temperature display',
      'Includes solder (60/40, 0.8mm)',
      'Metal stand with cleaning sponge',
      'Desoldering pump',
      '5 interchangeable tips',
      'Safety auto-shutoff after 10min idle'
    ],
    inStock: true,
    tags: ['soldering', 'tool', 'beginner', 'kit', 'iron']
  },
  {
    id: 'multimeter',
    name: 'Digital Multimeter',
    category: 'tools',
    price: 14.99,
    originalPrice: 19.99,
    rating: 4.5,
    reviews: 987,
    badge: 'Essential',
    description: 'Auto-ranging digital multimeter for measuring voltage, current, resistance, continuity, and diodes. An essential tool for every electronics workbench.',
    features: [
      'Measures: DC/AC voltage, DC current, resistance',
      'Continuity beeper',
      'Diode test mode',
      'Auto-ranging with manual override',
      'Max DC voltage: 600V',
      'Max current: 10A',
      'Backlit LCD display'
    ],
    inStock: true,
    tags: ['multimeter', 'tool', 'voltage', 'measurement', 'essential']
  },
  {
    id: 'wire-stripper',
    name: 'Wire Stripper & Cutter',
    category: 'tools',
    price: 7.99,
    originalPrice: 10.99,
    rating: 4.4,
    reviews: 543,
    badge: null,
    description: 'Professional wire stripper for stripping, cutting, and crimping wires from 10–24 AWG. Comfortable non-slip grip for precise work.',
    features: [
      'Strips wire gauge: 10–24 AWG',
      'Built-in wire cutter',
      'Crimping function',
      'Non-slip cushion grip',
      'Spring-loaded for easy use',
      'Hardened steel blades',
      'Length: 180mm'
    ],
    inStock: true,
    tags: ['wire stripper', 'tool', 'cutter', 'crimp', 'workshop']
  },
  {
    id: 'screwdriver-set',
    name: 'Precision Screwdriver Set (32-in-1)',
    category: 'tools',
    price: 11.99,
    originalPrice: 15.99,
    rating: 4.7,
    reviews: 1234,
    badge: 'Great Value',
    description: '32-piece precision screwdriver set for electronics repair and assembly. Includes Phillips, flathead, Torx, hex, and more.',
    features: [
      '32 interchangeable bits',
      'Magnetic extension bit holder',
      'Non-slip handle with spin top',
      'Includes: PH0, PH1, PH2, SL2, SL3, T5–T20, H1.5–H4',
      'Portable carry case included',
      'Chrome vanadium steel bits',
      'Anti-static design'
    ],
    inStock: true,
    tags: ['screwdriver', 'tool', 'precision', 'set', 'repair']
  },

  /* ── STARTER KITS ─────────────────────────────────────── */
  {
    id: 'arduino-starter-kit',
    name: 'Arduino Starter Kit',
    category: 'starter-kits',
    price: 34.99,
    originalPrice: 49.99,
    rating: 4.9,
    reviews: 3456,
    badge: 'Best Seller',
    description: 'The ultimate beginner kit — everything you need to learn Arduino. Includes an Arduino Uno, breadboard, LEDs, resistors, sensors, and a project guide with 15+ experiments.',
    features: [
      'Arduino Uno R3',
      '830-point breadboard',
      '65× jumper wires',
      'LEDs (red, green, blue, yellow)',
      'Resistors, capacitors, transistors',
      'DHT11 sensor, HC-SR04, LDR',
      'LCD 16×2 display',
      'Servo motor, buzzer, push buttons',
      '15+ project tutorials included'
    ],
    inStock: true,
    tags: ['arduino', 'kit', 'beginner', 'starter', 'complete']
  },
  {
    id: 'sensor-pack',
    name: '37-in-1 Sensor Pack',
    category: 'starter-kits',
    price: 22.99,
    originalPrice: 34.99,
    rating: 4.6,
    reviews: 1876,
    badge: 'Great Value',
    description: '37 different sensor and module boards in one kit. Covers temperature, humidity, motion, distance, light, gas, sound, and more. Compatible with Arduino and Raspberry Pi.',
    features: [
      '37 unique sensor & module boards',
      'Includes DHT11, PIR, HC-SR04, LDR',
      'Sound sensor, joystick, hall sensor',
      'IR transmitter & receiver',
      'Rain sensor, flame sensor',
      'Breadboard-compatible pins',
      'Storage box included'
    ],
    inStock: true,
    tags: ['sensor', 'kit', 'pack', '37-in-1', 'beginner']
  },
  {
    id: 'iot-starter-kit',
    name: 'IoT Starter Kit (ESP32)',
    category: 'starter-kits',
    price: 29.99,
    originalPrice: 44.99,
    rating: 4.8,
    reviews: 987,
    badge: 'New',
    description: 'Build your first IoT project with this ESP32-based kit. Includes Wi-Fi-enabled board, OLED display, temperature sensor, and relay module with step-by-step cloud connectivity guide.',
    features: [
      'ESP32 Dev Board',
      'OLED Display 0.96"',
      'DHT22 sensor',
      'Relay module (1-channel)',
      'MQ-2 gas sensor',
      'Breadboard + jumper wires',
      'MQTT & Firebase tutorials included'
    ],
    inStock: true,
    tags: ['iot', 'esp32', 'wifi', 'kit', 'smart home']
  },
  {
    id: 'robotics-starter-kit',
    name: 'Robotics Starter Kit',
    category: 'starter-kits',
    price: 39.99,
    originalPrice: 59.99,
    rating: 4.8,
    reviews: 1234,
    badge: 'Popular',
    description: 'Build a fully functional robot car from scratch! This kit includes the chassis, motors, motor driver, ultrasonic sensor, servo, and Arduino Uno with step-by-step instructions.',
    features: [
      'Arduino Uno R3',
      '2WD robot car chassis',
      'L298N motor driver',
      'HC-SR04 ultrasonic sensor',
      'SG90 servo motor',
      'IR remote + receiver',
      'Breadboard + wiring',
      'Obstacle avoidance & remote control code'
    ],
    inStock: true,
    tags: ['robotics', 'robot car', 'kit', 'arduino', 'beginner']
  },
  {
    id: 'led-display-kit',
    name: 'LED & Display Kit',
    category: 'starter-kits',
    price: 16.99,
    originalPrice: 24.99,
    rating: 4.5,
    reviews: 654,
    badge: null,
    description: 'Master LEDs, displays and visual output with this focused kit. Includes various LEDs, LED matrices, 7-segment displays, and an OLED — with tutorial projects.',
    features: [
      'OLED Display 0.96" (I2C)',
      '4-digit 7-segment display',
      '8×8 LED matrix (MAX7219)',
      '50× assorted LEDs',
      'RGB LED strip (30cm)',
      'Resistor kit',
      '5 display projects included'
    ],
    inStock: true,
    tags: ['led', 'display', 'kit', 'oled', 'beginner', 'visual']
  }
];

/* ──────────────────────────────────────────────────────────
   Helpers
   ────────────────────────────────────────────────────────── */

function getProductById(id) {
  return PRODUCTS.find(p => p.id === id) || null;
}

function getProductsByCategory(category) {
  return PRODUCTS.filter(p => p.category === category);
}

function searchProducts(query) {
  const q = query.toLowerCase();
  return PRODUCTS.filter(p =>
    p.name.toLowerCase().includes(q) ||
    p.description.toLowerCase().includes(q) ||
    p.tags.some(t => t.includes(q)) ||
    p.category.includes(q)
  );
}

function getFeaturedProducts(limit = 8) {
  return PRODUCTS.filter(p => p.badge).slice(0, limit);
}
