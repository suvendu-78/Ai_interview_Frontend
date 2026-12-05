import { Outlet } from "react-router-dom";
import Head from "./header.jsx";
import Foot from "./footer.jsx";
import { Suspense } from "react";
import Skeleton from "./skeliton.jsx";
const Applay = () => {
  return (
    <>
      <Suspense fallback={<Skeleton />}>
        <Head />
        <Outlet />
        <Foot />
      </Suspense>
    </>
  );
};

export default Applay;
