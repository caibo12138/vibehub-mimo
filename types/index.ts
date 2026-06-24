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
  author_id: string;
  bounty_amount: number;
  status: DemandStatus;
  view_count: number;
  created_at: string;
  updated_at: string;
}

/**
 * 作品数据结构
 */
export interface Work {
  id: string;
  title: string;
  description: string;
  author_id: string;
  demo_url: string | null;
  source_url: string | null;
  is_open_source: boolean;
  price: number;
  endorsement_count: number;
  view_count: number;
  created_at: string;
  updated_at: string;
}

/**
 * 用户资料数据结构
 */
export interface Profile {
  id: string;
  username: string;
  display_name: string | null;
  avatar_url: string | null;
  bio: string | null;
  reputation: number;
  created_at: string;
  updated_at: string;
}

/**
 * 评论数据结构
 */
export interface Comment {
  id: string;
  content: string;
  author_id: string;
  demand_id: string | null;
  work_id: string | null;
  parent_id: string | null;
  created_at: string;
  updated_at: string;
}

/**
 * 标签数据结构
 */
export interface Tag {
  id: string;
  name: string;
  usage_count: number;
  created_at: string;
}

/**
 * 钱包数据结构
 */
export interface Wallet {
  id: string;
  user_id: string;
  balance: number;
  total_earned: number;
  total_spent: number;
  created_at: string;
  updated_at: string;
}

/**
 * 交易记录数据结构
 */
export interface Transaction {
  id: string;
  wallet_id: string;
  amount: number;
  type: "credit" | "debit";
  description: string | null;
  related_demand_id: string | null;
  related_work_id: string | null;
  created_at: string;
}

/**
 * 背书数据结构
 */
export interface Endorsement {
  id: string;
  work_id: string;
  user_id: string;
  created_at: string;
}

/**
 * 需求-作品关联状态
 */
export type DemandWorkStatus = "pending" | "accepted" | "rejected";

/**
 * 需求-作品关联数据结构
 */
export interface DemandWork {
  id: string;
  demand_id: string;
  work_id: string;
  status: DemandWorkStatus;
  created_at: string;
  updated_at: string;
}
