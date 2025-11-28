import { supabase } from "../config/supabaseClient.js";
import { uploadImage, deleteImage } from "../utils/imageUpload.js";

export const MotorcycleModel = {
  async getAll() {
    const { data, error } = await supabase
      .from("motorcycles")
      .select("*, brands(name)"); 
    if (error) throw error;
    return data;
  },
  async create(payload) {
    const { data, error } = await supabase.from("motorcycles").insert([payload]).select().single();
    if (error) throw error;
    return data;
  },
  async createWithImage(payload, file) {
    // Upload image first
    const imageData = await uploadImage(file, "motorcycles", "images");
    
    // Add image URL to payload
    const payloadWithImage = {
      ...payload,
      logo_url: imageData.url
    };
    
    // Insert ke database
    const { data, error } = await supabase.from("motorcycles").insert([payloadWithImage]).select().single();
    if (error) throw error;
    return data;
  },
  async update(id, payload) {
    const { data, error } = await supabase.from("motorcycles").update(payload).eq("id", id).select().single();
    if (error) throw error;
    return data;
  },
  async updateWithImage(id, payload, file) {
    // Get existing motorcycle to get old image path
    const { data: existingMotorcycle, error: fetchError } = await supabase
      .from("motorcycles")
      .select("*")
      .eq("id", id)
      .single();
    
    if (fetchError) throw fetchError;

    // Upload new image
    const imageData = await uploadImage(file, "motorcycles", "images");
    
    // Delete old image if exists
    if (existingMotorcycle.logo_url) {
      const oldImagePath = existingMotorcycle.logo_url.split("/storage/v1/object/public/motorcycles/")[1];
      if (oldImagePath) {
        await deleteImage(oldImagePath, "motorcycles");
      }
    }
    
    // Update database with new image URL
    const payloadWithImage = {
      ...payload,
      logo_url: imageData.url
    };
    
    const { data, error } = await supabase.from("motorcycles").update(payloadWithImage).eq("id", id).select().single();
    if (error) throw error;
    return data;
  },
  async remove(id) {
    // Get motorcycle to get image path
    const { data: motorcycle, error: fetchError } = await supabase
      .from("motorcycles")
      .select("*")
      .eq("id", id)
      .single();
    
    if (fetchError) throw fetchError;

    // Delete image from storage
    if (motorcycle.logo_url) {
      const imagePath = motorcycle.logo_url.split("/storage/v1/object/public/motorcycles/")[1];
      if (imagePath) {
        await deleteImage(imagePath, "motorcycles");
      }
    }

    // Delete from database
    const { error } = await supabase.from("motorcycles").delete().eq("id", id);
    if (error) throw error;
    return { message: "Motorcycle deleted successfully" };
  }
};