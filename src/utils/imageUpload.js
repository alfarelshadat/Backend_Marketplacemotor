import { supabase } from "../config/supabaseClient.js";
import path from "path";

// Upload image ke Supabase Storage
export const uploadImage = async (file, bucket, folder) => {
  if (!file) {
    throw new Error("File tidak ditemukan");
  }

  // Validate file type
  const allowedMimes = ["image/jpeg", "image/png", "image/webp", "image/gif"];
  if (!allowedMimes.includes(file.mimetype)) {
    throw new Error("File harus berupa gambar (JPEG, PNG, WebP, atau GIF)");
  }

  // Validate file size (max 5MB)
  const maxSize = 5 * 1024 * 1024; // 5MB
  if (file.size > maxSize) {
    throw new Error("Ukuran file tidak boleh lebih dari 5MB");
  }

  try {
    // Generate unique filename
    const timestamp = Date.now();
    const ext = path.extname(file.originalname);
    const filename = `${folder}/${timestamp}${ext}`;

    // Upload ke Supabase Storage
    const { data, error } = await supabase.storage
      .from(bucket)
      .upload(filename, file.buffer, {
        contentType: file.mimetype,
      });

    if (error) throw error;

    // Get public URL
    const { data: publicData } = supabase.storage
      .from(bucket)
      .getPublicUrl(filename);

    return {
      filename: data.path,
      url: publicData.publicUrl,
    };
  } catch (error) {
    throw new Error(`Upload gagal: ${error.message}`);
  }
};

// Delete image dari Supabase Storage
export const deleteImage = async (filePath, bucket) => {
  if (!filePath) {
    return;
  }

  try {
    const { error } = await supabase.storage
      .from(bucket)
      .remove([filePath]);

    if (error) throw error;
  } catch (error) {
    console.error(`Gagal menghapus file: ${error.message}`);
    // Don't throw error, just log it
  }
};
