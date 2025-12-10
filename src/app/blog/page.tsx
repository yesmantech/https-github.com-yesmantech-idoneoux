
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "@/lib/supabaseClient";
import { BlogPost, BlogCategory } from "@/types/blog";

export default function BlogIndexPage() {
    const navigate = useNavigate();
    const [posts, setPosts] = useState<BlogPost[]>([]);
    const [categories, setCategories] = useState<BlogCategory[]>([]);
    const [loading, setLoading] = useState(true);
    const [activeCategory, setActiveCategory] = useState<string>('all');

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        // Load categories
        const { data: cats } = await supabase.from('blog_categories').select('*').order('sort_order');
        if (cats) setCategories(cats);

        // Load published posts
        const { data: postsData } = await supabase
            .from('blog_posts')
            .select(`*, category:blog_categories(*), author:blog_authors(*)`)
            .eq('status', 'published')
            .order('published_at', { ascending: false });

        if (postsData) setPosts(postsData as BlogPost[]);
        setLoading(false);
    };

    const filteredPosts = activeCategory === 'all'
        ? posts
        : posts.filter(p => p.category_id === activeCategory);

    const featuredPost = posts.find(p => p.is_featured) || posts[0];
    const gridPosts = filteredPosts.filter(p => p.id !== featuredPost?.id);

    const formatDate = (dateStr: string | null) => {
        if (!dateStr) return '';
        return new Date(dateStr).toLocaleDateString('it-IT', { day: 'numeric', month: 'long', year: 'numeric' });
    };

    if (loading) return <div className="flex h-[60vh] items-center justify-center"><div className="animate-spin rounded-full h-10 w-10 border-b-4 border-primary"></div></div>;

    return (
        <div className="max-w-6xl mx-auto space-y-12 animate-fade-in pb-12">
            
            {/* Header & Categories */}
            <div className="space-y-6">
                <div className="text-center md:text-left">
                    <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight mb-4">Blog & News</h1>
                    <p className="text-lg text-slate-500 max-w-2xl">Guide, aggiornamenti e consigli strategici per superare il tuo concorso.</p>
                </div>

                <div className="flex flex-wrap gap-2">
                    <button
                        onClick={() => setActiveCategory('all')}
                        className={`px-5 py-2.5 rounded-full text-sm font-bold transition-all ${activeCategory === 'all' ? 'bg-slate-900 text-white shadow-md' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'}`}
                    >
                        Tutti
                    </button>
                    {categories.map(cat => (
                        <button
                            key={cat.id}
                            onClick={() => setActiveCategory(cat.id)}
                            className={`px-5 py-2.5 rounded-full text-sm font-bold transition-all ${activeCategory === cat.id ? 'bg-slate-900 text-white shadow-md' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'}`}
                        >
                            {cat.name}
                        </button>
                    ))}
                </div>
            </div>

            {/* Featured Post (Only on All or if category matches) */}
            {featuredPost && (activeCategory === 'all' || activeCategory === featuredPost.category_id) && (
                <Link to={`/blog/${featuredPost.slug}`} className="block group relative rounded-[32px] overflow-hidden shadow-soft hover:shadow-xl transition-all duration-300">
                    <div className="absolute inset-0 bg-slate-900/40 group-hover:bg-slate-900/30 transition-colors z-10" />
                    {featuredPost.cover_image_url ? (
                        <img src={featuredPost.cover_image_url} alt="" className="w-full h-[400px] md:h-[500px] object-cover transition-transform duration-700 group-hover:scale-105" />
                    ) : (
                        <div className="w-full h-[400px] bg-gradient-to-r from-slate-800 to-slate-900" />
                    )}
                    
                    <div className="absolute bottom-0 left-0 p-8 md:p-12 z-20 w-full md:w-2/3">
                        {featuredPost.category && (
                            <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-md text-white text-xs font-bold uppercase tracking-widest rounded-full mb-4 border border-white/20">
                                {featuredPost.category.name}
                            </span>
                        )}
                        <h2 className="text-3xl md:text-4xl font-black text-white leading-tight mb-4 group-hover:underline decoration-white/30 underline-offset-4">
                            {featuredPost.title}
                        </h2>
                        {featuredPost.subtitle && (
                            <p className="text-slate-200 text-lg line-clamp-2 mb-6">{featuredPost.subtitle}</p>
                        )}
                        <div className="flex items-center gap-4 text-white/80 text-sm font-medium">
                            <span>{formatDate(featuredPost.published_at)}</span>
                            <span>•</span>
                            <span>{featuredPost.reading_time_minutes} min lettura</span>
                        </div>
                    </div>
                </Link>
            )}

            {/* Posts Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {gridPosts.map(post => (
                    <Link key={post.id} to={`/blog/${post.slug}`} className="group flex flex-col bg-white rounded-[32px] border border-slate-100 shadow-soft overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                        <div className="h-56 overflow-hidden bg-surface-100 relative">
                            {post.cover_image_url ? (
                                <img src={post.cover_image_url} alt="" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                            ) : (
                                <div className="w-full h-full flex items-center justify-center text-4xl">📰</div>
                            )}
                        </div>
                        <div className="p-6 flex-1 flex flex-col">
                            {post.category && (
                                <span className="text-xs font-bold text-primary uppercase tracking-widest mb-2 block">
                                    {post.category.name}
                                </span>
                            )}
                            <h3 className="text-xl font-bold text-slate-900 mb-3 leading-snug group-hover:text-primary transition-colors">
                                {post.title}
                            </h3>
                            {post.subtitle && (
                                <p className="text-slate-500 text-sm line-clamp-3 mb-6 flex-1">{post.subtitle}</p>
                            )}
                            <div className="pt-4 border-t border-slate-50 flex items-center justify-between text-xs font-bold text-slate-400 uppercase tracking-wide mt-auto">
                                <span>{formatDate(post.published_at)}</span>
                                <span>{post.reading_time_minutes} min</span>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}
