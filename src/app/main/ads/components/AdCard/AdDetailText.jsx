import {Box, Button} from '@mui/material';
import React, {useEffect, useRef, useState} from 'react';
import {styled} from '@mui/material/styles';
import DOMPurify from 'dompurify';
import renderHTML from 'react-render-html';
import parse, {domToReact} from 'html-react-parser';

const renderHTMLWithLinksInNewTab = (htmlString) => {
	const options = {
		replace: ({name, attribs, children}) => {
			if (name === 'a' && attribs && attribs.href) {
				return (
					<a href={attribs.href} target="_blank" rel="noopener noreferrer" onClick={(event) => event.stopPropagation()}>
						{domToReact(children, options)}
					</a>
				);
			}
		},
	};
	return parse(htmlString, options);
};

const StyledBox = styled(Box)(({theme}) => ({
	color: theme.palette.text.secondary,
	'& a': {
		color: theme.palette.text.secondary + '!important',
	},
	'& .see-more': {
		position: 'absolute',
		right: 0,
		bottom: 1,
		padding: 0,
		height: '13px',
		minHeight: '13px',
		background: theme.palette.text.primary_0,
		'&:hover': {
			background: theme.palette.text.primary_0,
			boxShadow: 'none',
		},
		'&:focus': {
			background: theme.palette.text.primary_0,
		},
	},
}));

export default function AdDetailText({text}) {
	const [showSeeMore, setShowSeeMore] = useState(-1);
	const [seeMoreState, setSeeMoreState] = useState(0);

	const bodyRef = useRef();

	useEffect(() => {
		if (bodyRef.current) {
			let box = bodyRef.current;
			setShowSeeMore(box.scrollHeight > box.clientHeight ? 1 : 0);
		}
	}, [text]);

	const onClickSeeMore = (evt) => {
		evt.stopPropagation();
		setSeeMoreState(1 - seeMoreState);
	};

	const StyledButton = styled(Button)(({theme}) => ({
		color: theme.palette.text.primary,
	}));

	let clean = DOMPurify.sanitize(text, {USE_PROFILES: {html: true}});
	clean += seeMoreState == 1 ? '<br>&nbsp;' : '';
	return (
		<StyledBox style={{position: 'relative'}}>
			<Box className="text-12 font-400" style={{height: seeMoreState === 0 ? 50 : 'auto', overflow: 'hidden'}} ref={bodyRef}>
				{/* {seeMoreState === 0 ? text : renderHTML(clean)} */}
				{renderHTMLWithLinksInNewTab(clean)}
			</Box>
			{showSeeMore === 1 && (
				<StyledButton className="see-more" variant="text" onClick={onClickSeeMore}>
					{seeMoreState === 0 ? '...See more' : '...See less'}
				</StyledButton>
			)}
		</StyledBox>
	);
}
