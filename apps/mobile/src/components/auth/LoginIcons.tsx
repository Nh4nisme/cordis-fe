import Svg, { Path } from 'react-native-svg';

interface IconProps {
  color: string;
}

export function ChevronDownIcon({ color }: IconProps) {
  return (
    <Svg width={12} height={12} viewBox="0 0 12 12" fill="none">
      <Path
        d="M3 4.5L6 7.5L9 4.5"
        stroke={color}
        strokeWidth={1.1}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function LockIcon({ color }: IconProps) {
  return (
    <Svg width={18} height={18} viewBox="0 0 18 18" fill="none">
      <Path
        d="M4.5 8.25V6C4.5 4.80653 4.97411 3.66193 5.81802 2.81802C6.66193 1.97411 7.80653 1.5 9 1.5C10.1935 1.5 11.3381 1.97411 12.182 2.81802C13.0259 3.66193 13.5 4.80653 13.5 6V8.25M9 11.25V12.75M3 8.25H15V15.75H3V8.25Z"
        stroke={color}
        strokeWidth={1.3125}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function EyeIcon({ color, hidden = false }: IconProps & { hidden?: boolean }) {
  return (
    <Svg width={18} height={18} viewBox="0 0 18 18" fill="none">
      <Path
        d="M1.5 9C1.5 9 4.5 4.5 9 4.5C13.5 4.5 16.5 9 16.5 9C16.5 9 13.5 13.5 9 13.5C4.5 13.5 1.5 9 1.5 9ZM11.25 9C11.25 9.59674 11.0129 10.169 10.591 10.591C10.169 11.0129 9.59674 11.25 9 11.25C8.40326 11.25 7.83097 11.0129 7.40901 10.591C6.98705 10.169 6.75 9.59674 6.75 9C6.75 8.40326 6.98705 7.83097 7.40901 7.40901C7.83097 6.98705 8.40326 6.75 9 6.75C9.59674 6.75 10.169 6.98705 10.591 7.40901C11.0129 7.83097 11.25 8.40326 11.25 9Z"
        stroke={color}
        strokeWidth={1.3125}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {hidden ? (
        <Path
          d="M3 15L15 3"
          stroke={color}
          strokeWidth={1.3125}
          strokeLinecap="round"
        />
      ) : null}
    </Svg>
  );
}

export function ShieldIcon({ color }: IconProps) {
  return (
    <Svg width={14} height={14} viewBox="0 0 14 14" fill="none">
      <Path
        d="M5.25 7L6.41667 8.16667L8.75 5.83333M7 12.8333C7 12.8333 11.0833 10.9083 11.0833 7V2.91667L7 1.16667L2.91667 2.91667V7C2.91667 10.9083 7 12.8333 7 12.8333Z"
        stroke={color}
        strokeWidth={1.02083}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}
