/** The Mireya "m" mark (the first letter of the wordmark). `tile` draws it on the rounded rose square like the app icon; without it the "m" is drawn in the current text colour. */
export default function Mark({ className = "h-7 w-7", tile = true }: { className?: string; tile?: boolean }) {
  return (
    <svg viewBox="0 0 512 512" className={className} role="img" aria-label="Mireya">
      {tile && <rect width="512" height="512" rx="112" fill="#B03A6A" />}
      <g transform="translate(256 262) scale(0.95) translate(-228 92)">
        <path fill={tile ? "#FFF8F3" : "currentColor"} d="M427 -86C435 -98 426 -99 421 -91C390 -54 324 18 277 18C265 18 258 13 258 -2C258 -40 325 -158 339 -187C341 -192 343 -196 343 -200C343 -210 337 -214 328 -214C287 -195 232 -148 200 -110C198 -108 194 -106 197 -111C206 -128 222 -162 222 -175C222 -184 219 -190 211 -190C188 -190 153 -158 100 -97C117 -129 145 -173 154 -199C154 -205 147 -215 141 -215C137 -215 133 -212 130 -206C96 -148 61 -86 25 -29C22 -25 21 -20 21 -16C21 -7 22 5 32 5C39 5 53 -20 71 -48C99 -90 167 -165 184 -165C186 -165 188 -161 188 -157C188 -151 166 -87 131 -39C121 -25 117 -14 117 -10C117 -3 123 5 130 5C144 5 164 -51 182 -77C200 -103 259 -165 294 -183C297 -183 299 -181 299 -177C299 -150 225 -33 225 -3C225 20 235 30 261 30C320 30 389 -43 427 -86Z" />
      </g>
    </svg>
  );
}
