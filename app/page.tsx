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
    <div className="min-h-screen bg-slate-50 text-slate-900 pb-24 md:pb-20">
      <main className="container mx-auto px-4 py-4 md:py-6 space-y-4 md:space-y-6 max-w-[1600px]">
        <section>
          <BlogHero />
        </section>

        <section className="sticky top-16 md:static z-20 md:z-auto">
          <SearchSection />
        </section>

        <div className="space-y-8 md:space-y-12">
          <section>
            <ConcorsiSection title="🔥 Concorsi in primo piano" contests={featured} />
          </section>

          <section>
            <ConcorsiSection title="🆕 Aperti di recente" contests={recent} />
          </section>
        </div>
      </main>
    </div>
  );
}