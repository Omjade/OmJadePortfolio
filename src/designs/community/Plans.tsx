import { joinMonthly, joinYearly } from "@/lib/site";
export default function Plans() {
  return (
    <div className="plans">
      {" "}
      <div className="plan">
        <span className="badge dk">
          Founding offer
        </span>
        <span className="mono">
          Monthly
        </span>
        <div className="pr">
          <s>
            $9
          </s>
          <b>
            $6
          </b>
          <span>
            /month
          </span>
        </div>
        <p>
          <b>
            For life.
          </b>
          {" Your price never goes up while you stay. Cancel any time."}
        </p>
        {" "}
        <a href={joinMonthly} className="btn" target="_blank" rel="noopener">
          {"Join monthly "}
          <span className="ar" aria-hidden="true">
            →
          </span>
        </a>
      </div>
      {" "}
      <div className="plan best">
        <span className="badge">
          2 months free
        </span>
        <span className="mono">
          Yearly
        </span>
        <div className="pr">
          <s>
            $72
          </s>
          <b>
            $60
          </b>
          <span>
            /year
          </span>
        </div>
        <p>
          <b>
            Limited time.
          </b>
          {" Pay once a year, about $5 a month."}
        </p>
        {" "}
        <a href={joinYearly} className="btn lime" target="_blank" rel="noopener">
          {"Join yearly "}
          <span className="ar" aria-hidden="true">
            →
          </span>
        </a>
      </div>
      {" "}
      <div className="plan inc">
        <span className="mono">
          Both plans include
        </span>
        <ul className="ticks dark">
          <li>
            <span>
              <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="m5 12 5 5 9-10" />
              </svg>
            </span>
            All eight tracks and courses
          </li>
          <li>
            <span>
              <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="m5 12 5 5 9-10" />
              </svg>
            </span>
            Daily AI brief
          </li>
          <li>
            <span>
              <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="m5 12 5 5 9-10" />
              </svg>
            </span>
            Help and questions channel
          </li>
          <li>
            <span>
              <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="m5 12 5 5 9-10" />
              </svg>
            </span>
            Template and prompt library
          </li>
          <li>
            <span>
              <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="m5 12 5 5 9-10" />
              </svg>
            </span>
            Monthly challenge
          </li>
          <li>
            <span>
              <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="m5 12 5 5 9-10" />
              </svg>
            </span>
            Certificates
          </li>
        </ul>
      </div>
    </div>
  );
}
