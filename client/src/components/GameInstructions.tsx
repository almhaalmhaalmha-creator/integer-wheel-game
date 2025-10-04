import { Card, CardContent } from "@/components/ui/card";

export default function GameInstructions() {
  return (
    <Card className="rounded-3xl shadow-inner" data-testid="card-instructions">
      <CardContent className="p-6">
        <ul className="space-y-2 text-sm leading-7">
          <li>
            اختاري زر{" "}
            <span className="px-2 py-0.5 rounded-full bg-[hsl(222,47%,11%)] text-[hsl(210,40%,98%)] text-xs">
              تدوير
            </span>{" "}
            لإيقاف العجلة على رقمين.
          </li>
          <li>
            الأرقام المختارة هي التي تظهر تحت السهمين{" "}
            <span className="font-semibold">الأعلى</span> و{" "}
            <span className="font-semibold">الأسفل</span>.
          </li>
          <li>
            اضغطي{" "}
            <span className="px-2 py-0.5 rounded-full bg-background ring-1 ring-border text-xs">
              الإجابة
            </span>{" "}
            لمشاهدة ناتج الجمع الصحيح.
          </li>
          <li>
            يمكنكِ تغيير قيم الشرائح من المصفوفة{" "}
            <code className="bg-muted px-1.5 py-0.5 rounded font-mono text-xs">
              values
            </code>{" "}
            داخل الكود (مثلاً إضافة أعداد أكبر/أصغر).
          </li>
        </ul>
      </CardContent>
    </Card>
  );
}
