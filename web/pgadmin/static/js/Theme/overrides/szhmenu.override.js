/////////////////////////////////////////////////////////////
//
// pgAdmin 4 - PostgreSQL Tools
//
// Copyright (C) 2013 - 2026, The pgAdmin Development Team
// This software is released under the PostgreSQL Licence
//
//////////////////////////////////////////////////////////////

export default function szhMenuOverride(theme) {
  return {
    '& .szh-menu': {
      padding: '4px',
      zIndex: 1081,
      backgroundColor: theme.otherVars.surfaceBg,
      color: theme.palette.text.primary,
      border: `1px solid ${theme.otherVars.borderColor}`,
      borderRadius: theme.otherVars.radiusMd,
      boxShadow: theme.name == 'dark'
        ? '0 12px 32px rgba(0, 0, 0, 0.4)'
        : '0 12px 32px rgba(17, 24, 39, 0.12)',
    },
    '& .szh-menu__divider': {
      margin: 0,
      background: theme.otherVars.borderColor,
    },
    '& .szh-menu__item': {
      display: 'flex',
      alignItems: 'center',
      minHeight: '28px',
      padding: '4px 10px',
      borderRadius: theme.otherVars.radiusSm,
      '&:after': {
        right: '0.75rem',
      },
      '&.szh-menu__item--active, &.szh-menu__item--hover': {
        backgroundColor: theme.otherVars.selectedBg,
        color: theme.palette.text.primary,
      },
      '&.szh-menu__item--disabled':{
        color: theme.palette.text.muted,
        backgroundColor: 'transparent',
      }
    }
  };
}
