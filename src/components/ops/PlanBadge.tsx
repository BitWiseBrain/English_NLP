import React from 'react';

interface PlanBadgeProps {
  plan: string;
  role?: string;
}

export const PlanBadge: React.FC<PlanBadgeProps> = ({ plan, role }) => {
  const isPro = plan.toLowerCase() === 'pro';
  const isAdmin = role?.toLowerCase() === 'admin';

  const badgeStyle: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    padding: '4px 10px',
    borderRadius: '6px',
    fontSize: '10px',
    fontWeight: 700,
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
    fontFamily: '"Orbitron", sans-serif',
    border: '1px solid',
    marginLeft: '12px',
    boxShadow: isPro ? '0 0 10px rgba(0, 229, 255, 0.3)' : 'none',
  };

  const themes = {
    free: {
      background: 'rgba(255, 255, 255, 0.05)',
      color: 'rgba(255, 255, 255, 0.6)',
      borderColor: 'rgba(255, 255, 255, 0.1)',
    },
    pro: {
      background: 'rgba(0, 229, 255, 0.12)',
      color: '#00e5ff',
      borderColor: 'rgba(0, 229, 255, 0.4)',
    },
    admin: {
      background: 'rgba(255, 0, 68, 0.12)',
      color: '#ff0044',
      borderColor: 'rgba(255, 0, 68, 0.4)',
    },
  };

  const currentTheme = isAdmin ? themes.admin : (isPro ? themes.pro : themes.free);

  return (
    <div style={{ ...badgeStyle, ...currentTheme }}>
      {isAdmin ? 'ADMIN' : (isPro ? 'PRO' : 'FREE')}
    </div>
  );
};
