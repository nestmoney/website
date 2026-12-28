import Image from "next/image";

// Name and image path (files live in public/)
type Item = [name: string, image: string];

// Keys must match the card titles in FAMILY
const LISTS: Record<string, Item[]> = {
  "Bills & recharges": [
    ["Electricity", "/bbps/ele.svg"],
    ["Mobile prepaid", "/bbps/prepaid.svg"],
    ["Loan Repayment", "/bbps/loan.svg"],
    ["FASTag", "/bbps/fastag.svg"],
    ["Broadband", "/bbps/br.svg"],
    ["Insurance", "/bbps/ins.svg"],
    ["Mobile postpaid", "/bbps/postpaid.svg"],
    ["DTH", "/bbps/dth.svg"],
    ["Landline", "/bbps/land.svg"],
    ["Piped gas", "/bbps/gas.svg"],
    ["LPG cylinder", "/bbps/lpg.svg"],
    ["Water", "/bbps/water.svg"],
    ["Municipality taxes", "/bbps/mt.svg"],
  ],
  "Credit card bills": [
    ["HDFC bank", "/banks/hdfc.svg"],
    ["SBI card", "/banks/sbi.svg"],
    ["ICICI bank", "/banks/icici.svg"],
    ["Axis bank", "/banks/axis.svg"],
    ["Kotak bank", "/banks/kotak.svg"],
    ["HSBC bank", "/banks/hsbc.svg"],
    ["IDFC FIRST bank", "/banks/idfc.svg"],
    ["RBL bank", "/banks/rbl.svg"],
    ["AU bank", "/banks/au.svg"],
    ["Yes bank", "/banks/yes.svg"],
  ],
  "Nest safe": [
    ["Health insurance", "/nsafe/hins.svg"],
    ["Life insurance", "/nsafe/lins.svg"],
    ["Term insurance", "/nsafe/tins.svg"],
    ["Vehicle insurance", "/nsafe/vins.svg"],
    ["ID", "/nsafe/id.svg"],
    ["Loan document", "/nsafe/ldoc.svg"],
    ["Investment document", "/nsafe/idoc.svg"],
    ["Document", "/nsafe/doc.svg"],
  ],
  "Credit reports": [
    ["Credit score", "/cr/sc.svg"],
    ["Payment history", "/cr/ph.svg"],
    ["Credit usage", "/cr/cu.svg"],
    ["Credit age", "/cr/ca.svg"],
    ["Credit enquiry", "/cr/ce.svg"],
    ["Active & closed loans", "/cr/acl.svg"],
  ],
};

// Soft edges as overlays, which are cheaper to draw than a CSS mask
const FADE =
  "pointer-events-none absolute inset-y-0 w-[10%] from-white to-transparent motion-reduce:hidden";

export default function MovingList({ title }: { title: string }) {
  const items = LISTS[title];
  if (!items) return null;

  return (
    <div className="group/list @container relative mt-auto -mx-4 overflow-hidden py-1 lg:-mx-6">
      <div
        className="flex w-max animate-[nest-marquee_linear_infinite] will-change-transform pointer-fine:group-hover/list:[animation-play-state:paused] motion-reduce:w-full motion-reduce:animate-none"
        style={{ animationDuration: `${items.length * 3}s` }}
      >
        {[0, 1].map((copy) => (
          <ul
            key={copy}
            aria-hidden={copy === 1}
            className={`flex min-w-[100cqw] shrink-0 justify-around gap-2 pr-2 motion-reduce:min-w-0 motion-reduce:shrink motion-reduce:flex-wrap motion-reduce:justify-start motion-reduce:px-4 ${copy === 1 ? "motion-reduce:hidden" : ""}`}
          >
            {items.map(([name, image]) => (
              <li
                key={name}
                className="flex items-center gap-2 whitespace-nowrap rounded-full border border-border bg-white py-2 pr-4 pl-3 text-sm font-medium"
              >
                <Image
                  src={image}
                  alt=""
                  width={28}
                  height={28}
                  loading="eager"
                  decoding="sync"
                  className="size-7 shrink-0 object-contain"
                />
                {name}
              </li>
            ))}
          </ul>
        ))}
      </div>

      <div aria-hidden="true" className={`${FADE} left-0 bg-linear-to-r`} />
      <div aria-hidden="true" className={`${FADE} right-0 bg-linear-to-l`} />
    </div>
  );
}