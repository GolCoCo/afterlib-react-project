import React, { useEffect, useRef, useState } from "react";
import { useSelector } from "react-redux";
import {
  Box,
  styled,
  Grid,
  Skeleton,
  Divider,
  Button,
  Fab,
  Tooltip,
} from "@mui/material";
import Dialog from "@mui/material/Dialog";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import FirstPageIcon from "@mui/icons-material/FirstPage";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import UpIcon from "@mui/icons-material/KeyboardArrowUp";
import { selectPagesData } from "../../store/pagesSlice";
import {
  ArrowDownIcon,
  ArrowUpIcon,
  BoldTickIcon,
  CloseIconBig,
  DownChewIcon,
  DuplicationIcon,
  DupIcon,
  EuropeIcon,
  FacebookIconAds,
  FlagIcon,
  HelpIcon,
  InstagramIcon,
  RedirectIcon,
  ReachIcon,
  StarIcon,
  UniqueIcon,
  UpArrowIcon,
  DownArrowIcon,
  InfiniteScrollSpinner,
} from "app/shared-components/svgs";
import AdCard, { AdSkelton } from "../../../ads/components/AdCard";
import StyledTooltip, {
  ComingSoonTooltip,
} from "app/shared-components/StyledTooltip";
import {
  StyledMenu,
  StyledMenuItem,
} from "app/shared-components/StyleMenuComponents";
import { useGetAdsByPageMutation } from "../../api";
import ReactCountryFlag from "react-country-flag";
import { selectUser } from "app/store/userSlice";
import moment from "moment";
import jwtDecode from "jwt-decode";
import { selectAdsFilters } from "../../store/adsfilterSlice";

const StyledDialog = styled(Dialog)(({ theme }) => ({
  "& .MuiPaper-root": {
    borderRadius: "16px",
  },
}));

const StyledIconButton = styled(IconButton)(({ theme }) => ({
  padding: "8px",
  borderRadius: "8px",
  background: theme.palette.background.bg_5,
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  width: "40px",
  height: "40px",
}));

const StyledIcon = styled("span")(({ theme }) => ({
  "& svg path": {
    stroke: theme.palette.text.primary_30,
  },
}));

const StyledStarIcon = styled("span")(({ theme }) => ({
  background: theme.palette.background.bg_5,
  width: 20,
  height: 20,
  borderRadius: 4,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  "& svg path": {
    stroke: theme.palette.text.primary,
  },
}));

const StyledButton = styled(Button)(({ theme }) => ({
  height: "20px",
  minHeight: "20px",
  padding: "6px 10px",
  "& .MuiButton-startIcon": {
    width: "12px",
    height: "12px",
  },
  "&:hover, &:active, &:focus": {
    height: "20px",
    minHeight: "20px",
    boxShadow: "none",
    background: theme.palette.background.bg_5,
  },
}));

const StyledChangeBox = styled(Box)(({ theme }) => ({
  borderRadius: "4px",
  marginLeft: 4,
  padding: 0,
  height: 16,

  cursor: "pointer",
  "&.grow-icon.show-outer:hover": {
    borderColor: "#DDD !important",
  },
  "&.grow-icon.show-inner": {
    background: `${theme.palette.text.primary_0} !important`,
    border: "none !important",
    height: "16px",
    marginLeft: "4px",
    padding: "1px 2px 1px 4px",
  },
  "&.grow-icon.increase": {
    background: theme.palette.background.paper,
    color: "#15B725",
    "& svg": {
      marginTop: 3,
    },
    "& .down-chew": {
      marginTop: 5,
      marginLeft: 5,
      "& path": {
        stroke: "#15B725",
      },
    },
  },
  "&.grow-icon.decrease": {
    background: theme.palette.background.bg_history_dec,
    color: "#D12626",
    "& svg": {
      marginTop: 3,
    },
    "& .down-chew": {
      marginTop: 5,
      marginLeft: 5,
      "& path": {
        stroke: "#D12626",
      },
    },
  },
}));

const StyledPageStatusBox = styled(Box)(({ theme }) => ({
  height: 24,
  marginBottom: 6,
  "& .icon, .count": {
    background: theme.palette.background.bg_5,
  },
  "& .count": {
    color: theme.palette.text.primary,
  },
  "& svg path": {
    stroke: theme.palette.text.primary,
  },
}));

const sortByList = [
  {
    label: "Active Ads",
    value: "ad_duplicates",
    direction: "asc",
  },
  {
    label: "Active Ads",
    value: "ad_duplicates",
    direction: "desc",
    hasDivider: true,
  },
  {
    label: "Trending",
    value: "ad_trendFactor",
    direction: "asc",
  },
  {
    label: "Trending",
    value: "ad_trendFactor",
    direction: "desc",
    hasDivider: true,
  },
  {
    label: "Performance",
    value: "ad_performance",
    direction: "asc",
  },
  {
    label: "Performance",
    value: "ad_performance",
    direction: "desc",
    hasDivider: true,
  },
  {
    label: "Percentage Change",
    value: "moved_percentage",
    direction: "asc",
  },
  {
    label: "Percentage Change",
    value: "moved_percentage",
    direction: "desc",
    hasDivider: true,
  },
  {
    label: "EU reach",
    value: "audience_reach",
    direction: "asc",
  },
  {
    label: "EU reach",
    value: "audience_reach",
    direction: "desc",
    hasDivider: true,
  },
  {
    label: "Creation Date",
    value: "ad_date",
    direction: "asc",
  },
  {
    label: "Creation Date",
    value: "ad_date",
    direction: "desc",
  },
];

const PageStatusBox = ({
  label,
  value,
  type,
  Icon = () => {},
  changeValue = 0,
}) => {
  return (
    <StyledTooltip title={label} placement="bottom" arrow zIndex={1999}>
      <StyledPageStatusBox className="flex items-center mr-6 space-x-1 overflow-hidden cursor-pointer rounded-4">
        <Box className="flex items-center justify-center w-24 h-24 icon rounded-s-4">
          <Icon size="16" />
        </Box>
        <Box
          className="flex items-center justify-center h-24 px-6 font-medium count text-10 rounded-e-4"
          style={{ minWidth: 24 }}
        >
          {value || 0}

          {type == "change" && (
            <StyledChangeBox
              className={`flex items-center space-x-4 grow-icon show-outer ${
                changeValue >= 0 ? "increase" : "decrease"
              }`}
            >
              <Typography className="flex px-3 br-4">
                <span className="ml-5 font-medium text-10">
                  {changeValue >= 0 ? `+${changeValue}%` : `${changeValue}%`}
                </span>
                <DownChewIcon className="down-chew" />
              </Typography>
            </StyledChangeBox>
          )}
        </Box>
      </StyledPageStatusBox>
    </StyledTooltip>
  );
};

const PageCountryStatusBox = ({ label, countries, type, Icon = () => {} }) => {
  return (
    <StyledTooltip
      arrow
      title={
        !countries || countries.length === 1 ? null : (
          <Box>
            {countries.map((country) => (
              <Box
                key={`${country}`}
                className="flex items-center py-8 space-x-10 cursor-pointer px-14 hover:bg-grey-100"
              >
                <ReactCountryFlag
                  countryCode={country}
                  aria-label={country.toUpperCase()}
                  title={country.toUpperCase()}
                  svg
                  style={{
                    width: "16px",
                    height: "16px",
                    marginRight: "5px",
                  }}
                />
                <Typography
                  variant="caption"
                  color="text.text_dark"
                  className="font-medium text-12 "
                >
                  {country.toUpperCase()}
                </Typography>
              </Box>
            ))}
          </Box>
        )
      }
      PopperProps={{
        modifiers: [
          {
            name: "offset",
            options: {
              offset: [0, -5],
            },
          },
        ],
      }}
    >
      <StyledPageStatusBox className="flex items-center mr-6 space-x-1 overflow-hidden cursor-pointer rounded-4">
        <Box className="flex items-center justify-center w-24 h-24 icon rounded-s-4">
          <Icon size="16" />
        </Box>

        <Box
          className="flex items-center justify-center h-24 px-6 font-medium count text-10 rounded-e-4"
          style={{ minWidth: 24 }}
        >
          {!countries || countries.length == 0 ? (
            "NONE"
          ) : countries.length == 1 ? (
            <div className="flex items-center justify-center h-24 px-6 pr-4 font-medium country-count text-10 rounded-e-4">
              <ReactCountryFlag
                countryCode={countries[0]}
                aria-label={countries[0].toUpperCase()}
                title={countries[0].toUpperCase()}
                svg
                style={{
                  width: "16px",
                  height: "16px",
                  marginRight: "5px",
                }}
              />
              <Typography className="px-2">{countries[0]}</Typography>
            </div>
          ) : (
            <div className="flex items-center justify-center h-24 pr-4 space-x-2 country-count min-w-68 rounded-e-4">
              <Typography
                className="px-4 font-medium text-10"
                sx={{ whiteSpace: "nowrap" }}
              >
                {countries.length} countries{" "}
              </Typography>{" "}
              <DownChewIcon />
            </div>
          )}
        </Box>
      </StyledPageStatusBox>
    </StyledTooltip>
  );
};

var adsData = [],
  fetching = false;
export default function PageAdsDialog({ state = {}, handleClose }) {
  const [affiliateLink, setAffiliateLink] = useState("");
  const [totalCountries, setTotalCountries] = useState([]);
  const [isMore, setIsMore] = useState(false);
  const [isReset, setIsReset] = useState(0);
  const [isPageBlocked, setIsPageBlocked] = useState(false);

  const dialogContentRef = useRef(null);

  const [tempPage, setTempPage] = useState(1);

  const adsFilters = useSelector(selectAdsFilters);
  const { sortBy, sortDirection } = adsFilters;

  const sortByList = [
    "ad_duplicates",
    "ad_trendFactor",
    "ad_performance",
    "moved_percentage",
    "audience_reach",
    "ad_date",
  ];
  const [sortByTemp, setSortByTemp] = useState(
    sortByList.includes(sortBy) ? sortBy : "ad_performance"
  );
  const [sortDirectionTemp, setSortDirectionTemp] = useState(sortDirection);

  const [getAdsByPageId, { data, isLoading, isSuccess, isError, error }] =
    useGetAdsByPageMutation();
  const [pageImg, setPageImg] = useState({});

  const pageRef = useRef(tempPage);
  const isMoreRef = useRef(isMore);

  useEffect(() => {
    pageRef.current = tempPage;
  }, [tempPage]);

  const handlePageChange = (pageNumber) => {
    setTempPage(pageNumber);
    const payload = {
      pageId: state.data.pageId,
      pageNumber: pageNumber,
      sortBy: sortByTemp,
      sortDirection: sortDirectionTemp,
      showRemoved: 1,
    };
    getAdsByPageId(payload);
  };

  useEffect(() => {
    const accessToken = localStorage.getItem("jwt_access_token");
    const parsedToken = jwtDecode(accessToken);
    setAffiliateLink("/ref/" + parsedToken.partnerLink);
  }, []);

  useEffect(() => {
    // if (state.data && state.data.pageId && state.open) {
    //   const payload = {
    //     pageId: state.data.pageId,
    //     pageNumber: tempPage,
    //     sortBy: sortByTemp,
    //     sortDirection: sortDirectionTemp,
    //   };
    //   getAdsByPageId(payload);
    // }
    if (state.open && state.data.media) {
      const _pageImg = state.data.media.find((img) => img.type === "PA_PP");
      setPageImg(_pageImg || {});
      setIsPageBlocked(state.data.botWagStatus === "REMOVED_BY_ADMIN");
    }
  }, [state]);

  useEffect(() => {
    adsData = [];
    const payload = {
      pageId: state.data.pageId,
      pageNumber: tempPage,
      sortBy: sortByTemp,
      sortDirection: sortDirectionTemp,
      showRemoved: 1,
    };
    getAdsByPageId(payload);
  }, [sortByTemp, sortDirectionTemp]);

  useEffect(() => {
    if (data && !isLoading && isSuccess) {
      fetching = false;
      data.items.forEach((item) =>
        adsData.push({
          ...item,
          isRemovedPage: isPageBlocked,
          isBlockedAd: item.sysStatus === "REMOVED_LQ",
        })
      );
      setTotalCountries(
        state.data?.countries
          ? state.data?.countries.filter((_) => _.length == 2)
          : data.items.reduce((accumulator, currentItem) => {
              if (currentItem.country != null) {
                const mergedArray = [...accumulator, ...currentItem.country];
                return Array.from(new Set(mergedArray));
              } else {
                const mergedArray = [...accumulator];
                return Array.from(new Set(mergedArray));
              }
            }, totalCountries)
      );
      isMoreRef.current =
        data.calcSystemAd > adsData.length && data.items.length === 8;
      setIsMore(isMoreRef.current);
    }
  }, [data, isLoading, isSuccess]);

  useEffect(() => {
    if (isError) {
      adsData = [];
      fetching = false;
    }
  }, [isError]);

  useEffect(() => {
    if (dialogContentRef.current) {
      const handleScroll = (e) => {
        const bottom =
          Math.abs(
            e.target.scrollHeight - e.target.scrollTop - e.target.clientHeight
          ) < 10;
        if (bottom && isMoreRef.current && !fetching) {
          fetching = true;
          handlePageChange(pageRef.current + 1);
        }
      };

      dialogContentRef.current.addEventListener("scroll", handleScroll);

      return () => {
        dialogContentRef.current?.removeEventListener("scroll", handleScroll);
      };
    }
  }, [dialogContentRef.current]);

  const handlePageChangeClick = (pageNumber) => () => {
    handlePageChange(pageNumber);
  };

  const preventDefaultClick = (event) => {
    event.stopPropagation();
  };

  const handleCloseClick = () => {
    adsData = [];
    handleClose();
  };

  const handleClickUp = () => {
    dialogContentRef.current?.scrollTo(0, 0);
  };

  // if (adsData.length === 0 && isLoading) {
  //   return <SkeltonDialogBox {...{ handleClose, state }} />;
  // }

  const updateCardData =
    (index) =>
    (cardData, asSameforPage = false) => {
      const prevCardData = { ...adsData[index] };
      if (
        prevCardData?.isBannedSiteDomain != cardData?.isBannedSiteDomain &&
        cardData.siteDomain
      ) {
        adsData = adsData.map((item) => ({
          ...item,
          isBannedSiteDomain: cardData?.isBannedSiteDomain,
          siteStatus: cardData?.siteStatus,
        }));
      }

      if (
        prevCardData?.isRemovedPage != cardData?.isRemovedPage ||
        asSameforPage
      ) {
        setIsPageBlocked(cardData?.isRemovedPage);
        adsData = adsData.map((item) => ({
          ...item,
          isRemovedPage: cardData?.isRemovedPage,
          isBlockedAd: cardData?.isRemovedPage,
        }));
        setIsReset((prev) => 1 + prev);
        return;
      }
      if (prevCardData.isHiddenPage != cardData.isHiddenPage) {
        adsData = adsData.map((item) => ({
          ...item,
          isHiddenPage: cardData.isHiddenPage,
          isHiddenAd: cardData.isHiddenPage,
        }));
      }
      if (prevCardData.isFavoritePage != cardData.isFavoritePage) {
        adsData = adsData.map((item) => ({
          ...item,
          isFavoritePage: cardData.isFavoritePage,
          isFavoriteAd: cardData.isFavoritePage,
        }));
      }
      if (
        cardData.applyAll == true &&
        prevCardData.category != cardData.category
      ) {
        adsData = adsData.map((item) => ({
          ...item,
          category:
            item.pageId == cardData.pageId ? cardData.category : item.category,
        }));
        adsData.forEach(
          (item) =>
            item.pageId == cardData.pageId &&
            (item.category = cardData.category)
        );
      }
      if (
        prevCardData.isHiddenPage == cardData.isHiddenPage &&
        prevCardData.isFavoritePage == cardData.isFavoritePage
      ) {
        adsData[index] = { ...cardData };
      } else {
        adsData[index] = { ...adsData[index] };
      }

      setIsReset((prev) => 1 + prev);
    };

  return (
    <StyledDialog
      fullWidth={true}
      maxWidth={"xl"}
      open={state.open}
      onClose={handleCloseClick}
      onClick={preventDefaultClick}
      classes={{
        paper: "!m-0",
      }}
    >
      <DialogTitle className="p-0">
        <Box className="flex items-center justify-between border-b-1 min-h-80">
          <Box className="flex flex-col items-start w-full left-side md:flex-row md:items-center">
            {/* Page profile card */}
            <Box className="flex items-center justify-between w-full px-10 pt-10 space-x-12 md:justify-start md:w-auto min-w-300 md:px-32">
              {/* page info box */}
              <Box className="flex flex-wrap items-center space-x-4">
                <Box className="flex flex-col items-start pl-4">
                  <Typography
                    variant="h6"
                    color="text.secondary"
                    className={`flex items-center space-x-6 font-bold text-24 md:text-24 ${
                      state.data.pageName.length > 20 ? "md:whitespace-pre" : ""
                    }`}
                  >
                    <span>{state.data.pageName}</span>
                    <StyledStarIcon>
                      <StarIcon size={8} />
                    </StyledStarIcon>
                  </Typography>
                </Box>
                <StyledButton
                  startIcon={<FacebookIconAds size={12} stroke={"#1877F2"} />}
                  endIcon={<RedirectIcon size={12} />}
                  color="primary"
                  variant="contained"
                  className="flex items-center justify-between"
                  onClick={() =>
                    window.open(
                      `https://www.facebook.com/ads/library/?active_status=active&ad_type=all&country=ALL&view_all_page_id=${state.data.pageId}&search_type=page&media_type=all`,
                      "_blank",
                      "noreferrer,nofollow,noopener"
                    )
                  }
                >
                  facebook
                </StyledButton>
              </Box>
              <Box className="block right-side md:hidden">
                <StyledIconButton
                  className="w-32 h-32"
                  onClick={handleCloseClick}
                >
                  <CloseIconBig />
                </StyledIconButton>
              </Box>
              <Divider
                orientation="vertical"
                flexItem
                style={{ margin: "-10px 6px 0 14px" }}
                className="min-h-80"
              />
              {/* Stats bar */}
              <Box className="flex flex-wrap">
                <PageStatusBox
                  label="Unique ads"
                  value={state.data.adsAmount}
                  Icon={UniqueIcon}
                  type={"change"}
                  changeValue={state.data.uniqueAdsChange7}
                />
                <PageStatusBox
                  label="Ads"
                  value={state.data.adsTotalDuplicates}
                  Icon={DuplicationIcon}
                  type={"change"}
                  changeValue={state.data.totalAdsChange7}
                />
                <PageStatusBox
                  label="Avg. duplication"
                  value={state.data.averageDuplicates}
                  Icon={DupIcon}
                />
                <PageStatusBox
                  label="Reach"
                  value={state.data.audienceReach}
                  Icon={ReachIcon}
                  type={"change"}
                  changeValue={state.data.audienceReachChangeAll}
                />
                <PageStatusBox
                  label="Likes"
                  value={state.data.pageLikes}
                  Icon={FacebookIconAds}
                />
                <PageStatusBox
                  label="Followers"
                  value={state.data.pageIgFollowers}
                  Icon={InstagramIcon}
                />
                <PageCountryStatusBox
                  label="Country"
                  countries={totalCountries}
                  Icon={FlagIcon}
                />
              </Box>
            </Box>
          </Box>

          <Box className="hidden px-32 right-side md:block">
            <StyledIconButton onClick={handleClose}>
              <CloseIconBig />
            </StyledIconButton>
          </Box>
        </Box>
      </DialogTitle>
      <DialogContent ref={dialogContentRef}>
        {adsData.length === 0 && (isLoading || data != undefined) ? (
          <>
            <Box className="flex items-center justify-between py-16">
              <Skeleton variant="rounded" className="h-20 w-44" />
              <Skeleton variant="rounded" className="w-64 h-20" />
            </Box>
            <Grid container spacing={2} className="mt-12">
              {[1, 1, 1, 1, 1, 1, 1, 1].map((card) => (
                <Grid item md={3} key={`${Math.random()}`}>
                  <AdSkelton />
                </Grid>
              ))}
            </Grid>
          </>
        ) : (
          <>
            {/* Counts Bar */}
            <Box className="flex items-center justify-start px-6 py-16 md:px-24">
              <Typography className="mr-12 body2 text-10 md:text-14">
                {data?.calcSystemAd || 0} ads
              </Typography>

              <AdsSortBy
                sortBy={sortByTemp}
                sortDirection={sortDirectionTemp}
                setSortBy={setSortByTemp}
                setSortDirection={setSortDirectionTemp}
                setPageNumber={setTempPage}
              />
            </Box>
            {/* Cards section */}
            {adsData?.length === 0 && <Box sx={{ height: 300 }}></Box>}
            {adsData?.length > 0 && (
              <Grid container>
                {adsData?.map((cardData, key) => {
                  const showAd =
                    !cardData.isHiddenPage &&
                    !cardData.isHiddenAd &&
                    !cardData?.isBannedSiteDomain &&
                    !cardData?.isBlockedAd;
                  return (
                    <Grid item xs={12} sm={6} md={4} lg={3} key={key}>
                      <Box className="px-3 py-3 md:px-8 md:py-8">
                        <AdCard
                          cardData={cardData}
                          index={key}
                          fullView={true}
                          partnerLink={affiliateLink}
                          showAd={showAd}
                          updateCardData={updateCardData(key)}
                          showPageHide={cardData.isHiddenPage}
                          showRemove={
                            !cardData.isHiddenPage && cardData.isHiddenAd
                          }
                          showBlockedAd={cardData?.isBlockedAd}
                          showRemovedAd={isPageBlocked}
                          showBannedAd={cardData?.isBannedSiteDomain}
                        />
                      </Box>
                    </Grid>
                  );
                })}
              </Grid>
            )}
            {isMore && (
              <div>
                <InfiniteScrollSpinner />
              </div>
            )}
            <Fab
              color="secondary"
              size="small"
              sx={{
                position: "absolute",
                right: 20,
                bottom: 20,
              }}
              onClick={handleClickUp}
            >
              <UpIcon />
            </Fab>
            {/* <Box className="flex justify-center" style={{ marginTop: 20 }}>
          <Box className="pagination" style={{ marginBottom: 20 }}>
            <Button
              disabled={tempPage <= 1}
              onClick={handlePageChangeClick(1)}
              sx={{ minWidth: 32, padding: "6px" }}
            >
              <FirstPageIcon />
            </Button>
            <Button
              disabled={tempPage <= 1}
              onClick={handlePageChangeClick(Math.max(1, tempPage - 1))}
              sx={{ minWidth: 32, padding: "6px" }}
            >
              <ChevronLeftIcon />
            </Button>
            <Button
              onClick={handlePageChangeClick(tempPage + 1)}
              sx={{ minWidth: 32, padding: "6px" }}
              disabled={8 > adsData.length}
            >
              <ChevronRightIcon />
            </Button>
          </Box>
        </Box> */}
          </>
        )}
      </DialogContent>
    </StyledDialog>
  );
}

const AdsSortBy = ({
  sortBy,
  sortDirection,
  setSortBy,
  setSortDirection,
  setPageNumber,
}) => {
  const { showEuropeFilter } = useSelector(selectPagesData);

  const [sortByanchorEl, setSortByAnchorEl] = useState(null);
  const handleSortByClick = (event) => {
    setSortByAnchorEl(event.currentTarget);
  };
  const handleSortByClose = () => {
    setSortByAnchorEl(null);
  };

  const sortByOpen = Boolean(sortByanchorEl);
  const sortById = sortByOpen ? "simple-popover" : undefined;

  return (
    <>
      {/* Sort by filter */}
      <Typography
        color="text.primary"
        variant="body2"
        className="text-12 flex items-center font-medium space-x-4 cursor-pointer !mt-0 hover:underline underline-offset-2"
        onClick={handleSortByClick}
      >
        <span>
          Sort by {sortByList.find((val) => val.value === sortBy)?.label}
        </span>
        {sortByOpen ? <ArrowUpIcon /> : <ArrowDownIcon />}
      </Typography>
      <StyledMenu
        id={sortById}
        open={sortByOpen}
        anchorEl={sortByanchorEl}
        onClose={handleSortByClose}
        // classes={{ paper: "!min-w-160" }}
        style={{ width: 100 }}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "left",
        }}
      >
        {sortByList.map((sortProps, key) => {
          if (
            !showEuropeFilter &&
            sortProps.label.toLowerCase().indexOf("audience") >= 0
          )
            return <span key={key}></span>;

          const isComingSoon = false;
          const evtProps = isComingSoon
            ? {}
            : {
                onClick: () => {
                  setSortBy(sortProps.value);
                  setSortDirection(sortProps.direction);
                  setPageNumber(1);
                  handleSortByClose();
                },
              };

          return (
            <span key={key}>
              <StyledMenuItem
                key={key}
                className={
                  "flex items-center px-8 " + (isComingSoon ? "disabled" : "")
                }
                {...evtProps}
              >
                <ComingSoonTooltip disabled={isComingSoon}>
                  <Box className="flex items-center justify-between w-full">
                    <Box className="flex items-center">
                      <Box className="w-20 h-20">
                        {sortProps.direction === "desc" ? (
                          <DownArrowIcon />
                        ) : (
                          <UpArrowIcon />
                        )}
                      </Box>
                      <Typography className="mt-4 ml-8 font-medium text-14">
                        {sortProps.label}
                      </Typography>
                      {sortProps.value.toLowerCase().indexOf("audience") >=
                        0 && (
                        <StyledTooltip
                          title={
                            <Box
                              className="flex flex-col"
                              sx={{
                                width: 282,
                                padding: "12px 8px 8px 12px",
                                borderRadius: "6px",
                              }}
                            >
                              <span className="flex justify-center w-20 h-20">
                                <EuropeIcon />
                              </span>
                              <span
                                className="pr-12 font-normal text-12"
                                style={{
                                  wordWrap: "break-word",
                                  whiteSpace: "normal",
                                }}
                              >
                                This filter shows ads that have any kind of
                                activity in European Union countries.
                              </span>
                            </Box>
                          }
                          placement="bottom-start"
                        >
                          <Box className="mt-2 ml-4">
                            <HelpIcon />
                          </Box>
                        </StyledTooltip>
                      )}
                    </Box>
                    <Box>
                      {sortBy === sortProps.value &&
                        sortDirection === sortProps.direction && (
                          <BoldTickIcon />
                        )}
                    </Box>
                  </Box>
                </ComingSoonTooltip>
              </StyledMenuItem>
              {sortProps.hasDivider && <Divider className="!m-0" />}
            </span>
          );
        })}
      </StyledMenu>
    </>
  );
};

const SkeltonDialogBox = ({ handleClose, state }) => {
  return (
    <StyledDialog
      fullWidth={true}
      maxWidth={"xl"}
      open={state.open}
      onClose={handleClose}
    >
      <DialogTitle className="p-0">
        <Box className="flex items-center justify-between h-72 border-b-1">
          <Box className="flex items-center px-32 space-x-12 min-w-224">
            <Skeleton variant="rounded" className="h-56 w-216" />
            <Skeleton variant="rounded" className="h-56 w-88" />
            <Skeleton variant="rounded" className="h-56 w-88" />
            <Skeleton variant="rounded" className="h-56 w-88" />
            <Skeleton variant="rounded" className="h-56 w-88" />
            <Skeleton variant="rounded" className="h-56 w-88" />
            <Skeleton variant="rounded" className="h-56 w-88" />
          </Box>
          <Box className="px-32 right-side">
            <StyledIconButton onClick={handleClose}>
              <CloseIconBig />
            </StyledIconButton>
          </Box>
        </Box>
      </DialogTitle>
      <DialogContent>
        <Box className="flex items-center justify-between py-16">
          <Skeleton variant="rounded" className="h-20 w-44" />
          <Skeleton variant="rounded" className="w-64 h-20" />
        </Box>
        <Grid container spacing={2} className="mt-12">
          {[1, 1, 1, 1, 1, 1, 1, 1].map((card) => (
            <Grid item md={3} key={`${Math.random()}`}>
              <AdSkelton />
            </Grid>
          ))}
        </Grid>
      </DialogContent>
    </StyledDialog>
  );
};
