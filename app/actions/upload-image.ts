export async function uploadImageToImgBB(
  formData: FormData
): Promise<{ success: boolean; url?: string; error?: string }> {
  try {
    const file = formData.get("image") as File;

    if (!file) {
      return { success: false, error: "No file provided" };
    }

    // Validate file type
    if (!file.type.startsWith("image/")) {
      return { success: false, error: "File must be an image" };
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      return { success: false, error: "File size must be less than 5MB" };
    }

    const uploadFormData = new FormData();
    uploadFormData.append("image", file);
    const IMGBB_API_KEY = "b4e4363fd99e252b335eeda30f2b12f0";
    const response = await fetch(
      `https://api.imgbb.com/1/upload?key=${IMGBB_API_KEY}`,
      {
        method: "POST",
        body: uploadFormData,
      }
    );

    if (!response.ok) {
      return { success: false, error: "Failed to upload image" };
    }

    const data = await response.json();
    return { success: true, url: data.data.url };
  } catch (error) {
    console.error("[v0] Image upload error:", error);
    return { success: false, error: "An error occurred during upload" };
  }
}
