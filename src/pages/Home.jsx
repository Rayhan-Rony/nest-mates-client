import React from "react";
import Banner from "../components/Banner";
import FeaturedPost from "../components/FeaturedPost";
import { useLoaderData } from "react-router";

const Home = () => {
  const posts = useLoaderData();
  // console.log(posts);
  return (
    <div>
      <Banner></Banner>
      <FeaturedPost posts={posts}></FeaturedPost>
    </div>
  );
};

export default Home;
