import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Calendar,
  FolderOpen,
  Images,
  Map as MapIcon,
  Plus,
  TrendingUp,
} from "lucide-react";
import { motion } from "motion/react";
import { useProjectStore } from "../store/projectStore";

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export default function DashboardPage() {
  const { projects } = useProjectStore();
  const totalImages = projects.reduce((sum, p) => sum + p.imageIds.length, 0);
  const recentProjects = [...projects].slice(0, 6);

  const stats = [
    {
      label: "Total Projects",
      value: projects.length,
      icon: FolderOpen,
      color: "text-primary",
      bg: "bg-primary/10",
      ocid: "dashboard.projects.card",
    },
    {
      label: "Total Images",
      value: totalImages,
      icon: Images,
      color: "text-chart-2",
      bg: "bg-chart-2/10",
      ocid: "dashboard.images.card",
    },
    {
      label: "Active Surveys",
      value: projects.length,
      icon: TrendingUp,
      color: "text-chart-3",
      bg: "bg-chart-3/10",
      ocid: "dashboard.surveys.card",
    },
    {
      label: "Map Layers",
      value: projects.length,
      icon: MapIcon,
      color: "text-chart-4",
      bg: "bg-chart-4/10",
      ocid: "dashboard.maps.card",
    },
  ];

  return (
    <div className="p-6 lg:p-8 max-w-7xl mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8"
      >
        <div>
          <h1 className="font-display text-2xl font-bold text-foreground">
            Dashboard
          </h1>
          <p className="text-muted-foreground text-sm mt-0.5">
            Welcome back — here’s your survey overview
          </p>
        </div>
        <Link to="/projects">
          <Button data-ocid="dashboard.create_project.button" className="gap-2">
            <Plus className="h-4 w-4" /> New Project
          </Button>
        </Link>
      </motion.div>

      {/* Stats */}
      <div
        className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8"
        data-ocid="dashboard.stats.section"
      >
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.07 }}
            data-ocid={stat.ocid}
            className="rounded-xl bg-card border border-border p-5 shadow-card"
          >
            <div
              className={`inline-flex h-10 w-10 items-center justify-center rounded-lg ${stat.bg} mb-3`}
            >
              <stat.icon className={`h-5 w-5 ${stat.color}`} />
            </div>
            <p className="text-2xl font-bold font-display text-foreground">
              {stat.value}
            </p>
            <p className="text-sm text-muted-foreground mt-0.5">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Recent Projects */}
      <div className="mb-4 flex items-center justify-between">
        <h2 className="font-display text-lg font-semibold text-foreground">
          Recent Projects
        </h2>
        <Link to="/projects" data-ocid="dashboard.all_projects.link">
          <Button
            variant="ghost"
            size="sm"
            className="gap-1 text-muted-foreground hover:text-foreground"
          >
            View all <ArrowRight className="h-3.5 w-3.5" />
          </Button>
        </Link>
      </div>

      <div
        className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5"
        data-ocid="dashboard.projects.list"
      >
        {recentProjects.map((project, i) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + i * 0.07 }}
            data-ocid={`dashboard.projects.item.${i + 1}`}
          >
            <Link to="/projects/$projectId" params={{ projectId: project.id }}>
              <div className="group rounded-xl bg-card border border-border overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-200">
                <div className="relative h-40 bg-muted overflow-hidden">
                  {project.thumbnail ? (
                    <img
                      src={project.thumbnail}
                      alt={project.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <FolderOpen className="h-12 w-12 text-muted-foreground/30" />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                  <Badge className="absolute bottom-2 left-2 bg-black/60 text-white border-0 text-xs">
                    {project.imageIds.length} images
                  </Badge>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-foreground text-sm line-clamp-1 group-hover:text-primary transition-colors">
                    {project.name}
                  </h3>
                  <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                    {project.description}
                  </p>
                  <div className="flex items-center gap-1 mt-3 text-xs text-muted-foreground">
                    <Calendar className="h-3.5 w-3.5" />
                    <span>{formatDate(project.createdAt)}</span>
                  </div>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}

        {recentProjects.length === 0 && (
          <div
            data-ocid="dashboard.projects.empty_state"
            className="col-span-full flex flex-col items-center justify-center py-16 text-center"
          >
            <FolderOpen className="h-12 w-12 text-muted-foreground/30 mb-3" />
            <p className="font-medium text-foreground">No projects yet</p>
            <p className="text-sm text-muted-foreground mt-1">
              Create your first drone survey project to get started.
            </p>
            <Link to="/projects">
              <Button className="mt-4 gap-2" size="sm">
                <Plus className="h-4 w-4" /> Create Project
              </Button>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
