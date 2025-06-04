import React, { use } from "react";
import Banner from "../components/Banner";
import FeaturedPost from "../components/FeaturedPost";
import { useLoaderData } from "react-router";
import Faq from "../components/Faq";
import Testimonials from "../components/Testimonials";
import { ThemesContext } from "../provider/ThemesProvider";

const Home = () => {
  const { darkTheme } = use(ThemesContext);

  const posts = useLoaderData();

  return (
    <div
      className="bg-[url('https://i.ibb.co/C5KVYrXj/5630939-1.jpg')] bg-cover "
      data-theme={`${darkTheme ? "dark" : "light"}`}
    >
      <Banner></Banner>
      <FeaturedPost posts={posts}></FeaturedPost>
      <Faq></Faq>
      <Testimonials></Testimonials>
    </div>
  );
};

export default Home;
