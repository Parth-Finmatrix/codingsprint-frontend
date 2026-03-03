import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import Footer from "@/components/common/Footer";
import { AppSidebar } from "@/features/Tutorials/AppSidebar";

export default function TechnologyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider className="">
      {/* <div className="flex w-full"> */}
      {/* Sidebar loads ONCE */}
      <AppSidebar />

      {/* Page content */}
      <SidebarInset className="flex-1 w-full">
        {/* <div className="flex min-h-screen w-full flex-col"> */}
        {/* <main className="relative flex-1"> */}
        {/* <AppHeader /> */}
        {/* <Providers> */}
        <main>{children}</main>
        {/* </main> */}
        {/* </div> */}
        <Footer />
        {/* </Providers> */}
      </SidebarInset>
      {/* </div> */}
    </SidebarProvider>
  );
}
