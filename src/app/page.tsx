import React, { useEffect, useState } from "react";
import { getCategories, type Category } from "@/lib/data";
import BlogHero from "@/components/home/BlogHero";
import SearchSection from "@/components/home/SearchSection";
import ConcorsiSection from "@/components/home/ConcorsiSection";

export default function HomePage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getCategories().then((data) => {
      setCategories(data);
      setLoading(false);
    });
  }, []);

  const featured = categories.slice(0, 5);
  const recent = categories.slice(5, 10).length > 0 ? categories.slice(5, 10) : categories.slice(0, 4);

  return (
    <div className="min-h-screen">
      <main className="space-y-12">
        
        {/* Welcome / Header Section */}
        <section className="pt-4 md:pt-8 px-2">
            <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-2 text-balance">
                Vinci il tuo prossimo concorso.
            </h1>
            <p className="text-lg md:text-xl text-slate-500 max-w-2xl leading-relaxed text-balance">
                La piattaforma all-in-one per la preparazione ai concorsi pubblici. Simulazioni ufficiali, statistiche avanzate e community.
            </p>
        </section>

        {/* Search */}
        <section className="sticky top-4 z-20">
          <SearchSection />
        </section>

        {/* Content Stack */}
        <div className="space-y-16 pb-20">
          <section>
            <ConcorsiSection title="🔥 In Primo Piano" contests={featured} />
          </section>

          <section>
            <ConcorsiSection title="🆕 Appena Usciti" contests={recent} />
          </section>
          
          <section>
            <BlogHero />
          </section>
        </div>
      </main>
    </div>
  );
}