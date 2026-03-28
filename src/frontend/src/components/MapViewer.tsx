import L from "leaflet";
import { useEffect, useRef } from "react";
import "leaflet/dist/leaflet.css";

// Fix default marker icons
(L.Icon.Default.prototype as unknown as Record<string, unknown>)._getIconUrl =
  undefined;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

interface MapViewerProps {
  center: [number, number];
  zoom: number;
  height?: string;
  markers?: { lat: number; lng: number; label?: string }[];
}

export default function MapViewer({
  center,
  zoom,
  height = "400px",
  markers = [],
}: MapViewerProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const leafletMap = useRef<L.Map | null>(null);
  const markersRef = useRef<L.Marker[]>([]);

  // biome-ignore lint/correctness/useExhaustiveDependencies: intentional one-time init
  useEffect(() => {
    if (!mapRef.current || leafletMap.current) return;

    const map = L.map(mapRef.current, {
      center: center[0] === 0 && center[1] === 0 ? [20, 0] : center,
      zoom: center[0] === 0 && center[1] === 0 ? 2 : zoom,
    });

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "\u00a9 OpenStreetMap contributors",
      maxZoom: 19,
    }).addTo(map);

    leafletMap.current = map;

    return () => {
      map.remove();
      leafletMap.current = null;
    };
  }, []);

  useEffect(() => {
    if (!leafletMap.current) return;
    const c: [number, number] =
      center[0] === 0 && center[1] === 0 ? [20, 0] : center;
    const z = center[0] === 0 && center[1] === 0 ? 2 : zoom;
    leafletMap.current.setView(c, z);
  }, [center, zoom]);

  useEffect(() => {
    if (!leafletMap.current) return;
    for (const m of markersRef.current) m.remove();
    markersRef.current = markers.map((m) => {
      const marker = L.marker([m.lat, m.lng]);
      if (m.label) marker.bindPopup(m.label);
      marker.addTo(leafletMap.current!);
      return marker;
    });
  }, [markers]);

  return (
    <div
      data-ocid="map.canvas_target"
      ref={mapRef}
      style={{ height, width: "100%", minHeight: "300px" }}
      className="rounded-lg overflow-hidden"
    />
  );
}
