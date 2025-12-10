
export type BlogPostStatus = 'draft' | 'scheduled' | 'published' | 'archived';

export interface BlogCategory {
    id: string;
    slug: string;
    name: string;
    description: string | null;
    sort_order: number;
}

export interface BlogAuthor {
    id: string;
    display_name: string;
    avatar_url: string | null;
}

export interface BlogPost {
    id: string;
    slug: string;
    title: string;
    subtitle: string | null;
    status: BlogPostStatus;
    content: any[]; // JSON content blocks
    cover_image_url: string | null;
    category_id: string | null;
    reading_time_minutes: number;
    published_at: string | null;
    updated_at: string;
    is_featured: boolean;
    // Relations
    category?: BlogCategory;
    author?: BlogAuthor;
    // SEO
    seo_title?: string | null;
    seo_description?: string | null;
    canonical_url?: string | null;
    og_image_url?: string | null;
    is_noindex?: boolean;
}

export const STATUS_CONFIG: Record<BlogPostStatus, { label: string; color: string; bgColor: string }> = {
    draft: { label: 'Bozza', color: 'text-slate-600', bgColor: 'bg-slate-100' },
    scheduled: { label: 'Programmato', color: 'text-blue-600', bgColor: 'bg-blue-100' },
    published: { label: 'Pubblicato', color: 'text-emerald-600', bgColor: 'bg-emerald-100' },
    archived: { label: 'Archiviato', color: 'text-amber-600', bgColor: 'bg-amber-100' },
};
