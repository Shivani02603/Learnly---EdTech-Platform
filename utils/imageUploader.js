const cloudinary = require("cloudinary").v2;

exports.uploadImageToCloudinary = async (file, folder, height, quality) => {
  try {
    const options = { folder };

    // Add height and quality if provided
    if (height) {
      options.height = height;
    }

    if (quality) {
      options.quality = quality;
    }

    options.resource_type = "auto"; // handles images, videos, etc.

    // Upload to Cloudinary
    return await cloudinary.uploader.upload(file.tempFilePath, options);
    
  } catch (error) {
    console.error("Error while uploading image to Cloudinary:", error);
    throw error; // Let the controller handle the response
  }
};
