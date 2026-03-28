import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Link, useParams } from "@tanstack/react-router";
import {
  ArrowLeft,
  Images,
  Loader2,
  Map as MapIcon,
  Ruler,
  Upload,
  X,
} from "lucide-react";
import { useRef, useState } from "react";
import { toast } from "sonner";
import MapViewer from "../components/MapViewer";
import MeasurementTool from "../components/MeasurementTool";
import { useProjectStore } from "../store/projectStore";

export default function ProjectDetailPage() {
  const { projectId } = useParams({ from: "/layout/projects/$projectId" });
  const { getProject, addImageToProject } = useProjectStore();
  const project = getProject(projectId);
  const [uploading, setUploading] = useState(false);
  const [localImages, setLocalImages] = useState<
    { id: string; url: string; name: string }[]
  >([]);
  const [lightboxImg, setLightboxImg] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!project) {
    return (
      <div className="flex flex-col items-center justify-center h-full p-8 text-center">
        <p className="text-lg font-medium text-foreground">Project not found</p>
        <Link to="/projects">
          <Button variant="outline" className="mt-4">
            Back to Projects
          </Button>
        </Link>
      </div>
    );
  }

  const handleFileUpload = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setUploading(true);
    try {
      const uploads = Array.from(files).map((file) => ({
        id: `img-${Date.now()}-${Math.random().toString(36).slice(2)}`,
        url: URL.createObjectURL(file),
        name: file.name,
      }));
      setLocalImages((prev) => [...prev, ...uploads]);
      for (const u of uploads) addImageToProject(project.id, u.id);
      toast.success(
        `${files.length} image${files.length > 1 ? "s" : ""} uploaded`,
      );
    } finally {
      setUploading(false);
    }
  };

  const allImages = [
    ...(project.thumbnail
      ? [{ id: "thumb", url: project.thumbnail, name: "Project thumbnail" }]
      : []),
    ...localImages,
  ];

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="px-6 lg:px-8 py-5 border-b border-border bg-card">
        <div className="max-w-7xl mx-auto">
          <Link
            to="/projects"
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground mb-3 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Projects
          </Link>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h1 className="font-display text-xl font-bold text-foreground">
                {project.name}
              </h1>
              <div className="flex items-center gap-3 mt-1">
                <span className="text-sm text-muted-foreground">
                  {project.location}
                </span>
                <Badge variant="secondary">
                  {project.imageIds.length} images
                </Badge>
              </div>
            </div>
            <div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                multiple
                className="hidden"
                onChange={(e) => handleFileUpload(e.target.files)}
              />
              <Button
                data-ocid="project.upload.button"
                onClick={() => fileInputRef.current?.click()}
                disabled={uploading}
                className="gap-2"
              >
                {uploading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" /> Uploading...
                  </>
                ) : (
                  <>
                    <Upload className="h-4 w-4" /> Upload Images
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex-1 overflow-hidden">
        <Tabs defaultValue="images" className="h-full flex flex-col">
          <div className="px-6 lg:px-8 border-b border-border bg-card">
            <div className="max-w-7xl mx-auto">
              <TabsList
                data-ocid="project.tabs"
                className="bg-transparent p-0 h-auto gap-1"
              >
                <TabsTrigger
                  data-ocid="project.images.tab"
                  value="images"
                  className="gap-2 data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:bg-transparent rounded-none pb-3"
                >
                  <Images className="h-4 w-4" /> Images
                </TabsTrigger>
                <TabsTrigger
                  data-ocid="project.map.tab"
                  value="map"
                  className="gap-2 data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:bg-transparent rounded-none pb-3"
                >
                  <MapIcon className="h-4 w-4" /> Map
                </TabsTrigger>
                <TabsTrigger
                  data-ocid="project.measurements.tab"
                  value="measurements"
                  className="gap-2 data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:bg-transparent rounded-none pb-3"
                >
                  <Ruler className="h-4 w-4" /> Measurements
                </TabsTrigger>
              </TabsList>
            </div>
          </div>

          <TabsContent
            value="images"
            className="flex-1 overflow-y-auto m-0 p-6 lg:p-8"
          >
            <div className="max-w-7xl mx-auto">
              <button
                type="button"
                data-ocid="project.upload.dropzone"
                className="w-full border-2 border-dashed border-border rounded-xl p-8 text-center mb-6 hover:border-primary/50 hover:bg-primary/5 transition-colors cursor-pointer"
                onClick={() => fileInputRef.current?.click()}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  handleFileUpload(e.dataTransfer.files);
                }}
              >
                <Upload className="h-8 w-8 text-muted-foreground/40 mx-auto mb-2" />
                <p className="font-medium text-foreground text-sm">
                  Drop drone images here
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  or click to browse — JPG, PNG, TIFF supported
                </p>
              </button>

              {allImages.length > 0 ? (
                <div
                  className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3"
                  data-ocid="project.images.list"
                >
                  {allImages.map((img, i) => (
                    <button
                      type="button"
                      key={img.id}
                      data-ocid={`project.images.item.${i + 1}`}
                      className="group relative rounded-lg overflow-hidden bg-muted aspect-square cursor-pointer"
                      onClick={() => setLightboxImg(img.url)}
                    >
                      <img
                        src={img.url}
                        alt={img.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
                    </button>
                  ))}
                </div>
              ) : (
                <div
                  data-ocid="project.images.empty_state"
                  className="text-center py-12"
                >
                  <Images className="h-12 w-12 text-muted-foreground/20 mx-auto mb-3" />
                  <p className="text-muted-foreground">
                    No images uploaded yet
                  </p>
                </div>
              )}
            </div>
          </TabsContent>

          <TabsContent value="map" className="flex-1 m-0 overflow-hidden">
            <div className="h-full p-4">
              <MapViewer
                center={project.mapCenter}
                zoom={project.mapZoom}
                height="100%"
              />
            </div>
          </TabsContent>

          <TabsContent
            value="measurements"
            className="flex-1 m-0 overflow-hidden"
          >
            <MeasurementTool
              center={project.mapCenter}
              zoom={project.mapZoom}
            />
          </TabsContent>
        </Tabs>
      </div>

      {/* Lightbox */}
      {lightboxImg && (
        <div
          data-ocid="project.lightbox.modal"
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setLightboxImg(null)}
          onKeyDown={(e) => e.key === "Escape" && setLightboxImg(null)}
        >
          <button
            type="button"
            data-ocid="project.lightbox.close_button"
            className="absolute top-4 right-4 text-white/70 hover:text-white"
            onClick={() => setLightboxImg(null)}
          >
            <X className="h-6 w-6" />
          </button>
          <img
            src={lightboxImg}
            alt="Full size"
            className="max-w-full max-h-full object-contain rounded-lg"
            onClick={(e) => e.stopPropagation()}
            onKeyDown={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
}
