import { Link, useRouter } from "@tanstack/react-router";
import {
  FolderOpen,
  Layers,
  LayoutDashboard,
  LogIn,
  LogOut,
  Map as MapIcon,
  Settings,
  X,
} from "lucide-react";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

const navItems = [
  {
    to: "/dashboard",
    label: "Dashboard",
    icon: LayoutDashboard,
    ocid: "nav.dashboard.link",
  },
  {
    to: "/projects",
    label: "Projects",
    icon: FolderOpen,
    ocid: "nav.projects.link",
  },
  { to: "/map", label: "Map Viewer", icon: MapIcon, ocid: "nav.map.link" },
  {
    to: "/settings",
    label: "Settings",
    icon: Settings,
    ocid: "nav.settings.link",
  },
];

export default function Sidebar({ onClose }: { onClose?: () => void }) {
  const { identity, login, clear, isLoggingIn } = useInternetIdentity();
  const router = useRouter();
  const pathname = router.state.location.pathname;

  return (
    <div className="flex h-full flex-col bg-sidebar text-sidebar-foreground">
      {/* Logo */}
      <div className="flex h-16 items-center justify-between px-5 border-b border-sidebar-border">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
            <Layers className="h-4 w-4 text-primary-foreground" />
          </div>
          <span className="font-display text-xl font-bold tracking-tight text-sidebar-foreground">
            RGpix
          </span>
        </div>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-1 text-sidebar-foreground/60 hover:text-sidebar-foreground lg:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 py-4">
        <div className="space-y-1">
          {navItems.map((item) => {
            const active =
              pathname === item.to ||
              (item.to !== "/" && pathname.startsWith(item.to));
            return (
              <Link
                key={item.to}
                to={item.to}
                data-ocid={item.ocid}
                onClick={onClose}
                className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                  active
                    ? "bg-sidebar-accent text-sidebar-accent-foreground"
                    : "text-sidebar-foreground/70 hover:bg-sidebar-accent/60 hover:text-sidebar-foreground"
                }`}
              >
                <item.icon size={18} className="shrink-0" />
                {item.label}
              </Link>
            );
          })}
        </div>

        {/* Section divider */}
        <div className="my-4 border-t border-sidebar-border" />

        <div className="space-y-1">
          <p className="px-3 text-[11px] font-semibold uppercase tracking-wider text-sidebar-foreground/40 mb-2">
            Account
          </p>
          {identity ? (
            <>
              <div className="px-3 py-2">
                <p className="text-xs text-sidebar-foreground/50 mb-0.5">
                  Logged in as
                </p>
                <p className="text-xs font-mono text-sidebar-foreground/70 truncate">
                  {identity.getPrincipal().toString().slice(0, 16)}...
                </p>
              </div>
              <button
                type="button"
                data-ocid="nav.logout.button"
                onClick={clear}
                className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-sidebar-foreground/70 hover:bg-sidebar-accent/60 hover:text-sidebar-foreground transition-colors"
              >
                <LogOut size={18} />
                Sign Out
              </button>
            </>
          ) : (
            <button
              type="button"
              data-ocid="nav.login.button"
              onClick={login}
              disabled={isLoggingIn}
              className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-sidebar-foreground/70 hover:bg-sidebar-accent/60 hover:text-sidebar-foreground transition-colors"
            >
              <LogIn size={18} />
              {isLoggingIn ? "Signing in..." : "Sign In"}
            </button>
          )}
        </div>
      </nav>

      {/* Footer */}
      <div className="px-4 py-3 border-t border-sidebar-border">
        <p className="text-[11px] text-sidebar-foreground/40 text-center">
          © {new Date().getFullYear()} RGpix v1.0
        </p>
      </div>
    </div>
  );
}
