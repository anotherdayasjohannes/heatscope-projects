
import React from 'react';

const TeaserSection = () => {
  const textStyle: React.CSSProperties = {
    alignSelf: 'stretch',
    color: '#FFF',
    fontFamily: 'DINPro, sans-serif',
    fontSize: 'clamp(18px, 2.5vw, 32px)',
    fontStyle: 'normal',
    fontWeight: 400,
    lineHeight: '150%',
  };

  return (
    <section
      data-layer-name="Teaser INDOOR OUTDOOR"
      style={{
        display: 'flex',
        width: '100%',
        padding: 'clamp(60px, 10vw, 160px) 5%',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 'clamp(50px, 7vw, 100px)',
        borderTop: '30px solid #FFF',
        borderBottom: '30px solid #FFF',
        background: '#9B9BA3',
      }}
    >
      <h2
        data-layer-name="projects. smart. heizen."
        style={{
          color: '#FFF',
          fontFamily: 'DINPro, sans-serif',
          fontSize: 'clamp(40px, 8vw, 100px)',
          fontWeight: 400,
          lineHeight: 'normal',
          textTransform: 'uppercase',
          textAlign: 'center',
        }}
      >
        projects. smart. heizen.
      </h2>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '50px',
          alignSelf: 'stretch',
          flexWrap: 'wrap',
          justifyContent: 'center',
        }}
      >
        <div style={{ flex: '1 1 400px', minWidth: '300px' }}>
          <img
            data-layer-name="ROOMS_PROJECTS_120x40_AB"
            style={{ width: '100%', height: 'auto' }}
            src="/images/ROOMS_PROJECTS_120x40_AB.png"
            alt="Heatscope Rooms Projects Teaser"
          />
        </div>
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            gap: '40px',
            flex: '1 1 500px',
            minWidth: '300px',
          }}
        >
          <p style={textStyle}>
            HEATSCOPE®. Das Infrarot-Heizerlebnis, das hochwertige Materialien, zeitloses Design und Effizienz auf einen Nenner bringt. Mit HEATSCOPE® ROOMS PROJECTS erweitern wir unser Portfolio um eine Lösung, die speziell für den objektbasierten Einsatz im Wohnungsbau entwickelt wurde: leistungsstark, langlebig und wirtschaftlich.
          </p>
          <p style={textStyle}>
            Die Produktreihe steht exklusiv Bauträgern und Investoren ab zehn Wohneinheiten zur Verfügung. Die Geräte überzeugen nicht nur durch ihre hochwertige Verarbeitung „Made in Germany“, sondern auch durch ihren hohen Strahlungswirkungsgrad und ein kompromisslos sicheres Systemdesign.
          </p>
          <p style={textStyle}>
            Für Investoren entscheidend: Auf jedes Heizpaneel geben wir 30 Jahre Garantie – ein Versprechen, das weit über Branchenstandard hinausgeht. Damit bieten wir Ihnen nicht nur technische Qualität, sondern auch die langfristige Sicherheit, die Sie für Ihre Projekte brauchen. Was zählt, ist die langfristige Zuverlässigkeit.
          </p>
        </div>
      </div>
    </section>
  );
};

export default TeaserSection;
