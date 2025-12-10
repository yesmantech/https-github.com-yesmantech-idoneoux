import { supabase } from "./supabaseClient";

export interface Category {
  id: string;
  slug: string;
  title: string;
  description: string;
  home_banner_url?: string;
  inner_banner_url?: string;
  is_new?: boolean;
}

export const getCategories = async (): Promise<Category[]> => {
  const { data, error } = await supabase
    .from("categories")
    .select("*")
    .order("title");

  if (error) {
    console.error("Error fetching categories:", error);
    return [];
  }

  return (data || []).map((c: any) => ({
    id: c.id,
    slug: c.slug,
    title: c.title,
    description: c.description || "",
    home_banner_url: c.home_banner_url || undefined,
    inner_banner_url: c.inner_banner_url || undefined,
    is_new: c.is_new || false,
  }));
};