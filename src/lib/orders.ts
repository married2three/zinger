export interface StoredOrder {
  orderNumber: number;
  placedAt: number; // ms epoch
  total: number;
  paymentMethod: "card" | "transfer";
  name: string;
  phone: string;
  address: string;
  items: { name: string; quantity: number; price: number; image: string }[];
}

const KEY = "zinger_orders";

export const saveOrder = (order: StoredOrder) => {
  try {
    const list = getOrders();
    list.unshift(order);
    localStorage.setItem(KEY, JSON.stringify(list.slice(0, 20)));
  } catch {
    /* ignore */
  }
};

export const getOrders = (): StoredOrder[] => {
  try {
    return JSON.parse(localStorage.getItem(KEY) || "[]");
  } catch {
    return [];
  }
};

export const getOrder = (orderNumber: number): StoredOrder | undefined =>
  getOrders().find((o) => o.orderNumber === orderNumber);

export type OrderStage = "confirmed" | "preparing" | "out_for_delivery" | "delivered";

export const STAGE_TIMELINE: { stage: OrderStage; label: string; minutes: number; desc: string }[] = [
  { stage: "confirmed", label: "Order Confirmed", minutes: 0, desc: "We've received your order." },
  { stage: "preparing", label: "Preparing Your Food", minutes: 2, desc: "Our kitchen is on it." },
  { stage: "out_for_delivery", label: "Out for Delivery", minutes: 15, desc: "Your rider is on the way." },
  { stage: "delivered", label: "Delivered", minutes: 30, desc: "Enjoy your meal!" },
];

export const getCurrentStageIndex = (placedAt: number, now = Date.now()): number => {
  const minsElapsed = (now - placedAt) / 60000;
  let idx = 0;
  STAGE_TIMELINE.forEach((s, i) => {
    if (minsElapsed >= s.minutes) idx = i;
  });
  return idx;
};
