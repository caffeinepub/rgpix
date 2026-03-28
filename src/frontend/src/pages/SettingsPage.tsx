import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { Bell, Map as MapIcon, Shield, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

export default function SettingsPage() {
  const { identity, login, clear } = useInternetIdentity();
  const [notifications, setNotifications] = useState(true);
  const [autoSave, setAutoSave] = useState(true);

  const handleClearData = () => {
    localStorage.removeItem("rgpix_projects");
    toast.success("Local data cleared. Reload to see changes.");
  };

  return (
    <div className="p-6 lg:p-8 max-w-2xl mx-auto">
      <h1 className="font-display text-2xl font-bold text-foreground mb-6">
        Settings
      </h1>

      <section
        className="rounded-xl border border-border bg-card p-6 mb-4"
        data-ocid="settings.account.section"
      >
        <div className="flex items-center gap-2 mb-4">
          <Shield className="h-5 w-5 text-primary" />
          <h2 className="font-semibold text-foreground">Account</h2>
        </div>
        {identity ? (
          <div className="space-y-3">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Principal ID</p>
              <p className="text-sm font-mono bg-muted px-3 py-2 rounded-md break-all">
                {identity.getPrincipal().toString()}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Badge className="bg-primary/10 text-primary border-0">
                Authenticated
              </Badge>
            </div>
            <Button
              data-ocid="settings.logout.button"
              variant="outline"
              size="sm"
              onClick={clear}
              className="text-destructive border-destructive/30 hover:bg-destructive/10"
            >
              Sign Out
            </Button>
          </div>
        ) : (
          <div className="space-y-3">
            <p className="text-sm text-muted-foreground">
              You are browsing as a guest. Sign in to sync your projects.
            </p>
            <Button data-ocid="settings.login.button" size="sm" onClick={login}>
              Sign In with Internet Identity
            </Button>
          </div>
        )}
      </section>

      <section
        className="rounded-xl border border-border bg-card p-6 mb-4"
        data-ocid="settings.preferences.section"
      >
        <div className="flex items-center gap-2 mb-4">
          <Bell className="h-5 w-5 text-primary" />
          <h2 className="font-semibold text-foreground">Preferences</h2>
        </div>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <Label htmlFor="notifications">Upload Notifications</Label>
              <p className="text-xs text-muted-foreground mt-0.5">
                Show toast on successful uploads
              </p>
            </div>
            <Switch
              data-ocid="settings.notifications.switch"
              id="notifications"
              checked={notifications}
              onCheckedChange={setNotifications}
            />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div>
              <Label htmlFor="autosave">Auto-save Projects</Label>
              <p className="text-xs text-muted-foreground mt-0.5">
                Automatically persist project data
              </p>
            </div>
            <Switch
              data-ocid="settings.autosave.switch"
              id="autosave"
              checked={autoSave}
              onCheckedChange={setAutoSave}
            />
          </div>
        </div>
      </section>

      <section className="rounded-xl border border-border bg-card p-6 mb-4">
        <div className="flex items-center gap-2 mb-4">
          <MapIcon className="h-5 w-5 text-primary" />
          <h2 className="font-semibold text-foreground">Map Settings</h2>
        </div>
        <div className="text-sm text-muted-foreground space-y-1">
          <p>
            Tile Provider:{" "}
            <span className="text-foreground font-medium">OpenStreetMap</span>
          </p>
          <p>
            Default Zoom:{" "}
            <span className="text-foreground font-medium">10</span>
          </p>
          <p>
            Coordinate System:{" "}
            <span className="text-foreground font-medium">
              WGS84 (EPSG:4326)
            </span>
          </p>
        </div>
      </section>

      <section className="rounded-xl border border-destructive/30 bg-destructive/5 p-6">
        <div className="flex items-center gap-2 mb-4">
          <Trash2 className="h-5 w-5 text-destructive" />
          <h2 className="font-semibold text-destructive">Danger Zone</h2>
        </div>
        <p className="text-sm text-muted-foreground mb-3">
          Clear all locally stored project data. This cannot be undone.
        </p>
        <Button
          data-ocid="settings.clear_data.delete_button"
          variant="outline"
          size="sm"
          onClick={handleClearData}
          className="text-destructive border-destructive/30 hover:bg-destructive/10"
        >
          Clear All Data
        </Button>
      </section>

      <p className="text-center text-xs text-muted-foreground mt-8">
        © {new Date().getFullYear()}. Built with love using{" "}
        <a
          href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
          className="underline hover:text-foreground"
          target="_blank"
          rel="noreferrer"
        >
          caffeine.ai
        </a>
      </p>
    </div>
  );
}
