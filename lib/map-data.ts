export type MapMarkerType = "safezone" | "pd" | "business";

export type MapMarker = {
  id: string;
  name: string;
  type: MapMarkerType;
  x: number;
  y: number;
  description: string;
};

// Coordinates are placed on a simple 0-1000 x 0-1000 image plane matching
// the custom map image at public/images/city-map.jpg. Swap in real
// coordinates once your GTA V map extraction is ready.
export const mapMarkers: MapMarker[] = [
  {
    id: "pd-downtown",
    name: "Downtown Precinct",
    type: "pd",
    x: 480,
    y: 320,
    description: "Main LAPD precinct covering the Downtown and Financial districts.",
  },
  {
    id: "safezone-mission-row",
    name: "Mission Row Safe Zone",
    type: "safezone",
    x: 510,
    y: 360,
    description: "No-combat zone surrounding the central police station.",
  },
  {
    id: "safezone-hospital",
    name: "Pillbox Hospital",
    type: "safezone",
    x: 560,
    y: 300,
    description: "City hospital and EMS dispatch. Combat is disabled on these grounds.",
  },
  {
    id: "business-eastside-garage",
    name: "Eastside Auto & Body",
    type: "business",
    x: 640,
    y: 410,
    description: "Player-owned mechanic shop offering repairs and custom builds.",
  },
  {
    id: "business-harbor-diner",
    name: "Harbor Diner",
    type: "business",
    x: 300,
    y: 520,
    description: "24-hour diner and a popular neutral meeting spot near the docks.",
  },
  {
    id: "pd-harbor",
    name: "Port District Substation",
    type: "pd",
    x: 260,
    y: 560,
    description: "Smaller precinct covering the Port District and Harbor Accord territory.",
  },
];
