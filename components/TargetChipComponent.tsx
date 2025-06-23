import { ETarget, ToString } from "@/enums/enum.target";
import Text from "./ui/Text";

interface Props {
  target: ETarget;
  className?: string;
}

export default function TargetChip({ target, className }: Readonly<Props>) {
  return (
    <Text
      className={
        "text-white text-xs bg-gray-500 py-1 px-3 rounded-3xl" + " " + className
      }
    >
      {ToString(target)}
    </Text>
  );
}
