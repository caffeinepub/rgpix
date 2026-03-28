import { Button } from "@/components/ui/button";
import { useNavigate } from "@tanstack/react-router";
import { BarChart3, Layers, Loader2, Shield, Upload } from "lucide-react";
import { motion } from "motion/react";
import { useEffect } from "react";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

export default function LoginPage() {
  const { identity, login, isLoggingIn, isLoginError } = useInternetIdentity();
  const navigate = useNavigate();

  useEffect(() => {
    if (identity) {
      navigate({ to: "/dashboard" });
    }
  }, [identity, navigate]);

  const features = [
    {
      icon: Upload,
      title: "Drone Image Upload",
      desc: "Upload and organize geotagged drone imagery",
    },
    {
      icon: BarChart3,
      title: "Project Analytics",
      desc: "Track coverage, image count, and survey progress",
    },
    {
      icon: Layers,
      title: "2D Map Viewer",
      desc: "View orthomosaic previews on interactive maps",
    },
    {
      icon: Shield,
      title: "Secure Platform",
      desc: "Decentralized auth via Internet Identity",
    },
  ];

  return (
    <div className="flex min-h-screen bg-sidebar">
      {/* Left panel */}
      <div className="hidden lg:flex lg:w-1/2 flex-col justify-between p-12">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary">
            <Layers className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="font-display text-2xl font-bold text-sidebar-foreground">
            RGpix
          </span>
        </div>

        <div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="font-display text-4xl font-bold text-sidebar-foreground leading-tight mb-4"
          >
            Professional Drone
            <br />
            <span className="text-primary">Survey Platform</span>
          </motion.h1>
          <p className="text-sidebar-foreground/60 text-lg mb-10">
            Upload drone imagery, manage survey projects, and visualize 2D
            orthomosaic outputs with precision mapping tools.
          </p>

          <div className="grid grid-cols-2 gap-4">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + i * 0.1 }}
                className="rounded-xl bg-sidebar-accent p-4"
              >
                <f.icon className="h-5 w-5 text-primary mb-2" />
                <p className="font-semibold text-sidebar-foreground text-sm">
                  {f.title}
                </p>
                <p className="text-sidebar-foreground/50 text-xs mt-0.5">
                  {f.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        <p className="text-sidebar-foreground/30 text-sm">
          © {new Date().getFullYear()} RGpix. Built with love using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
            className="underline hover:text-sidebar-foreground/50"
          >
            caffeine.ai
          </a>
        </p>
      </div>

      {/* Right panel */}
      <div className="flex w-full lg:w-1/2 items-center justify-center bg-background p-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="w-full max-w-md"
          data-ocid="login.panel"
        >
          {/* Mobile logo */}
          <div className="flex items-center gap-2 mb-8 lg:hidden">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
              <Layers className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="font-display text-xl font-bold">RGpix</span>
          </div>

          <h2 className="font-display text-3xl font-bold text-foreground mb-2">
            Welcome back
          </h2>
          <p className="text-muted-foreground mb-8">
            Sign in with Internet Identity to access your drone survey projects.
          </p>

          {isLoginError && (
            <div
              data-ocid="login.error_state"
              className="mb-4 rounded-lg bg-destructive/10 border border-destructive/20 px-4 py-3 text-sm text-destructive"
            >
              Sign in failed. Please try again.
            </div>
          )}

          <Button
            data-ocid="login.primary_button"
            size="lg"
            className="w-full h-12 text-base"
            onClick={login}
            disabled={isLoggingIn}
          >
            {isLoggingIn ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Signing in...
              </>
            ) : (
              <>Sign In to RGpix</>
            )}
          </Button>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border" />
            </div>
            <div className="relative flex justify-center">
              <span className="bg-background px-3 text-xs text-muted-foreground">
                or continue as guest
              </span>
            </div>
          </div>

          <Button
            data-ocid="login.secondary_button"
            variant="outline"
            size="lg"
            className="w-full h-12 text-base"
            onClick={() => navigate({ to: "/dashboard" })}
          >
            Continue Without Sign In
          </Button>

          <p className="mt-8 text-center text-xs text-muted-foreground">
            Powered by Internet Computer decentralized authentication.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
