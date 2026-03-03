import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import EnableMfa from "@/features/settings/EnableMFA";
import Sessions from "@/features/settings/Session";

export default function SecuritySettings() {
  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-3xl font-bold">Security</h1>
        <p className="text-base text-muted-foreground mt-1">
          Protect your account with secure sign-in options.
        </p>
      </div>

      <div className="bg-card border rounded-xl p-6 space-y-6">
        <SettingRow
          title="Passkeys"
          desc="Secure, passwordless sign-in with multi-factor protection."
          action="Add"
        />

        <Separator />

        {/* <h2 className="text-lg font-semibold">
          Multi-factor authentication (MFA)
        </h2>

        <ToggleRow
          title="Authenticator app"
          desc="Use one-time codes from an authenticator app."
        /> */}

        <div className="flex max-w-3xl flex-col gap-2 mx-auto w-full md:max-w-5xl px-6 py-8">
          <h1 className="text-[28px] leading-[34px] tracking-[-0.416px] text-[#000509e3] dark:text-inherit font-extrabold">
            Setup security and sessions
          </h1>
          <p className="text-sm text-[#0007149f] dark:text-gray-100 font-normal">
            Follow the steps to activate using the CodingSprints.
          </p>
        </div>
        <div className="relative max-w-3xl py-0 mx-auto w-full px-6 md:max-w-5xl">
          <div className="steps-gradient dark:bg-gray-800 absolute top-0 h-[700px] w-px"></div>

          <div className="flex flex-col gap-5">
            <div className="relative pl-6 transition duration-200 ease-in-out">
              <div className="bg-white dark:bg-background  absolute -left-[9.5px] top-7 z-10 block h-5 w-5 rounded-full">
                <div className="ml-1 mt-1 h-3 w-3 rounded-full border-2 transition duration-200 ease-in-out border-primary"></div>
              </div>
              <div>
                <EnableMfa />
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-5">
            <div className="relative pl-6 transition duration-200 ease-in-out">
              <div className="bg-white dark:bg-background  absolute -left-[9.5px] top-7 z-10 block h-5 w-5 rounded-full">
                <div className="ml-1 mt-1 h-3 w-3 rounded-full border-2 transition duration-200 ease-in-out border-primary"></div>
              </div>
              <div>
                <Sessions />
              </div>
            </div>
          </div>
        </div>

        <Separator />

        <ToggleRow
          title="Text message"
          desc="Receive 6-digit codes via SMS or WhatsApp."
        />

        <Separator />

        <SettingRow
          title="Trusted Devices"
          desc="Devices that can automatically receive sign-in prompts."
        />

        <Separator />

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <p className="font-medium">Log out of this device</p>
          <Button variant="secondary">Log out</Button>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <p className="font-medium">Log out of all devices</p>
          <Button variant="destructive">Log out all</Button>
        </div>
      </div>
    </div>
  );
}

function SettingRow({
  title,
  desc,
  action,
}: {
  title: string;
  desc?: string;
  action?: string;
}) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div>
        <p className="font-medium">{title}</p>
        {desc && <p className="text-sm text-muted-foreground">{desc}</p>}
      </div>
      {action && <Button variant="secondary">{action}</Button>}
    </div>
  );
}

function ToggleRow({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="flex items-center justify-between">
      <div>
        <p className="font-medium">{title}</p>
        <p className="text-sm text-muted-foreground">{desc}</p>
      </div>
      <Switch />
    </div>
  );
}
