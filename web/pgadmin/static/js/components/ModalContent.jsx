/////////////////////////////////////////////////////////////
//
// pgAdmin 4 - PostgreSQL Tools
//
// Copyright (C) 2013 - 2026, The pgAdmin Development Team
// This software is released under the PostgreSQL Licence
//
//////////////////////////////////////////////////////////////

import { styled } from '@mui/material/styles';
import CustomPropTypes from '../custom_prop_types';
import { Box } from '@mui/material';

const StyledBox = styled(Box)(({theme})=>({
  backgroundColor: theme.palette.background.default,
  color: theme.palette.text.primary,
  display: 'flex',
  flexDirection: 'column',
  '& .ModalContent-footer': {
    display: 'flex',
    justifyContent: 'flex-end',
    padding: theme.spacing(1),
    backgroundColor: theme.otherVars.surfaceBg,
    ...theme.mixins.panelBorder?.top,
    gap: theme.spacing(1),
    '&.ModalContent-iconButtonStyle': {
      marginLeft: 'auto',
      marginRight: '4px'
    },
  },
}));

export function ModalContent(
  {
    ref,
    children,
    ...props
  }
) {
  return (
    <StyledBox style={{height: '100%'}} ref={ref}  {...props}>{children}</StyledBox>
  );
};
ModalContent.displayName = 'ModalContent';
ModalContent.propTypes = {
  children: CustomPropTypes.children,
};


export function ModalFooter({children, classNameRoot, ...props}) {
  return (
    <StyledBox className={[classNameRoot]} {...props}>
      <Box className='ModalContent-footer'>
        {children}
      </Box>
    </StyledBox>
  );
}

ModalFooter.propTypes = {
  children: CustomPropTypes.children,
  classNameRoot: CustomPropTypes.className
};
