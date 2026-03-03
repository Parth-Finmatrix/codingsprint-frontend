import Footer from "@/components/common/Footer";
import NavbarPage from "@/features/navigation/Navbar";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div>
      {/* <div className=""> */}
      <NavbarPage />
      <main className="pt-16 pb-20 flex-1 h-full">{children}</main>
      <Footer />
      {/* </div> */}
    </div>
  );
}
