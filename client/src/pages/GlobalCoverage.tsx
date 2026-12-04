import { useState, useEffect, useRef } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { MapView } from "@/components/Map";
import { MapPin, Globe, Satellite, Radio, ChevronDown, ChevronUp } from "lucide-react";

// ─── Location Data ─────────────────────────────────────────────────────────────
// Region codes: AOR=Atlantic Ocean Region, IOR=Indian Ocean Region,
// POR=Pacific Ocean Region, EUME=Europe/Middle East, NAM=North America, NPAC=North Pacific
type LocationEntry = {
  country: string;
  city: string;
  region: string;
  lat: number;
  lng: number;
  type?: string;
};

const LOCATIONS: LocationEntry[] = [
  // ── AFRICA ──────────────────────────────────────────────────────────────────
  { country: "Algeria", city: "Tamanrasset", region: "AOR", lat: 22.79, lng: 5.52 },
  { country: "Angola", city: "Luanda", region: "AOR", lat: -8.84, lng: 13.23 },
  { country: "Botswana", city: "Lobatse", region: "IOR", lat: -25.22, lng: 25.68 },
  { country: "Burkina Faso", city: "Ouagadougou", region: "AOR", lat: 12.37, lng: -1.53 },
  { country: "Cameroon", city: "Yaounde", region: "AOR", lat: 3.87, lng: 11.52 },
  { country: "Central African Republic", city: "Bangui", region: "AOR", lat: 4.36, lng: 18.55 },
  { country: "Congo", city: "Brazzaville", region: "IOR", lat: -4.27, lng: 15.28 },
  { country: "Djibouti", city: "Djibouti City", region: "IOR", lat: 11.59, lng: 43.15 },
  { country: "Egypt", city: "Cairo", region: "EUME", lat: 30.06, lng: 31.25 },
  { country: "Ethiopia", city: "Addis Ababa", region: "IOR", lat: 9.03, lng: 38.74 },
  { country: "Gabon", city: "Libreville", region: "AOR", lat: 0.39, lng: 9.45 },
  { country: "Gabon", city: "Port Gentil", region: "AOR", lat: -0.72, lng: 8.78 },
  { country: "Ghana", city: "Accra", region: "AOR", lat: 5.56, lng: -0.20 },
  { country: "Ivory Coast", city: "Dimbroko", region: "AOR", lat: 6.65, lng: -4.70 },
  { country: "Kenya", city: "Nairobi", region: "IOR", lat: -1.29, lng: 36.82 },
  { country: "Kenya", city: "Kilimambogo", region: "IOR", lat: -1.08, lng: 37.25 },
  { country: "Libya", city: "Tripoli", region: "EUME", lat: 32.90, lng: 13.18 },
  { country: "Madagascar", city: "Antananarivo", region: "IOR", lat: -18.91, lng: 47.54 },
  { country: "Malawi", city: "Zomba", region: "IOR", lat: -15.38, lng: 35.33 },
  { country: "Mali", city: "Bamako", region: "AOR", lat: 12.65, lng: -8.00 },
  { country: "Mali", city: "Kowa", region: "AOR", lat: 14.53, lng: -3.90 },
  { country: "Mauritania", city: "Nouakchott", region: "AOR", lat: 18.08, lng: -15.97 },
  { country: "Morocco", city: "Rabat", region: "EUME", lat: 34.02, lng: -6.84 },
  { country: "Morocco", city: "Midelt", region: "EUME", lat: 32.68, lng: -4.73 },
  { country: "Namibia", city: "Windhoek", region: "AOR", lat: -22.56, lng: 17.08 },
  { country: "Namibia", city: "Tsumeb", region: "IOR", lat: -19.22, lng: 17.72 },
  { country: "Niger", city: "Niamey", region: "AOR", lat: 13.51, lng: 2.12 },
  { country: "Niger", city: "Torodi", region: "AOR", lat: 13.10, lng: 1.78 },
  { country: "Nigeria", city: "Abuja", region: "AOR", lat: 9.07, lng: 7.40 },
  { country: "Nigeria", city: "Lagos", region: "AOR", lat: 6.52, lng: 3.38 },
  { country: "Senegal", city: "Dakar", region: "AOR", lat: 14.72, lng: -17.47 },
  { country: "Senegal", city: "M'Bour", region: "AOR", lat: 14.37, lng: -16.97 },
  { country: "South Africa", city: "Pretoria", region: "IOR", lat: -25.75, lng: 28.19 },
  { country: "South Africa", city: "Cape Town", region: "AOR", lat: -33.93, lng: 18.42 },
  { country: "South Africa", city: "Sutherland", region: "IOR", lat: -32.40, lng: 20.67 },
  { country: "Tanzania", city: "Dar Es Salaam", region: "IOR", lat: -6.79, lng: 39.21 },
  { country: "Tunisia", city: "Tunis", region: "EUME", lat: 36.82, lng: 10.17 },
  { country: "Tunisia", city: "Thala", region: "EUME", lat: 35.57, lng: 8.67 },
  { country: "Uganda", city: "Entebbe", region: "IOR", lat: 0.05, lng: 32.46 },
  { country: "Zambia", city: "Lusaka", region: "IOR", lat: -15.42, lng: 28.28 },
  { country: "Zimbabwe", city: "Bulawayo", region: "IOR", lat: -20.15, lng: 28.58 },
  // ── MIDDLE EAST ──────────────────────────────────────────────────────────────
  { country: "Egypt", city: "Hurghada", region: "EUME", lat: 27.26, lng: 33.81 },
  { country: "Iran", city: "Tehran", region: "EUME", lat: 35.69, lng: 51.39 },
  { country: "Iraq", city: "Baghdad", region: "EUME", lat: 33.34, lng: 44.40 },
  { country: "Iraq", city: "Tallil Air Base", region: "EUME", lat: 30.94, lng: 46.09 },
  { country: "Israel", city: "Yavne", region: "EUME", lat: 31.88, lng: 34.74 },
  { country: "Jordan", city: "Amman", region: "EUME", lat: 31.96, lng: 35.95 },
  { country: "Jordan", city: "Ashqof", region: "EUME", lat: 30.50, lng: 37.00 },
  { country: "Kuwait", city: "Kuwait City", region: "EUME", lat: 29.37, lng: 47.98 },
  { country: "Lebanon", city: "Beirut", region: "EUME", lat: 33.89, lng: 35.50 },
  { country: "Oman", city: "Muscat", region: "EUME", lat: 23.59, lng: 58.59 },
  { country: "Oman", city: "Wadi Sarin", region: "EUME", lat: 23.00, lng: 57.50 },
  { country: "Saudi Arabia", city: "Riyadh", region: "EUME", lat: 24.69, lng: 46.72 },
  { country: "Turkey", city: "Belbashi", region: "EUME", lat: 39.95, lng: 32.85 },
  { country: "Turkey", city: "Istanbul", region: "EUME", lat: 41.01, lng: 28.96 },
  { country: "Ukraine", city: "Malin", region: "EUME", lat: 50.77, lng: 29.24 },
  // ── EUROPE ───────────────────────────────────────────────────────────────────
  { country: "Austria", city: "Vienna", region: "EUME", lat: 48.21, lng: 16.37 },
  { country: "Czech Republic", city: "Prague", region: "EUME", lat: 50.08, lng: 14.44 },
  { country: "Denmark", city: "Copenhagen", region: "EUME", lat: 55.68, lng: 12.57 },
  { country: "Denmark", city: "Qaanaaq, Greenland", region: "EUME", lat: 77.47, lng: -69.23 },
  { country: "Finland", city: "Helsinki", region: "EUME", lat: 60.17, lng: 24.94 },
  { country: "France", city: "Bruyeres le Chatel", region: "EUME", lat: 48.57, lng: 2.19 },
  { country: "Germany", city: "Bremerhaven", region: "EUME", lat: 53.55, lng: 8.58 },
  { country: "Germany", city: "Hannover", region: "EUME", lat: 52.37, lng: 9.73 },
  { country: "Greece", city: "Athens", region: "EUME", lat: 37.98, lng: 23.73 },
  { country: "Ireland", city: "Dublin", region: "EUME", lat: 53.33, lng: -6.25 },
  { country: "Italy", city: "Rome", region: "EUME", lat: 41.90, lng: 12.50 },
  { country: "Italy", city: "Enna, Sicily", region: "EUME", lat: 37.57, lng: 14.27 },
  { country: "Norway", city: "Kjeller", region: "EUME", lat: 59.97, lng: 11.04 },
  { country: "Poland", city: "Krakow", region: "EUME", lat: 50.06, lng: 19.94 },
  { country: "Portugal", city: "Lisbon", region: "EUME", lat: 38.72, lng: -9.14 },
  { country: "Portugal", city: "Ponta Delgada, Azores", region: "EUME", lat: 37.74, lng: -25.67 },
  { country: "Romania", city: "Bucharest", region: "EUME", lat: 44.43, lng: 26.10 },
  { country: "Russia", city: "Moscow", region: "EUME", lat: 55.75, lng: 37.62 },
  { country: "Russia", city: "Dubna", region: "EUME", lat: 56.73, lng: 37.17 },
  { country: "Spain", city: "Madrid", region: "EUME", lat: 40.42, lng: -3.70 },
  { country: "Spain", city: "Sonseca", region: "EUME", lat: 39.67, lng: -3.98 },
  { country: "Sweden", city: "Stockholm", region: "EUME", lat: 59.33, lng: 18.07 },
  { country: "Sweden", city: "Hagfors Array", region: "EUME", lat: 60.13, lng: 13.70 },
  { country: "Switzerland", city: "Zurich", region: "EUME", lat: 47.38, lng: 8.54 },
  { country: "Switzerland", city: "Davos", region: "EUME", lat: 46.80, lng: 9.84 },
  { country: "United Kingdom", city: "Aldermaston", region: "EUME", lat: 51.38, lng: -1.22 },
  { country: "United Kingdom", city: "Eskdalemuir Array", region: "EUME", lat: 55.32, lng: -3.20 },
  { country: "United Kingdom", city: "Reading", region: "EUME", lat: 51.46, lng: -0.97 },
  // ── CENTRAL ASIA ─────────────────────────────────────────────────────────────
  { country: "Kazakhstan", city: "Almaty", region: "IOR", lat: 43.26, lng: 76.95 },
  { country: "Kazakhstan", city: "Borovoye", region: "IOR", lat: 53.10, lng: 70.28 },
  { country: "Kazakhstan", city: "Kurchatov", region: "IOR", lat: 50.72, lng: 78.55 },
  { country: "Kyrgyzstan", city: "Bishkek", region: "IOR", lat: 42.87, lng: 74.59 },
  { country: "Tajikistan", city: "Dushanbe", region: "IOR", lat: 38.56, lng: 68.77 },
  { country: "Turkmenistan", city: "Alibeck", region: "EUME", lat: 37.95, lng: 58.38 },
  { country: "Uzbekistan", city: "Tashkent", region: "IOR", lat: 41.30, lng: 69.24 },
  // ── SOUTH & SOUTHEAST ASIA ───────────────────────────────────────────────────
  { country: "India", city: "New Delhi", region: "IOR", lat: 28.61, lng: 77.21 },
  { country: "India", city: "Hyderabad", region: "IOR", lat: 17.38, lng: 78.49 },
  { country: "Malaysia", city: "Kuala Lumpur", region: "IOR", lat: 3.14, lng: 101.69 },
  { country: "Malaysia", city: "Tanah Rata", region: "IOR", lat: 4.47, lng: 101.38 },
  { country: "Philippines", city: "Quezon City", region: "POR", lat: 14.68, lng: 121.04 },
  { country: "Philippines", city: "Davao, Mindanao", region: "POR", lat: 7.07, lng: 125.61 },
  { country: "Philippines", city: "Tagaytay, Luzon", region: "POR", lat: 14.10, lng: 120.96 },
  { country: "Sri Lanka", city: "Colombo", region: "IOR", lat: 6.93, lng: 79.85 },
  { country: "Thailand", city: "Bangkok", region: "IOR", lat: 13.75, lng: 100.52 },
  { country: "Thailand", city: "Chiang Mai", region: "IOR", lat: 18.79, lng: 98.98 },
  // ── EAST ASIA ────────────────────────────────────────────────────────────────
  { country: "China", city: "Beijing", region: "POR", lat: 39.91, lng: 116.39 },
  { country: "Japan", city: "Tokyo", region: "NPAC", lat: 35.69, lng: 139.69 },
  { country: "Japan", city: "Okinawa", region: "NPAC", lat: 26.21, lng: 127.68 },
  { country: "Japan", city: "Takasaki, Gunma", region: "NPAC", lat: 36.32, lng: 139.01 },
  { country: "Republic of Korea", city: "Daejeon", region: "POR", lat: 36.35, lng: 127.38 },
  { country: "Republic of Korea", city: "Wonju", region: "POR", lat: 37.34, lng: 127.92 },
  // ── NORTH AMERICA ────────────────────────────────────────────────────────────
  { country: "Canada", city: "Ottawa", region: "NAM", lat: 45.42, lng: -75.70 },
  { country: "Canada", city: "Yellowknife", region: "NAM", lat: 62.45, lng: -114.37 },
  { country: "Mexico", city: "Mexico City", region: "NAM", lat: 19.43, lng: -99.13 },
  { country: "Mexico", city: "La Paz, Baja", region: "NAM", lat: 24.14, lng: -110.31 },
  { country: "Mexico", city: "Tepich, Yucatan", region: "NAM", lat: 20.33, lng: -88.28 },
  { country: "Mexico", city: "Tuzandepeti, Veracruz", region: "NAM", lat: 17.97, lng: -94.38 },
  { country: "United States", city: "Houston, TX", region: "NAM", lat: 29.76, lng: -95.37 },
  { country: "United States", city: "Albuquerque, NM", region: "NAM", lat: 35.08, lng: -106.65 },
  { country: "United States", city: "Sacramento, CA", region: "NAM", lat: 38.58, lng: -121.49 },
  { country: "United States", city: "Charlottesville, VA", region: "NAM", lat: 38.03, lng: -78.48 },
  { country: "United States", city: "Lajitas, TX", region: "NAM", lat: 29.26, lng: -103.78 },
  { country: "United States", city: "Melbourne, FL", region: "NAM", lat: 28.08, lng: -80.61 },
  { country: "United States", city: "Newport, WA", region: "NAM", lat: 48.18, lng: -117.04 },
  { country: "United States", city: "Pinedale, WY", region: "NAM", lat: 42.87, lng: -109.86 },
  { country: "United States", city: "Pinon Flat, CA", region: "NAM", lat: 33.61, lng: -116.46 },
  { country: "United States", city: "Fairbanks, AK", region: "NAM", lat: 64.84, lng: -147.72 },
  { country: "United States", city: "San Juan, PR", region: "AOR", lat: 18.47, lng: -66.11 },
  { country: "United States", city: "Guam", region: "POR", lat: 13.44, lng: 144.79 },
  { country: "United States", city: "Midway Island", region: "POR", lat: 28.21, lng: -177.38 },
  { country: "United States", city: "Wake Island", region: "POR", lat: 19.28, lng: 166.64 },
  { country: "Nicaragua", city: "Managua", region: "NAM", lat: 12.13, lng: -86.29 },
  // ── SOUTH AMERICA ────────────────────────────────────────────────────────────
  { country: "Argentina", city: "Buenos Aires", region: "AOR", lat: -34.60, lng: -58.38 },
  { country: "Bolivia", city: "La Paz", region: "AOR", lat: -16.50, lng: -68.15 },
  { country: "Brazil", city: "Brasilia", region: "AOR", lat: -15.78, lng: -47.93 },
  { country: "Brazil", city: "Manaus", region: "AOR", lat: -3.10, lng: -60.02 },
  { country: "Chile", city: "Santiago", region: "NAM", lat: -33.46, lng: -70.65 },
  { country: "Colombia", city: "Bogota", region: "AOR", lat: 4.71, lng: -74.07 },
  { country: "Ecuador", city: "Quito", region: "AOR", lat: -0.23, lng: -78.52 },
  { country: "Paraguay", city: "San Lorenzo", region: "AOR", lat: -25.34, lng: -57.51 },
  { country: "Peru", city: "Lima", region: "AOR", lat: -12.05, lng: -77.04 },
  { country: "Venezuela", city: "Caracas", region: "AOR", lat: 10.48, lng: -66.88 },
  // ── PACIFIC / OCEANIA ────────────────────────────────────────────────────────
  { country: "Australia", city: "Alice Springs", region: "POR", lat: -23.70, lng: 133.88 },
  { country: "Australia", city: "Warramunga", region: "POR", lat: -19.94, lng: 134.33 },
  { country: "Australia", city: "Perth", region: "POR", lat: -31.95, lng: 115.86 },
  { country: "Fiji", city: "Suva", region: "POR", lat: -18.14, lng: 178.44 },
  { country: "Kiribati", city: "Kiritimati", region: "POR", lat: 1.87, lng: -157.47 },
  { country: "New Zealand", city: "Christchurch", region: "POR", lat: -43.53, lng: 172.64 },
  { country: "New Zealand", city: "Kaitaia", region: "POR", lat: -35.11, lng: 173.27 },
  { country: "Papua New Guinea", city: "Port Moresby", region: "POR", lat: -9.44, lng: 147.18 },
  { country: "Palau", city: "Palau Islands", region: "POR", lat: 7.51, lng: 134.58 },
  { country: "Samoa", city: "Afiamalu", region: "POR", lat: -13.92, lng: -171.97 },
  { country: "Solomon Islands", city: "Honiara", region: "POR", lat: -9.43, lng: 160.05 },
  // ── ISLAND TERRITORIES ───────────────────────────────────────────────────────
  { country: "United Kingdom", city: "Ascension Island", region: "AOR", lat: -7.95, lng: -14.36 },
  { country: "United Kingdom", city: "St. Helena", region: "AOR", lat: -15.96, lng: -5.72 },
  { country: "United Kingdom", city: "Tristan da Cunha", region: "AOR", lat: -37.07, lng: -12.31 },
  { country: "United Kingdom", city: "Diego Garcia", region: "IOR", lat: -7.31, lng: 72.42 },
  { country: "United Kingdom", city: "Bermuda Island", region: "AOR", lat: 32.30, lng: -64.78 },
];

// ─── Continent grouping ────────────────────────────────────────────────────────
type Continent = "All" | "Africa" | "Middle East" | "Europe" | "Asia" | "Americas" | "Pacific";

const CONTINENT_MAP: Record<string, Continent> = {
  Algeria: "Africa", Angola: "Africa", Botswana: "Africa", "Burkina Faso": "Africa",
  Cameroon: "Africa", "Central African Republic": "Africa", Congo: "Africa",
  Djibouti: "Africa", Ethiopia: "Africa", Gabon: "Africa", Ghana: "Africa",
  "Ivory Coast": "Africa", Kenya: "Africa", Libya: "Africa", Madagascar: "Africa",
  Malawi: "Africa", Mali: "Africa", Mauritania: "Africa", Morocco: "Africa",
  Namibia: "Africa", Niger: "Africa", Nigeria: "Africa", Senegal: "Africa",
  "South Africa": "Africa", Tanzania: "Africa", Tunisia: "Africa", Uganda: "Africa",
  Zambia: "Africa", Zimbabwe: "Africa",
  Egypt: "Middle East", Iran: "Middle East", Iraq: "Middle East", Israel: "Middle East",
  Jordan: "Middle East", Kuwait: "Middle East", Lebanon: "Middle East", Oman: "Middle East",
  "Saudi Arabia": "Middle East", Turkey: "Middle East",
  Austria: "Europe", "Czech Republic": "Europe", Denmark: "Europe", Finland: "Europe",
  France: "Europe", Germany: "Europe", Greece: "Europe", Ireland: "Europe",
  Italy: "Europe", Norway: "Europe", Poland: "Europe", Portugal: "Europe",
  Romania: "Europe", Russia: "Europe", Spain: "Europe", Sweden: "Europe",
  Switzerland: "Europe", Ukraine: "Europe", "United Kingdom": "Europe",
  India: "Asia", Kazakhstan: "Asia", Kyrgyzstan: "Asia", Malaysia: "Asia",
  Philippines: "Asia", "Sri Lanka": "Asia", Tajikistan: "Asia", Thailand: "Asia",
  Turkmenistan: "Asia", Uzbekistan: "Asia", China: "Asia", Japan: "Asia",
  "Republic of Korea": "Asia",
  Canada: "Americas", Mexico: "Americas", "United States": "Americas",
  Nicaragua: "Americas", Argentina: "Americas", Bolivia: "Americas", Brazil: "Americas",
  Chile: "Americas", Colombia: "Americas", Ecuador: "Americas", Paraguay: "Americas",
  Peru: "Americas", Venezuela: "Americas", Jamaica: "Americas",
  Australia: "Pacific", Fiji: "Pacific", Kiribati: "Pacific", "New Zealand": "Pacific",
  "Papua New Guinea": "Pacific", Palau: "Pacific", Samoa: "Pacific",
  "Solomon Islands": "Pacific",
};

const CONTINENT_COLORS: Record<Continent, string> = {
  All: "#00d9ff",
  Africa: "#22c55e",
  "Middle East": "#f59e0b",
  Europe: "#8b5cf6",
  Asia: "#06b6d4",
  Americas: "#f43f5e",
  Pacific: "#10b981",
};

const CONTINENTS: Continent[] = ["All", "Africa", "Middle East", "Europe", "Asia", "Americas", "Pacific"];

// ─── Component ────────────────────────────────────────────────────────────────
export default function GlobalCoverage() {
  const [activeContinent, setActiveContinent] = useState<Continent>("All");
  const [expandedCountry, setExpandedCountry] = useState<string | null>(null);
  const [mapReady, setMapReady] = useState(false);
  const markersRef = useRef<google.maps.Marker[]>([]);
  const mapRef = useRef<google.maps.Map | null>(null);

  const filtered = activeContinent === "All"
    ? LOCATIONS
    : LOCATIONS.filter(l => CONTINENT_MAP[l.country] === activeContinent);

  // Group by country for the list panel
  const byCountry = filtered.reduce<Record<string, LocationEntry[]>>((acc, loc) => {
    if (!acc[loc.country]) acc[loc.country] = [];
    acc[loc.country].push(loc);
    return acc;
  }, {});

  const continentCount = (c: Continent) =>
    c === "All" ? LOCATIONS.length : LOCATIONS.filter(l => CONTINENT_MAP[l.country] === c).length;

  // Place markers on map when filter changes
  useEffect(() => {
    if (!mapReady || !mapRef.current) return;
    // Clear old markers
    markersRef.current.forEach(m => m.setMap(null));
    markersRef.current = [];

    filtered.forEach(loc => {
      const continent = CONTINENT_MAP[loc.country] || "All";
      const color = CONTINENT_COLORS[continent];
      const marker = new google.maps.Marker({
        position: { lat: loc.lat, lng: loc.lng },
        map: mapRef.current!,
        title: `${loc.city}, ${loc.country}`,
        icon: {
          path: google.maps.SymbolPath.CIRCLE,
          scale: 5,
          fillColor: color,
          fillOpacity: 0.9,
          strokeColor: "#ffffff",
          strokeWeight: 1,
        },
      });
      const infoWindow = new google.maps.InfoWindow({
        content: `<div style="background:#0d1d35;color:#fff;padding:8px 12px;border:1px solid ${color};font-family:monospace;font-size:12px;min-width:160px">
          <div style="color:${color};font-weight:bold;margin-bottom:4px">${loc.city}</div>
          <div>${loc.country}</div>
          <div style="color:#666;font-size:10px;margin-top:4px">Region: ${loc.region}</div>
        </div>`,
      });
      marker.addListener("click", () => infoWindow.open(mapRef.current!, marker));
      markersRef.current.push(marker);
    });
  }, [filtered, mapReady]);

  function handleMapReady(map: google.maps.Map) {
    mapRef.current = map;
    map.setOptions({
      styles: [
        { elementType: "geometry", stylers: [{ color: "#0a1628" }] },
        { elementType: "labels.text.stroke", stylers: [{ color: "#0a1628" }] },
        { elementType: "labels.text.fill", stylers: [{ color: "#4a7fa5" }] },
        { featureType: "water", elementType: "geometry", stylers: [{ color: "#040b14" }] },
        { featureType: "road", stylers: [{ visibility: "off" }] },
        { featureType: "poi", stylers: [{ visibility: "off" }] },
        { featureType: "administrative.country", elementType: "geometry.stroke", stylers: [{ color: "#1a3a5c" }, { weight: 0.8 }] },
        { featureType: "administrative.country", elementType: "labels.text.fill", stylers: [{ color: "#2a5a8c" }] },
      ],
    });
    setMapReady(true);
  }

  return (
    <div className="min-h-screen bg-[#0a1628]">
      <Navigation />

      {/* Hero */}
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div className="absolute inset-0 topo-bg opacity-10" />
        <div className="container max-w-7xl mx-auto px-6 relative z-10">
          <div className="inline-block px-3 py-1 mb-4 border border-[#00d9ff]/30 bg-[#00d9ff]/10">
            <span className="text-[#00d9ff] text-xs font-['Fira_Code'] tracking-widest">
              UN CTBTO · US ARMY BFT · SPACEX · LAGOS 767 · 40+ COUNTRIES
            </span>
          </div>
          <h1 className="text-5xl md:text-7xl font-['Orbitron'] font-bold text-white mb-4 leading-tight">
            Global <span className="text-[#00d9ff]">Coverage</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mb-8">
            IPXCOM system engineers and satellite infrastructure deployed across{" "}
            <strong className="text-[#00d9ff]">240+ locations</strong> in{" "}
            <strong className="text-white">100 countries</strong> — from Arctic monitoring
            stations to Pacific island relay sites, conflict zones to deep jungle.
          </p>

          {/* Stat row */}
          <div className="flex flex-wrap gap-6">
            {[
              { icon: Globe, v: "100", l: "Countries" },
              { icon: MapPin, v: "240+", l: "Deployment Sites" },
              { icon: Satellite, v: "6", l: "Satellite Regions" },
              { icon: Radio, v: "25+", l: "Years Active" },
            ].map(s => (
              <div key={s.l} className="flex items-center gap-3 bg-[#0d1d35] border border-[#00d9ff]/20 px-5 py-3">
                <s.icon className="w-5 h-5 text-[#00d9ff]" />
                <span className="text-2xl font-bold text-[#00d9ff] font-['Orbitron']">{s.v}</span>
                <span className="text-sm text-gray-400">{s.l}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Continent Filter Tabs */}
      <section className="sticky top-0 z-20 bg-[#040b14] border-b border-[#00d9ff]/20">
        <div className="container max-w-7xl mx-auto px-6">
          <div className="flex overflow-x-auto gap-1 py-3 scrollbar-hide">
            {CONTINENTS.map(c => (
              <button
                key={c}
                onClick={() => setActiveContinent(c)}
                className="flex-shrink-0 px-4 py-2 text-sm font-semibold transition-all duration-200 border"
                style={{
                  borderColor: activeContinent === c ? CONTINENT_COLORS[c] : "transparent",
                  backgroundColor: activeContinent === c ? `${CONTINENT_COLORS[c]}20` : "transparent",
                  color: activeContinent === c ? CONTINENT_COLORS[c] : "#6b7280",
                }}
              >
                {c}
                <span className="ml-2 text-xs opacity-70">({continentCount(c)})</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Map + List */}
      <section className="py-8">
        <div className="container max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-5 gap-6">
            {/* Map — 3/5 width */}
            <div className="lg:col-span-3">
              <div className="border border-[#00d9ff]/20 bg-[#0d1d35]" style={{ height: "580px" }}>
                <MapView
                  onMapReady={handleMapReady}
                  initialCenter={{ lat: 20, lng: 15 }}
                  initialZoom={2}
                />
              </div>
              {/* Legend */}
              <div className="mt-3 flex flex-wrap gap-3">
                {(Object.entries(CONTINENT_COLORS) as [Continent, string][])
                  .filter(([c]) => c !== "All")
                  .map(([c, color]) => (
                    <div key={c} className="flex items-center gap-1.5">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: color }} />
                      <span className="text-xs text-gray-400">{c}</span>
                    </div>
                  ))}
              </div>
            </div>

            {/* Location List — 2/5 width */}
            <div className="lg:col-span-2 overflow-y-auto" style={{ maxHeight: "620px" }}>
              <div className="text-xs text-gray-500 font-['Fira_Code'] mb-3 uppercase tracking-widest">
                {activeContinent === "All" ? "All Regions" : activeContinent} —{" "}
                {filtered.length} sites · {Object.keys(byCountry).length} countries
              </div>
              <div className="space-y-2">
                {Object.entries(byCountry)
                  .sort(([a], [b]) => a.localeCompare(b))
                  .map(([country, locs]) => {
                    const continent = CONTINENT_MAP[country] || "All";
                    const color = CONTINENT_COLORS[continent];
                    const isOpen = expandedCountry === country;
                    return (
                      <div
                        key={country}
                        className="border transition-all duration-200"
                        style={{ borderColor: isOpen ? `${color}60` : "#1a2a3a" }}
                      >
                        <button
                          className="w-full flex items-center justify-between px-4 py-3 text-left"
                          onClick={() => setExpandedCountry(isOpen ? null : country)}
                        >
                          <div className="flex items-center gap-3">
                            <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: color }} />
                            <span className="text-white font-semibold text-sm">{country}</span>
                            <span className="text-xs text-gray-500">{locs.length} site{locs.length > 1 ? "s" : ""}</span>
                          </div>
                          {isOpen
                            ? <ChevronUp className="w-4 h-4 text-gray-500 flex-shrink-0" />
                            : <ChevronDown className="w-4 h-4 text-gray-500 flex-shrink-0" />
                          }
                        </button>
                        {isOpen && (
                          <div className="border-t px-4 pb-3 pt-2 space-y-1" style={{ borderColor: `${color}30` }}>
                            {locs.map((loc, i) => (
                              <div key={i} className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                  <MapPin className="w-3 h-3 flex-shrink-0" style={{ color }} />
                                  <span className="text-sm text-gray-300">{loc.city}</span>
                                </div>
                                <span
                                  className="text-xs font-['Fira_Code'] px-2 py-0.5 border"
                                  style={{ color, borderColor: `${color}40` }}
                                >
                                  {loc.region}
                                </span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Regional breakdown stats */}
      <section className="py-16 bg-[#0d1d35] border-t border-[#00d9ff]/10">
        <div className="container max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-['Orbitron'] font-bold text-white mb-10 text-center">
            Coverage by <span className="text-[#00d9ff]">Region</span>
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {(CONTINENTS.filter(c => c !== "All") as Continent[]).map(c => {
              const count = continentCount(c);
              const countries = Array.from(new Set(
                LOCATIONS.filter(l => CONTINENT_MAP[l.country] === c).map(l => l.country)
              )).length;
              return (
                <button
                  key={c}
                  onClick={() => setActiveContinent(c)}
                  className="p-5 border text-center transition-all duration-200 hover:scale-105"
                  style={{
                    borderColor: `${CONTINENT_COLORS[c]}40`,
                    backgroundColor: activeContinent === c ? `${CONTINENT_COLORS[c]}15` : "#0a1628",
                  }}
                >
                  <div className="text-3xl font-bold font-['Orbitron'] mb-1" style={{ color: CONTINENT_COLORS[c] }}>
                    {count}
                  </div>
                  <div className="text-white font-semibold text-sm mb-1">{c}</div>
                  <div className="text-xs text-gray-500">{countries} countries</div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Key projects by region */}
      <section className="py-16 bg-[#0a1628]">
        <div className="container max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-['Orbitron'] font-bold text-white mb-10 text-center">
            Key Projects by <span className="text-[#00d9ff]">Region</span>
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                region: "Middle East", color: "#f59e0b",
                projects: ["US Army BFT Iraq — 7 years, 99.999% uptime", "Louis Berger Group Baghdad Compound", "DynCorp Presidential Palace", "Parsons Tallil Air Base", "UN Oil-for-Food HF Radio", "Iraqi Media Network (32 locations)"],
              },
              {
                region: "West Africa", color: "#22c55e",
                projects: ["Lagos 767 Emergency Call Center (50M calls/yr)", "SpaceX Falcon 9 Telemetry — Port Gentil, Gabon", "Trafigura — Congo & Nigeria", "BOAD 8-Nation VSAT Network", "Addax / Pan-Ocean Energy — Gabon Jungle", "DynCorp Uyo Nigeria Airport"],
              },
              {
                region: "East Africa / Horn", color: "#22c55e",
                projects: ["Port of Berbera, Somaliland", "SomTel & SomCable Fiber/VSAT", "UN GPS Fleet Tracking", "Malawi Telecom Fiber Expansion", "Mobotix Surveillance — Malabo"],
              },
              {
                region: "Global (UN CTBTO)", color: "#8b5cf6",
                projects: ["240 seismic/hydroacoustic stations", "100+ IPX engineers deployed worldwide", "Arctic to Pacific Island coverage", "Hughes satellite backbone", "Encrypted treaty verification data", "6 satellite ocean regions"],
              },
              {
                region: "North America", color: "#f43f5e",
                projects: ["IPXCOM HQ — Houston, TX", "US Army BFT NOC support", "SpaceX mission support", "US CTBTO monitoring stations", "Mexico CTBTO network sites"],
              },
              {
                region: "Asia Pacific", color: "#10b981",
                projects: ["Japan — 10 CTBTO monitoring sites", "Philippines — 4 CTBTO sites", "Australia — 3 monitoring stations", "South Korea — 2 CTBTO sites", "Malaysia — 2 network nodes", "New Zealand — 4 remote sites"],
              },
            ].map(r => (
              <div key={r.region} className="bg-[#0d1d35] border p-6" style={{ borderColor: `${r.color}30` }}>
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: r.color }} />
                  <h3 className="font-bold text-white">{r.region}</h3>
                </div>
                <ul className="space-y-2">
                  {r.projects.map(p => (
                    <li key={p} className="flex items-start gap-2 text-sm text-gray-400">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: r.color }} />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
