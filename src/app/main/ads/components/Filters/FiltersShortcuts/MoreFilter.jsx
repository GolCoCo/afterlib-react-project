import React, {useState} from 'react';
import {Box, Button} from '@mui/material';
import {StyledMenu} from 'app/shared-components/StyleMenuComponents';
import {Draggable} from 'react-beautiful-dnd';

export default function MoreFilter({dataList}) {
	const [anchorEl, setAnchorEl] = useState(null);
	const open = Boolean(anchorEl);
	const handleClick = (event) => {
		setAnchorEl(event.currentTarget);
	};
	const handleClose = () => {
		setAnchorEl(null);
	};
	return (
		<Box>
			<Button
				color="secondary"
				variant="outlined"
				className="flex items-center justify-between"
				id="df-list-more"
				aria-haspopup="true"
				aria-expanded={open ? 'true' : undefined}
				itemstate={open ? 'active' : undefined}
				onClick={handleClick}
			>
				{dataList.length} more
			</Button>
			<StyledMenu
				id="basic-menu"
				anchorEl={anchorEl}
				open={open}
				onClose={handleClose}
				disableAutoFocus
				MenuListProps={{
					'aria-labelledby': 'basic-button',
				}}
			>
				{dataList.map((shotcut, key) => (
					<Draggable key={key} draggableId={key}>
						{(provided) => (
							<li ref={provided.innerRef} {...provided.draggableProps} {...provided.dragHandleProps}>
								{shotcut.MoreComponent}
							</li>
						)}
					</Draggable>
				))}
			</StyledMenu>
		</Box>
	);
}
