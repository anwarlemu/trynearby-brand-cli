---
name: chart
title: Chart
type: registry:ui
group: ui
description: "How a number is drawn: orange bars per day under a total, and lines over time in the brand's series order (orange, deep lavender, ink, peach, lavender; every other one dashed). Five series at most. Axes from 0 on hairlines; pointing reads a value in a drawn tip."
use_for: "Views per day, visits booked per week, votes over a quarter. Every chart has a caption; every series is named in the legend."
never:
  - "Series out of order, or colors outside the series"
  - "Color alone to tell series apart: every other series is dashed and every series is in the legend"
  - "An axis that starts above 0"
  - "Bars that regrow on every hover: they rise once"
source: "shadcn's chart, drawn in the TryNearby tokens (brand/tokens.css, from the site's styles/tokens.css, controls.css and forms.css): the cream page and ink type, the 2px ink outline with the drawn corner and a hard ink shadow, Parkinsans for heads and labels, DM Sans for copy."
files:
  - react/components/ui/BarChart.tsx
  - react/components/ui/LineChart.tsx
  - lib/chart.ts
examples:
  - "Visits | Bars per day | center"
  - "Categories | Five series in order"
---

`lib/chart.ts` holds the series colors (`CHART_COLORS`, five in order) and the axis helpers both flavors use; draw your
own charts with them so the order stays the brand's.
