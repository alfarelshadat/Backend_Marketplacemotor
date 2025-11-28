import { supabase } from "../config/supabaseClient.js";

export const ReviewModel = {
  async getAll() {
    const { data, error } = await supabase.from("reviews").select("*");
    if (error) throw error;
    return data;
  },
  async create(payload) {
    const { data, error } = await supabase.from("reviews").insert([payload]).select().single();
    if (error) throw error;
    return data;
  },
  async update(id, payload) {
    const { data, error } = await supabase.from("reviews").update(payload).eq("id", id).select().single();
    if (error) throw error;
    return data;
  },
  async remove(id) {
    const { error } = await supabase.from("reviews").delete().eq("id", id);
    if (error) throw error;
    return { message: "Review deleted successfully" };
  }
};