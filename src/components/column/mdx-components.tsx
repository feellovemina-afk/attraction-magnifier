import { LineChat, LineChatCompare } from "./LineChat";
import { SummaryBox } from "./SummaryBox";
import { AttachmentTypeCards } from "./AttachmentTypeCards";
import { PunchLine } from "./PunchLine";
import { CheckList } from "./CheckList";

import type { ComponentPropsWithoutRef } from "react";

// 表: スマホでは横にスクロールできるように包む
function MdxTable(props: ComponentPropsWithoutRef<"table">) {
  return (
    <div className="not-prose my-6 overflow-x-auto rounded-xl border border-pink-light bg-white/70">
      <table className="w-full min-w-[32rem] border-collapse text-sm leading-relaxed" {...props} />
    </div>
  );
}
function MdxTh(props: ComponentPropsWithoutRef<"th">) {
  return (
    <th
      className="bg-pink-light/50 px-3 py-2 text-left font-bold text-charcoal border-b border-pink-light"
      {...props}
    />
  );
}
function MdxTd(props: ComponentPropsWithoutRef<"td">) {
  return (
    <td className="px-3 py-2 align-top text-charcoal/80 border-b border-pink-light/60" {...props} />
  );
}

export const columnMdxComponents = {
  table: MdxTable,
  th: MdxTh,
  td: MdxTd,
  LineChat,
  LineChatCompare,
  SummaryBox,
  AttachmentTypeCards,
  PunchLine,
  CheckList,
};
