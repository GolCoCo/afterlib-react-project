export const pagesEndpoints = (builder) => ({
  updatePageShortcuts: builder.mutation({
    query: (payload) => ({
      url: "/user/update_meta_page_shortcuts",
      method: "POST",
      body: {
        meta_page_filter_items: payload.meta_page_filter_items,
      },
    }),
  }),

  getShortcutsType: builder.query({
    query: () => ({
      url: "/user/get_shortcuts",
      method: "GET",
    }),
  }),

  getPages: builder.query({
    query: (filters) => {
      if (filters && filters.sortBy && filters.sortBy === "audienceReach") {
        filters = { ...filters, sortBy: "audience_reach" };
      }
      return {
        url: "/pages",
        method: "POST",
        body: filters,
      };
    },
    keepUnusedDataFor: 1,
    transformResponse: (res) => res?.data,
  }),

  getAdsByPage: builder.mutation({
    query: (payload) => ({
      url: "/top_ads_from_page",
      method: "POST",
      body: payload,
    }),
    transformResponse: (res) => res.data,
  }),
});
