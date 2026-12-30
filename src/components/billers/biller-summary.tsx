import { displayBillerId, displayBillerName } from "@/lib/biller-display";
import type { CollectionIntegrationType } from "@/types/collection-integration";

type BillerSummaryProps = {
  integration?: CollectionIntegrationType | null;
  id: string | null;
  name: string | null;
};

export default function BillerSummary({ integration, id, name }: BillerSummaryProps) {
  if (!id && !name && !integration) return <>—</>;

  return (
    <div className="max-w-xs [overflow-wrap:anywhere]">
      <p className="font-medium text-slate-900">{displayBillerName(name)}</p>
      <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-slate-500">
        <span>{displayBillerId(id)}</span>
        {(integration === "REMITA" || integration === "DIRECT") && (
          <span
            className={`inline-flex shrink-0 rounded-full px-2 py-0.5 text-[11px] font-semibold ${
              integration === "DIRECT"
                ? "bg-emerald-50 text-emerald-800"
                : "bg-orange-50 text-orange-900"
            }`}
          >
            {integration}
          </span>
        )}
      </div>
    </div>
  );
}
