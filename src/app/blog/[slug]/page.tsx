
import React, { useEffect, useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { supabase } from "@/lib/supabaseClient";
import { BlogPost, ContentBlock } from "@/types/blog";

// Simple Content Renderer
function ContentRenderer({ blocks }: { blocks: ContentBlock[] }) {
    return (
        <div className="prose prose-lg prose-slate max-w-none prose-headings:font-black prose-headings:tracking-tight prose-a:text-primary prose-a:no-underline hover:prose-a:underline prose-img:rounded-3xl prose-img:shadow-soft">
            {blocks.map((block, idx) => {
                switch (block.type) {
                    case 'paragraph': return <p key={idx}>{block.text}</p>;
                    case 'heading': 
                        const Tag = `h${block.level}` as 'h2' | 'h3';
                        return <Tag key={idx} className={block.level === 2 ? 'text-3xl mt-12 mb-6' : 'text-xl mt-8 mb-4'}>{block.text}</Tag>;
                    case 'list':
                        const ListTag = block.ordered ? 'ol' : 'ul';
                        return (
                            <ListTag key={idx}>
                                {block.items.map((item, i) => <li key={i}>{item}</li>)}
                            </ListTag>
                        );
                    case 'callout':
                        return (
                            <div key={idx} className="my-8 p-6 bg-surface-50 rounded-3xl border border-slate-100 flex gap-4">
                                <div className="text-2xl">💡</div>
                                <div>
                                    <h4 className="font-bold text-slate-900 mb-1">{block.title}</h4>
                                    <p className="text-slate-600 m-0">{block.text}</p>
                                </div>
                            </div>
                        );
                    case 'image':
                        return <img key={idx} src={block.url} alt={block.alt} className="w-full" />;
                    default: return null;
                }
            })}
        </div>
    );
}

export default function BlogPostPage() {
    const { slug } = useParams<{ slug: string }>();
    const navigate = useNavigate();
    const [post, setPost] = useState<BlogPost | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!slug) return;
        const load = async () => {
            const { data } = await supabase.from('blog_posts').select(`*, category:blog_categories(*), author:blog_authors(*)`).eq('slug', slug).single();
            if (data) setPost(data as BlogPost);
            else navigate('/blog');
            setLoading(false);
        };
        load();
    }, [slug, navigate]);

    if (loading) return <div className="flex h-[60vh] items-center justify-center"><div className="animate-spin rounded-full h-10 w-10 border-b-4 border-primary"></div></div>;
    if (!post) return null;

    return (
        <div className="max-w-3xl mx-auto pb-20 animate-fade-in">
            {/* Header */}
            <div className="mb-8">
                <Link to="/blog" className="inline-flex items-center gap-2 text-sm font-bold text-slate-400 hover:text-primary mb-6 transition-colors">
                    ← Torna al Blog
                </Link>
                
                {post.category && (
                    <span className="block text-primary text-sm font-black uppercase tracking-widest mb-3">
                        {post.category.name}
                    </span>
                )}
                
                <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tighter leading-[1.1] mb-6">
                    {post.title}
                </h1>
                
                {post.subtitle && (
                    <p className="text-xl text-slate-500 leading-relaxed font-medium mb-8">
                        {post.subtitle}
                    </p>
                )}

                <div className="flex items-center justify-between border-y border-slate-100 py-6">
                    <div className="flex items-center gap-3">
                        {post.author?.avatar_url ? (
                            <img src={post.author.avatar_url} alt="" className="w-10 h-10 rounded-full object-cover" />
                        ) : (
                            <div className="w-10 h-10 rounded-full bg-surface-100 flex items-center justify-center">👤</div>
                        )}
                        <div>
                            <p className="text-sm font-bold text-slate-900">{post.author?.display_name || 'Team Idoneo'}</p>
                            <p className="text-xs text-slate-500 font-medium">
                                {new Date(post.published_at || '').toLocaleDateString()} • {post.reading_time_minutes} min
                            </p>
                        </div>
                    </div>
                    {/* Share buttons placeholder */}
                    <div className="flex gap-2">
                        <button className="w-8 h-8 rounded-full bg-surface-50 flex items-center justify-center text-slate-400 hover:bg-slate-100 transition-colors">🔗</button>
                    </div>
                </div>
            </div>

            {/* Cover Image */}
            {post.cover_image_url && (
                <div className="rounded-[32px] overflow-hidden shadow-soft mb-12">
                    <img src={post.cover_image_url} alt="" className="w-full h-auto" />
                </div>
            )}

            {/* Content */}
            <ContentRenderer blocks={post.content} />

            {/* Footer CTA */}
            <div className="mt-16 bg-slate-900 rounded-[32px] p-8 md:p-12 text-center text-white relative overflow-hidden">
                <div className="relative z-10">
                    <h3 className="text-2xl font-bold mb-4">Ti è piaciuto l'articolo?</h3>
                    <p className="text-slate-400 mb-8 max-w-md mx-auto">Iscriviti alla piattaforma per accedere a simulazioni e materiali esclusivi.</p>
                    <Link to="/login" className="inline-block bg-white text-slate-900 px-8 py-3 rounded-full font-bold hover:scale-105 transition-transform">
                        Inizia Ora
                    </Link>
                </div>
                {/* Decor */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-3xl -mr-20 -mt-20"></div>
            </div>
        </div>
    );
}
