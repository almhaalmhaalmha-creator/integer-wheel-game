import { useMemo, useState, useEffect } from "react";
import SpinningWheel from "@/components/SpinningWheel";
import WheelPointer from "@/components/WheelPointer";
import EquationDisplay from "@/components/EquationDisplay";
import GameInstructions from "@/components/GameInstructions";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function Home() {
  const baseValues = useMemo(() => [-9, -6, -3, -1, 1, 3, 6, 9], []);
  const sliceCount = baseValues.length;
  const sliceAngle = 360 / sliceCount;

  const [values, setValues] = useState([...baseValues]);
  const [rotation, setRotation] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);
  const [hasSpun, setHasSpun] = useState(false);
  const [showAnswer, setShowAnswer] = useState(false);
  const [autoNextDelay] = useState(1400);
  const [spinDuration, setSpinDuration] = useState(2.8);

  const spin = () => {
    if (isSpinning) return;
    console.log('Spin triggered');
    setShowAnswer(false);
    setIsSpinning(true);
    
    const extraTurns = 5 + Math.floor(Math.random() * 4);
    const offset = Math.random() * 360;
    const target = rotation + extraTurns * 360 + offset;

    const duration = 2 + extraTurns * 0.2;
    setSpinDuration(duration);

    setRotation(target);
    setTimeout(() => {
      setIsSpinning(false);
      setHasSpun(true);
      console.log('Spin complete');
    }, duration * 1000 + 50);
  };

  const reset = () => {
    console.log('Reset triggered');
    setShowAnswer(false);
    setHasSpun(false);
    const newVals = baseValues.map(() => Math.floor(Math.random() * 19) - 9);
    setValues(newVals);
    setRotation(0);
  };

  useEffect(() => {
    if (!showAnswer) return;
    const t = setTimeout(() => {
      const newVals = values.map(() => Math.floor(Math.random() * 19) - 9);
      setValues(newVals);
      setHasSpun(false);
      setShowAnswer(false);
      spin();
    }, autoNextDelay);
    return () => clearTimeout(t);
  }, [showAnswer]);

  const pointerAngles = { top: -90, bottom: 90 };

  const indexUnderPointer = (pointerDeg: number) => {
    const R = ((rotation % 360) + 360) % 360;
    const a = ((pointerDeg - R + 90) + 360) % 360;
    const idx = Math.floor(a / sliceAngle) % sliceCount;
    return idx;
  };

  const idxTop = indexUnderPointer(pointerAngles.top);
  const idxBottom = indexUnderPointer(pointerAngles.bottom);
  const aVal = values[idxTop];
  const bVal = values[idxBottom];

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-background to-muted/30 text-foreground flex items-center justify-center p-6">
      <div className="w-full max-w-5xl grid md:grid-cols-2 gap-8 items-center">
        <div className="flex flex-col items-center gap-4">
          <div className="relative">
            <WheelPointer position="top" />
            <WheelPointer position="bottom" />
            <SpinningWheel values={values} rotation={rotation} duration={spinDuration} />
          </div>

          <div className="flex flex-wrap items-center gap-3 mt-2">
            <Button
              onClick={spin}
              disabled={isSpinning}
              className="px-5 py-2.5 rounded-2xl shadow-lg"
              data-testid="button-spin"
            >
              تدوير
            </Button>
            <Button
              onClick={() => {
                console.log('Show answer triggered');
                setShowAnswer(true);
              }}
              disabled={!hasSpun}
              variant="outline"
              className="px-5 py-2.5 rounded-2xl"
              data-testid="button-answer"
            >
              الإجابة
            </Button>
            <Button
              onClick={reset}
              variant="secondary"
              className="px-5 py-2.5 rounded-2xl"
              data-testid="button-reset"
            >
              إعادة
            </Button>
          </div>
        </div>

        <div className="flex flex-col gap-5">
          <Card className="rounded-3xl shadow-lg" data-testid="card-equation">
            <CardHeader className="pb-4">
              <CardTitle className="text-xl font-bold">معادلة اليوم</CardTitle>
            </CardHeader>
            <CardContent>
              <EquationDisplay a={hasSpun ? aVal : null} b={hasSpun ? bVal : null} showAnswer={showAnswer} />
            </CardContent>
          </Card>

          <GameInstructions />
        </div>
      </div>
    </div>
  );
}
