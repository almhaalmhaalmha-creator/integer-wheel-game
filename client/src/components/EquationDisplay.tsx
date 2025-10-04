import { motion, AnimatePresence } from "framer-motion";

interface EquationDisplayProps {
  a: number | null;
  b: number | null;
  showAnswer: boolean;
}

export default function EquationDisplay({ a, b, showAnswer }: EquationDisplayProps) {
  const pretty = (n: number | null) => {
    if (n === null) return "؟";
    return n < 0 ? `(${n})` : `${n}`;
  };

  const sum = a !== null && b !== null ? a + b : null;

  return (
    <div className="text-center" data-testid="equation-display">
      <div className="text-3xl md:text-4xl font-extrabold tracking-wide font-inter">
        <span data-testid="text-value-a">{pretty(a)}</span>{" "}
        <span className="text-muted-foreground font-black">+</span>{" "}
        <span data-testid="text-value-b">{pretty(b)}</span>
        <span className="mx-3 text-muted-foreground">=</span>
        <AnimatePresence mode="wait">
          {showAnswer ? (
            <motion.span
              key="ans"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.35 }}
              className="inline-block px-3 py-1 rounded-2xl bg-[hsl(222,47%,11%)] text-[hsl(210,40%,98%)]"
              data-testid="text-answer"
            >
              {sum}
            </motion.span>
          ) : (
            <motion.span
              key="q"
              initial={{ opacity: 0.4 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="inline-block px-3 py-1 rounded-2xl bg-muted text-muted-foreground"
              data-testid="text-question-mark"
            >
              ؟
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      {showAnswer && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 text-sm text-muted-foreground leading-7"
          data-testid="text-explanation"
        >
          تذكير سريع: جمع الأعداد الصحيحة يتبع القاعدة — إذا كانت الإشارتان متشابهتين نجمع ونحافظ على الإشارة، وإذا اختلفتا نطرح الأكبر مطلقًا من الأصغر مطلقًا ونأخذ إشارة الأكبر مطلقًا.
        </motion.div>
      )}
    </div>
  );
}
