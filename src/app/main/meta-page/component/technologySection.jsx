import {Box, Typography} from '@mui/material';
import websiteList from 'app/shared-components/static/websiteList';

export const TechnologySection = ({cardData}) => {
	let technologyList =
		cardData.technologySlugs == null
			? []
			: cardData.technologySlugs
					.map((slug) => {
						let filteredList = websiteList.find((website) => website.slug.toLowerCase() === slug.toLowerCase());
						return filteredList;
					})
					.filter(Boolean);
	return (
		<Box className="flex flex-col items-start justify-center border-[0.5px] border-[#D0D0D0] cursor-pointer p-12 rounded-12 bg-[#FFFFFF]">
			<Box className="flex flex-col items-start justify-center gap-6">
				<p className="text-12 text-[#242424]">Technology</p>
				<Box className="flex items-center flex-wrap space-x-4 font-medium country-count text-12">
					{technologyList.map((tech, index) => {
						return (
							<Box key={index} className="flex items-center space-x-10">
								<img className="w-16 h-16" src={`/assets/afterlib/images/tech-icons/${tech.slug}.png`} alt={tech.slug} />
								<Typography className="text-12">{tech.label}</Typography>
							</Box>
						);
					})}
				</Box>
			</Box>
		</Box>
	);
};
