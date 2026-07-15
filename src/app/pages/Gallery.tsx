import { useState, useEffect } from 'react';
import { Upload, X } from 'lucide-react';
import { getGalleryImages, addGalleryImage, deleteGalleryImage } from '../../utils/storage';

export function Gallery() {
  const [images, setImages] = useState<string[]>([]);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  useEffect(() => {
    loadImages();
    const interval = setInterval(loadImages, 1000);
    return () => clearInterval(interval);
  }, []);

  const loadImages = () => {
    setImages(getGalleryImages());
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        addGalleryImage(result);
        loadImages();
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDelete = (imageUrl: string) => {
    deleteGalleryImage(imageUrl);
    loadImages();
  };

  return (
    <div className="min-h-screen bg-white dark:bg-[#1A1A1A]">
      {/* Hero */}
      <div className="bg-gradient-to-r from-[#FF6B35] to-[#E55A2B] text-white py-16 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="font-['Poppins'] font-bold text-4xl md:text-5xl mb-3">
            Our Gallery
          </h1>
          <p className="font-['Inter'] text-lg">
            See what our customers are loving! Share your food pics with us.
          </p>
        </div>
      </div>

      <div className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Upload Section */}
          <div className="mb-12 text-center">
            <label className="inline-flex items-center gap-2 bg-[#FF6B35] text-white px-8 py-4 rounded-xl hover:bg-[#E55A2B] transition-colors font-['Poppins'] font-bold cursor-pointer">
              <Upload className="w-5 h-5" />
              Upload Your Photo
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />
            </label>
            <p className="font-['Inter'] text-sm text-gray-600 dark:text-gray-400 mt-3">
              Share your experience! Upload photos from your phone or camera.
            </p>
          </div>

          {/* Gallery Grid */}
          {images.length === 0 ? (
            <div className="text-center py-20">
              <p className="font-['Inter'] text-lg text-gray-500">
                No images yet. Be the first to upload!
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {images.map((image, index) => (
                <div
                  key={index}
                  className="relative group aspect-square overflow-hidden rounded-xl bg-gray-100 dark:bg-gray-800 cursor-pointer"
                  onClick={() => setSelectedImage(image)}
                >
                  <img
                    src={image}
                    alt={`Gallery ${index + 1}`}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDelete(image);
                    }}
                    className="absolute top-2 right-2 p-2 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Image Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-4 right-4 p-2 bg-white rounded-full"
          >
            <X className="w-6 h-6" />
          </button>
          <img
            src={selectedImage}
            alt="Gallery"
            className="max-w-full max-h-full object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
}
