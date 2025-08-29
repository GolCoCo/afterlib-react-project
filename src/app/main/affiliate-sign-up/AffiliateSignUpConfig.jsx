import { lazy, Suspense } from "react";
import FuseLoading from "@fuse/core/FuseLoading/FuseLoading";
import AffiliateSignUpPage from "./AffiliateSignUpPage";
import authRoles from "../../auth/authRoles";

const AffiliateSignUpConfig = {
  settings: {
    layout: {
      config: {
        navbar: {
          display: false,
        },
        toolbar: {
          display: false,
        },
        toolbar_small: {
          display: false,
        },
        footer: {
          display: false,
        },
        leftSidePanel: {
          display: false,
        },
        rightSidePanel: {
          display: false,
        },
      },
    },
  },
  auth: authRoles.onlyGuest,
  routes: [
    {
      path: "affiliate-registration",
      element: (
        <Suspense fallback={<FuseLoading />}>
          <AffiliateSignUpPage />
        </Suspense>
      ),
    },
  ],
};

export default AffiliateSignUpConfig;
