import Hero from "@/components/Hero";
import SetupGrid from "@/components/SetupGrid";
import Footer from "@/components/Footer";
export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-indigo-900 to-gray-800">
      <Hero />
      <SetupGrid />
      <Footer />
    </main>
  );
}