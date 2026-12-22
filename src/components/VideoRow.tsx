import Pic from "./Pic";
import { videos, videoUrl } from "@/content/videos";

// Real Shorts with their own thumbnails. Swipes on phones; opens on YouTube.
export default function VideoRow() {
  return (
    <ul className="vrow" aria-label="Recent videos">
      {videos.map((v) => (
        <li key={v.id}>
          <a href={videoUrl(v.id)} target="_blank" rel="noopener noreferrer">
            <span className="vrow-t">
              <Pic src={`/videos/${v.id}.jpg`} alt="" loading="lazy" sizes="(max-width: 700px) 44vw, 190px" />
              <i aria-hidden="true"><svg width="16" height="16" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="currentColor" /></svg></i>
            </span>
            <b>{v.title}</b>
          </a>
        </li>
      ))}
    </ul>
  );
}
