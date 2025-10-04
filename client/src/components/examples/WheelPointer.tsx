import WheelPointer from '../WheelPointer';

export default function WheelPointerExample() {
  return (
    <div className="relative w-64 h-32 bg-muted/20 flex items-center justify-center">
      <WheelPointer position="top" />
      <div className="text-sm text-muted-foreground">Top Pointer</div>
    </div>
  );
}
