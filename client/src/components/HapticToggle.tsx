import { Vibrate, VibrateOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useHaptic } from "@/hooks/use-haptic";

export function HapticToggle() {
  const { enabled, supported, toggle, trigger } = useHaptic();

  if (!supported) return null;

  const handleClick = () => {
    // If turning on, fire a small confirmation tap after toggling.
    const willEnable = !enabled;
    toggle();
    if (willEnable) {
      // delay so the toggle state propagates before trigger runs
      setTimeout(() => trigger("success"), 0);
    }
  };

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={handleClick}
      aria-label={enabled ? "Disable haptic feedback" : "Enable haptic feedback"}
      aria-pressed={enabled}
      title={enabled ? "Haptics on" : "Haptics off"}
      className="rounded-full w-10 h-10 bg-background/50 backdrop-blur border border-border/50 hover:bg-accent/10 transition-colors"
    >
      {enabled ? (
        <Vibrate className="h-5 w-5 text-primary" />
      ) : (
        <VibrateOff className="h-5 w-5 text-muted-foreground" />
      )}
      <span className="sr-only">Toggle haptic feedback</span>
    </Button>
  );
}
