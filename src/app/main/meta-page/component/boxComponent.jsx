import {Box, useTheme} from '@mui/material';
import {ArrowGoIcon, PageEuropeanIcon} from 'app/shared-components/svgs';

export const BoxComponent = ({header, IconComponent, content, isBadge = false, percent}) => {
	const theme = useTheme();

	return (
		<Box className="flex flex-col h-[6.2rem] items-start justify-center border-[0.5px] border-[#D0D0D0] cursor-pointer p-12 rounded-12 bg-[#FFFFFF]">
			<Box className="flex flex-col items-start justify-center gap-6">
				<Box className="flex items-start gap-4">
					{IconComponent && <IconComponent stroke={theme.palette.text.primary} size={16} />}
					<p className="text-12 text-[#242424]">{header}</p>
					{header == 'Page reach' && <PageEuropeanIcon />}
				</Box>
				<Box className="flex items-center gap-4">
					<p className="text-12 text-[#999999] font-medium">{content}</p>
					{isBadge && (
						<>
							<ArrowGoIcon />
							<p className="text-12 text-[#242424] font-medium">{content}</p>
							<Box className="flex items-center h-full px-4 bg-[#E6FDF1] roudned-4">
								<p className="text-[#15B725] text-10 font-medium">({percent}%)</p>
							</Box>
						</>
					)}
				</Box>
			</Box>
		</Box>
	);
};
