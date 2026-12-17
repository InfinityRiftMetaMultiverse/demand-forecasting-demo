const views = {
  "demand-forecasting": [
    "Inventory forecast",
    "Weekly filter demand",
    "#64dbca",
    "Products",
    "Compare four weeks of sales with the projected replenishment window.",
  ],
};
function instrument(p, k, selected = -1) {
  const [title, label, a] = views[p.slug],
    st = {},
    rs = p.rows,
    results = rs.map((r) => p.f(r, k, st)),
    ink = "#e7eef6",
    muted = "#9aafbf",
    tone = (i) =>
      ({ auto: a, block: "#ff918c", review: "#ffd887" })[results[i].r];
  const text = (x, y, t, c = ink, z = 13, anchor = "start") =>
      `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${z}" fill="${c}">${t}</text>`,
    line = (x, y, u, v, c = muted, w = 1, d = "") =>
      `<path d="M${x} ${y}L${u} ${v}" stroke="${c}" stroke-width="${w}" stroke-dasharray="${d}" stroke-linecap="round"/>`,
    box = (x, y, w, h, c = a, r = 4) =>
      `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`,
    dot = (x, y, r, c = a) =>
      `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`,
    each = (f) =>
      rs
        .map((r, i) => {
          let y = 30 + 34 * i;
          return `<g data-point="${i}" opacity="${selected < 0 || i === selected ? 1 : 0.54}">${f(r, i, y)}</g>`;
        })
        .join(""),
    arc = (x, y, v, r = 25) =>
      `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${a}" stroke-width="6" transform="rotate(-90 ${x} ${y})" pathLength="100" stroke-dasharray="${v} 100"/>`;
  let art = "";
  {
    const values = [
        40,
        44,
        47,
        52,
        ...Array.from({ length: 2 + k }, (_, i) => 45.75 + 3.9 * (2.5 + i)),
      ],
      dx = 321 / (values.length - 1),
      y = (v) => 160 - ((v - 32) * 120) / (Math.max(...values) - 30);
    art =
      box(26 + 3 * dx, 12, 322 - 3 * dx, 146, a + "15") +
      values
        .map((v, i) => {
          let x = 26 + dx * i;
          return (
            (i
              ? line(
                  x - dx,
                  y(values[i - 1]),
                  x,
                  y(v),
                  i > 3 ? a : ink,
                  2.5,
                  i > 3 ? "4 5" : "",
                )
              : "") +
            dot(x, y(v), 4, i > 3 ? a : ink) +
            text(x, y(v) - 12, Math.round(v), ink, 12, "middle")
          );
        })
        .join("") +
      text(22, 181, "Sales", ink) +
      text(350, 181, "Forecast · units", a, 13, "end");
  }
  return `<svg viewBox="0 0 380 194" role="img" aria-label="${label}">${art}</svg>`;
}
