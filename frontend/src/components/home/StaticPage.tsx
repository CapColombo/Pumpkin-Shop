import { Button } from "antd";
import { memo } from "react";
import { useNavigate } from "react-router-dom";
import { staticPages } from "../../config/staticPages";
import {
  Section,
  SectionSubtitle,
  SectionTitle,
} from "../../styles/pages/Home.styles";

interface StaticPageProps {
  section: keyof typeof staticPages;
}

export const StaticPage = memo(({ section }: StaticPageProps) => {
  const navigate = useNavigate();
  const page = staticPages[section];

  return (
    <Section>
      <SectionTitle>{page.title}</SectionTitle>
      <SectionSubtitle>{page.content}</SectionSubtitle>
      <Button type="primary" onClick={() => navigate(-1)}>
        Назад
      </Button>
    </Section>
  );
});

StaticPage.displayName = "StaticPage";
