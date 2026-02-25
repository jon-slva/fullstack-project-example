const LoadingSpinner = () => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="48"
      height="49"
      viewBox="0 0 48 49"
      fill="none"
      className="animate-spin-reverse"
    >
      <g
        clipPath="url(#paint0_angular_102_294_clip_path)"
        data-figma-skip-parse="true"
      >
        <g transform="matrix(0.024 0 0 0.024 24 24.5)">
          <foreignObject
            x="-1041.67"
            y="-1041.67"
            width="2083.33"
            height="2083.33"
          >
            <div
              style={{
                background:
                  'conic-gradient(from 90deg, rgba(21, 101, 192, 1) 0deg, rgba(30, 49, 202, 0) 360deg)',
                height: '100%',
                width: '100%',
                opacity: 1,
              }}
            ></div>
          </foreignObject>
        </g>
      </g>
      <path
        d="M24 0.5C37.2548 0.5 48 11.2452 48 24.5C48 37.7548 37.2548 48.5 24 48.5C10.7452 48.5 0 37.7548 0 24.5C0 11.2452 10.7452 0.5 24 0.5ZM24 41.3C33.2784 41.3 40.8 33.7784 40.8 24.5C40.8 15.2216 33.2784 7.7 24 7.7C14.7216 7.7 7.2 15.2216 7.2 24.5C7.2 33.7784 14.7216 41.3 24 41.3Z"
        data-figma-gradient-fill='{"type":"GRADIENT_ANGULAR","stops":[{"color":{"r":0.082352943718433380,"g":0.39607843756675720,"b":0.75294119119644165,"a":1.0},"position":0.0},{"color":{"r":0.11764705926179886,"g":0.19215686619281769,"b":0.79215687513351440,"a":0.0},"position":1.0}],"stopsVar":[{"color":{"r":0.082352943718433380,"g":0.39607843756675720,"b":0.75294119119644165,"a":1.0},"position":0.0},{"color":{"r":0.11764705926179886,"g":0.19215686619281769,"b":0.79215687513351440,"a":0.0},"position":1.0}],"transform":{"m00":48.0,"m01":3.1763735522036263e-22,"m02":-3.1763735522036263e-22,"m10":-3.1763735522036263e-22,"m11":48.0,"m12":0.50},"opacity":1.0,"blendMode":"NORMAL","visible":true}'
      />
      <defs>
        <clipPath id="paint0_angular_102_294_clip_path">
          <path d="M24 0.5C37.2548 0.5 48 11.2452 48 24.5C48 37.7548 37.2548 48.5 24 48.5C10.7452 48.5 0 37.7548 0 24.5C0 11.2452 10.7452 0.5 24 0.5ZM24 41.3C33.2784 41.3 40.8 33.7784 40.8 24.5C40.8 15.2216 33.2784 7.7 24 7.7C14.7216 7.7 7.2 15.2216 7.2 24.5C7.2 33.7784 14.7216 41.3 24 41.3Z" />
        </clipPath>
      </defs>
    </svg>
  );
};

export default LoadingSpinner;
