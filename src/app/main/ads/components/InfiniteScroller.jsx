import React, {useEffect, useState, useRef} from 'react';
import {VariableSizeList as List} from 'react-window';
import InfiniteLoader from 'react-window-infinite-loader';
import AdCard from './AdCard';
import {Grid, useTheme, useMediaQuery} from '@mui/material';
import FuseLoading from '@fuse/core/FuseLoading';

var heights = [];
export default function InfiniteScroller({
	// Are there more items to load?
	// (This information comes from the most recent API request.)
	hasNextPage,

	// Are we currently loading a page of items?
	// (This may be an in-flight flag in your Redux store for example.)
	isNextPageLoading,

	// Array of items loaded so far.
	items,

	// Callback function responsible for loading the next page of items.
	loadNextPage,
	partnerLink,
	openSummaryModal,
	updateCardData,
	adsFilters,
}) {
	const [height, setHeight] = useState(600);

	// We create a reference for the InfiniteLoader
	const infiniteLoaderRef = useRef(null);
	const hasMountedRef = useRef(false);

	const theme = useTheme();
	const matchesXS = useMediaQuery(theme.breakpoints.down('sm'));
	const matchesSM = useMediaQuery(theme.breakpoints.between('sm', 'lg'));
	const matchesMd = useMediaQuery(theme.breakpoints.between('lg', 'xl'));
	// If there are more items to be loaded then add an extra row to hold a loading indicator.
	const columnsCount = matchesXS ? 2 : matchesSM ? 3 : matchesMd ? 4 : 5;
	const rows = Math.ceil(items.length / columnsCount);
	const rowCount = hasNextPage ? rows + 1 : rows;

	// Only load 1 page of items at a time.
	// Pass an empty callback to InfiniteLoader in case it asks us to load more than once.
	const loadMoreItems = isNextPageLoading ? () => {} : loadNextPage;

	// Every row is loaded except for our loading indicator row.
	const isItemLoaded = (index) => !hasNextPage || index < rows;

	const getItemSize = (index) => {
		return index === 0 || index < rows ? 650 : 100;
	};

	// Render an item or a loading indicator.
	const RowComponent = ({data, index, style}) => {
		let content;

		if (!isItemLoaded(index)) {
			content = <FuseLoading />;
		} else {
			content = (
				<Grid container wrap="nowrap" spacing={2}>
					{data.map((cardData, index) => (
						<Grid key={index} item width={`${100 / columnsCount}%`} style={{minWidth: '310px'}}>
							<AdCard
								cardData={cardData}
								index={index}
								fullView={false}
								openSummaryModal={(currentCard) => openSummaryModal(currentCard, cardData)}
								partnerLink={partnerLink}
								updateCardData={updateCardData}
							/>
						</Grid>
					))}
				</Grid>
			);
		}

		return <div style={style}>{content}</div>;
	};

	const Row = ({index, style}) => {
		const itemsInRow = items.slice(index * columnsCount, index * columnsCount + columnsCount);

		return <RowComponent data={itemsInRow} style={style} index={index} />;
	};

	useEffect(() => {
		var ro = new ResizeObserver((entries) => {
			for (let entry of entries) {
				const cr = entry.contentRect;

				setHeight(cr.height - 36.3 - 20 - 10);
			}
		});

		// Observe one or multiple elements
		document.querySelector('.page-wrapper') ? ro.observe(document.querySelector('.page-wrapper')) : '';
	}, []);

	// Each time the sort prop changed we called the method resetloadMoreItemsCache to clear the cache
	useEffect(() => {
		// We only need to reset cached items when "sortOrder" changes.
		// This effect will run on mount too; there's no need to reset in that case.
		if (hasMountedRef.current) {
			if (infiniteLoaderRef.current) {
				infiniteLoaderRef.current.resetloadMoreItemsCache();
			}
		}
		hasMountedRef.current = true;
	}, [adsFilters]);

	return (
		<InfiniteLoader ref={infiniteLoaderRef} isItemLoaded={isItemLoaded} itemCount={rowCount} loadMoreItems={loadMoreItems}>
			{({onItemsRendered, ref}) => (
				<List
					className="List"
					height={height}
					itemCount={rowCount}
					itemSize={getItemSize}
					onItemsRendered={onItemsRendered}
					ref={ref}
					width={'100%'}
				>
					{Row}
				</List>
			)}
		</InfiniteLoader>
	);
}
