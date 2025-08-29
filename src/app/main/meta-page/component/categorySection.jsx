import {Box, Typography} from '@mui/material';
import {CategoryIcon} from 'app/shared-components/svgs';

export const CategorySection = ({cardData}) => {
	const CategoryList = cardData.category == null ? [] : cardData.category;

	return (
		<Box className="flex flex-col justify-center items-start border-[0.5px] border-[#D0D0D0] cursor-pointer p-12 rounded-12 bg-[#FFFFFF]">
			<Box className="flex flex-col items-start justify-center gap-6">
				<Box className="flex gap-4">
					<CategoryIcon />
					<p className="text-12 text-[#242424]">Category</p>
				</Box>
				<Box className="flex items-center flex-wrap space-x-4 font-medium country-count text-12">
					{CategoryList[0] !== 'ALL' &&
						CategoryList.map((category, index) => (
							<Box className="flex justify-center" key={index}>
								<Typography className="text-12">
									{category?.category}
									{index == CategoryList.length - 1 ? '' : ' , '}
								</Typography>
							</Box>
						))}
				</Box>
			</Box>
		</Box>
	);
};
