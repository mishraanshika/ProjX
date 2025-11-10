"use client";
import React, { useEffect, useState } from "react";
import HeroSlider from "./HeroSlider";
import HomeCategories from "./HomeCategories";
import NearbyProviders from "./NearbyProviders";
import TopRatedProviders from "./TopRatedProviders";
import HomeDivider from "../ReUseableComponents/HomeDivider";
import Banner from "../ReUseableComponents/Banner";
import HomeCommanSection from "./HomeCommanSection";
import RecentBookings from "./RecentBookings";
import Layout from "../Layout/Layout";
import { getHomeScreenDataApi } from "@/api/apiRoutes";
import { useDispatch, useSelector } from "react-redux";
import { clearCategories } from "@/redux/reducers/multiCategoriesSlice";
import { isLogin } from "@/utils/Helper";
import OngoingBookings from "./OngoingBookings";
import { setIsUpdatingLocation } from "@/redux/reducers/locationSlice";
import HomePageLayoutSkeleton from "../Skeletons/HomePageLayoutSkeleton";



const HomePage = () => {
  const dispatch = useDispatch();
  const isLoggedIn = isLogin();
  const [isLoading, setIsLoading] = useState(false);
  const locationData = useSelector((state) => state?.location);
  const [homePageData, setHomePageData] = useState([]);

  const fetchHomePageData = async () => {
    try {
      const response = await getHomeScreenDataApi({
        latitude: locationData?.lat,
        longitude: locationData?.lng,
      });
      const data = response?.data;
      setHomePageData(data);
      dispatch(clearCategories());
    } catch (error) {
      console.log("error", error);
    } finally {
      // Reset the updating flag when home page data is loaded
      if (locationData.isUpdatingLocation) {
        dispatch(setIsUpdatingLocation(false));
      }
    }
  };

  useEffect(() => {
    if (locationData?.lat && locationData?.lng) {
      // Always show loading state when location data is available
      setIsLoading(true);
      fetchHomePageData().finally(() => {
        setIsLoading(false);
      });
    }
  }, [locationData?.lat, locationData?.lng, isLoggedIn]);

  return (
    <Layout>
      {isLoading ? (
        <HomePageLayoutSkeleton />
      ) : (
        <>
        {/* Hero Slider Section with temple images or pujas*/}
          <HeroSlider sliderData={homePageData?.sliders} />

          {/* Categories Section with different temple services */}
          {/* --- Custom Pooja Section --- */}
<section className="my-12">
  <div className="container mx-auto text-center">
    <h2 className="text-3xl font-bold mb-4">Essential Poojas</h2>
    <p className="text-gray-600 mb-8">
      Discover sacred poojas and temple rituals to enrich your spiritual life.
    </p>

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {[
        { title: "Ganesh Pooja", temple: "ISKCON Temple" },
        { title: "Lakshmi Pooja", temple: "Kanaka Durga Temple" },
        { title: "Satyanarayana Pooja", temple: "Tirupati Temple" },
        { title: "Rudrabhishek", temple: "Kashi Vishwanath Temple" },
      ].map((p, index) => (
        <div
          key={index}
          className="bg-yellow-50 rounded-2xl p-6 shadow-sm hover:shadow-md transition"
        >
          <h3 className="text-xl font-semibold mb-2">{p.title}</h3>
          <p className="text-gray-700">{p.temple}</p>
        </div>
      ))}
    </div>
  </div>
</section>
{/* --- End of Custom Section --- */}


          {/* Dynamic Sections based on the data received from the backend */}
          {homePageData?.sections?.length > 0 ? (
            homePageData?.sections.map((section, index) => {
              let content;
              switch (section?.section_type) {
                case "temples":
                case "partners":
                  content = section?.partners?.length > 0 && (
                    <>
                      <NearbyProviders sectionData={section} />
                      <HomeDivider />
                    </>
                  )
                  break;
                case "top_priests":
                case "top_rated_partner":
                  content = section?.partners?.length > 0 && (
                    <>
                      <TopRatedProviders sectionData={section} />
                      <HomeDivider />
                    </>
                  )
                  break;

                case "sub_categories":
                  content = section?.sub_categories?.length > 0 && (
                    <>
                      <HomeCommanSection data={section} />
                      <HomeDivider />
                    </>
                  )
                  break;
                case "previous_order":
                  content = section?.previous_order.length > 0 && (
                    <>
                      <RecentBookings data={section} />
                      <HomeDivider />
                    </>
                  )
                  break;

                case "ongoing_order":
                  content = section?.ongoing_order.length > 0 && (
                    <>
                      <OngoingBookings data={section} />
                      <HomeDivider />
                    </>
                  )
                  break;

                case "near_by_temples":
                case "near_by_partners":
                  content = section?.partners?.length > 0 && (
                    <>
                      <NearbyProviders sectionData={section} />
                      <HomeDivider />
                    </>
                  )
                  break;

                case "banner":
                  content = section?.banner[0]?.web_banner_image && (
                    <>
                      <Banner banner={section} />
                      <HomeDivider />
                    </>
                  )
                  break;
              }
              return <div key={index}>{content}</div>
            })
          ) : (
            <></>
          )}
        </>
      )}
    </Layout>
  );
};

export default HomePage;
