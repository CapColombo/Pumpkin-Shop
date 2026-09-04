import { MailOutlined, PhoneOutlined } from "@ant-design/icons";
import { memo } from "react";
import styled from "styled-components";

const Container = styled.div`
  display: flex;
  align-items: center;
  gap: 24px;

  a {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    color: inherit;
    text-decoration: none;
    transition: color 0.2s ease;

    &:hover {
      color: #d97a2b;
    }
  }
`;

interface ContactInfoProps {
  phone: string;
  email: string;
}

export const ContactInfo = memo(({ phone, email }: ContactInfoProps) => {
  return (
    <Container>
      <a href={`tel:${phone.replace(/[^0-9+]/g, "")}`}>
        <PhoneOutlined /> {phone}
      </a>
      <a href={`mailto:${email}`}>
        <MailOutlined /> {email}
      </a>
    </Container>
  );
});

ContactInfo.displayName = "ContactInfo";
