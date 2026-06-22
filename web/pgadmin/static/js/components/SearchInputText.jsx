/////////////////////////////////////////////////////////////
//
// pgAdmin 4 - PostgreSQL Tools
//
// Copyright (C) 2013 - 2026, The pgAdmin Development Team
// This software is released under the PostgreSQL Licence
//
//////////////////////////////////////////////////////////////

import PropTypes from 'prop-types';
import { InputAdornment } from '@mui/material';

import { InputText } from 'sources/components/FormComponents';
import gettext from 'sources/gettext';
import ModernIcon from './ModernIcon';


export const SEARCH_INPUT_SIZE = {
  FULL: 'full',
  HALF: 'half',
};

export const SEARCH_INPUT_ALIGNMENT = {
  LEFT: 'left',
  RIGHT: 'right'
};

export const SearchInputText = ({
  searchText, onChange, placeholder, size, alignment, style, ...otherProps
}) => {
  const props = {
    placeholder: placeholder || gettext('Search'),
    style: {
      width: size == SEARCH_INPUT_SIZE.FULL ? '100%' : 'min(50%, 320px)',
      minWidth: size == SEARCH_INPUT_SIZE.FULL ? undefined : '180px',
      ...style,
    },
    ...otherProps,
    value: searchText,
    onChange,
    controlProps: {
      startAdornment: (
        <InputAdornment position="start">
          <ModernIcon name="Search" size={15} />
        </InputAdornment>
      ),
    },
  };
  if (alignment == SEARCH_INPUT_ALIGNMENT.RIGHT)
    props.style['marginLeft'] = 'auto';
  else
    props.style['marginRight'] = 'auto';

  return <InputText {...props}/>;
};

SearchInputText.propTypes = {
  searchText: PropTypes.string.isRequired,
  onChange: PropTypes.func,
  placeholder: PropTypes.string,
  size: PropTypes.oneOf(Object.values(SEARCH_INPUT_SIZE)),
  alignment: PropTypes.oneOf(Object.values(SEARCH_INPUT_ALIGNMENT)),
  style: PropTypes.object,
};
