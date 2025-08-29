import { lazy, Suspense } from "react";
import { authRoles } from "app/auth";
import FuseLoading from "@fuse/core/FuseLoading/FuseLoading";
import ProgressBar from "app/shared-components/ProgressBar";

const HomePage = lazy(() => import("./index"));

const HomePageConfig = {
  settings: {
    layout: {
      config: {
        toolbar: {
          display: false,
        },
      },
    },
  },
  auth: authRoles.subscriber
    .concat(authRoles.teamMember)
    .concat(authRoles.nocredits),
  routes: [
    {
      path: "home",
      element: (
        <Suspense fallback={<ProgressBar />}>
          <HomePage />
        </Suspense>
      ),
    },
  ],
};

export default HomePageConfig;
