export const adsEndpoints = (builder) => ({
  fetchAds: builder.mutation({
    query: (filters) => {
      let newFilter = { ...filters };
      if (newFilter.rowsPerPage < 0) newFilter.rowsPerPage = 20;
      newFilter.EUOnly = newFilter.european_targeted;
      delete newFilter.european_targeted;
      return {
        url: `/ads`,
        method: "POST",
        body: newFilter,
      };
    },
    keepUnusedDataFor: 1,
    transformResponse: (res) => res?.data,
  }),

  updateAdsShortcuts: builder.mutation({
    query: (payload) => ({
      url: "/user/update_meta_shortcuts",
      method: "POST",
      body: {
        meta_ad_filter_items: payload.meta_ad_filter_items,
      },
    }),
  }),

  adsGetShortcutsType: builder.query({
    query: () => ({
      url: "/user/get_shortcuts",
      method: "GET",
    }),
  }),

  getAdsShortcuts: builder.query({
    query: () => ({
      url: "/user/meta_shortcuts",
      method: "GET",
    }),
  }),

  getPresets: builder.query({
    query: () => ({
      url: "/user/meta_ad_presets",
      method: "GET",
    }),
    keepUnusedDataFor: 1,
    transformResponse: (res) => res?.data?.users,
  }),
});
