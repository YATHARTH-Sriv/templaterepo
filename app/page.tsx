import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";

function Page() {
  return (
    <main className="flex min-h-screen flex-col overflow-x-hidden bg-transparent text-zinc-100">
      <Navbar />
      <Hero />
    </main>
  );
}

export default Page;
