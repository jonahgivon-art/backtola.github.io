"use client";

import "leaflet/dist/leaflet.css";
import { MapContainer, ImageOverlay, Marker, Popup, ZoomControl } from "react-leaflet";
import L, { CRS, type LatLngBoundsExpression } from "leaflet";
import { mapMarkers, type MapMarkerType } from "@/lib/map-data";

const IMAGE_BOUNDS: LatLngBoundsExpression = [
  [0, 0],
  [1000, 1000],
];

const markerColors: Record<MapMarkerType, string> = {
  pd: "#22d3ee",
  safezone: "#a855f7",
  business: "#f5b942",
};

const markerLabels: Record<MapMarkerType, string> = {
  pd: "Police",
  safezone: "Safe zone",
  business: "Business",
};

function makeIcon(type: MapMarkerType) {
  const color = markerColors[type];
  return L.divIcon({
    className: "",
    html: `<span style="
      display:block;
      width:14px;height:14px;
      border-radius:9999px;
      background:${color};
      box-shadow:0 0 10px ${color}, 0 0 2px #fff inset;
      border:2px solid rgba(255,255,255,0.8);
    "></span>`,
    iconSize: [14, 14],
    iconAnchor: [7, 7],
  });
}

export default function CommunityMap() {
  return (
    <div className="rounded-2xl overflow-hidden border border-white/10 shadow-neon">
      <MapContainer
        crs={CRS.Simple}
        bounds={IMAGE_BOUNDS}
        maxBounds={IMAGE_BOUNDS}
        maxBoundsViscosity={1}
        minZoom={-1}
        maxZoom={2}
        zoom={0}
        center={[500, 500]}
        zoomControl={false}
        scrollWheelZoom
        style={{ height: "560px", width: "100%", background: "#0d0a1a" }}
      >
        {/*
          Replace this ImageOverlay src with your extracted Los Angeles
          map image, sized to match IMAGE_BOUNDS above.
        */}
        <ImageOverlay url="/images/city-map.jpg" bounds={IMAGE_BOUNDS} />
        <ZoomControl position="bottomright" />

        {mapMarkers.map((m) => (
          <Marker key={m.id} position={[m.y, m.x]} icon={makeIcon(m.type)}>
            <Popup>
              <p className="font-display text-sm text-white mb-1">{m.name}</p>
              <p className="text-[11px] uppercase tracking-wide text-neon-purple mb-1.5">
                {markerLabels[m.type]}
              </p>
              <p className="text-xs text-haze">{m.description}</p>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
