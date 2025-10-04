import EquationDisplay from '../EquationDisplay';
import { useState } from 'react';
import { Button } from '@/components/ui/button';

export default function EquationDisplayExample() {
  const [showAnswer, setShowAnswer] = useState(false);

  return (
    <div className="space-y-4 p-6">
      <EquationDisplay a={-6} b={9} showAnswer={showAnswer} />
      <Button onClick={() => setShowAnswer(!showAnswer)}>
        {showAnswer ? 'إخفاء' : 'إظهار'} الإجابة
      </Button>
    </div>
  );
}
