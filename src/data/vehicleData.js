// Vehicle and feature data for REN Automobiles

export const vehicles = [
  {
    id: 1,
    name: "REN Pulse",
    tagline: "Pure Electric Performance",
    image: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=1200&auto=format&fit=crop",
    video: "https://www.w3schools.com/html/mov_bbb.mp4",
    specs: {
      range: "520 km",
      acceleration: "3.2s 0-100",
      topSpeed: "260 km/h",
      battery: "100 kWh",
      charging: "20 min to 80%",
      power: "450 kW",
    },
    price: "Starting at $69,900",
    colors: ["#1a1a2e", "#f5f5f5", "#1e3a5f", "#8b0000"],
  },
  {
    id: 2,
    name: "REN Horizon",
    tagline: "Luxury Meets Innovation",
    image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1200&auto=format&fit=crop",
    video: "https://www.w3schools.com/html/mov_bbb.mp4",
    specs: {
      range: "680 km",
      acceleration: "2.9s 0-100",
      topSpeed: "280 km/h",
      battery: "120 kWh",
      charging: "18 min to 80%",
      power: "560 kW",
    },
    price: "Starting at $89,900",
    colors: ["#0d0d0d", "#e8e8e8", "#2c5f2d", "#4a0e4e"],
  },
  {
    id: 3,
    name: "REN Apex",
    tagline: "Redefining Speed",
    image: "https://images.unsplash.com/photo-1502877338535-766e1452684a?w=1200&auto=format&fit=crop",
    video: "https://www.w3schools.com/html/mov_bbb.mp4",
    specs: {
      range: "450 km",
      acceleration: "2.1s 0-100",
      topSpeed: "320 km/h",
      battery: "90 kWh",
      charging: "15 min to 80%",
      power: "750 kW",
    },
    price: "Starting at $129,900",
    colors: ["#ff4500", "#ffffff", "#000000", "#ffd700"],
  },
];

export const features = [
  {
    id: 1,
    title: "Autopilot Pro",
    description: "Advanced driver assistance with full self-driving capability on highways and urban roads.",
    icon: "autopilot",
    image: "https://images.unsplash.com/photo-1489824904134-891ab64532f1?w=800&auto=format&fit=crop",
  },
  {
    id: 2,
    title: "Infinite Glass Roof",
    description: "Panoramic all-glass roof with electrochromic tinting for the perfect ambiance.",
    icon: "roof",
    image: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=800&auto=format&fit=crop",
  },
  {
    id: 3,
    title: "Hyper Charging",
    description: "Our proprietary charging network delivers up to 350kW for rapid charging anywhere.",
    icon: "charging",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&auto=format&fit=crop",
  },
  {
    id: 4,
    title: "Sustainable Materials",
    description: "Interior crafted from recycled and vegan materials without compromising luxury.",
    icon: "eco",
    image: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=800&auto=format&fit=crop",
  },
];

export const safetyFeatures = [
  {
    title: "Highway & Night Safety",
    description: "Optimized for unlit highways & cattle detection.",
  },
  {
    title: "Traffic Management",
    description: "Stop-and-go traffic management for effortless highway driving.",
  },
  {
    title: "Obstacle Avoidance",
    description: "Real-time obstacle highlighting and avoidance.",
  },
];

export const techSpecs = [
  { label: "Range", value: "680", unit: "km", icon: "range" },
  { label: "Acceleration", value: "2.1", unit: "s", icon: "speed" },
  { label: "Top Speed", value: "320", unit: "km/h", icon: "topspeed" },
  { label: "Charging", value: "15", unit: "min", icon: "charging" },
  { label: "Power", value: "750", unit: "kW", icon: "power" },
  { label: "Efficiency", value: "98", unit: "%", icon: "efficiency" },
];

export const wheelOptions = [
  { id: 1, name: "Aero Sport", image: "https://placehold.co/100x100/1a1a2e/ffffff?text=Aero" },
  { id: 2, name: "Carbon Pro", image: "https://placehold.co/100x100/1a1a2e/ffffff?text=Carbon" },
  { id: 3, name: "Titanium Elite", image: "https://placehold.co/100x100/1a1a2e/ffffff?text=Titan" },
];

export const colorOptions = [
  { id: 1, name: "Midnight Black", hex: "#0d0d0d" },
  { id: 2, name: "Pearl White", hex: "#f5f5f5" },
  { id: 3, name: "Ocean Blue", hex: "#1e3a5f" },
  { id: 4, name: "Racing Red", hex: "#8b0000" },
  { id: 5, name: "Forest Green", hex: "#2c5f2d" },
  { id: 6, name: "Sunset Orange", hex: "#ff4500" },
];
