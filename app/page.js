import { Suspense } from "react";
import VideoCard from "./components/VideoCard";
import videos from "./database/videos.json";
import Loading from "./loading";

export default function Home() {
  return (
    <>
      <Suspense fallback={<Loading />}>
        {/* Main Content */}
        <main className="px-4 py-6 md:px-6 lg:px-8">
          {/* Video Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 lg:gap-6">
            {videos?.map((video, index) => (
              <VideoCard key={index} video={video} />
            ))}
          </div>
        </main>
      </Suspense>
    </>
  );
}
