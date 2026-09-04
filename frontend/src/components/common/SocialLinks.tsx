import {
  InstagramOutlined,
  SendOutlined,
  WhatsAppOutlined,
  YoutubeOutlined,
} from "@ant-design/icons";
import React, { memo } from "react";
import styled from "styled-components";

const Container = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;

  a {
    font-size: 16px;
    color: inherit;
    transition: all 0.2s ease;

    &:hover {
      color: #d97a2b;
      transform: translateY(-1px);
    }
  }
`;

interface SocialLink {
  platform: "instagram" | "whatsapp" | "telegram" | "youtube" | "vk";
  url: string;
  label: string;
  isActive: boolean;
}

const iconMap: Record<SocialLink["platform"], React.ReactNode> = {
  instagram: <InstagramOutlined />,
  whatsapp: <WhatsAppOutlined />,
  telegram: <SendOutlined />,
  youtube: <YoutubeOutlined />,
  vk: (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
      <path d="M12.5 4.5c-5.5 0-10 4.5-10 10s4.5 10 10 10 10-4.5 10-10-4.5-10-10-10zm4.4 14.4c-.7.7-1.5.7-2.2 0l-2.2-2.2-2.2 2.2c-.7.7-1.5.7-2.2 0-.7-.7-.7-1.5 0-2.2l2.2-2.2-2.2-2.2c-.7-.7-.7-1.5 0-2.2.7-.7 1.5-.7 2.2 0l2.2 2.2 2.2-2.2c.7-.7 1.5-.7 2.2 0 .7.7.7 1.5 0 2.2l-2.2 2.2 2.2 2.2c.7.7.7 1.5 0 2.2z" />
    </svg>
  ),
};

interface SocialLinksProps {
  links: SocialLink[];
}

export const SocialLinks = memo(({ links }: SocialLinksProps) => {
  const activeLinks = links.filter((link) => link.isActive);

  if (activeLinks.length === 0) return null;

  return (
    <Container>
      {activeLinks.map((link, index) => (
        <a key={index} href={link.url} aria-label={link.label}>
          {iconMap[link.platform]}
        </a>
      ))}
    </Container>
  );
});

SocialLinks.displayName = "SocialLinks";
