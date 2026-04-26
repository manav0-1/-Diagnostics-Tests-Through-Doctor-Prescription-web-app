const cloudinary = require('cloudinary').v2;

// Cloudinary connection configuration
// It depends on environment variables being set before being called
const configureCloudinary = () => {
    cloudinary.config({
        cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
        api_key: process.env.CLOUDINARY_API_KEY,
        api_secret: process.env.CLOUDINARY_API_SECRET,
    });
};

module.exports = { cloudinary, configureCloudinary };
