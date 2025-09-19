
import React from 'react';

// A reusable component for footer links
const FooterLink = ({ href = '#', children }) => (
  <a href={href} style={{ color: '#FFF', fontFamily: 'Lato, sans-serif', fontSize: '16px', textDecoration: 'none', lineHeight: '150%' }}>
    {children}
  </a>
);

// A reusable component for footer column titles
const FooterTitle = ({ children }) => (
  <h3 style={{ color: '#C2C2C2', fontFamily: 'Lato, sans-serif', fontSize: '14px', fontWeight: 400, letterSpacing: '2.8px', textTransform: 'uppercase' }}>
    {children}
  </h3>
);

const Footer = () => {
  return (
    <footer
      data-component-name="Footer XL"
      style={{
        display: 'flex',
        width: '100%',
        padding: '40px 5%',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '32px',
        background: '#1C1B1B',
      }}
    >
      {/* Top section with links */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'flex-start',
          gap: '40px',
          alignSelf: 'stretch',
          flexWrap: 'wrap',
        }}
      >
        {/* Link Columns */}
        <div style={{ display: 'flex', flex: '3 1 600px', alignItems: 'flex-start', gap: '40px', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', minWidth: '180px', flex: '1', flexDirection: 'column', alignItems: 'flex-start', gap: '8px' }}>
                <FooterTitle>Produkte</FooterTitle>
                <FooterLink>Produktfinder</FooterLink>
                <FooterLink>Infrarotstrahler (Air)</FooterLink>
                <FooterLink>Infrarotheizungen (Rooms)</FooterLink>
                <FooterLink>Zubehör</FooterLink>
                <FooterLink>Heizen mit Infrarot</FooterLink>
            </div>
            <div style={{ display: 'flex', minWidth: '180px', flex: '1', flexDirection: 'column', alignItems: 'flex-start', gap: '8px' }}>
                <FooterTitle>Für Kunden</FooterTitle>
                <FooterLink>Zahlung & Versand</FooterLink>
                <FooterLink>Rücksendungen</FooterLink>
                <FooterLink>FAQ</FooterLink>
                <FooterLink>Über uns</FooterLink>
                <FooterLink>Service/Kontakt</FooterLink>
            </div>
            <div style={{ display: 'flex', minWidth: '180px', flex: '1', flexDirection: 'column', alignItems: 'flex-start', gap: '8px' }}>
                <FooterTitle>Rechtliche Infos</FooterTitle>
                <FooterLink>Impressum</FooterLink>
                <FooterLink>AGB & Kundeninformation</FooterLink>
                <FooterLink>Datenschutz</FooterLink>
                <FooterLink>Widerrufsrecht</FooterLink>
                <FooterLink>Cookie Einstellungen</FooterLink>
            </div>
        </div>

        {/* Contact Column */}
        <div style={{ display: 'flex', minWidth: '200px', flex: '1 1 200px', flexDirection: 'column', alignItems: 'flex-start', gap: '8px' }}>
            <FooterTitle>Kontakt</FooterTitle>
            <div style={{ color: '#FFF', fontFamily: 'Lato, sans-serif', fontSize: '16px', lineHeight: '150%' }}>
                Heatscope GmBH<br />
                Kramergasse 32, 82054 Sauerlach<br />
                shop@heatscope.com<br />
                +49 8104-647 092 88
            </div>
        </div>
      </div>

      {/* Bottom section with legal text */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          gap: '24px',
          alignSelf: 'stretch',
          color: '#C2C2C2',
          fontFamily: 'Lato, sans-serif',
          fontSize: '14px',
          lineHeight: '157%',
        }}
      >
        <p>
            „Gemäß EU Verordnung 2015/1188 zur Ökodesign-Richtlinie 2009/125/EG ist die Bedienungvon Heatscope Geräten bei Einsatz in geschlossenen Räumen zwingend mittels einer zertifizierten Thermostatsteuerung (z.B. „DeltaDore“ oder „Salus“) erforderlich.“
        </p>
        <p>© Heatscope Shop</p>
      </div>
    </footer>
  );
};

export default Footer;
