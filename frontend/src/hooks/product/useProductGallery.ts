import { useCallback, useState } from "react";
import { PRODUCT_PLACEHOLDER_IMAGE } from "../../constants/product";

interface UseProductGalleryReturn {
  images: string[];
  currentImageIndex: number;
  hasMultipleImages: boolean;
  setCurrentImageIndex: (index: number) => void;
  handlePrevImage: () => void;
  handleNextImage: () => void;
  handleThumbnailClick: (index: number) => void;
}

export const useProductGallery = (
  productImages: string[] = [],
): UseProductGalleryReturn => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const images = productImages?.length
    ? productImages
    : [PRODUCT_PLACEHOLDER_IMAGE];

  const hasMultipleImages = images.length > 1;

  const handlePrevImage = useCallback(() => {
    setCurrentImageIndex((prev) => (prev > 0 ? prev - 1 : images.length - 1));
  }, [images.length]);

  const handleNextImage = useCallback(() => {
    setCurrentImageIndex((prev) => (prev < images.length - 1 ? prev + 1 : 0));
  }, [images.length]);

  const handleThumbnailClick = useCallback((index: number) => {
    setCurrentImageIndex(index);
  }, []);

  return {
    images,
    currentImageIndex,
    hasMultipleImages,
    setCurrentImageIndex,
    handlePrevImage,
    handleNextImage,
    handleThumbnailClick,
  };
};
