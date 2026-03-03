import React from "react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Settings, Shield, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SettingItems } from "./Settingitems";

const SettingSidebar = () => {
  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden md:block w-64 border-r p-6">
        <h2 className="text-xl font-semibold mb-6">Settings</h2>
        <SettingItems />
      </aside>

      {/* Mobile Sidebar */}
      <div className="md:hidden fixed top-20 left-4 z-50">
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" size="icon">
              <Menu className="w-5 h-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-72 p-6">
            <h2 className="text-xl font-semibold mb-6">Settings</h2>
            <SettingItems />
          </SheetContent>
        </Sheet>
      </div>
    </>
  );
};

export default SettingSidebar;
