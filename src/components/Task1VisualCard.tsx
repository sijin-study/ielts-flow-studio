"use client";

import React from "react";

interface Task1VisualCardProps {
  essayId: string;
}

interface LineSeries {
  name: string;
  color: string;
  dashed?: boolean;
  points: number[];
}

function LineChartSvg({
  title,
  yUnit,
  xLabels,
  yTicks,
  yMax,
  yMin = 0,
  series,
  forecastIndex,
  annotation,
}: {
  title: string;
  yUnit: string;
  xLabels: string[];
  yTicks: number[];
  yMax: number;
  yMin?: number;
  series: LineSeries[];
  forecastIndex?: number;
  annotation?: { xIdx: number; yVal: number; label: string };
}) {
  const W = 480;
  const H = 235;
  const padL = 48;
  const padR = 20;
  const padT = 26;
  const padB = 34;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;

  const getX = (i: number) =>
    padL + (xLabels.length <= 1 ? 0 : (i / (xLabels.length - 1)) * plotW);
  const getY = (val: number) =>
    padT + plotH - ((val - yMin) / (yMax - yMin)) * plotH;

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-bold text-slate-800">{title}</span>
        <div className="flex flex-wrap items-center gap-3">
          {series.map((s) => (
            <span
              key={s.name}
              className="inline-flex items-center gap-1.5 text-[11px] font-medium text-slate-600"
            >
              <span
                className="inline-block h-2 w-4 rounded-full"
                style={{
                  backgroundColor: s.color,
                  borderBottom: s.dashed ? `2px dashed ${s.color}` : undefined,
                }}
              />
              {s.name}
            </span>
          ))}
        </div>
      </div>

      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full h-auto rounded-xl border border-stone-200 bg-white"
        role="img"
        aria-label={title}
      >
        <text x={10} y={15} fontSize="10" fill="#64748b" fontWeight="600">
          {yUnit}
        </text>

        {/* Horizontal gridlines */}
        {yTicks.map((tick) => {
          const y = getY(tick);
          return (
            <g key={tick}>
              <line
                x1={padL}
                y1={y}
                x2={W - padR}
                y2={y}
                stroke="#e7e5e4"
                strokeWidth="1"
              />
              <text
                x={padL - 7}
                y={y + 3.5}
                textAnchor="end"
                fontSize="10"
                fill="#64748b"
              >
                {tick}
              </text>
            </g>
          );
        })}

        {/* Forecast divider */}
        {forecastIndex !== undefined && (
          <g>
            <line
              x1={getX(forecastIndex)}
              y1={padT}
              x2={getX(forecastIndex)}
              y2={padT + plotH}
              stroke="#94a3b8"
              strokeDasharray="4 4"
              strokeWidth="1.2"
            />
            <text
              x={getX(forecastIndex) + 6}
              y={padT + 12}
              fontSize="9.5"
              fill="#64748b"
              fontWeight="600"
            >
              预测区间 →
            </text>
          </g>
        )}

        {/* X labels */}
        {xLabels.map((lbl, i) => (
          <text
            key={lbl}
            x={getX(i)}
            y={H - 12}
            textAnchor="middle"
            fontSize="10"
            fill="#475569"
          >
            {lbl}
          </text>
        ))}

        {/* Lines & points */}
        {series.map((s) => {
          const pathD = s.points
            .map((v, i) => `${i === 0 ? "M" : "L"} ${getX(i)} ${getY(v)}`)
            .join(" ");
          return (
            <g key={s.name}>
              <path
                d={pathD}
                fill="none"
                stroke={s.color}
                strokeWidth="2.4"
                strokeDasharray={s.dashed ? "5 3" : undefined}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {s.points.map((v, i) => (
                <circle
                  key={i}
                  cx={getX(i)}
                  cy={getY(v)}
                  r="3.2"
                  fill="#ffffff"
                  stroke={s.color}
                  strokeWidth="2"
                />
              ))}
            </g>
          );
        })}

        {/* Optional callout annotation */}
        {annotation && (
          <g>
            <circle
              cx={getX(annotation.xIdx)}
              cy={getY(annotation.yVal)}
              r="5.5"
              fill="none"
              stroke="#0f766e"
              strokeWidth="1.8"
            />
            <rect
              x={getX(annotation.xIdx) - 42}
              y={getY(annotation.yVal) - 27}
              width="84"
              height="18"
              rx="5"
              fill="#0f766e"
            />
            <text
              x={getX(annotation.xIdx)}
              y={getY(annotation.yVal) - 15}
              textAnchor="middle"
              fontSize="9.5"
              fill="#ffffff"
              fontWeight="600"
            >
              {annotation.label}
            </text>
          </g>
        )}
      </svg>
    </div>
  );
}

interface BarSeries {
  name: string;
  color: string;
  values: number[];
}

function GroupedBarChartSvg({
  title,
  yUnit,
  categories,
  series,
  yMin = 0,
  yMax,
  yTicks,
  showValues = true,
}: {
  title: string;
  yUnit: string;
  categories: string[];
  series: BarSeries[];
  yMin?: number;
  yMax: number;
  yTicks: number[];
  showValues?: boolean;
}) {
  const W = 480;
  const H = 235;
  const padL = 44;
  const padR = 16;
  const padT = 26;
  const padB = 40;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;

  const getY = (val: number) =>
    padT + plotH - ((val - yMin) / (yMax - yMin)) * plotH;
  const zeroY = getY(0);
  const groupW = plotW / categories.length;
  const barGap = 4;
  const barW = Math.min(
    26,
    (groupW - 18 - barGap * (series.length - 1)) / series.length
  );

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-bold text-slate-800">{title}</span>
        <div className="flex flex-wrap items-center gap-3">
          {series.map((s) => (
            <span
              key={s.name}
              className="inline-flex items-center gap-1.5 text-[11px] font-medium text-slate-600"
            >
              <span
                className="inline-block h-2.5 w-2.5 rounded-xs"
                style={{ backgroundColor: s.color }}
              />
              {s.name}
            </span>
          ))}
        </div>
      </div>

      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full h-auto rounded-xl border border-stone-200 bg-white"
        role="img"
        aria-label={title}
      >
        <text x={10} y={15} fontSize="10" fill="#64748b" fontWeight="600">
          {yUnit}
        </text>

        {yTicks.map((tick) => {
          const y = getY(tick);
          return (
            <g key={tick}>
              <line
                x1={padL}
                y1={y}
                x2={W - padR}
                y2={y}
                stroke={tick === 0 ? "#64748b" : "#e7e5e4"}
                strokeWidth={tick === 0 ? "1.3" : "1"}
              />
              <text
                x={padL - 6}
                y={y + 3.5}
                textAnchor="end"
                fontSize="10"
                fill="#64748b"
              >
                {tick}
              </text>
            </g>
          );
        })}

        {categories.map((cat, cIdx) => {
          const groupStartX = padL + cIdx * groupW;
          const totalBarsW =
            series.length * barW + (series.length - 1) * barGap;
          const startX = groupStartX + (groupW - totalBarsW) / 2;

          return (
            <g key={cat}>
              {series.map((s, sIdx) => {
                const val = s.values[cIdx] ?? 0;
                const x = startX + sIdx * (barW + barGap);
                const topY = val >= 0 ? getY(val) : zeroY;
                const h = Math.max(1, Math.abs(getY(val) - zeroY));
                return (
                  <g key={s.name}>
                    <rect
                      x={x}
                      y={topY}
                      width={barW}
                      height={h}
                      rx="3"
                      fill={s.color}
                    />
                    {showValues && (
                      <text
                        x={x + barW / 2}
                        y={val >= 0 ? topY - 4 : topY + h + 10}
                        textAnchor="middle"
                        fontSize="9"
                        fill="#334155"
                        fontWeight="600"
                      >
                        {val}
                      </text>
                    )}
                  </g>
                );
              })}
              <text
                x={groupStartX + groupW / 2}
                y={H - 12}
                textAnchor="middle"
                fontSize="9.5"
                fill="#334155"
                fontWeight="500"
              >
                {cat}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

function DataTableCard({
  title,
  headers,
  rows,
  footnote,
}: {
  title: string;
  headers: string[];
  rows: string[][];
  footnote?: string;
}) {
  return (
    <div className="space-y-2">
      <div className="text-xs font-bold text-slate-800">{title}</div>
      <div className="overflow-x-auto rounded-xl border border-stone-200 bg-white">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="border-b border-stone-200 bg-stone-100/80 text-slate-700">
              {headers.map((h) => (
                <th key={h} className="px-3 py-2 font-semibold whitespace-nowrap">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100">
            {rows.map((row, idx) => (
              <tr
                key={idx}
                className={idx % 2 === 0 ? "bg-white" : "bg-stone-50/50"}
              >
                {row.map((cell, cIdx) => (
                  <td
                    key={cIdx}
                    className={`px-3 py-2 whitespace-nowrap ${
                      cIdx === 0
                        ? "font-semibold text-slate-800"
                        : "font-mono text-slate-700"
                    }`}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {footnote && <p className="text-[11px] text-slate-500">{footnote}</p>}
    </div>
  );
}

function MiniPieSvg({
  label,
  totalText,
  slices,
}: {
  label: string;
  totalText: string;
  slices: { name: string; value: number; color: string }[];
}) {
  const total = slices.reduce((sum, s) => sum + s.value, 0);
  const cx = 62;
  const cy = 62;
  const r = 46;
  const paths = slices.reduce<{
    angle: number;
    items: { d: string; color: string; value: number; lx: number; ly: number; pct: number }[];
  }>(
    (acc, s) => {
      const sweep = (s.value / total) * Math.PI * 2;
      const start = acc.angle;
      const end = start + sweep;
      const x1 = cx + r * Math.cos(start);
      const y1 = cy + r * Math.sin(start);
      const x2 = cx + r * Math.cos(end);
      const y2 = cy + r * Math.sin(end);
      const largeArc = sweep > Math.PI ? 1 : 0;
      const d = `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${largeArc} 1 ${x2} ${y2} Z`;
      const mid = start + sweep / 2;
      const lx = cx + r * 0.65 * Math.cos(mid);
      const ly = cy + r * 0.65 * Math.sin(mid);
      return {
        angle: end,
        items: [
          ...acc.items,
          { d, color: s.color, value: s.value, lx, ly, pct: s.value / total },
        ],
      };
    },
    { angle: -Math.PI / 2, items: [] }
  ).items;

  return (
    <div className="flex flex-col items-center rounded-xl border border-stone-200 bg-white p-2.5">
      <div className="text-[11px] font-bold text-slate-800">{label}</div>
      <div className="text-[10px] text-slate-500">{totalText}</div>
      <svg viewBox="0 0 124 124" className="w-28 h-28">
        {paths.map((p, idx) => (
          <g key={idx}>
            <path d={p.d} fill={p.color} stroke="#ffffff" strokeWidth="1.5" />
            {p.pct >= 0.08 && (
              <text
                x={p.lx}
                y={p.ly + 3}
                textAnchor="middle"
                fontSize="9"
                fill="#ffffff"
                fontWeight="700"
              >
                {p.value}
              </text>
            )}
          </g>
        ))}
      </svg>
    </div>
  );
}

function renderTask1Visual(essayId: string): React.ReactNode {
  switch (essayId) {
    case "t1-01":
      return (
        <LineChartSvg
          title="Average Yearly Spending by Americans (2001–2010)"
          yUnit="US Dollars ($)"
          xLabels={["2001", "2002", "2004", "2006", "2008", "2010"]}
          yTicks={[0, 200, 400, 600, 800]}
          yMax={800}
          series={[
            {
              name: "Residential / Landline 座机",
              color: "#4f46e5",
              points: [690, 650, 560, 510, 440, 390],
            },
            {
              name: "Cell / Mobile 手机",
              color: "#0d9488",
              points: [200, 260, 390, 510, 630, 750],
            },
          ]}
          annotation={{ xIdx: 3, yVal: 510, label: "2006 交叉 (~$510)" }}
        />
      );

    case "t1-02":
      return (
        <div className="space-y-2">
          <div className="text-xs font-bold text-slate-800">
            Life Cycle of the Honey Bee（完整周期：34–36 天 · 共 5 个阶段）
          </div>
          <svg
            viewBox="0 0 480 230"
            className="w-full h-auto rounded-xl border border-stone-200 bg-white"
            role="img"
            aria-label="Honey bee life cycle diagram"
          >
            <defs>
              <marker
                id="bee-arrow"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#0f766e" />
              </marker>
            </defs>
            {/* Center badge */}
            <circle cx="240" cy="115" r="42" fill="#f0fdfa" stroke="#99f6e4" strokeWidth="1.5" />
            <text x="240" y="111" textAnchor="middle" fontSize="11" fontWeight="700" fill="#115e59">
              Total Cycle
            </text>
            <text x="240" y="126" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0f766e">
              34–36 days
            </text>

            {/* 5 Stage boxes around circle */}
            {[
              { x: 175, y: 12, w: 130, h: 42, t1: "1. Female lays eggs", t2: "1–2 eggs every 3 days", bg: "#fef3c7", bd: "#f59e0b" },
              { x: 332, y: 66, w: 134, h: 44, t1: "2. Eggs hatch", t2: "After 9–10 days → Nymph", bg: "#e0f2fe", bd: "#0284c7" },
              { x: 292, y: 162, w: 158, h: 48, t1: "3. Nymph grows & moults 3×", t2: "5d → 7d → 9d (sheds skin)", bg: "#ede9fe", bd: "#7c3aed" },
              { x: 32, y: 162, w: 156, h: 48, t1: "4. Young adult emerges", t2: "Total 30–31 days from start", bg: "#dcfce7", bd: "#16a34a" },
              { x: 14, y: 66, w: 134, h: 44, t1: "5. Mature adult bee", t2: "Reaches maturity in 4 days", bg: "#ffe4e6", bd: "#e11d48" },
            ].map((b) => (
              <g key={b.t1}>
                <rect x={b.x} y={b.y} width={b.w} height={b.h} rx="8" fill={b.bg} stroke={b.bd} strokeWidth="1.3" />
                <text x={b.x + b.w / 2} y={b.y + 17} textAnchor="middle" fontSize="10" fontWeight="700" fill="#0f172a">
                  {b.t1}
                </text>
                <text x={b.x + b.w / 2} y={b.y + 33} textAnchor="middle" fontSize="9" fill="#475569">
                  {b.t2}
                </text>
              </g>
            ))}

            {/* Curved arrows connecting 1->2->3->4->5->1 */}
            <path d="M 308 38 Q 360 40 385 62" fill="none" stroke="#0f766e" strokeWidth="1.8" markerEnd="url(#bee-arrow)" />
            <path d="M 412 114 Q 418 140 402 158" fill="none" stroke="#0f766e" strokeWidth="1.8" markerEnd="url(#bee-arrow)" />
            <path d="M 288 188 L 194 188" fill="none" stroke="#0f766e" strokeWidth="1.8" markerEnd="url(#bee-arrow)" />
            <path d="M 76 158 Q 62 138 68 114" fill="none" stroke="#0f766e" strokeWidth="1.8" markerEnd="url(#bee-arrow)" />
            <path d="M 96 62 Q 124 38 170 34" fill="none" stroke="#0f766e" strokeWidth="1.8" markerEnd="url(#bee-arrow)" />
          </svg>
        </div>
      );

    case "t1-03": {
      const months = ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"];
      const rain = [15, 25, 35, 50, 105, 265, 330, 325, 255, 115, 25, 10];
      const temp = [20, 23, 28, 30.5, 30.8, 29.8, 29, 29, 28.8, 27.8, 24, 20.5];
      const W = 480;
      const H = 235;
      const padL = 42;
      const padR = 40;
      const padT = 26;
      const padB = 30;
      const plotW = W - padL - padR;
      const plotH = H - padT - padB;
      const step = plotW / 12;
      const rainY = (v: number) => padT + plotH - (v / 350) * plotH;
      const tempY = (v: number) => padT + plotH - (v / 35) * plotH;
      const tempPath = temp
        .map((v, i) => `${i === 0 ? "M" : "L"} ${padL + i * step + step / 2} ${tempY(v)}`)
        .join(" ");

      return (
        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-800">
              Kolkata Climate: Rainfall (mm) & Temperature (°C)
            </span>
            <div className="flex items-center gap-3 text-[11px] text-slate-600">
              <span className="inline-flex items-center gap-1">
                <span className="h-2.5 w-2.5 rounded-xs bg-sky-500 inline-block" />
                Rainfall (mm)
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="h-2 w-4 rounded-full bg-rose-500 inline-block" />
                Temp (°C)
              </span>
            </div>
          </div>
          <svg
            viewBox={`0 0 ${W} ${H}`}
            className="w-full h-auto rounded-xl border border-stone-200 bg-white"
            role="img"
            aria-label="Kolkata temperature and precipitation chart"
          >
            <text x={8} y={15} fontSize="9.5" fill="#0284c7" fontWeight="600">mm</text>
            <text x={W - 26} y={15} fontSize="9.5" fill="#e11d48" fontWeight="600">°C</text>
            {[0, 100, 200, 300].map((v) => (
              <g key={v}>
                <line x1={padL} y1={rainY(v)} x2={W - padR} y2={rainY(v)} stroke="#e7e5e4" />
                <text x={padL - 5} y={rainY(v) + 3} textAnchor="end" fontSize="9.5" fill="#0284c7">{v}</text>
              </g>
            ))}
            {[0, 10, 20, 30].map((v) => (
              <text key={v} x={W - padR + 6} y={tempY(v) + 3} fontSize="9.5" fill="#e11d48">{v}°</text>
            ))}
            {rain.map((v, i) => {
              const x = padL + i * step + 5;
              const y = rainY(v);
              return (
                <g key={i}>
                  <rect x={x} y={y} width={step - 10} height={padT + plotH - y} rx="2.5" fill="#38bdf8" opacity="0.85" />
                  <text x={padL + i * step + step / 2} y={H - 10} textAnchor="middle" fontSize="10" fill="#475569">
                    {months[i]}
                  </text>
                </g>
              );
            })}
            <path d={tempPath} fill="none" stroke="#e11d48" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            {temp.map((v, i) => (
              <circle key={i} cx={padL + i * step + step / 2} cy={tempY(v)} r="2.8" fill="#fff" stroke="#e11d48" strokeWidth="2" />
            ))}
          </svg>
        </div>
      );
    }

    case "t1-04":
      return (
        <div className="space-y-3">
          <GroupedBarChartSvg
            title="Chart 1: Main Reasons for Study by Age Group (%)"
            yUnit="%"
            categories={["Under 26", "26–29", "30–39", "40–49", "Over 49"]}
            yTicks={[0, 20, 40, 60, 80]}
            yMax={85}
            series={[
              { name: "For Career 职业发展", color: "#4f46e5", values: [80, 70, 55, 40, 18] },
              { name: "For Interest 个人兴趣", color: "#14b8a6", values: [10, 15, 25, 40, 70] },
            ]}
          />
          <GroupedBarChartSvg
            title="Chart 2: Employer Support (Time Off & Fees) by Age (%)"
            yUnit="%"
            categories={["Under 26", "26–29", "30–39", "40–49", "Over 49"]}
            yTicks={[0, 20, 40, 60, 80]}
            yMax={75}
            series={[
              { name: "Employer Support 雇主资助", color: "#f59e0b", values: [62, 50, 32, 37, 44] },
            ]}
          />
        </div>
      );

    case "t1-05":
      return (
        <GroupedBarChartSvg
          title="Incidents & Injuries per 100M Passenger Miles (2002)"
          yUnit="Count"
          categories={["Demand-resp.", "Bus", "Light rail", "Heavy rail", "Commuter"]}
          yTicks={[0, 50, 100, 150, 200, 250]}
          yMax={250}
          series={[
            { name: "Incidents 事故", color: "#0f766e", values: [225, 76, 76, 51, 20] },
            { name: "Injuries 受伤", color: "#f43f5e", values: [173, 66, 39, 25, 17] },
          ]}
        />
      );

    case "t1-06":
      return (
        <LineChartSvg
          title="Proportion of Population Aged 65 and Over (1940–2040)"
          yUnit="%"
          xLabels={["1940", "1960", "1980", "2000", "2020", "2030", "2040"]}
          yTicks={[0, 5, 10, 15, 20, 25, 30]}
          yMax={30}
          forecastIndex={4}
          series={[
            { name: "Japan 日本", color: "#e11d48", points: [5, 4, 3, 5, 10, 12, 27] },
            { name: "Sweden 瑞典", color: "#0d9488", points: [7, 9, 13, 14, 20, 22, 25] },
            { name: "USA 美国", color: "#4f46e5", points: [9, 9, 13, 15, 15, 20, 23] },
          ]}
        />
      );

    case "t1-07":
      return (
        <DataTableCard
          title="Consumer Expenditure on Three Categories by Country (2002)"
          headers={["Country", "Food / Drinks / Tobacco", "Clothing / Footwear", "Leisure / Education"]}
          rows={[
            ["Ireland", "28.91%", "6.43%", "2.21%"],
            ["Italy", "16.36%", "9.00%", "3.20%"],
            ["Spain", "18.80%", "6.51%", "1.98%"],
            ["Sweden", "15.77%", "5.40%", "3.22%"],
            ["Turkey", "32.14%", "6.63%", "4.35%"],
          ]}
        />
      );

    case "t1-08":
      return (
        <div className="space-y-3">
          <LineChartSvg
            title="Graph: Global Water Use by Sector (1900–2000)"
            yUnit="km³"
            xLabels={["1900", "1920", "1940", "1960", "1980", "2000"]}
            yTicks={[0, 500, 1000, 1500, 2000, 2500, 3000]}
            yMax={3100}
            series={[
              { name: "Agriculture 农业", color: "#16a34a", points: [500, 650, 900, 1400, 2200, 3000] },
              { name: "Industrial 工业", color: "#4f46e5", points: [100, 120, 180, 350, 750, 1200] },
              { name: "Domestic 生活", color: "#0ea5e9", points: [80, 90, 110, 160, 260, 380] },
            ]}
          />
          <DataTableCard
            title="Table: Water Consumption in Brazil vs DR Congo (2000)"
            headers={["Country", "Population", "Irrigated Land", "Water / Person"]}
            rows={[
              ["Brazil", "176 million", "26,500 km²", "359 m³"],
              ["DR Congo", "5.2 million", "100 km²", "8 m³"],
            ]}
          />
        </div>
      );

    case "t1-09":
      return (
        <GroupedBarChartSvg
          title="Percentage Change in Average House Prices Compared with 1989"
          yUnit="%"
          categories={["New York", "Madrid", "Tokyo", "Frankfurt", "London"]}
          yMin={-10}
          yMax={15}
          yTicks={[-10, -5, 0, 5, 10, 15]}
          series={[
            { name: "1990–1995", color: "#64748b", values: [-5, 2, -7, 2, -7] },
            { name: "1996–2002", color: "#0d9488", values: [5, 4, -5, 2, 12] },
          ]}
        />
      );

    case "t1-10":
      return (
        <DataTableCard
          title="Proportion of People from Each Household Type Living in Poverty (Australia, 1999)"
          headers={["Household Type", "Poverty Rate (%)", "Number of People"]}
          rows={[
            ["Single aged person", "6%", "54,000"],
            ["Aged couple", "4%", "48,000"],
            ["Single, no children", "19%", "359,000"],
            ["Couple, no children", "7%", "211,000"],
            ["Sole parent", "21%", "232,000"],
            ["Couple with children", "12%", "933,000"],
            ["All households", "11%", "1,837,000"],
          ]}
        />
      );

    case "t1-11":
      return (
        <div className="space-y-2">
          <div className="text-xs font-bold text-slate-800">
            Map of Garlsdon: Two Potential Supermarket Sites (S1 vs S2)
          </div>
          <svg
            viewBox="0 0 480 245"
            className="w-full h-auto rounded-xl border border-stone-200 bg-[#f8fafc]"
            role="img"
            aria-label="Garlsdon supermarket map S1 vs S2"
          >
            {/* Countryside background label */}
            <text x="20" y="24" fontSize="10" fill="#64748b" fontWeight="600">
              Countryside 郊区田野
            </text>
            {/* Compass */}
            <g transform="translate(442,32)">
              <circle cx="0" cy="0" r="16" fill="#fff" stroke="#cbd5e1" />
              <text x="0" y="-5" textAnchor="middle" fontSize="9" fontWeight="700" fill="#0f172a">N</text>
              <line x1="0" y1="-2" x2="0" y2="10" stroke="#0f172a" strokeWidth="1.5" />
            </g>

            {/* Housing ring */}
            <ellipse cx="245" cy="126" rx="115" ry="74" fill="#fef3c7" stroke="#f59e0b" strokeWidth="1.2" />
            <text x="245" y="72" textAnchor="middle" fontSize="10" fill="#92400e" fontWeight="600">
              Housing / Residential Area 住宅区
            </text>

            {/* Industrial areas */}
            <rect x="205" y="165" width="84" height="24" rx="4" fill="#cbd5e1" stroke="#64748b" />
            <text x="247" y="180" textAnchor="middle" fontSize="9" fill="#334155" fontWeight="600">
              Industry 工业区
            </text>

            {/* Town Centre (No Traffic Zone) */}
            <rect x="195" y="96" width="102" height="58" rx="10" fill="#e0e7ff" stroke="#4f46e5" strokeWidth="1.5" />
            <text x="246" y="112" textAnchor="middle" fontSize="10" fontWeight="700" fill="#312e81">
              Town Centre
            </text>
            <text x="246" y="124" textAnchor="middle" fontSize="8.5" fill="#4338ca">
              (No Traffic Zone 禁车区)
            </text>

            {/* Main Roads */}
            <line x1="60" y1="45" x2="195" y2="112" stroke="#475569" strokeWidth="3" />
            <line x1="70" y1="210" x2="195" y2="140" stroke="#475569" strokeWidth="3" />
            <line x1="415" y1="210" x2="297" y2="140" stroke="#475569" strokeWidth="3" />

            {/* Railway */}
            <line x1="45" y1="78" x2="430" y2="178" stroke="#0f766e" strokeWidth="2.4" strokeDasharray="6 4" />
            <text x="360" y="148" fontSize="9.5" fill="#0f766e" fontWeight="700">
              Railway 铁路
            </text>

            {/* S1 & S2 pins */}
            <circle cx="132" cy="86" r="14" fill="#e11d48" />
            <text x="132" y="90" textAnchor="middle" fontSize="11" fontWeight="700" fill="#fff">S1</text>

            <circle cx="246" cy="140" r="13" fill="#0f766e" />
            <text x="246" y="144" textAnchor="middle" fontSize="11" fontWeight="700" fill="#fff">S2</text>

            {/* Neighboring Towns */}
            <text x="16" y="42" fontSize="9.5" fontWeight="700" fill="#334155">↖ Hindon (12km, 10k)</text>
            <text x="16" y="226" fontSize="9.5" fontWeight="700" fill="#334155">↙ Bransdon (16km, 15k)</text>
            <text x="330" y="226" fontSize="9.5" fontWeight="700" fill="#334155">↘ Cransdon (25km, 29k)</text>
            <text x="192" y="236" fontSize="9.5" fill="#64748b">Garlsdon (Pop: 65,000)</text>
          </svg>
        </div>
      );

    case "t1-12":
      return (
        <GroupedBarChartSvg
          title="Consumer Spending on Six Goods in Four Countries (£ Thousands)"
          yUnit="£k"
          categories={["Film", "Toys", "CDs", "Perfumes", "Racquets", "Stereos"]}
          yTicks={[0, 50, 100, 150, 180]}
          yMax={185}
          showValues={false}
          series={[
            { name: "Britain", color: "#4f46e5", values: [173, 168, 165, 160, 155, 152] },
            { name: "France", color: "#0d9488", values: [165, 159, 158, 150, 145, 148] },
            { name: "Italy", color: "#f59e0b", values: [158, 159, 153, 152, 155, 149] },
            { name: "Germany", color: "#64748b", values: [148, 148, 147, 147, 148, 147] },
          ]}
        />
      );

    case "t1-13":
      return (
        <div className="space-y-2">
          <div className="text-xs font-bold text-slate-800">
            House Designs: Cool Climate vs Warm Climate（冷暖气候房屋结构对比）
          </div>
          <svg
            viewBox="0 0 480 220"
            className="w-full h-auto rounded-xl border border-stone-200 bg-white"
            role="img"
            aria-label="Cool vs warm climate house design diagrams"
          >
            {/* Divider */}
            <line x1="240" y1="12" x2="240" y2="208" stroke="#e7e5e4" strokeDasharray="4 4" />

            {/* LEFT: Cool Climate */}
            <text x="120" y="24" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1d4ed8">
              Cool Climate 寒冷气候
            </text>
            {/* Sun rays entering window */}
            <circle cx="38" cy="60" r="10" fill="#facc15" />
            <line x1="52" y1="68" x2="92" y2="115" stroke="#f59e0b" strokeWidth="1.8" strokeDasharray="3 2" />
            {/* High-angled single-slope roof */}
            <polygon points="75,92 175,55 175,92" fill="#93c5fd" stroke="#1d4ed8" strokeWidth="1.5" />
            <rect x="75" y="92" width="100" height="72" fill="#eff6ff" stroke="#1d4ed8" strokeWidth="2.5" />
            {/* Thermal insulation highlight */}
            <rect x="82" y="106" width="24" height="32" fill="#bae6fd" stroke="#0284c7" strokeWidth="1.4" />
            <text x="140" y="128" textAnchor="middle" fontSize="9" fill="#1e3a8a" fontWeight="600">
              Stored Heat
            </text>
            <text x="120" y="182" textAnchor="middle" fontSize="9" fill="#334155">
              • 高斜角屋顶 + 朝向太阳采光窗
            </text>
            <text x="120" y="196" textAnchor="middle" fontSize="9" fill="#334155">
              • 保温隔热材料 (reduce heat loss)
            </text>

            {/* RIGHT: Warm Climate */}
            <text x="360" y="24" textAnchor="middle" fontSize="11" fontWeight="700" fill="#b45309">
              Warm Climate 炎热气候
            </text>
            <circle cx="436" cy="48" r="11" fill="#f97316" />
            {/* Peaked roof with overhangs */}
            <polygon points="282,92 360,55 438,92" fill="#fde68a" stroke="#d97706" strokeWidth="1.6" />
            <text x="360" y="80" textAnchor="middle" fontSize="8.5" fill="#92400e" fontWeight="600">
              Reflective Roof
            </text>
            <rect x="305" y="92" width="110" height="72" fill="#fffbeb" stroke="#d97706" strokeWidth="2" />
            {/* Two windows (shaded by overhang + night ventilation) */}
            <rect x="305" y="110" width="8" height="28" fill="#0ea5e9" />
            <rect x="407" y="110" width="8" height="28" fill="#0ea5e9" />
            <path d="M 290 124 L 428 124" stroke="#0284c7" strokeWidth="1.5" strokeDasharray="4 3" />
            <text x="360" y="146" textAnchor="middle" fontSize="8.5" fill="#0369a1" fontWeight="600">
              Night Ventilation 夜间通风
            </text>
            <text x="360" y="182" textAnchor="middle" fontSize="9" fill="#334155">
              • 屋檐遮阴 + 反光隔热 (keep heat out)
            </text>
            <text x="360" y="196" textAnchor="middle" fontSize="9" fill="#334155">
              • 两侧开窗对流散热
            </text>
          </svg>
        </div>
      );

    case "t1-14":
      return (
        <div className="space-y-2">
          <div className="text-xs font-bold text-slate-800">
            The Natural Water Cycle（自然界水循环：蒸发 → 降水 → 回流海洋）
          </div>
          <svg
            viewBox="0 0 480 225"
            className="w-full h-auto rounded-xl border border-stone-200 bg-sky-50/40"
            role="img"
            aria-label="Natural water cycle diagram"
          >
            {/* Sun */}
            <circle cx="52" cy="40" r="16" fill="#facc15" />
            {/* Clouds */}
            <ellipse cx="195" cy="44" rx="46" ry="18" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.4" />
            <ellipse cx="330" cy="46" rx="52" ry="20" fill="#cbd5e1" stroke="#64748b" strokeWidth="1.4" />
            <text x="195" y="48" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#334155">Condensation 凝结成云</text>
            <text x="330" y="50" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#1e293b">Precipitation 降雨/降雪</text>

            {/* Mountains & Land */}
            <polygon points="220,170 330,96 420,110 475,170" fill="#bbf7d0" stroke="#16a34a" strokeWidth="1.4" />
            <polygon points="305,112 330,96 355,112" fill="#ffffff" />
            {/* Impervious ground layer */}
            <rect x="215" y="170" width="260" height="44" fill="#e7e5e4" stroke="#a8a29e" />
            <text x="345" y="203" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#57534e">
              Impervious Layer 不透水层 & Groundwater 地下水
            </text>

            {/* Ocean */}
            <rect x="6" y="152" width="214" height="62" rx="6" fill="#38bdf8" />
            <text x="112" y="182" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">
              Ocean 海洋
            </text>
            <text x="112" y="198" textAnchor="middle" fontSize="9" fill="#e0f2fe">
              (80% of water vapour)
            </text>

            {/* Evaporation arrows */}
            <path d="M 85 148 L 85 75" stroke="#0284c7" strokeWidth="2" strokeDasharray="4 3" />
            <path d="M 125 148 L 150 68" stroke="#0284c7" strokeWidth="2" strokeDasharray="4 3" />
            <text x="86" y="114" fontSize="9.5" fontWeight="700" fill="#0369a1">↑ Evaporation 蒸发</text>

            {/* Rain drops */}
            <path d="M 315 70 L 315 94 M 335 70 L 335 96 M 355 70 L 355 100" stroke="#2563eb" strokeWidth="2" strokeDasharray="3 3" />

            {/* Surface runoff */}
            <path d="M 310 120 Q 260 144 218 158" fill="none" stroke="#0ea5e9" strokeWidth="2.5" />
            <text x="278" y="148" fontSize="9" fontWeight="700" fill="#0369a1">← Surface Runoff</text>
            <text x="278" y="182" fontSize="9" fontWeight="600" fill="#0f766e">← Filter & Salt Water Intrusion</text>
          </svg>
        </div>
      );

    case "t1-15":
      return (
        <div className="space-y-2">
          <div className="text-xs font-bold text-slate-800">
            Art Gallery Floor Plan: Present vs Proposed Redevelopment（美术馆改造前后平面图）
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {/* Present */}
            <div className="rounded-xl border border-stone-200 bg-white p-2.5">
              <div className="text-[11px] font-bold text-slate-700 mb-1.5 text-center">
                Present Gallery（现状）
              </div>
              <svg viewBox="0 0 220 150" className="w-full h-auto">
                <rect x="8" y="10" width="204" height="124" rx="4" fill="#f8fafc" stroke="#334155" strokeWidth="1.5" />
                <rect x="8" y="10" width="66" height="54" fill="#fef3c7" stroke="#94a3b8" />
                <text x="41" y="40" textAnchor="middle" fontSize="9" fontWeight="600" fill="#92400e">Office</text>
                <rect x="8" y="64" width="66" height="70" fill="#e2e8f0" stroke="#94a3b8" />
                <text x="41" y="96" textAnchor="middle" fontSize="9" fontWeight="600" fill="#334155">Lobby</text>
                <text x="41" y="145" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#e11d48">↑ Old Entrance</text>
                <rect x="74" y="10" width="138" height="62" fill="#e0e7ff" stroke="#94a3b8" />
                <text x="143" y="44" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#3730a3">Temporary Exhibitions</text>
                <rect x="74" y="72" width="138" height="62" fill="#ccfbf1" stroke="#94a3b8" />
                <text x="143" y="106" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#115e59">Permanent Exhibition</text>
              </svg>
            </div>
            {/* Proposed */}
            <div className="rounded-xl border border-teal-200 bg-white p-2.5">
              <div className="text-[11px] font-bold text-teal-800 mb-1.5 text-center">
                Proposed Changes（改造方案）
              </div>
              <svg viewBox="0 0 220 150" className="w-full h-auto">
                <rect x="8" y="10" width="204" height="124" rx="4" fill="#f8fafc" stroke="#0f766e" strokeWidth="1.5" />
                <rect x="8" y="10" width="66" height="40" fill="#f1f5f9" stroke="#94a3b8" />
                <text x="41" y="33" textAnchor="middle" fontSize="9" fontWeight="600" fill="#475569">Storage</text>
                <rect x="8" y="50" width="66" height="84" fill="#fce7f3" stroke="#94a3b8" />
                <text x="41" y="94" textAnchor="middle" fontSize="9" fontWeight="600" fill="#9d174d">Education Area</text>
                <rect x="74" y="10" width="138" height="124" fill="#99f6e4" stroke="#0f766e" />
                <text x="143" y="64" textAnchor="middle" fontSize="10" fontWeight="700" fill="#115e59">
                  Permanent Exhibition
                </text>
                <text x="143" y="80" textAnchor="middle" fontSize="9" fill="#0f766e">
                  (2× Larger Area!)
                </text>
                <text x="143" y="145" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#0f766e">
                  ↑ New Entrance (Parkinson Court)
                </text>
              </svg>
            </div>
          </div>
        </div>
      );

    case "t1-16":
      return (
        <DataTableCard
          title="Underground Railway Systems in Six Major Cities"
          headers={["City", "Date Opened", "Kilometres of Route", "Passengers / Year (M)"]}
          rows={[
            ["London", "1863", "394", "775"],
            ["Paris", "1900", "199", "1,191"],
            ["Tokyo", "1927", "155", "1,927"],
            ["Washington DC", "1976", "126", "144"],
            ["Kyoto", "1981", "11", "45"],
            ["Los Angeles", "2001", "28", "50"],
          ]}
        />
      );

    case "t1-17": {
      const palette = {
        Coal: "#334155",
        Oil: "#f59e0b",
        "Natural Gas": "#0ea5e9",
        Hydro: "#14b8a6",
        Nuclear: "#6366f1",
      };
      return (
        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-800">
              Electricity Production by Fuel Source (Units · 1980 vs 2000)
            </span>
            <div className="flex flex-wrap gap-2 text-[10.5px] text-slate-600">
              {Object.entries(palette).map(([k, c]) => (
                <span key={k} className="inline-flex items-center gap-1">
                  <span className="h-2.5 w-2.5 rounded-xs inline-block" style={{ backgroundColor: c }} />
                  {k}
                </span>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            <MiniPieSvg
              label="Australia 1980"
              totalText="Total: 100 units"
              slices={[
                { name: "Coal", value: 50, color: palette.Coal },
                { name: "Natural Gas", value: 20, color: palette["Natural Gas"] },
                { name: "Hydro", value: 20, color: palette.Hydro },
                { name: "Oil", value: 10, color: palette.Oil },
              ]}
            />
            <MiniPieSvg
              label="Australia 2000"
              totalText="Total: 170 units"
              slices={[
                { name: "Coal", value: 130, color: palette.Coal },
                { name: "Hydro", value: 36, color: palette.Hydro },
                { name: "Natural Gas", value: 2, color: palette["Natural Gas"] },
                { name: "Oil", value: 2, color: palette.Oil },
              ]}
            />
            <MiniPieSvg
              label="France 1980"
              totalText="Total: 90 units"
              slices={[
                { name: "Coal", value: 25, color: palette.Coal },
                { name: "Natural Gas", value: 25, color: palette["Natural Gas"] },
                { name: "Oil", value: 20, color: palette.Oil },
                { name: "Nuclear", value: 15, color: palette.Nuclear },
                { name: "Hydro", value: 5, color: palette.Hydro },
              ]}
            />
            <MiniPieSvg
              label="France 2000"
              totalText="Total: 180 units"
              slices={[
                { name: "Nuclear", value: 126, color: palette.Nuclear },
                { name: "Coal", value: 25, color: palette.Coal },
                { name: "Oil", value: 25, color: palette.Oil },
                { name: "Natural Gas", value: 2, color: palette["Natural Gas"] },
                { name: "Hydro", value: 2, color: palette.Hydro },
              ]}
            />
          </div>
        </div>
      );
    }

    case "t1-18":
      return (
        <LineChartSvg
          title="UK Immigration, Emigration and Net Migration (1999–2008)"
          yUnit="Thousands"
          xLabels={["1999", "2001", "2003", "2004", "2006", "2007", "2008"]}
          yTicks={[0, 150, 300, 450, 600]}
          yMax={650}
          series={[
            { name: "Immigration 移入", color: "#4f46e5", points: [455, 480, 510, 588, 595, 575, 590] },
            { name: "Emigration 移出", color: "#f59e0b", points: [290, 305, 360, 345, 400, 340, 425] },
            { name: "Net Migration 净移民", color: "#0d9488", dashed: true, points: [165, 175, 150, 243, 195, 235, 165] },
          ]}
        />
      );

    case "t1-19":
      return (
        <div className="space-y-3">
          <GroupedBarChartSvg
            title="Education & Science: Developing vs Industrialised Countries (1980 vs 1990)"
            yUnit="Key Metrics"
            categories={["Schooling (yrs)", "Scientists (/1k)", "R&D ($10B)"]}
            yTicks={[0, 15, 30, 45, 60, 75]}
            yMax={75}
            series={[
              { name: "Developing 1980", color: "#94a3b8", values: [3, 10, 5] },
              { name: "Developing 1990", color: "#475569", values: [3.5, 18, 2.5] },
              { name: "Industrialised 1980", color: "#5eead4", values: [8.5, 40, 15] },
              { name: "Industrialised 1990", color: "#0f766e", values: [10.5, 70, 35] },
            ]}
          />
          <p className="text-[11px] text-slate-500">
            注：R&D 科研投入单位为 $10 Billion（即发达国家 $150B → $350B，发展中国家 $50B → $25B）。
          </p>
        </div>
      );

    case "t1-20":
      return (
        <div className="space-y-2">
          <div className="text-xs font-bold text-slate-800">
            Australian Bureau of Meteorology: 4-Stage Weather Forecasting Process
          </div>
          <svg
            viewBox="0 0 480 185"
            className="w-full h-auto rounded-xl border border-stone-200 bg-white"
            role="img"
            aria-label="Australian Bureau of Meteorology weather forecasting flowchart"
          >
            <defs>
              <marker id="wf-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#4f46e5" />
              </marker>
            </defs>
            {[
              { x: 10, title: "1. Incoming Info", items: ["Satellite 卫星", "Radar 雷达", "Drifting Buoy 浮标"], bg: "#e0f2fe", bd: "#0284c7" },
              { x: 130, title: "2. Analysis", items: ["Satellite Photo", "Radar Screen", "Synoptic Chart"], bg: "#ede9fe", bd: "#7c3aed" },
              { x: 250, title: "3. Preparing", items: ["Computer 电脑汇总", "Forecast Script", "Visual Graphics"], bg: "#fef3c7", bd: "#d97706" },
              { x: 370, title: "4. Broadcast", items: ["TV News 电视", "Radio 广播", "Recorded Phone"], bg: "#dcfce7", bd: "#16a34a" },
            ].map((col, idx) => (
              <g key={col.title}>
                <rect x={col.x} y={16} width={100} height={152} rx="10" fill={col.bg} stroke={col.bd} strokeWidth="1.4" />
                <text x={col.x + 50} y={36} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0f172a">
                  {col.title}
                </text>
                {col.items.map((it, i) => (
                  <g key={it}>
                    <rect x={col.x + 8} y={48 + i * 36} width={84} height={26} rx="6" fill="#ffffff" stroke={col.bd} strokeWidth="0.9" />
                    <text x={col.x + 50} y={64 + i * 36} textAnchor="middle" fontSize="8.5" fontWeight="600" fill="#334155">
                      {it}
                    </text>
                  </g>
                ))}
                {idx < 3 && (
                  <line
                    x1={col.x + 102}
                    y1={92}
                    x2={col.x + 126}
                    y2={92}
                    stroke="#4f46e5"
                    strokeWidth="2"
                    markerEnd="url(#wf-arrow)"
                  />
                )}
              </g>
            ))}
          </svg>
        </div>
      );

    case "t1-21":
      return (
        <LineChartSvg
          title="Percentage of Population Using the Internet (1999–2009)"
          yUnit="%"
          xLabels={["1999", "2001", "2003", "2005", "2007", "2009"]}
          yTicks={[0, 20, 40, 60, 80, 100]}
          yMax={105}
          series={[
            { name: "Canada 加拿大", color: "#e11d48", points: [10, 32, 54, 70, 86, 100] },
            { name: "USA 美国", color: "#4f46e5", points: [20, 45, 58, 70, 76, 80] },
            { name: "Mexico 墨西哥", color: "#0d9488", points: [5, 10, 18, 25, 32, 40] },
          ]}
          annotation={{ xIdx: 3, yVal: 70, label: "2005 美加交汇 (70%)" }}
        />
      );

    case "t1-22":
      return (
        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-800">
              Growth of Chorleywood Village (1868–1994)
            </span>
            <div className="flex flex-wrap gap-2 text-[10px] text-slate-600">
              <span className="inline-flex items-center gap-1"><span className="h-2.5 w-2.5 rounded-xs bg-amber-400 inline-block" />1868–1883</span>
              <span className="inline-flex items-center gap-1"><span className="h-2.5 w-2.5 rounded-xs bg-sky-400 inline-block" />1883–1922</span>
              <span className="inline-flex items-center gap-1"><span className="h-2.5 w-2.5 rounded-xs bg-indigo-400 inline-block" />1922–1970</span>
              <span className="inline-flex items-center gap-1"><span className="h-2.5 w-2.5 rounded-xs bg-rose-400 inline-block" />1970–1994</span>
            </div>
          </div>
          <svg
            viewBox="0 0 480 230"
            className="w-full h-auto rounded-xl border border-stone-200 bg-[#f8fafc]"
            role="img"
            aria-label="Chorleywood village expansion map 1868-1994"
          >
            {/* Park & Golf */}
            <rect x="200" y="34" width="128" height="68" rx="10" fill="#bbf7d0" stroke="#16a34a" strokeWidth="1.3" />
            <text x="264" y="66" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#166534">
              Chorleywood Park
            </text>
            <text x="264" y="80" textAnchor="middle" fontSize="9" fill="#15803d">
              & Golf Course
            </text>

            {/* Expansion periods */}
            <rect x="128" y="34" width="54" height="44" rx="5" fill="#fbbf24" opacity="0.85" />
            <text x="155" y="59" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#78350f">1868–83</text>

            <rect x="128" y="82" width="60" height="66" rx="5" fill="#38bdf8" opacity="0.85" />
            <text x="158" y="118" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#0c4a6e">1883–1922</text>

            <rect x="46" y="128" width="76" height="46" rx="5" fill="#818cf8" opacity="0.85" />
            <rect x="204" y="128" width="108" height="46" rx="5" fill="#818cf8" opacity="0.85" />
            <text x="258" y="154" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#ffffff">1922–1970</text>

            <rect x="336" y="42" width="84" height="58" rx="6" fill="#fb7185" opacity="0.85" />
            <rect x="336" y="142" width="84" height="58" rx="6" fill="#fb7185" opacity="0.85" />
            <text x="378" y="74" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#ffffff">1970–1994</text>
            <text x="378" y="174" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#ffffff">1970–1994</text>

            {/* Main Road (North-South on west) */}
            <line x1="122" y1="12" x2="122" y2="218" stroke="#475569" strokeWidth="3.5" />
            <text x="114" y="212" textAnchor="end" fontSize="9" fontWeight="600" fill="#334155">Main Road</text>

            {/* Railway (1909, West-East) */}
            <line x1="16" y1="138" x2="462" y2="138" stroke="#0f766e" strokeWidth="3" strokeDasharray="6 4" />
            <text x="24" y="130" fontSize="9" fontWeight="700" fill="#0f766e">Railway (1909) →</text>

            {/* Motorway (1970, East) */}
            <line x1="360" y1="12" x2="360" y2="218" stroke="#dc2626" strokeWidth="4" />
            <text x="368" y="24" fontSize="9" fontWeight="700" fill="#b91c1c">Motorway (1970)</text>

            {/* Station dot */}
            <circle cx="195" cy="138" r="5" fill="#0f172a" />
            <text x="195" y="124" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#0f172a">Station</text>
          </svg>
        </div>
      );

    default:
      return null;
  }
}

export function Task1VisualCard({ essayId }: Task1VisualCardProps) {
  const visual = renderTask1Visual(essayId);
  if (!visual) return null;

  return (
    <div className="rounded-2xl border border-indigo-200/80 bg-indigo-50/35 p-3 sm:p-4 space-y-2">
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-600 px-2.5 py-0.5 text-[10px] font-semibold text-white">
          原题图表示意 · 看图先理清自己的写作思路
        </span>
      </div>
      {visual}
    </div>
  );
}
