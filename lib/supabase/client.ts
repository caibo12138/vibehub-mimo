import { createClient } from "@supabase/supabase-js";

/**
 * 浏览器端 Supabase 客户端
 * 用于客户端组件和浏览器端数据请求
 */
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
