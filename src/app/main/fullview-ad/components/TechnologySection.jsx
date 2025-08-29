import React from 'react';
import { Box, Typography, useTheme } from '@mui/material';
import {
	TechnologyIcon
} from 'app/shared-components/svgs';
import websiteList from 'app/shared-components/static/websiteList';

export const TechnologySection = ({ cardData }) => {	
    const theme = useTheme();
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
        <Box
            className="border cursor-pointer p-12 mt-8 rounded-12"
            sx={{ background: theme.palette.background.paper}}
        >
            <Box className="flex items-center space-x-4">
                <TechnologyIcon />
                <Typography className="text-12 font-500" color="background.bg_color">
                    Technology
                </Typography>
            </Box>
            <Box className="flex items-center flex-wrap space-x-4 font-medium country-count text-12">
                {
                    technologyList.map((tech, index) => {
                        return (
                            <Box key={index} className="flex items-center py-8 space-x-5">
                                <img className="w-16 h-16" src={`/assets/afterlib/images/tech-icons/${tech.slug}.png`} alt={tech.slug} />
                                <Typography className="text-12 font-500" color="background.bg_color">{tech.label} {index !== technologyList.length - 1 ? '/' : ''} </Typography>
                            </Box>
                        );
                      })
                }
            </Box>
        </Box>
    );
};