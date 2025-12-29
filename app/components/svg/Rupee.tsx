import Svg, { Path } from "react-native-svg";

export default function RupeeSvg(props: any) {
  return (
    <Svg viewBox="0 0 24 24" {...props}>
      <Path
        d="M6 3h12v2H13.5c1.38 0 2.5 1.12 2.5 2.5S14.88 10 13.5 10H6V8h7.5a.5.5 0 0 0 0-1H6V3zm0 9h5.9L18 21h-3.2L9.6 12H6v-2z"
        fill="currentColor"
      />
    </Svg>
  );
}
