import React from "react";
import FeatureCard from "./FeatureCard";

const FeaturedPost = ({ posts }) => {
  return (
    <div className="bg-[url('https://i.ibb.co/C5KVYrXj/5630939-1.jpg')] bg-cover">
      <div className="max-w-11/12 mx-auto pb-16 ">
        <div className="md:pt-20 pt-10 pb-14 space-y-6 ">
          <h1 className="md:text-4xl text-2xl rancho font-bold text-[#F79E02] text-center">
            Our Community Posts
          </h1>
          <p className="md:max-w-1/2 md:mx-auto md:text-center text-justify  text-white raleway text-sm">
            Dive into our curated list of profiles and connect with potential
            roommates. Each post offers a glimpse into their lifestyle and
            preferences, making your search simpler and more effective. Your
            next great home is waiting!
          </p>
        </div>
        <div className="grid md:grid-cols-3 grid-cols-1 gap-8">
          {posts?.map((post) => (
            <FeatureCard key={post._id} post={post}></FeatureCard>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FeaturedPost;
