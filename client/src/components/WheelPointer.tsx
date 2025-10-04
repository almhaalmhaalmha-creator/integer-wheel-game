interface WheelPointerProps {
  position: "top" | "bottom";
}

export default function WheelPointer({ position }: WheelPointerProps) {
  const baseClass = position === "top" ? "-top-4" : "-bottom-4 rotate-180";
  
  return (
    <div className={`absolute left-1/2 -translate-x-1/2 ${baseClass} z-20`} data-testid={`pointer-${position}`}>
      <div className="w-0 h-0 border-l-[12px] border-r-[12px] border-b-[18px] border-l-transparent border-r-transparent border-b-[hsl(222,47%,11%)] drop-shadow" />
      <div className="mx-auto mt-1 w-[3px] h-4 bg-[hsl(222,47%,11%)] rounded" />
    </div>
  );
}
