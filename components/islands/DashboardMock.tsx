/** Abstract, text-free dashboard. The looping theme change starts from the deferred chunk. */
export function DashboardMock({ note }: { note: string }) {
  return (
    <figure data-dashboard="" className="relative">
      <div
        data-mock-theme="light"
        className="group/mock relative aspect-[16/11] overflow-hidden rounded-none border border-line-strong shadow-[var(--shadow)] transition-colors duration-700 [--m-bg:oklch(96%_0.01_82)] [--m-card:oklch(99%_0.005_82)] [--m-line:oklch(80%_0.018_75)] [--m-ink:oklch(66%_0.02_72)] [--m-side:oklch(99%_0.005_82)] data-[mock-theme=dark]:[--m-bg:oklch(12%_0.02_262)] data-[mock-theme=dark]:[--m-card:oklch(17%_0.022_262)] data-[mock-theme=dark]:[--m-line:oklch(30%_0.03_262)] data-[mock-theme=dark]:[--m-ink:oklch(40%_0.04_262)] data-[mock-theme=dark]:[--m-side:oklch(14%_0.02_262)]"
        style={{ background: "var(--m-bg)" }}
      >
        <div
          className="flex h-[9%] items-center justify-between border-b px-[3%] transition-colors duration-700"
          style={{ background: "var(--m-side)", borderColor: "var(--m-line)" }}
        >
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-none" style={{ background: "var(--mock-dot-b)" }} />
            <span className="h-2 w-2 rounded-none" style={{ background: "var(--warm)" }} />
            <span className="h-2 w-2 rounded-none" style={{ background: "var(--mock-dot-c)" }} />
          </div>
          <div className="flex items-center gap-1.5 text-xs font-medium">
            <span
              className="rounded-none px-2 py-0.5 transition-colors duration-500"
              data-mock-lang=""
              style={{ background: "var(--m-line)", color: "var(--mock-chip-ink)" }}
            >
              LTR / EN
            </span>
            <span data-mock-mode="" className="rounded-none px-2 py-0.5 text-white" style={{ background: "var(--primary)" }}>
              Light
            </span>
          </div>
        </div>

        <div className="h-[91%] [perspective:1400px]">
          <div data-mock-body className="flex h-full [transform-style:preserve-3d]">
            <div
              className="flex w-[18%] flex-col gap-[6%] border-r p-[3%] transition-colors duration-700"
              style={{ background: "var(--m-side)", borderColor: "var(--m-line)" }}
            >
              <span className="h-[5%] w-[70%] rounded-none" style={{ background: "var(--primary)" }} />
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <span
                  key={i}
                  className="h-[3.2%] rounded-none transition-colors duration-700"
                  style={{ width: `${[80, 62, 72, 55, 68, 50][i]}%`, background: i === 1 ? "var(--sky)" : "var(--m-ink)" }}
                />
              ))}
            </div>
            <div className="grid flex-1 grid-cols-3 grid-rows-[22%_1fr_1fr] gap-[2.5%] p-[3%]">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="flex flex-col justify-center gap-[12%] rounded-none px-[9%] transition-colors duration-700"
                  style={{ background: "var(--m-card)" }}
                >
                  <span className="h-[9%] w-[45%] rounded-none" style={{ background: "var(--m-ink)" }} />
                  <span
                    data-mock-kpi
                    className="h-[20%] origin-left rounded-none"
                    style={{
                      width: `${[70, 52, 60][i]}%`,
                      background: i === 0 ? "var(--primary)" : i === 1 ? "var(--sky)" : "var(--warm)",
                    }}
                  />
                </div>
              ))}
              <div
                className="col-span-2 row-span-1 rounded-none p-[3%] transition-colors duration-700"
                style={{ background: "var(--m-card)" }}
              >
                <svg viewBox="0 0 300 120" className="h-full w-full" preserveAspectRatio="none" aria-hidden="true">
                  <defs>
                    <linearGradient id="mock-area" x1="0" x2="0" y1="0" y2="1">
                      <stop offset="0" stopColor="var(--primary)" stopOpacity=".28" />
                      <stop offset="1" stopColor="var(--primary)" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  {[30, 60, 90].map((y) => (
                    <path
                      key={y}
                      d={`M0 ${y}H300`}
                      stroke="var(--m-line)"
                      strokeWidth="1"
                      vectorEffect="non-scaling-stroke"
                    />
                  ))}
                  <path
                    data-mock-area
                    d="M0 96C30 90 45 70 75 72s45 18 75 4 40-46 75-48 50 14 75 6V120H0Z"
                    fill="url(#mock-area)"
                  />
                  <path
                    data-mock-line
                    d="M0 96C30 90 45 70 75 72s45 18 75 4 40-46 75-48 50 14 75 6"
                    fill="none"
                    stroke="var(--primary)"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    vectorEffect="non-scaling-stroke"
                  />
                  <path
                    d="M0 104C40 100 60 92 90 94s50 6 80-6 50-20 80-18 35 6 50 2"
                    fill="none"
                    stroke="var(--warm)"
                    strokeWidth="1.5"
                    strokeDasharray="4 5"
                    vectorEffect="non-scaling-stroke"
                  />
                </svg>
              </div>
              <div
                className="relative row-span-2 overflow-hidden rounded-none transition-colors duration-700"
                style={{ background: "var(--m-card)" }}
              >
                <svg
                  viewBox="0 0 100 160"
                  className="absolute inset-0 h-full w-full"
                  preserveAspectRatio="xMidYMid slice"
                  aria-hidden="true"
                >
                  <path
                    d="M-10 40C20 30 40 60 70 50s30-20 50-10M-10 100c30-10 50 20 80 5s30-10 50 0"
                    stroke="var(--m-line)"
                    strokeWidth="6"
                    fill="none"
                  />
                  <path d="M30 -10v180M75 -10v180" stroke="var(--m-line)" strokeWidth="3" />
                  {[
                    [28, 48],
                    [62, 70],
                    [44, 104],
                    [74, 128],
                  ].map(([x, y], i) => (
                    <g key={i} data-mock-dot style={{ transformOrigin: `${x}px ${y}px` }}>
                      <circle cx={x} cy={y} r="9" fill={i === 1 ? "var(--warm)" : "var(--primary)"} opacity=".16" />
                      <circle cx={x} cy={y} r="3.6" fill={i === 1 ? "var(--warm)" : "var(--primary)"} />
                    </g>
                  ))}
                </svg>
              </div>
              <div
                className="col-span-2 flex items-end gap-[3%] rounded-none px-[4%] pt-[4%] pb-[5%] transition-colors duration-700"
                style={{ background: "var(--m-card)" }}
              >
                {[46, 70, 58, 84, 62, 92, 74, 66, 88, 54].map((h, i) => (
                  <span
                    key={i}
                    data-mock-bar
                    className="flex-1 origin-bottom rounded-none"
                    style={{ height: `${h}%`, background: i === 5 ? "var(--warm)" : i % 2 ? "var(--sky)" : "var(--primary)" }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <figcaption className="label mt-3 flex items-center gap-2 text-xs text-muted">
        <span aria-hidden="true" className="h-3 w-px bg-line-strong" />
        {note}
      </figcaption>
    </figure>
  );
}
