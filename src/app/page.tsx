import React from "react";
import { FESTIVAL_SUSPENDED } from "@/lib/config";
import { PostFestivalLanding } from "@/components/Landing/PostFestivalLanding";
import FestivalHomePage from "@/components/Home/FestivalHomePage";

export default function HomePage() {
  if (FESTIVAL_SUSPENDED) {
    return <PostFestivalLanding />;
  }

  return <FestivalHomePage />;
}
