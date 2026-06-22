/////////////////////////////////////////////////////////////
//
// pgAdmin 4 - PostgreSQL Tools
//
// Copyright (C) 2013 - 2026, The pgAdmin Development Team
// This software is released under the PostgreSQL Licence
//
//////////////////////////////////////////////////////////////

import { CircularProgress, Box, Typography } from '@mui/material';
import { styled } from '@mui/material/styles';
import PropTypes from 'prop-types';

const StyledBox = styled(Box)(({theme}) => ({
  position: 'absolute',
  top: 0,
  bottom: 0,
  left: 0,
  right: 0,
  backgroundColor: theme.otherVars.loader.backgroundColor,
  color: theme.otherVars.loader.color,
  zIndex: 1000,
  display: 'flex',
  '& .Loader-loaderBody': {
    color: theme.otherVars.loader.color,
    display: 'flex',
    alignItems: 'center',
    margin: 'auto',
    padding: theme.spacing(1.5, 2),
    borderRadius: theme.otherVars.radiusMd,
    backgroundColor: theme.name == 'dark'
      ? 'rgba(17, 24, 39, 0.92)'
      : 'rgba(255, 255, 255, 0.92)',
    border: `1px solid ${theme.otherVars.borderColor}`,
    boxShadow: theme.name == 'dark'
      ? '0 12px 32px rgba(0, 0, 0, 0.35)'
      : '0 12px 32px rgba(17, 24, 39, 0.12)',
    '.MuiTypography-root': {
      marginLeft: theme.spacing(1),
    },
    '& .Loader-icon': {
      color: theme.otherVars.activeColor,
      width: '20px !important',
      height: '20px !important',
    },
    '& .Loader-message': {
      marginLeft: '0.5rem',
      color: theme.palette.text.primary,
      fontSize: '14px',
      fontWeight: 500,
    }
  },
}));

export default function Loader({message, style, autoEllipsis=false, ...props}) {

  if(!message) {
    return <></>;
  }
  return (
    <StyledBox style={style} data-label="loader" {...props}>
      <Box className='Loader-loaderBody'>
        <CircularProgress className='Loader-icon' />
        <Typography className='Loader-message'>{message}{autoEllipsis ? '...':''}</Typography>
      </Box>
    </StyledBox>
  );
}

Loader.propTypes = {
  message: PropTypes.string,
  style: PropTypes.oneOfType([PropTypes.object, PropTypes.array]),
  autoEllipsis: PropTypes.bool,
};
