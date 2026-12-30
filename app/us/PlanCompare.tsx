"use client";

import { useState } from "react";
import { CARE_ROWS, PLANS, PROJECT_ROWS, priceText, type Plan } from "./packages";

const SETS = {
  projects: { label: "Repair and e-commerce", plans: PLANS.filter((plan) => plan.group !== "care"), rows: PROJECT_ROWS },
  care: { label: "Monthly care", plans: PLANS.filter((plan) => plan.group === "care"), rows: CARE_ROWS },
};
type SetName = keyof typeof SETS;
const MAX = 3;

/** Pick up to three packages and see them side by side. */
export function PlanCompare({ onChoose }: { onChoose: (plan: Plan) => void }) {
  const [set, setSet] = useState<SetName>("projects");
  const [picked, setPicked] = useState<Record<SetName, string[]>>({
    projects: ["professional-redesign", "dropshipping-pro", "premium-ecommerce"],
    care: ["essential-care", "business-care", "premium-care"],
  });
  const { plans, rows } = SETS[set];
  const shown = plans.filter((plan) => picked[set].includes(plan.id));
  // Rows that none of the chosen packages include say nothing, so leave them out.
  const useful = rows.filter((row) => shown.some((plan) => row.values[plan.id]));

  const toggle = (id: string) =>
    setPicked((current) => {
      const now = current[set];
      if (now.includes(id)) return now.length > 1 ? { ...current, [set]: now.filter((x) => x !== id) } : current;
      return { ...current, [set]: [...now.slice(now.length >= MAX ? 1 : 0), id] };
    });

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="What to compare">
        {(Object.keys(SETS) as SetName[]).map((name) => (
          <button key={name} type="button" aria-pressed={set === name} onClick={() => setSet(name)} className="us-chip">{SETS[name].label}</button>
        ))}
      </div>

      <fieldset className="mt-7">
        <legend className="text-[15px] text-slate-300">Choose up to {MAX}. Picking another one replaces the first.</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {plans.map((plan) => (
            <label key={plan.id} className="us-check">
              <input type="checkbox" checked={picked[set].includes(plan.id)} onChange={() => toggle(plan.id)} />
              {plan.name}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-7 rounded-2xl border border-[#29D9FF]/20 bg-[#0B1128]">
        <table className="w-full table-fixed border-collapse text-left text-[13px] leading-5 sm:text-[15px] sm:leading-6">
          <caption className="sr-only">Package comparison</caption>
          <thead>
            <tr className="align-bottom">
              <th scope="col" className="hidden w-[26%] p-5 font-normal text-slate-300 md:table-cell">What&apos;s included</th>
              {shown.map((plan) => (
                <th key={plan.id} scope="col" className={"p-3 pt-5 sm:p-5 " + (plan.recommended ? "md:bg-[#29D9FF]/10" : "")}>
                  <span className="block font-semibold text-white [overflow-wrap:anywhere]">{plan.name}</span>
                  <span className="mt-1 block font-normal text-slate-300">from <span className="font-semibold text-[#9DEBFF]">{priceText(plan)}</span></span>
                </th>
              ))}
            </tr>
          </thead>
          {useful.map((row) => (
            <tbody key={row.label} className="border-t border-white/10">
              {/* On phones the row name sits above its values, so three columns still fit. */}
              <tr className="md:hidden"><th scope="colgroup" colSpan={shown.length} className="px-3 pt-3 font-normal text-slate-400">{row.label}</th></tr>
              <tr>
                <th scope="row" className="hidden px-5 py-3.5 font-normal text-slate-300 md:table-cell">{row.label}</th>
                {shown.map((plan) => {
                  const value = row.values[plan.id];
                  return (
                    <td key={plan.id} className={"px-3 pb-3 pt-1 md:px-5 md:py-3.5 " + (value ? "font-medium text-white " : "text-slate-400 ") + (plan.recommended ? "md:bg-[#29D9FF]/10" : "")}>
                      {value === true ? "Included" : value ?? <><span aria-hidden="true">–</span><span className="sr-only">Not included</span></>}
                    </td>
                  );
                })}
              </tr>
            </tbody>
          ))}
          <tfoot className="border-t border-white/10">
            <tr>
              <td className="hidden md:table-cell" />
              {shown.map((plan) => (
                <td key={plan.id} className={"p-2 sm:p-5 " + (plan.recommended ? "md:bg-[#29D9FF]/10" : "")}>
                  <button type="button" onClick={() => onChoose(plan)} aria-label={`Get started with ${plan.name}`} className={"us-btn w-full !px-2 " + (plan.recommended ? "us-btn-primary" : "us-btn-glass")}>Get Started</button>
                </td>
              ))}
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
}
