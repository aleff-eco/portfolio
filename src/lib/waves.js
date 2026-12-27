export const waves = Array.from({ length: 8 }, (_, i) => {
  const k = 1.5 + i * 0.44 + i * i * 0.025;
  const [apex, end, arm] = [180, 85, 75].map((n) => Math.round(n * k));
  return {
    d: `M${-end} ${-arm} L${-apex} 0 L${-end} ${arm} M${end} ${-arm} L${apex} 0 L${end} ${arm}`,
    apex,
    opacity: Number((0.72 ** i).toFixed(2)),
    dashed: i % 3 === 1,
  };
});
