"use client";

type Kind = "dashboard" | "chat" | "pipeline" | "interview";

export default function ProjectVisual({ kind }: { kind: Kind }) {
  return (
    <div className="absolute inset-0 flex items-center justify-center p-6">
      <div className="w-full max-w-[280px] text-white/90">
        {kind === "dashboard" && <Dashboard />}
        {kind === "chat" && <Chat />}
        {kind === "pipeline" && <Pipeline />}
        {kind === "interview" && <Interview />}
      </div>
    </div>
  );
}

function Frame({ children, title }: { children: React.ReactNode; title: string }) {
  return (
    <div className="rounded-lg border border-white/25 bg-white/10 backdrop-blur-sm overflow-hidden shadow-[0_8px_30px_rgba(0,0,0,0.25)]">
      <div className="flex items-center gap-1.5 px-3 py-2 border-b border-white/15 bg-white/5">
        <span className="w-2 h-2 rounded-full bg-white/50" />
        <span className="w-2 h-2 rounded-full bg-white/35" />
        <span className="w-2 h-2 rounded-full bg-white/25" />
        <span className="ml-2 font-mono text-[8px] text-white/60 tracking-wide">{title}</span>
      </div>
      <div className="p-3">{children}</div>
    </div>
  );
}

function Dashboard() {
  return (
    <Frame title="analytics.dashboard">
      <div className="grid grid-cols-3 gap-1.5 mb-2.5">
        {[0, 1, 2].map((i) => (
          <div key={i} className="rounded bg-white/15 px-1.5 py-1.5">
            <div className="h-1 w-5 bg-white/40 rounded mb-1" />
            <div className="h-1.5 w-7 bg-white/70 rounded" />
          </div>
        ))}
      </div>
      <div className="rounded bg-white/10 p-2">
        <svg viewBox="0 0 120 50" className="w-full h-14">
          <polyline points="0,40 20,28 40,32 60,18 80,24 100,10 120,16" fill="none" stroke="white" strokeOpacity="0.85" strokeWidth="2" />
          <polyline points="0,40 20,28 40,32 60,18 80,24 100,10 120,16 120,50 0,50" fill="white" fillOpacity="0.12" stroke="none" />
        </svg>
        <div className="flex items-end gap-1 mt-1 h-8">
          {[40, 65, 50, 80, 60, 90, 55].map((h, i) => (
            <div key={i} className="flex-1 rounded-t bg-white/45" style={{ height: `${h}%` }} />
          ))}
        </div>
      </div>
    </Frame>
  );
}

function Chat() {
  return (
    <Frame title="cortex.rag">
      <div className="space-y-2">
        <div className="flex justify-start">
          <div className="rounded-lg rounded-tl-sm bg-white/15 px-2.5 py-1.5 max-w-[78%]">
            <div className="h-1.5 w-20 bg-white/45 rounded mb-1" />
            <div className="h-1.5 w-14 bg-white/35 rounded" />
          </div>
        </div>
        <div className="flex justify-end">
          <div className="rounded-lg rounded-tr-sm bg-white/30 px-2.5 py-1.5 max-w-[78%]">
            <div className="h-1.5 w-16 bg-white/70 rounded" />
          </div>
        </div>
        <div className="flex justify-start">
          <div className="rounded-lg rounded-tl-sm bg-white/15 px-2.5 py-1.5">
            <div className="flex gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-white/70 animate-pulse-slow" />
              <span className="w-1.5 h-1.5 rounded-full bg-white/50 animate-pulse-slow" style={{ animationDelay: "0.3s" }} />
              <span className="w-1.5 h-1.5 rounded-full bg-white/40 animate-pulse-slow" style={{ animationDelay: "0.6s" }} />
            </div>
          </div>
        </div>
      </div>
      <div className="mt-2.5 flex items-center gap-2 rounded-full border border-white/25 px-2.5 py-1.5">
        <div className="h-1.5 flex-1 bg-white/25 rounded" />
        <span className="w-4 h-4 rounded-full bg-white/60" />
      </div>
    </Frame>
  );
}

function Pipeline() {
  return (
    <Frame title="data.pipeline">
      <div className="flex items-center justify-between mb-3">
        {["DB", "ETL", "ML"].map((n, i) => (
          <div key={n} className="flex items-center">
            <div className="flex flex-col items-center gap-1">
              <div className="w-8 h-8 rounded-md border border-white/30 bg-white/15 flex items-center justify-center font-mono text-[8px] text-white/80">
                {n}
              </div>
            </div>
            {i < 2 && (
              <svg width="34" height="8" className="mx-0.5">
                <line x1="0" y1="4" x2="34" y2="4" stroke="white" strokeOpacity="0.4" strokeWidth="1.5" strokeDasharray="3 3" />
              </svg>
            )}
          </div>
        ))}
      </div>
      <div className="rounded bg-white/10 p-2">
        <div className="flex items-end gap-1 h-12">
          {[55, 80, 45, 70, 90, 60, 75, 50].map((h, i) => (
            <div key={i} className="flex-1 rounded-t bg-gradient-to-t from-white/30 to-white/60" style={{ height: `${h}%` }} />
          ))}
        </div>
      </div>
    </Frame>
  );
}

function Interview() {
  return (
    <Frame title="mock.interview">
      <div className="rounded-lg bg-white/12 p-2.5 mb-2">
        <div className="flex items-center gap-1.5 mb-2">
          <span className="font-mono text-[7px] text-white/70 bg-white/20 px-1.5 py-0.5 rounded">Q 03</span>
          <div className="h-1 flex-1 bg-white/20 rounded" />
        </div>
        <div className="h-1.5 w-full bg-white/40 rounded mb-1" />
        <div className="h-1.5 w-4/5 bg-white/40 rounded mb-1" />
        <div className="h-1.5 w-2/3 bg-white/30 rounded" />
      </div>
      <div className="flex items-center gap-2">
        <span className="w-7 h-7 rounded-full border border-white/30 bg-white/15 flex items-center justify-center">
          <span className="w-3 h-3 rounded-full bg-white/70" />
        </span>
        <div className="flex-1 flex items-center gap-0.5 h-7">
          {[40, 70, 30, 85, 50, 75, 35, 60, 45, 80, 40, 65].map((h, i) => (
            <div key={i} className="flex-1 rounded-full bg-white/50" style={{ height: `${h}%` }} />
          ))}
        </div>
      </div>
    </Frame>
  );
}
