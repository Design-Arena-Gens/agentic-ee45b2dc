import styles from "./page.module.css";

export default function Page() {
  return (
    <main className={styles.main}>
      <div className={styles.card}>
        <h1 className={styles.title}>Infernal Canine</h1>
        <p className={styles.subtitle}>
          A stylized illustration of a fearless dog conjuring red flames.
        </p>
        <svg
          className={styles.artwork}
          viewBox="0 0 420 360"
          role="img"
          aria-labelledby="flame-dog-title flame-dog-desc"
        >
          <title id="flame-dog-title">Dog with red flames</title>
          <desc id="flame-dog-desc">
            Illustration of a heroic dog surrounded by swirling red flames.
          </desc>
          <defs>
            <radialGradient id="flame-core" cx="50%" cy="20%" r="70%">
              <stop offset="0%" stopColor="#ffe7c2" />
              <stop offset="45%" stopColor="#ff5a36" />
              <stop offset="100%" stopColor="#b0082b" />
            </radialGradient>
            <radialGradient id="ember-glow" cx="50%" cy="50%" r="65%">
              <stop offset="0%" stopColor="#ff9f5f" stopOpacity="0.8" />
              <stop offset="60%" stopColor="#ff2d55" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#50031a" stopOpacity="0.3" />
            </radialGradient>
            <linearGradient
              id="dog-coat"
              x1="10%"
              y1="5%"
              x2="90%"
              y2="95%"
            >
              <stop offset="0%" stopColor="#3c3b62" />
              <stop offset="100%" stopColor="#1b1938" />
            </linearGradient>
            <linearGradient
              id="highlight"
              x1="30%"
              y1="20%"
              x2="70%"
              y2="80%"
            >
              <stop offset="0%" stopColor="#f8f4ff" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#ff6a58" stopOpacity="0" />
            </linearGradient>
            <filter id="glow">
              <feGaussianBlur stdDeviation="18" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <g filter="url(#glow)" opacity={0.75}>
            <path
              d="M78 310 C40 280 50 210 90 180 C80 140 120 120 145 150 C140 100 200 80 225 130 C230 90 280 70 295 120 C345 100 360 140 340 180 C380 170 395 220 365 250 C385 290 340 320 300 300 C260 330 200 330 190 300 C145 340 100 340 78 310 Z"
              fill="url(#ember-glow)"
            />
          </g>

          <g>
            <path
              d="M120 280 C110 250 120 210 160 200 L210 190 C230 185 250 170 252 150 C255 120 235 110 220 118 C205 126 190 110 195 95 C200 80 220 80 232 86 C245 92 260 108 268 130 L290 180 C315 240 305 270 290 285 C275 300 250 305 220 300 L170 290 C150 286 140 290 135 310 L120 280 Z"
              fill="url(#dog-coat)"
              stroke="#120f24"
              strokeWidth="6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M195 132 C190 120 200 110 212 108 C224 106 234 116 236 130 C238 144 226 152 215 148 C204 144 198 140 195 132 Z"
              fill="#0e0c1f"
            />
            <circle cx="220" cy="135" r="6" fill="#faf6ff" />
            <circle cx="222" cy="134" r="3" fill="#050308" />
            <path
              d="M245 210 C250 220 245 240 230 245 C213 250 190 245 188 228 L245 210 Z"
              fill="#ff355a"
              opacity={0.7}
            />
            <path
              d="M136 315 C138 295 150 285 170 288 L220 298 C240 302 260 298 275 285 L280 302 C230 330 175 332 136 315 Z"
              fill="url(#highlight)"
            />
            <path
              d="M184 246 C176 252 170 262 172 274 C175 292 192 300 210 296 C228 292 242 276 242 258 C242 240 230 230 214 230 C202 230 192 236 184 246 Z"
              fill="#242148"
              opacity={0.9}
            />
          </g>

          <g>
            <path
              d="M85 268 C70 235 90 210 120 200 C95 185 105 150 130 152 C140 135 180 150 170 195 C210 160 240 180 230 210 C265 190 300 205 290 240 C330 220 350 255 320 280 C350 280 355 315 320 318 C310 330 260 330 255 305 C240 330 200 330 195 295 C165 330 110 320 110 285 C90 300 70 290 85 268 Z"
              fill="url(#flame-core)"
              stroke="#7a041d"
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M150 210 C145 195 152 185 165 182 C178 179 188 188 188 202 C188 216 176 224 164 219 C158 216 152 214 150 210 Z"
              fill="#ffd6b5"
              opacity={0.8}
            />
            <path
              d="M195 210 C210 200 230 210 222 230 C218 238 205 244 198 238 C190 232 184 216 195 210 Z"
              fill="#ffd6b5"
              opacity={0.8}
            />
            <path
              d="M245 230 C260 220 280 230 268 255 C262 267 248 272 240 266 C232 260 234 240 245 230 Z"
              fill="#ffd6b5"
              opacity={0.8}
            />
          </g>
        </svg>
      </div>
    </main>
  );
}
