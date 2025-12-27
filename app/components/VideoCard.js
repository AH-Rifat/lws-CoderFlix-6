import Image from "next/image";
import Link from "next/link";

export default function VideoCard({ video }) {
  function generateSlug(str) {
    return str
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, "")
      .replace(/[\s_-]+/g, "-")
      .replace(/^-+|-+$/g, "");
  }
  const slug = generateSlug(video.videoTitle);

  return (
    <>
      <Link
        href={`/video/${slug}`}
        className="group block transition-transform hover:scale-[1.01]"
      >
        <div className="relative aspect-video rounded-xl overflow-hidden bg-[#262626] mb-3 ring-1 ring-white/5">
          {video.thumbnailURL !== null ? (
            <Image
              src={video.thumbnailURL}
              alt={video.videoTitle}
              loading="lazy"
              width={200}
              height={200}
              className="w-full h-full object-cover group-hover:opacity-90 transition-opacity"
            />
          ) : null}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0" />

          <div className="absolute bottom-2 right-2 bg-black bg-opacity-80 text-white text-xs font-medium px-1.5 py-0.5 rounded">
            {video.duration}
          </div>
        </div>
        <div className="flex gap-3">
          <div className="flex-shrink-0">
            {video.channelAvatar !== null ? (
              <Image
                src={video.channelAvatar}
                alt="Ed Hill | AI Automation avatar"
                loading="lazy"
                width={200}
                height={200}
                className="w-9 h-9 rounded-full object-cover bg-[#262626] ring-1 ring-white/10"
              />
            ) : null}
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-medium text-sm leading-tight mb-1 line-clamp-2 group-hover:text-[#e50914] transition-colors">
              {video.videoTitle}
            </h3>
            <p className="text-xs text-gray-400 mb-0.5">{video.channelName}</p>
            <div className="flex items-center gap-1 text-xs text-gray-400">
              <span>{video.views}</span>
              <span>•</span>
              <span>{video.publishedDate}</span>
            </div>
          </div>
        </div>
      </Link>
    </>
  );
}
