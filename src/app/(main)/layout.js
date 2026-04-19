import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export default function MainLayout({ children }) {
  return (
    <>
      <Navbar user={null} />
      <main style={{ paddingTop: "var(--nav-height)", flex: 1 }}>
        {children}
      </main>
      <Footer />
    </>
  );
}
