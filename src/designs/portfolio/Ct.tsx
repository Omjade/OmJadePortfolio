import { PhoneReel } from "@/components/Reels";
import CtR from "./CtR";

export default function Ct() {
  return (
    <div className="ct reveal">
      <div className="ct-l">
        <div className="stat">
          <b>
            2K+
          </b>
          <span>
            LinkedIn connections
          </span>
        </div>
        <div className="stat">
          <b>
            10K+
          </b>
          <span>
            Monthly views across platforms
          </span>
        </div>
        <div className="phone">
          <div className="ph-notch" />
          <div className="reel"><PhoneReel id="github-repos-for-agents" /></div>
        </div>
      </div>
      <CtR />
    </div>
  );
}
