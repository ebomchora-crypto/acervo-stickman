type Props = {
  cls?: "walk" | "run" | "shamble";
  color?: string;
  head?: string;
  lean?: number;
  strokeWidth?: number;
  eyes?: boolean;
};

/** Bonequinho palito desenhado proceduralmente (réplica do gerador original em SVG). */
export default function Stickman({
  cls = "walk",
  color = "#fff",
  head = "#141414",
  lean = 3,
  strokeWidth = 3.6,
  eyes = false,
}: Props) {
  return (
    <g className={`sk st ${cls}`} stroke={color} strokeWidth={strokeWidth} fill="none">
      <g className="leg l2">
        <line x2="0" y2="18" />
        <g transform="translate(0,18)">
          <g className="shin">
            <line x2="0" y2="18" />
          </g>
        </g>
      </g>
      <g transform={`rotate(${lean})`}>
        <g transform="translate(0,-29)" opacity={0.75}>
          <g className="arm a2">
            <line x2="0" y2="14" />
            <g transform="translate(0,14)">
              <g className="fore">
                <line x2="0" y2="13" />
              </g>
            </g>
          </g>
        </g>
        <line x2="0" y2="-33" />
        <circle cy="-45" r="11" fill={head} />
        {eyes && (
          <>
            <circle cx="5" cy="-47" r="1.6" fill="#FF3B1C" stroke="none" />
            <circle cx="-1" cy="-47" r="1.6" fill="#FF3B1C" stroke="none" />
          </>
        )}
        <g transform="translate(0,-29)">
          <g className="arm a1">
            <line x2="0" y2="14" />
            <g transform="translate(0,14)">
              <g className="fore">
                <line x2="0" y2="13" />
              </g>
            </g>
          </g>
        </g>
      </g>
      <g className="leg l1">
        <line x2="0" y2="18" />
        <g transform="translate(0,18)">
          <g className="shin">
            <line x2="0" y2="18" />
          </g>
        </g>
      </g>
    </g>
  );
}
