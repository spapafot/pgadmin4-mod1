/////////////////////////////////////////////////////////////
//
// pgAdmin 4 - PostgreSQL Tools
//
// Copyright (C) 2013 - 2026, The pgAdmin Development Team
// This software is released under the PostgreSQL Licence
//
//////////////////////////////////////////////////////////////

import PropTypes from 'prop-types';
import {
  Database,
  Folder,
  Key,
  Moon,
  Play,
  Save,
  Search,
  Settings,
  Shield,
  Sun,
  Table,
  User,
} from 'lucide-react';

const defaultSize = 16;

const icons = {
  Database,
  Folder,
  Key,
  Moon,
  Play,
  Save,
  Search,
  Settings,
  Shield,
  Sun,
  Table,
  User,
};

export default function ModernIcon({name, size, strokeWidth, ...props}) {
  const Icon = icons[name];

  if (!Icon) {
    return null;
  }

  return (
    <Icon
      aria-hidden={props['aria-label'] ? undefined : true}
      focusable="false"
      size={size}
      strokeWidth={strokeWidth}
      {...props}
    />
  );
}

ModernIcon.propTypes = {
  name: PropTypes.string.isRequired,
  size: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
  strokeWidth: PropTypes.number,
};

ModernIcon.defaultProps = {
  size: defaultSize,
  strokeWidth: 1.8,
};
