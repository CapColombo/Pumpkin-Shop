import { Collapse } from "antd";
import { memo } from "react";
import { faqItems } from "../../config/faq";
import {
  Section,
  SectionSubtitle,
  SectionTitle,
} from "../../styles/pages/Home.styles";

export const FAQSection = memo(() => {
  return (
    <Section>
      <SectionTitle>Частые вопросы</SectionTitle>
      <SectionSubtitle>Об этом нас спрашивают чаще всего</SectionSubtitle>
      <Collapse
        items={faqItems}
        bordered={false}
        style={{ background: "transparent", maxWidth: 900 }}
        expandIconPlacement="end"
      />
    </Section>
  );
});

FAQSection.displayName = "FAQSection";
