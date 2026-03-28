import L from "leaflet";
import { useEffect, useRef, useState } from "react";
import "leaflet/dist/leaflet.css";
import { Button } from "@/components/ui/button";
import { MapPin, Ruler, Trash2 } from "lucide-react";
import type { Measurement } from "../types";

// Fix default marker icons
(L.Icon.Default.prototype as unknown as Record<string, unknown>)._getIconUrl =
  undefined;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

function formatDistance(meters: number): string {
  if (meters >= 1000) return `${(meters / 1000).toFixed(2)} km`;
  return `${meters.toFixed(1)} m`;
}

export default function MeasurementTool({
  center,
  zoom,
}: {
  center: [number, number];
  zoom: number;
}) {
  const mapRef = useRef<HTMLDivElement>(null);
  const leafletMap = useRef<L.Map | null>(null);
  const [measurements, setMeasurements] = useState<Measurement[]>([]);
  const [measuring, setMeasuring] = useState(false);
  const [currentPoints, setCurrentPoints] = useState<[number, number][]>([]);
  const tempMarkersRef = useRef<L.Marker[]>([]);
  const tempPolylineRef = useRef<L.Polyline | null>(null);
  const polylinesRef = useRef<L.Polyline[]>([]);
  const measuringRef = useRef(measuring);
  const measurementsLenRef = useRef(measurements.length);

  measuringRef.current = measuring;
  measurementsLenRef.current = measurements.length;

  // biome-ignore lint/correctness/useExhaustiveDependencies: intentional one-time init
  useEffect(() => {
    if (!mapRef.current || leafletMap.current) return;

    const map = L.map(mapRef.current, {
      center: center[0] === 0 && center[1] === 0 ? [20, 0] : center,
      zoom: center[0] === 0 && center[1] === 0 ? 2 : zoom,
    });

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "\u00a9 OpenStreetMap contributors",
    }).addTo(map);

    leafletMap.current = map;
    return () => {
      map.remove();
      leafletMap.current = null;
    };
  }, []);

  useEffect(() => {
    const map = leafletMap.current;
    if (!map) return;

    const handleClick = (e: L.LeafletMouseEvent) => {
      if (!measuringRef.current) return;
      const pt: [number, number] = [e.latlng.lat, e.latlng.lng];
      setCurrentPoints((prev) => {
        const next = [...prev, pt];

        const marker = L.marker(pt).addTo(map);
        tempMarkersRef.current.push(marker);

        if (next.length > 1) {
          tempPolylineRef.current?.remove();
          tempPolylineRef.current = L.polyline(next, {
            color: "#2563eb",
            weight: 3,
            dashArray: "6 4",
          }).addTo(map);
        }

        if (next.length === 2) {
          const dist = map.distance(next[0], next[1]);
          const measurement: Measurement = {
            id: `m-${Date.now()}`,
            name: `Measurement ${measurementsLenRef.current + 1}`,
            points: next,
            distance: dist,
            createdAt: new Date().toISOString(),
          };

          const poly = L.polyline(next, { color: "#2563eb", weight: 3 })
            .bindPopup(`Distance: ${formatDistance(dist)}`)
            .addTo(map);
          polylinesRef.current.push(poly);

          for (const m of tempMarkersRef.current) m.remove();
          tempMarkersRef.current = [];
          tempPolylineRef.current?.remove();
          tempPolylineRef.current = null;

          setMeasurements((prev) => [...prev, measurement]);
          setMeasuring(false);
          return [];
        }
        return next;
      });
    };

    map.on("click", handleClick);
    return () => {
      map.off("click", handleClick);
    };
  }, []);

  const clearAll = () => {
    for (const m of tempMarkersRef.current) m.remove();
    tempMarkersRef.current = [];
    tempPolylineRef.current?.remove();
    tempPolylineRef.current = null;
    for (const p of polylinesRef.current) p.remove();
    polylinesRef.current = [];
    setMeasurements([]);
    setCurrentPoints([]);
    setMeasuring(false);
  };

  return (
    <div className="flex flex-col h-full">
      {/* Toolbar */}
      <div className="flex items-center gap-3 p-4 border-b border-border bg-card">
        <Button
          data-ocid="measurements.measure.button"
          variant={measuring ? "default" : "outline"}
          size="sm"
          onClick={() => {
            setMeasuring(!measuring);
            setCurrentPoints([]);
            for (const m of tempMarkersRef.current) m.remove();
            tempMarkersRef.current = [];
            tempPolylineRef.current?.remove();
            tempPolylineRef.current = null;
          }}
          className="gap-2"
        >
          <Ruler className="h-4 w-4" />
          {measuring ? "Click 2 points on map" : "Measure Distance"}
        </Button>
        {measuring && (
          <span className="text-xs text-muted-foreground">
            {currentPoints.length === 0
              ? "Click first point"
              : "Click second point"}
          </span>
        )}
        {measurements.length > 0 && (
          <Button
            data-ocid="measurements.clear.delete_button"
            variant="ghost"
            size="sm"
            onClick={clearAll}
            className="gap-2 text-destructive hover:text-destructive ml-auto"
          >
            <Trash2 className="h-4 w-4" /> Clear All
          </Button>
        )}
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Map */}
        <div className="flex-1 p-4">
          <div
            data-ocid="measurements.canvas_target"
            ref={mapRef}
            style={{
              height: "100%",
              width: "100%",
              minHeight: "300px",
              cursor: measuring ? "crosshair" : "grab",
            }}
            className="rounded-lg overflow-hidden"
          />
        </div>

        {/* Measurements list */}
        {measurements.length > 0 && (
          <div className="w-64 border-l border-border p-4 overflow-y-auto bg-card">
            <p className="text-sm font-semibold text-foreground mb-3">
              Measurements
            </p>
            <div className="space-y-2" data-ocid="measurements.list">
              {measurements.map((m, i) => (
                <div
                  key={m.id}
                  data-ocid={`measurements.item.${i + 1}`}
                  className="rounded-lg border border-border p-3 bg-background"
                >
                  <div className="flex items-center gap-2 mb-1">
                    <MapPin className="h-3.5 w-3.5 text-primary shrink-0" />
                    <span className="text-xs font-medium text-foreground truncate">
                      {m.name}
                    </span>
                  </div>
                  <p className="text-sm font-bold text-primary">
                    {formatDistance(m.distance)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
