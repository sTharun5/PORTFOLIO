import { ImageResponse } from 'next/og';

export const alt = 'Tharun S — Data Engineering Intern @ Aptean (TLX) & GenAI Specialist';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#f7f5f1',
          padding: '64px 72px',
          border: '12px solid #2f355c',
          position: 'relative',
          fontFamily: 'sans-serif',
        }}
      >
        {/* Top Row: Monogram + Status */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '100%',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
            <span
              style={{
                fontSize: 64,
                fontWeight: 700,
                color: '#2f355c',
                letterSpacing: '-0.04em',
              }}
            >
              ts
            </span>
            <span
              style={{
                width: 14,
                height: 14,
                borderRadius: 999,
                backgroundColor: '#e7472b',
              }}
            />
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              backgroundColor: '#ffffff',
              border: '2px solid rgba(47, 53, 92, 0.2)',
              padding: '10px 20px',
              fontSize: 18,
              color: '#2f355c',
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
            }}
          >
            <span
              style={{
                width: 10,
                height: 10,
                borderRadius: 999,
                backgroundColor: '#e7472b',
              }}
            />
            <span>Aptean (TLX) · Coimbatore, IN</span>
          </div>
        </div>

        {/* Center Headline */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <div
            style={{
              fontSize: 22,
              color: '#e7472b',
              letterSpacing: '0.24em',
              textTransform: 'uppercase',
              fontWeight: 700,
            }}
          >
            Data Engineering &amp; GenAI Portfolio
          </div>
          <div
            style={{
              fontSize: 84,
              fontWeight: 800,
              color: '#2f355c',
              lineHeight: 1.05,
              letterSpacing: '-0.02em',
            }}
          >
            Tharun S
          </div>
          <div
            style={{
              fontSize: 30,
              color: '#4a5070',
              maxWidth: '880px',
              lineHeight: 1.35,
            }}
          >
            Enterprise T-SQL Synchronization · Model Context Protocol (MCP) Agents · Microsoft Fabric
          </div>
        </div>

        {/* Bottom Stats Bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: '2px solid rgba(47, 53, 92, 0.16)',
            paddingTop: '24px',
            fontSize: 20,
            color: '#2f355c',
          }}
        >
          <div style={{ display: 'flex', gap: '48px' }}>
            <div style={{ display: 'flex', gap: '8px' }}>
              <span style={{ fontWeight: 800 }}>8.95</span>
              <span style={{ color: '#4a5070' }}>B.Tech CGPA</span>
            </div>
            <div style={{ display: 'flex', gap: '8px' }}>
              <span style={{ fontWeight: 800, color: '#e7472b' }}>Top 1%</span>
              <span style={{ color: '#4a5070' }}>NPTEL Java</span>
            </div>
            <div style={{ display: 'flex', gap: '8px' }}>
              <span style={{ fontWeight: 800 }}>300+</span>
              <span style={{ color: '#4a5070' }}>LeetCode</span>
            </div>
          </div>

          <div
            style={{
              fontSize: 18,
              color: '#4a5070',
              letterSpacing: '0.1em',
            }}
          >
            github.com/sTharun5
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
