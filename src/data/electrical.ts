import { visibility } from "@/data/visibility";

export type ElectricalProject = {
  id: string;
  name: string;
  shortTitle: string;
  summary: string;
  image: string;
  imageAlt: string;
  imageCaption: string;
  model: string | null;
  description: string;
  details: string;
  status: string;
  technologies: readonly string[];
  choices: readonly { title: string; body: string }[];
  skills: string;
  testing: string;
  demoVideoId?: string;
  gallery?: readonly { image: string; caption: string }[];
};

const pcbProjects = [
  {
    id: "pocket-rhythm",
    name: "Chiikawa Drum/Band Kit",
    shortTitle: "Chiikawa Drum/Band Kit",
    demoVideoId: "AWa8mhPWLdY",
    summary: "A custom ESP32 instrument combining drum sequencing, polyphonic chords, and sustained melody.",
    image: "/images/electrical/pocket-rhythm-l6.png",
    imageAlt: "KiCad render of the Chiikawa Drum/Band Kit L6 two-layer carrier PCB, showing twelve switches, isolation diodes, and module sockets",
    imageCaption: "L6 carrier PCB / KiCad render from the 30-pin ESP32 design. Plug-in modules and some component models are not shown.",
    gallery: [{ image: "/images/electrical/pocket-rhythm-l6-assembly.png", caption: "L6 assembly drawing: module sockets, twelve keys, diode isolation, and two analog-control footprints." }],
    model: null,
    description: "I developed the Chiikawa Drum/Band Kit as a standalone musical instrument built around a custom two-layer carrier PCB and a classic 30-pin ESP32-WROOM development board. It combines synthesized drums, piano-style chord accompaniment, and sustained guitar-style melody input without a computer.",
    details: "The 100 x 100 mm carrier connects a 12-button diode-isolated matrix, two analog knobs, a 128 x 160 SPI display, and a MAX98357A I2S amplifier. The current v13 firmware implements sequencing, mixing, tone controls, animated performance views, and saved settings.",
    status: "Working prototype / characterization ongoing",
    technologies: ["KiCad", "ESP32-WROOM", "Embedded C++", "FreeRTOS", "I2S", "SPI", "ADC", "Two-Layer PCB"],
    choices: [
      { title: "A carrier designed for assembly and revision", body: "The two-layer, 100 x 100 mm PCB integrates a purchased 30-pin ESP32 board, display, and amplifier through sockets. I coordinated schematic capture, GPIO allocation, supply selection, decoupling, and mechanical interfaces around hand assembly and replaceable modules. The custom design is the carrier and its integration, not the ESP32 radio module or amplifier IC." },
      { title: "Twelve keys without false matrix paths", body: "Eight musical keys and four navigation buttons share a 3 x 4 matrix. Twelve isolation diodes and external column pull-ups support simultaneous presses while limiting GPIO use. Firmware scans open-drain rows and accepts a state change after 20 ms of stability. Two ADC1 potentiometer inputs use smoothing and pickup behavior to avoid abrupt parameter jumps." },
      { title: "Separate audio from the interface", body: "A dedicated FreeRTOS task on core 0 owns synthesis and writes 32 kHz PCM audio through I2S. Musical commands arrive through a queue; control and display code read protected state snapshots. This separates audio generation from button handling, display animation, and storage coordination. A 128-frame block represents 4 ms of audio, not a measured end-to-end response time." },
      { title: "Rhythm, harmony, and held notes", body: "Eight synthesized drum voices use tonal and noise components with envelopes. Drum tracks have independent lengths from 1 to 32 steps, with eight groove presets and a 40-240 BPM tempo range. Three- and four-note chords use a bounded inversion search to reduce movement between successive chords. Independently gated melody voices sustain while held and decay on release." },
      { title: "Mixing and persistent state", body: "Independent instrument levels and tone controls feed a master mix, with bit-depth and sample-hold effects plus a peak-envelope limiter. Versioned, checksum-checked records store song and mixer settings in ESP32 preferences, including migration from the earlier record layout. Compile-time checks cover musical mappings, note envelopes, mixer bounds, and saved-record sizes." },
      { title: "Debugging sound as a complete system", body: "Development connected software synthesis, display orientation, control behavior, amplifier output, and the physical speaker. Low-note balance, overlapping voices, clipping, and speaker limitations require different checks even when they sound similar. The interface uses fan-themed visual material; my engineering work is the circuitry, firmware, and interaction design." }
    ],
    skills: "Applied schematic capture, two-layer PCB layout, GPIO planning, diode-matrix input design, ADC control conditioning, I2S audio, SPI display integration, FreeRTOS task coordination, synthesis, versioned storage, and prototype debugging. Learned to keep PCB and firmware revisions paired, separate timing calculations from measurements, and distinguish digital-audio behavior from amplifier, supply, and speaker limitations.",
    testing: "Working controls, display output, and audible playback were reported during prototype development. The v13 build record passes compilation and embedded compile-time checks. The November 12 L6 file audit records zero configured ERC/DRC violations, zero unconnected items, 154 matched pad instances, and 4,096 combinations in an ideal matrix model. These are distinct forms of evidence, not 4,096 physical button tests. Measured input-to-audio latency, timing jitter, output power, distortion, and extended-run reliability remain to be characterized."
  },
  {
    id: "pcb-business-card",
    name: "NFC PCB Business Card",
    shortTitle: "NFC PCB Business Card",
    summary: "A passive NFC contact card with a printed hexagonal antenna and custom copper artwork.",
    imageAlt: "Front of David Liu's NFC PCB business card with wave artwork and contact details",
    imageCaption: "NFC PCB business card / Front",
    image: "/images/electrical/business-card.png",
    model: "/models/business-card.glb",
    description: "I designed and tested a functional PCB business card that combines NFC circuitry with a personalized copper-and-silkscreen design. It is both a contact-sharing device and a compact example of my electrical engineering work.",
    details: "The board combines an NT3H2111 NFC IC, a printed antenna, an LED circuit, and wave-inspired artwork.",
    status: "Designed & tested",
    technologies: ["KiCad", "NFC", "Antenna Layout", "PCB Design", "Circuit Testing", "Design for Manufacture"],
    choices: [
      { title: "NFC architecture", body: "The NT3H2111 provides a passive NFC interface, allowing a nearby reader to interact with the card without a battery-powered microcontroller. Its small package keeps the electronics compact while leaving room for the antenna and visual design." },
      { title: "Hexagonal antenna & resonance", body: "The hexagonal antenna is printed into the PCB rather than added as a separate module. Its six-sided turns integrate the coil into the card footprint; loop area, trace width, and turn spacing influence coupling, resistance, and inductance. The schematic uses 13.56 MHz and the IC's 50 pF input capacitance as the starting point for an approximately 2.78 uH inductance target. This is a first-order calculation, not a measured resonance: parasitic capacitance and nearby copper affect the finished antenna." },
      { title: "Indicator circuit", body: "The board includes an LED, a 220-ohm resistor, and a 220 nF capacitor alongside the NFC IC. The design balances a visible indicator with the energy available to a compact NFC circuit; load, voltage behavior, and coupling are connected considerations." },
      { title: "Electrical layout meets visual design", body: "Wave artwork and contact information share the board with its antenna and components. Copper, solder mask, and silkscreen have different manufacturing constraints, so the artwork must coexist with clearances, pads, routing, and readable text." },
      { title: "Fabrication & assembly", body: "The small NFC package makes footprint accuracy, pad access, and placement especially important. Board outline, mounting detail, layer alignment, and fabrication outputs connect the visual concept to a physical PCB that can be assembled and inspected." }
    ],
    skills: "Applied NFC circuit design, first-order resonance calculations, PCB antenna layout, fine-pitch placement, and fabrication-aware artwork. Strengthened the connection between electromagnetic behavior, manufacturability, visual communication, and hands-on circuit debugging.",
    testing: "I tested the circuit during development using hands-on functional checks. Specific read-distance, RF tuning, and compatibility measurements are not published here."
  }
] as const satisfies readonly ElectricalProject[];

const mPulse = {
  id: "m-pulse",
  demoVideoId: "55zEvNPtlSM",
  name: "M-Pulse | Bluetooth Audio-Reactive Speaker",
  shortTitle: "M-Pulse Speaker",
  summary: "Bluetooth audio and a responsive, 16-band LED spectrum visualizer on one ESP32.",
  imageAlt: "M-Pulse speaker enclosure CAD assembly with mesh surfaces and internal components",
  imageCaption: "M-Pulse speaker enclosure / CAD assembly",
  image: "/images/electrical/m-pulse.png",
  model: null,
  description: "I designed and developed an ESP32-based Bluetooth speaker with a real-time, music-reactive LED spectrum visualizer, inspired by the M-Pulse aesthetic from Valorant. Audio streams wirelessly from a smartphone to a MAX98357A I2S Class-D amplifier while the digital audio stream drives an 8 x 32 RGB LED matrix.",
  details: "The 256-pixel display visualizes 16 logarithmically spaced frequency bands covering approximately 65 Hz to 5 kHz. An EC11 rotary encoder provides adjustable color control. The image shows the speaker enclosure CAD assembly.",
  status: "Developed prototype / hardware debugging",
  technologies: ["ESP32", "Embedded C++", "Bluetooth A2DP", "I2S", "FFT", "WS2812B LEDs", "Digital Signal Processing"],
  choices: [
    { title: "One audio stream, sound and light", body: "Bluetooth A2DP supplies decoded PCM audio from a smartphone. I integrated I2S speaker playback with concurrent FFT analysis of that digital stream, connecting wireless audio, sound output, and real-time visualization in one embedded system." },
    { title: "16 logarithmic frequency bands", body: "FFT-based signal processing converts the decoded audio into 16 logarithmically spaced bands over approximately 65 Hz to 5 kHz. Logarithmic spacing gives the lower frequencies more resolution than equal-width bands, making bass, midrange, and higher-frequency content distinguishable on a compact display." },
    { title: "Responsive, symmetric animations", body: "I developed frequency-dependent gain compensation, automatic gain control, noise gating, peak smoothing, and temporal smoothing in embedded C++. These stages balance the bands, adapt the display to changing audio levels, suppress low-level noise, and control abrupt visual changes while preserving responsiveness. Symmetric LED animations translate the processed spectrum onto the 8 x 32 matrix." },
    { title: "Color control and logic interfacing", body: "An EC11 rotary encoder adjusts the visualization colors. An SN74AHCT125N logic-level shifter interfaces the ESP32's 3.3 V GPIO with the 5 V WS2812B matrix, addressing the voltage-domain difference between the controller and display." },
    { title: "Shared power, audio quality, and startup", body: "Power distribution and supply decoupling are part of the circuit prototype. Operating the amplifier, controller, and LED matrix from a shared external USB-C supply introduced amplifier-distortion and power-on-reliability questions, which I investigated through hardware debugging." }
  ],
  skills: "Applied Bluetooth audio integration, embedded C++, I2S digital audio interfacing, FFT-based signal processing, adaptive visualization algorithms, rotary-encoder inputs, logic-level shifting, circuit prototyping, and supply decoupling. The project strengthened my experience debugging interactions between audio quality, LED behavior, and shared power distribution.",
  testing: "Integrated wireless audio streaming, speaker playback, and concurrent real-time LED visualization. Investigated amplifier distortion and power-on reliability under a shared external USB-C supply. These investigations are part of the development work; quantitative audio-quality measurements and a confirmed resolution of the power issues are not reported here."
} as const satisfies ElectricalProject;

export const electricalProjects = [
  pcbProjects[1],
  ...(visibility.pocketRhythm ? [pcbProjects[0]] : []),
  mPulse,
] as const;
