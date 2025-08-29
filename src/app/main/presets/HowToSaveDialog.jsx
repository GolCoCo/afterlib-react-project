import React, {useEffect, useRef, useState} from 'react';
import {Button, Dialog, DialogActions, DialogContent, DialogTitle} from '@mui/material';
export const HowToSavePresetsDialog = ({open, setShowHowTo}) => {
	return (
		<Dialog open={open} className="font-[500]">
			<DialogTitle className="p-0">
				<div className="px-[12px] py-[8px] flex flex-row gap-[12px] border-b-[1px] border-solid border-[#D0D0D0] items-center bg-[#F5F5F5] ">
					<span className="text-[12px] text-[#242424] flex-grow font-[500]">How to save presets</span>
					<div onClick={() => setShowHowTo(false)} className="cursor-pointer">
						<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
							<path d="M7 7L13 13M13 7L7 13" stroke="#242424" strokeLinecap="round" strokeLinejoin="round" />
						</svg>
					</div>
				</div>
			</DialogTitle>
			<DialogContent className="p-[12px] min-w-[446px] m-0">
				<div className="mt-[12px] text-[#3D3D3D] font-[400]">
					<div>1. Go to any of the library.</div>
					<div>2. Select the filters you use frequently.</div>
					<div>3. Save these filters as a preset.</div>
					<div>4. Use your presets anytime you want.</div>
				</div>
			</DialogContent>
			<DialogActions className="flex flex-row justify-end items-center px-[12px] py-[8px] gap-[8px] bg-[#F5F5F5] border-t-1 border-solid border-[#D0D0D0]">
				<Button className="flex flex-row justify-center items-center p-[4px] gap-[4px] border-1 border-solid border-[#D0D0D0] rounded-[4px] bg-[#FFF] text-[#242424] font-550">
					<svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
						<path
							d="M6.69454 6.69454L9.5 9.5M4.75 7.5C6.26878 7.5 7.5 6.26878 7.5 4.75C7.5 3.23122 6.26878 2 4.75 2C3.23122 2 2 3.23122 2 4.75C2 6.26878 3.23122 7.5 4.75 7.5Z"
							stroke="#242424"
							strokeLinecap="round"
							strokeLinejoin="round"
						/>
					</svg>
					<span>Search ads</span>
				</Button>
				<Button className="flex flex-row justify-center items-center p-[8px] gap-[4px] border-1 border-solid border-[#D0D0D0] rounded-[4px] bg-[#FFF] text-[#242424] font-550">
					<svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
						<path
							d="M6.69454 6.69454L9.5 9.5M4.75 7.5C6.26878 7.5 7.5 6.26878 7.5 4.75C7.5 3.23122 6.26878 2 4.75 2C3.23122 2 2 3.23122 2 4.75C2 6.26878 3.23122 7.5 4.75 7.5Z"
							stroke="#242424"
							strokeLinecap="round"
							strokeLinejoin="round"
						/>
					</svg>
					<span>Search pages</span>
				</Button>
			</DialogActions>
		</Dialog>
	);
};
