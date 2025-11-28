import { supabase } from "../config/supabaseClient.js";
import { uploadImage, deleteImage } from "../utils/imageUpload.js";

export const BrandModel = {
  async getAll() {
    const { data, error } = await supabase.from("brands").select("*");
    if (error) throw error;
    return data;
  },
  async create(payload) {
    const { data, error } = await supabase.from("brands").insert([payload]).select().single();
    if (error) throw error;
    return data;
  },
  async createWithImage(payload, file) {
    // Upload image first
    const imageData = await uploadImage(file, "brands", "images");
    
    // Add image URL to payload
    const payloadWithImage = {
      ...payload,
      logo_url: imageData.url
    };
    
    // Insert ke database
    const { data, error } = await supabase.from("brands").insert([payloadWithImage]).select().single();
    if (error) throw error;
    return data;
  },
  async update(id, payload) {
    const { data, error } = await supabase.from("brands").update(payload).eq("id", id).select().single();
    if (error) throw error;
    return data;
  },
  async updateWithImage(id, payload, file) {
    // Get existing brand to get old image path
    const { data: existingBrand, error: fetchError } = await supabase
      .from("brands")
      .select("*")
      .eq("id", id)
      .single();
    
    if (fetchError) throw fetchError;

    // Upload new image
    const imageData = await uploadImage(file, "brands", "images");
    
    // Delete old image if exists
    if (existingBrand.logo_url) {
      const oldImagePath = existingBrand.logo_url.split("/storage/v1/object/public/brands/")[1];
      if (oldImagePath) {
        await deleteImage(oldImagePath, "brands");
      }
    }
    
    // Update database with new image URL
    const payloadWithImage = {
      ...payload,
      logo_url: imageData.url
    };
    
    const { data, error } = await supabase.from("brands").update(payloadWithImage).eq("id", id).select().single();
    if (error) throw error;
    return data;
  },
  async remove(id) {
    // Get brand to get image path
    const { data: brand, error: fetchError } = await supabase
      .from("brands")
      .select("*")
      .eq("id", id)
      .single();
    
    if (fetchError) throw fetchError;

    // Delete image from storage
    if (brand.logo_url) {
      const imagePath = brand.logo_url.split("/storage/v1/object/public/brands/")[1];
      if (imagePath) {
        await deleteImage(imagePath, "brands");
      }
    }

    // Delete from database
    const { error } = await supabase.from("brands").delete().eq("id", id);
    if (error) throw error;
    return { message: "Brand deleted successfully" };
  }
};