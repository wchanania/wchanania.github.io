// The support agent, drawn: one question goes out to six systems and evidence comes back.
const NODES: [string, number, number][] = [['Jira', 70, 62], ['Zendesk', 230, 34], ['Datadog', 390, 62], ['Sentry', 70, 298], ['Confluence', 230, 326], ['Codebase', 390, 298]];
const CX = 230, CY = 180;

export function AgentGraph() {
  return (
    <figure className="graph">
      <svg viewBox="0 0 460 360" role="img" aria-label="Diagram: one support agent connected to Jira, Zendesk, Datadog, Sentry, Confluence and the codebase">
        <defs><radialGradient id="glow"><stop offset="0" stopColor="#8ab4ff" stopOpacity=".28" /><stop offset="1" stopColor="#8ab4ff" stopOpacity="0" /></radialGradient></defs>
        <circle cx={CX} cy={CY} r="120" fill="url(#glow)" />
        {NODES.map(([name, x, y], i) => {
          const d = `M${CX} ${CY} Q${CX} ${y} ${x} ${y}`;
          const back = `M${x} ${y} Q${CX} ${y} ${CX} ${CY}`;
          return (
            <g key={name}>
              <path d={x === CX ? `M${CX} ${CY}L${x} ${y}` : d} className="wire" />
              <circle r="2.5" className="pulse"><animateMotion dur="3.6s" begin={`${i * 0.6 - 3.6}s`} repeatCount="indefinite" path={x === CX ? `M${x} ${y}L${CX} ${CY}` : back} /></circle>
              <rect x={x - 48} y={y - 17} width="96" height="34" rx="8" className="node" />
              <text x={x} y={y + 5}>{name}</text>
            </g>
          );
        })}
        <rect x={CX - 62} y={CY - 24} width="124" height="48" rx="12" className="hub" />
        <text x={CX} y={CY + 5} className="hubt">Support agent</text>
      </svg>
      <figcaption>The agent I built at VTS checks six systems from one question.</figcaption>
    </figure>
  );
}
