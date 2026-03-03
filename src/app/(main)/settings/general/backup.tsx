import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export default function GeneralSettings() {
  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-3xl font-bold">General</h1>
        <p className="text-base text-muted-foreground mt-1">
          Manage your appearance, language and voice preferences.
        </p>
      </div>

      <div className="bg-card border rounded-xl p-6 space-y-6">
        <SettingRow title="Appearance" value="System" />
        <SettingRow title="Accent color" value="Default" />
        <SettingRow title="Language" value="Auto-detect" />
        <SettingRow title="Spoken language" value="Auto-detect" />

        <Separator />

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <p className="font-medium">Voice</p>
            <p className="text-sm text-muted-foreground">Spruce</p>
          </div>
          <Button variant="secondary">Play</Button>
        </div>

        <Separator />

        <div className="flex items-center justify-between">
          <div>
            <p className="font-medium">Separate voice mode</p>
            <p className="text-sm text-muted-foreground">
              Keep voice in a dedicated full-screen experience.
            </p>
          </div>
          <Switch />
        </div>
      </div>
    </div>
  );
}

function SettingRow({ title, value }: { title: string; value: string }) {
  return (
    <div className="flex items-center justify-between">
      <p className="font-medium">{title}</p>
      <span className="text-muted-foreground">{value}</span>
    </div>
  );
}
