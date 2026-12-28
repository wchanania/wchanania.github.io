// Where the training labels pointed before and after the dataset fix.
// Boxes are the median label positions across the 312 scans, as fractions of the card.
type Box = [label: string, x0: number, y0: number, x1: number, y1: number, tx: number, ty: number];
const NAME = [0.186, 0.039, 0.461, 0.088] as const;
const HP = [0.771, 0.037, 0.872, 0.087] as const;
const ENERGY = [0.872, 0.032, 0.954, 0.091] as const;
const NUMBER = [0.16, 0.945, 0.272, 0.967] as const;
const W = 270, H = 378, X = 25, Y = 34;

const before: Box[] = [
  ['Name', 0, 0, 1, 1, 0.5, 0.58],
  ['Card number', ...NAME, 0.324, -0.025],
  ['HP', ...ENERGY, 0.913, -0.025],
  ['Energy type', ...NUMBER, 0.216, 1.05],
];
const after: Box[] = [
  ['Name', ...NAME, 0.324, -0.025],
  ['HP', ...HP, 0.77, -0.025],
  ['Energy type', ...ENERGY, 0.86, 0.14],
  ['Card number', ...NUMBER, 0.216, 1.05],
];

const Card = ({ boxes, title }: { boxes: Box[]; title: string }) => (
  <figure>
    <svg viewBox={`0 0 ${W + X * 2} ${H + Y + 34}`} role="img" aria-label={`${title}. ${boxes === before ? 'The name label covers the whole card, the card number label sits on the name, HP sits on the energy symbol, and energy type sits on the card number.' : 'Each label sits on the part of the card it names.'}`}>
      <rect x={X} y={Y} width={W} height={H} rx="12" className="node" />
      <rect x={X + 0.077 * W} y={Y + 0.1 * H} width={0.849 * W} height={0.38 * H} className="art" />
      {[0.64, 0.7, 0.78, 0.84].map((y, i) => <rect key={y} x={X + 0.1 * W} y={Y + y * H} width={(i % 2 ? 0.6 : 0.76) * W} height="5" rx="2.5" className="art" />)}
      {boxes.map(([label, x0, y0, x1, y1, tx, ty]) => (
        <g key={label}>
          <rect x={X + x0 * W} y={Y + y0 * H} width={(x1 - x0) * W} height={(y1 - y0) * H} rx={x0 === 0 ? 12 : 2} className={boxes === before ? 'wrong' : 'right'} />
          <text x={X + tx * W} y={Y + ty * H}>{label}</text>
        </g>
      ))}
    </svg>
    <figcaption>{title}</figcaption>
  </figure>
);

export const CardLabels = () => (
  <div className="graph labels">
    <Card boxes={before} title="What the first labels taught the model" />
    <Card boxes={after} title="After I fixed the dataset" />
  </div>
);
