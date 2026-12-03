/** Abstract, text-free dashboard. The looping theme change starts from the deferred chunk. */
export function DashboardMock(_props?: { note?: string }) {
  return (
    <figure data-dashboard="" className="relative">
      <div
        data-mock-theme="light"
        className="group/mock relative aspect-[16/10] w-full overflow-hidden rounded-[24px] border border-line-strong shadow-[var(--shadow)] transition-colors duration-700 [--m-bg:var(--mock-light-bg)] [--m-card:var(--mock-light-card)] [--m-line:var(--mock-light-line)] [--m-ink:var(--mock-light-ink)] [--m-side:var(--mock-light-side)] data-[mock-theme=dark]:[--m-bg:var(--mock-dark-bg)] data-[mock-theme=dark]:[--m-card:var(--mock-dark-card)] data-[mock-theme=dark]:[--m-line:var(--mock-dark-line)] data-[mock-theme=dark]:[--m-ink:var(--mock-dark-ink)] data-[mock-theme=dark]:[--m-side:var(--mock-dark-side)]"
        style={{ background: "var(--m-bg)" }}
      >
        <div
          className="flex h-[9%] items-center justify-between border-b px-[3%] transition-colors duration-700"
          style={{ background: "var(--m-side)", borderColor: "var(--m-line)" }}
        >
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full" style={{ background: "var(--mock-dot-a)" }} />
            <span className="h-2 w-2 rounded-full" style={{ background: "var(--mock-dot-b)" }} />
            <span className="h-2 w-2 rounded-full" style={{ background: "var(--mock-dot-c)" }} />
          </div>
          <div className="flex items-center gap-1.5 text-[10px] font-medium sm:text-xs">
            <span
              className="rounded-full px-2 py-0.5 transition-colors duration-500"
              data-mock-lang=""
              style={{ background: "var(--m-line)", color: "var(--mock-chip-ink)" }}
            >
              LTR / EN
            </span>
            <span
              data-mock-mode=""
              className="rounded-full px-2 py-0.5 text-primary-ink"
              style={{ background: "var(--primary)" }}
            >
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
              <span className="h-[5%] w-[70%] rounded-full" style={{ background: "var(--primary)" }} />
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <span
                  key={i}
                  className="h-[3.2%] rounded-full transition-colors duration-700"
                  style={{
                    width: `${[80, 62, 72, 55, 68, 50][i]}%`,
                    background: i === 1 ? "var(--sky)" : "var(--m-ink)",
                  }}
                />
              ))}
            </div>
            <div className="grid flex-1 grid-cols-3 grid-rows-[22%_1fr_1fr] gap-[2.5%] p-[3%]">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="flex flex-col justify-center gap-[12%] rounded-xl px-[9%] transition-colors duration-700"
                  style={{ background: "var(--m-card)" }}
                >
                  <span className="h-[9%] w-[45%] rounded-full" style={{ background: "var(--m-ink)" }} />
                  <span
                    data-mock-kpi
                    className="h-[20%] origin-left rounded-full"
                    style={{
                      width: `${[70, 52, 60][i]}%`,
                      background: i === 0 ? "var(--primary)" : i === 1 ? "var(--sky)" : "var(--warm)",
                    }}
                  />
                </div>
              ))}
              <div
                className="col-span-2 row-span-1 rounded-xl p-[3%] transition-colors duration-700"
                style={{ background: "var(--m-card)" }}
              >
                <svg aria-hidden="true" viewBox="0 0 300 120" className="h-full w-full" preserveAspectRatio="none">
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
                className="relative row-span-2 overflow-hidden rounded-xl transition-colors duration-700"
                style={{ background: "var(--m-card)" }}
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 100 160"
                  className="absolute inset-0 h-full w-full"
                  preserveAspectRatio="xMidYMid slice"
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
                className="col-span-2 flex items-end gap-[3%] rounded-xl px-[4%] pt-[4%] pb-[5%] transition-colors duration-700"
                style={{ background: "var(--m-card)" }}
              >
                {[46, 70, 58, 84, 62, 92, 74, 66, 88, 54].map((h, i) => (
                  <span
                    key={i}
                    data-mock-bar
                    className="flex-1 origin-bottom rounded-t-[3px]"
                    style={{
                      height: `${h}%`,
                      background: i === 5 ? "var(--warm)" : i % 2 ? "var(--sky)" : "var(--primary)",
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </figure>
  );
}

export function DashboardMockNote({ note }: { note: string }) {
  return (
    <p className="label mt-3 flex items-center gap-2 text-xs text-muted">
      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-[2px] bg-warm" />
      {note}
    </p>
  );
}
