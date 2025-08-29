const btnStyle = (option, theme) => {
    return {
        '&:hover, &:focus, &:active': {
            backgroundColor: option ? theme.palette.primary.contrastText : theme.palette.primary.main,
            color: option ? theme.palette.primary.main : theme.palette.primary.contrastText,
        },
        backgroundColor: option ? theme.palette.primary.contrastText : theme.palette.primary.main,
        color: option ? theme.palette.primary.main : theme.palette.primary.contrastText,
    };
};

export default btnStyle;