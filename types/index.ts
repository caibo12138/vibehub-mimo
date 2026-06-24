/**
 * 需求状态枚举
 */
export type DemandStatus = "pending" | "in_progress" | "completed";

/**
 * 需求数据结构
 */
export interface Demand {
  id: string;
  title: string;
  description: string;
  status: DemandStatus;
  bounty: number;
  category: string;
  author_id: string;
  created_at: string;
  updated_at: string;
}

/**
 * 作品数据结构
 */
export interface Work {
  id: string;
  name: string;
  summary: string;
  description: string;
  demo_url: string;
  download_url: string;
  is_open_source: boolean;
  price: number;
  author_id: string;
  created_at: string;
  updated_at: string;
}

/**
 * 用户资料数据结构
 */
export interface Profile {
  id: string;
  username: string;
  avatar_url: string;
  reputation: number;
  level: number;
  created_at: string;
}

/**
 * 评论数据结构
 */
export interface Comment {
  id: string;
  content: string;
  author_id: string;
  demand_id?: string;
  work_id?: string;
  parent_id?: string;
  created_at: string;
}
