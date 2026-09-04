import { LeftOutlined, RightOutlined } from "@ant-design/icons";
import { memo } from "react";
import {
  CarouselArrow,
  ImageWrapper,
  ThumbnailImage,
  ThumbnailsWrapper,
} from "../../styles/pages/Product.styles";

interface ProductGalleryProps {
  images: string[];
  currentImageIndex: number;
  hasMultipleImages: boolean;
  productName: string;
  onPrev: () => void;
  onNext: () => void;
  onThumbnailClick: (index: number) => void;
}

export const ProductGallery = memo(
  ({
    images,
    currentImageIndex,
    hasMultipleImages,
    productName,
    onPrev,
    onNext,
    onThumbnailClick,
  }: ProductGalleryProps) => {
    return (
      <ImageWrapper>
        <div style={{ position: "relative", width: "100%", height: "100%" }}>
          {hasMultipleImages && (
            <CarouselArrow
              direction="left"
              onClick={onPrev}
              aria-label="Предыдущее изображение"
            >
              <LeftOutlined />
            </CarouselArrow>
          )}

          <img
            src={images[currentImageIndex]}
            alt={productName}
            loading="lazy"
            style={{ width: "100%", height: "100%", objectFit: "contain" }}
            onError={(e) => {
              (e.target as HTMLImageElement).src = "/images/placeholder.png";
            }}
          />

          {hasMultipleImages && (
            <CarouselArrow
              direction="right"
              onClick={onNext}
              aria-label="Следующее изображение"
            >
              <RightOutlined />
            </CarouselArrow>
          )}
        </div>

        {hasMultipleImages && (
          <ThumbnailsWrapper>
            {images.map((img, index) => (
              <ThumbnailImage
                key={index}
                src={img}
                alt={`Фото ${index + 1}`}
                $active={index === currentImageIndex}
                onClick={() => onThumbnailClick(index)}
                onError={(e) => {
                  (e.target as HTMLImageElement).src =
                    "/images/placeholder.png";
                }}
              />
            ))}
          </ThumbnailsWrapper>
        )}
      </ImageWrapper>
    );
  },
);

ProductGallery.displayName = "ProductGallery";
