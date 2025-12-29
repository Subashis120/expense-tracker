import Svg, { Path } from "react-native-svg";

export default function DollarSvg(props: any) {
  return (
    <Svg viewBox="0 0 24 24" {...props}>
      <Path
        d="M11 2h2v2.1c2.28.3 4 1.9 4 4.1 0 2.5-2.2 3.7-4.7 4.3-1.9.5-2.3 1-2.3 1.7 0 .8.8 1.4 2.5 1.4 1.6 0 2.3-.6 2.5-1.5h2c-.2 2.1-1.8 3.6-4 3.9V22h-2v-2.1c-2.5-.3-4.5-1.7-4.5-4.2 0-2.4 2-3.6 4.6-4.2 2-.5 2.4-1 2.4-1.8 0-.9-.9-1.5-2.2-1.5-1.5 0-2.2.7-2.3 1.6h-2c.1-2.1 1.7-3.6 4-3.9V2z"
        fill="currentColor"
      />
    </Svg>
  );
}
