/////////////////////////////////////////////////////////////
//
// pgAdmin 4 - PostgreSQL Tools
//
// Copyright (C) 2013 - 2026, The pgAdmin Development Team
// This software is released under the PostgreSQL Licence
//
//////////////////////////////////////////////////////////////

/* The dark theme */
import {  darken, createTheme} from '@mui/material/styles';

const modernTokens = {
  background: '#0b0f17',
  surface: '#111827',
  surfaceHover: '#1f2937',
  textPrimary: '#f9fafb',
  textSecondary: '#9ca3af',
  border: '#374151',
  accent: '#60a5fa',
  accentSoft: '#1e3a5f',
  success: '#4ade80',
  successSoft: '#16351f',
  warning: '#fbbf24',
  warningSoft: '#3f2f12',
  danger: '#f87171',
  dangerSoft: '#3f1f24',
};

export default function(basicSettings) {
  return createTheme(basicSettings, {
    name: 'dark',
    palette: {
      default: {
        main: modernTokens.surface,
        contrastText: modernTokens.textPrimary,
        borderColor: modernTokens.border,
        disabledBorderColor: modernTokens.border,
        disabledContrastText: modernTokens.textPrimary,
        hoverMain: modernTokens.surfaceHover,
        hoverContrastText: modernTokens.textPrimary,
        hoverBorderColor: modernTokens.border,
      },
      primary: {
        main: modernTokens.accent,
        light: modernTokens.accentSoft,
        contrastText: '#fff',
        contrastTextLight: modernTokens.textPrimary,
        hoverMain: darken(modernTokens.accent, 0.25),
        hoverBorderColor: darken(modernTokens.accent, 0.25),
        hoverLight: darken(modernTokens.accentSoft, 0.25),
        disabledMain: modernTokens.accent,
      },
      success:  {
        main: modernTokens.success,
        light: modernTokens.successSoft,
        contrastText: '#000',
      },
      error: {
        main: modernTokens.danger,
        light: modernTokens.dangerSoft,
        contrastText: '#fff',
        lighter: modernTokens.surface,
        hoverMain: darken(modernTokens.danger, 0.25),
        hoverBorderColor: darken(modernTokens.danger, 0.25),
      },
      warning: {
        main: modernTokens.warning,
        light: modernTokens.warningSoft,
        contrastText: '#000',
      },
      info: {
        main: '#fde74c',
      },
      grey: {
        '200': modernTokens.surfaceHover,
        '400': modernTokens.surface,
        '600': modernTokens.border,
        '800': modernTokens.background,
        '900': modernTokens.textSecondary,
      },
      text: {
        primary: modernTokens.textPrimary,
        muted: modernTokens.textSecondary,
      },
      background: {
        paper: modernTokens.surface,
        default: modernTokens.background,
      }
    },
    custom: {
      checkbox: {
        borderColor: modernTokens.textSecondary,
        disabled: modernTokens.surfaceHover
      },
      icon: {
        main: modernTokens.surface,
        contrastText: modernTokens.textPrimary,
        borderColor: modernTokens.border,
        disabledMain: modernTokens.surface,
        disabledContrastText: modernTokens.textPrimary,
        disabledBorderColor: modernTokens.border,
        hoverMain: modernTokens.surfaceHover,
        hoverContrastText: modernTokens.textPrimary,
      }
    },
    otherVars: {
      modern: modernTokens,
      colorBrand: modernTokens.accent,
      hyperlinkColor: '#6CB4EE',
      surfaceBg: modernTokens.surface,
      surfaceHover: modernTokens.surfaceHover,
      selectedBg: modernTokens.accentSoft,
      focusRing: modernTokens.accent,
      focusRingShadow: '#60a5fa33',
      radiusSm: '4px',
      radiusMd: '8px',
      radiusLg: '12px',
      borderColor: modernTokens.border,
      inputBorderColor: modernTokens.border,
      inputDisabledBg: modernTokens.surface,
      errorColor: modernTokens.danger,
      headerBg: modernTokens.surface,
      activeBorder: modernTokens.accent,
      activeColor: modernTokens.accent,
      tableBg: modernTokens.surface,
      activeStepBg: modernTokens.accent,
      activeStepFg: '#FFFFFF',
      stepBg: '#FFFFFF',
      stepFg: '#000',
      toggleBtnBg: '#000',
      editorToolbarBg: modernTokens.surface,
      qtDatagridBg: modernTokens.background,
      qtDatagridSelectFg: modernTokens.textPrimary,
      cardHeaderBg: modernTokens.surface,
      colorFg: modernTokens.textPrimary,
      emptySpaceBg: modernTokens.background,
      textMuted: modernTokens.textSecondary,
      erdCanvasBg: modernTokens.background,
      erdGridColor: modernTokens.border,
      noteBg: modernTokens.border,
      scroll: {
        baseColor: '#616161',
        barBackgroundColor: '#61616133',
        thumbBackground:'#616161b3'
      },
      schemaDiff: {
        diffRowColor: '#807a48',
        sourceRowColor: '#402025',
        targetRowColor: '#6b5438',
        diffColorFg: modernTokens.textPrimary,
        diffSelectFG: modernTokens.textPrimary,
        diffSelCheckbox: modernTokens.accentSoft
      },
      editor: {
        fg: modernTokens.textPrimary,
        bg: modernTokens.background,
        selectionBg: modernTokens.accentSoft,
        keyword: '#db7c74',
        number: '#7fcc5c',
        string: '#e4e487',
        variable: '#7dc9f1',
        type: '#BBBB2A',
        comment: '#7fcc5c',
        punctuation: '#d6aaaa',
        operator: '#d6aaaa',
        name: '#7dc9f1',
        ////
        foldmarker: '#0000FF',
        activeline: modernTokens.surface,
        activelineLight: modernTokens.surface,
        currentQueryBorderColor: modernTokens.accent,
        guttersBg: modernTokens.surface,
        guttersFg: modernTokens.textSecondary,
      },
      tree: {
        textFg: modernTokens.textPrimary,
        inputBg: modernTokens.background,
        fgHover: modernTokens.textPrimary,
        bgHover: modernTokens.surfaceHover,
        textHoverFg: modernTokens.textPrimary,
        bgSelected: modernTokens.accentSoft,
      }
    }
  });
}
