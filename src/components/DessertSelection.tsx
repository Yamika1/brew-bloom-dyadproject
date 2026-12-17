import { ArrowLeft, ArrowRight, Plus } from "lucide-react";

type Dessert = { name: string; flavor: string; price: number; category: string; image: string };
type SummaryItem = { name: string; detail: string; price: number; qty: number };
const photos = [
  "photo-1499636136210-6f4ee915583e",
  "photo-1578985545062-69928b1d9587",
  "photo-1571877227200-a0d98ea607e9",
  "photo-1533134242443-d4fd215305ad",
  "photo-1606313564200-e75d5e30476c",
  "photo-1562007908-17c67e878c41",
  "photo-1486427944299-d1955d23e34d",
  "photo-1501446529957-6226bd447c46",
  "photo-1569864358642-9d1684040f43",
  "photo-1551024506-0bccd828d307",
  "photo-1555507036-ab1f4038808a",
  "photo-1607958996333-41aef7caefaa"
];
const image = (dessertName: string, _index?: number) => {
  const name = dessertName.toLowerCase();
  const index = name.includes("cookie") ? 0 : name.includes("cake") ? 1 : name.includes("tiramisu") ? 2 : name.includes("cheesecake") ? 3 : name.includes("brownie") ? 4 : name.includes("pie") ? 5 : name.includes("cupcake") ? 6 : name.includes("ice cream") ? 7 : name.includes("macaron") ? 8 : name.includes("croissant") ? 10 : name.includes("muffin") ? 11 : 9;
  return `https://images.unsplash.com/${photos[index]}?auto=format&fit=crop&w=700&q=85`;
};
const desserts: Dessert[] = [
  { name: "Chocolate Chip Cookie", flavor: "Classic baked cookie", price: 2.75, category: "Cookies", image: image("chocolate chip cookie", 1) },
  ...["Chocolate", "Vanilla", "Carrot", "Red Velvet", "Lemon"].map((flavor, i) => ({ name: `${flavor} Cake`, flavor: "Slice", price: [5.25, 4.75, 5, 5.25, 4.75][i], category: "Cakes", image: image(`${flavor} cake slice`, i + 2) })),
  { name: "Tiramisu", flavor: "Espresso-soaked, cocoa-dusted", price: 6.25, category: "Tiramisu", image: image("tiramisu dessert", 7) },
  ...["New York", "Strawberry Swirl", "Chocolate", "Lemon Blueberry"].map((flavor, i) => ({ name: `${flavor} Cheesecake`, flavor: "Slice", price: [5.75, 6, 6, 6][i], category: "Cheesecake", image: image(`${flavor} cheesecake slice`, i + 8) })),
  { name: "Fudgy Brownie", flavor: "Dark chocolate, sea salt", price: 3.5, category: "Brownies", image: image("fudgy chocolate brownie", 12) },
  { name: "Apple Pie", flavor: "Warm spiced apple, flaky crust", price: 5.25, category: "Pies", image: image("apple pie dessert", 13) },
  ...["Vanilla Bean", "Chocolate Fudge", "Red Velvet", "Lemon Raspberry"].map((flavor, i) => ({ name: `${flavor} Cupcake`, flavor: "Single cupcake", price: [3.5, 3.75, 3.75, 3.75][i], category: "Cupcakes", image: image(`${flavor} cupcake`, i + 14) })),
  ...["Vanilla Bean", "Chocolate", "Strawberry", "Salted Caramel"].map((flavor, i) => ({ name: `${flavor} Ice Cream`, flavor: "Two scoops", price: 4.5, category: "Ice cream", image: image(`${flavor} ice cream scoops`, i + 18) })),
  ...["Raspberry", "Pistachio", "Lemon", "Chocolate"].map((flavor, i) => ({ name: `${flavor} Macaron`, flavor: "Single macaron", price: 2.25, category: "Macarons", image: image(`${flavor} macaron`, i + 22) })),
  { name: "Butter Croissant", flavor: "Flaky, all-butter pastry", price: 3.75, category: "Bakery", image: image("butter croissant", 30) },
  { name: "Blueberry Muffin", flavor: "Soft muffin with juicy blueberries", price: 3.5, category: "Bakery", image: image("blueberry muffin", 31) },
  { name: "Chocolate Chip Muffin", flavor: "Chocolate chips in a tender bakery muffin", price: 3.75, category: "Bakery", image: image("chocolate chip muffin", 32) },
  ...["Glazed", "Chocolate Sprinkle", "Cinnamon Sugar", "Maple"].map((flavor, i) => ({ name: `${flavor} Doughnut`, flavor: "Freshly made", price: 3.25, category: "Doughnuts", image: image(`${flavor} doughnut`, i + 26) }))
];

export type { Dessert };
export default function DessertSelection({ onAdd, onContinue, onBack, orderItems, total }: { onAdd: (dessert: Dessert) => void; onContinue: () => void; onBack: () => void; orderItems: SummaryItem[]; total: number }) {
  return <div className="fixed inset-0 z-[70] overflow-y-auto bg-[#f2e8dc] pb-56"><header className="sticky top-0 z-10 border-b border-[#dfcdbb] bg-[#f2e8dc]/95 px-5 py-4 backdrop-blur"><div className="mx-auto flex max-w-[1200px] items-center justify-between gap-3"><div><p className="text-[10px] font-bold uppercase tracking-[.18em] text-[#8e5138]">Step 2 · Optional dessert add-on</p><h2 className="font-serif text-xl sm:text-2xl">Coffee is ready. Fancy a sweet?</h2><p className="mt-1 text-xs font-medium text-[#806f60]">Dessert is optional — continue with coffee only if you prefer.</p></div><div className="flex gap-2"><button onClick={onBack} className="inline-flex items-center gap-1 rounded-full border border-[#bd9f83] px-3 py-2 text-xs sm:px-4 sm:text-sm"><ArrowLeft size={14}/> Back to coffee</button><button onClick={onContinue} className="inline-flex items-center gap-1 rounded-full bg-[#442d20] px-3 py-2 text-xs text-white sm:px-4 sm:text-sm">Continue to order <ArrowRight size={14}/></button></div></div></header><main className="mx-auto max-w-[1200px] px-5 py-7"><p className="mb-5 text-sm text-[#715e50]">Dessert is optional. Add any treats you’d like, or continue to checkout with coffee only.</p><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{desserts.map(d=><article key={d.name} className="overflow-hidden rounded-2xl border border-[#e4d7c8] bg-[#f9f4ed]"><img src={d.image} alt={d.name} className="h-36 w-full object-cover"/><div className="p-4"><div className="flex justify-between gap-2"><h3 className="font-serif text-lg">{d.name}</h3><span className="text-sm font-semibold text-[#8e5138]">${d.price.toFixed(2)}</span></div><p className="mt-1 text-xs text-[#806f60]">{d.flavor}</p><button onClick={()=>onAdd(d)} className="mt-3 w-full rounded-full bg-[#442d20] py-2.5 text-xs font-semibold text-white">Add dessert to order <Plus size={13} className="ml-1 inline"/></button></div></article>)}</div></main><section className="fixed inset-x-0 bottom-0 z-20 border-t border-[#d8c4ae] bg-[#faf5ee]/[.98] shadow-[0_-10px_35px_rgba(67,48,34,.12)] backdrop-blur"><div className="mx-auto grid max-w-[1200px] gap-4 px-5 py-4 sm:grid-cols-[1fr_auto] sm:items-center"><div className="min-w-0"><div className="flex items-center justify-between"><h3 className="font-serif text-lg">Order summary</h3><span className="text-sm font-semibold text-[#543827]">${total.toFixed(2)}</span></div><div className="mt-2 flex gap-2 overflow-x-auto pb-1">{orderItems.map((item,index)=><div key={`${item.name}-${index}`} className="min-w-[190px] rounded-xl border border-[#e4d7c8] bg-white px-3 py-2"><div className="flex items-center justify-between gap-3"><span className="truncate text-xs font-semibold">{item.qty}× {item.name}</span><span className="shrink-0 text-xs">${(item.price*item.qty).toFixed(2)}</span></div><p className="mt-1 truncate text-[10px] text-[#806f60]">{item.detail}</p></div>)}</div></div><button onClick={onContinue} className="w-full rounded-full bg-[#442d20] px-6 py-3 text-sm font-semibold text-white sm:w-auto">Go to order cart <ArrowRight size={15} className="ml-2 inline"/></button></div></section></div>;
}
