import { ReloadOutlined } from "@ant-design/icons";
import { Button, Carousel } from "antd";
import { memo } from "react";
import {
  BannerDescription,
  BannerSlide,
  BannerSubtitle,
  BannerText,
  BannerTitle,
  StyledSection,
} from "../../styles/components/BannerCarousel.styles";
import { colors } from "../../styles/theme";
import { Banner } from "../../types";

interface BannerCarouselProps {
  banners: Banner[];
}

export const BannerCarousel = memo(({ banners }: BannerCarouselProps) => {
  if (banners.length === 0) return null;

  return (
    <StyledSection>
      <Carousel autoplay dots>
        {banners.map((banner) => (
          <BannerSlide
            key={banner.id}
            style={{ position: "relative", backgroundColor: "#f5ede4" }}
          >
            <img
              src={banner.image}
              alt={banner.title}
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                objectFit: "cover",
              }}
            />
            <BannerText>
              <BannerTitle>{banner.title}</BannerTitle>
              <BannerSubtitle>{banner.subtitle}</BannerSubtitle>
              <BannerDescription>{banner.text}</BannerDescription>
              <Button
                size="large"
                type="primary"
                href={banner.link || "/catalog"}
                icon={<ReloadOutlined />}
                style={{ background: colors.text, borderColor: colors.text }}
              >
                {banner.buttonText || "Перейти"}
              </Button>
            </BannerText>
          </BannerSlide>
        ))}
      </Carousel>
    </StyledSection>
  );
});

BannerCarousel.displayName = "BannerCarousel";
