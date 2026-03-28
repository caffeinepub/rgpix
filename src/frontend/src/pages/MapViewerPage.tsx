import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Layers, MapPin } from "lucide-react";
import { useState } from "react";
import MapViewer from "../components/MapViewer";
import { useProjectStore } from "../store/projectStore";

export default function MapViewerPage() {
  const { projects } = useProjectStore();
  const [selectedId, setSelectedId] = useState<string>(projects[0]?.id ?? "");

  const selected = projects.find((p) => p.id === selectedId);
  const markers = selected
    ? selected.mapCenter[0] !== 0
      ? [
          {
            lat: selected.mapCenter[0],
            lng: selected.mapCenter[1],
            label: selected.name,
          },
        ]
      : []
    : [];

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="px-6 lg:px-8 py-5 border-b border-border bg-card">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center gap-4">
          <div className="flex-1">
            <h1 className="font-display text-2xl font-bold text-foreground">
              Map Viewer
            </h1>
            <p className="text-muted-foreground text-sm mt-0.5">
              View project survey areas on an interactive map
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Select value={selectedId} onValueChange={setSelectedId}>
              <SelectTrigger data-ocid="map.project.select" className="w-56">
                <SelectValue placeholder="Select a project" />
              </SelectTrigger>
              <SelectContent>
                {projects.map((p) => (
                  <SelectItem key={p.id} value={p.id}>
                    {p.name}
                  </SelectItem>
                ))}
                {projects.length === 0 && (
                  <SelectItem value="__none" disabled>
                    No projects
                  </SelectItem>
                )}
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* Map */}
      <div className="flex-1 p-6 lg:p-8 overflow-hidden flex flex-col gap-4">
        <div className="max-w-7xl w-full mx-auto flex-1 flex flex-col gap-4">
          {selected ? (
            <>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4" />
                <span>{selected.location}</span>
                <span className="mx-1 text-border">·</span>
                <Layers className="h-4 w-4" />
                <span>{selected.imageIds.length} images</span>
              </div>
              <div className="flex-1 min-h-0">
                <MapViewer
                  center={selected.mapCenter}
                  zoom={selected.mapZoom}
                  height="100%"
                  markers={markers}
                />
              </div>
            </>
          ) : (
            <div
              data-ocid="map.empty_state"
              className="flex-1 flex items-center justify-center text-center"
            >
              <div>
                <Layers className="h-12 w-12 text-muted-foreground/30 mx-auto mb-3" />
                <p className="font-medium text-foreground">
                  No project selected
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  Select a project to view its map
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
