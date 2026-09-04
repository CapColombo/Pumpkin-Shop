import { MailOutlined, PhoneOutlined } from "@ant-design/icons";
import React from "react";
import { Link } from "react-router-dom";
import { useSettings } from "../../hooks/useSettings";
import {
  Bottom,
  Col,
  ContactLink,
  FooterWrap,
  Inner,
} from "../../styles/components/Footer.styles";
import { SocialLinks } from "../common/SocialLinks";

const Footer: React.FC = () => {
  const { settings, loading } = useSettings();

  if (loading || !settings.isActive) return null;

  const year = new Date().getFullYear();

  return (
    <FooterWrap>
      <Inner>
        <Col>
          <h4>{settings.shopName}</h4>
          <p>{settings.shopDescription}</p>
          <SocialLinks links={settings.socialLinks} />
        </Col>

        <Col>
          <h4>Навигация</h4>
          <Link to="/catalog">Каталог</Link>
          {settings.navLinks
            .filter((l) => l.isActive)
            .map((link) => (
              <Link key={link.path} to={link.path}>
                {link.label}
              </Link>
            ))}
        </Col>

        <Col>
          <h4>Покупателям</h4>
          {settings.footerLinks
            .filter((l) => l.isActive)
            .map((link) => (
              <Link key={link.path} to={link.path}>
                {link.label}
              </Link>
            ))}
        </Col>

        <Col>
          <h4>Контакты</h4>
          <ContactLink href={`tel:${settings.phone.replace(/[^0-9+]/g, "")}`}>
            <PhoneOutlined /> {settings.phone}
          </ContactLink>
          <ContactLink href={`mailto:${settings.email}`}>
            <MailOutlined /> {settings.email}
          </ContactLink>
          <p>{settings.workingHours}</p>
        </Col>
      </Inner>

      <Bottom>
        <span>
          © {year} Интернет-магазин «{settings.shopName}»
        </span>
        <span>
          {settings.companyName}, ОГРНИП {settings.ogrnip}, ИНН {settings.inn}
        </span>
      </Bottom>
    </FooterWrap>
  );
};

export default Footer;
