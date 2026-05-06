import { type Order, type OrderStatus } from "@/lib/data";

const statusStyles: Record<OrderStatus, string> = {
  received: "bg-secondary text-foreground",
  preparing: "bg-warning/20 text-warning-foreground",
  ready: "bg-primary/15 text-primary",
  "picked-up": "bg-success/15 text-success",
  completed: "bg-success/15 text-success",
  cancelled: "bg-destructive/15 text-destructive",
};

export function RecentOrdersTable({ orders }: { orders: Order[] }) {
  return (
    <div className="overflow-hidden rounded-3xl bg-card shadow-card">
      <div className="flex items-center justify-between p-6 pb-4">
        <h3 className="font-display text-xl font-semibold">Recent orders</h3>
        <button className="text-sm font-medium text-primary hover:underline">View all</button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-y border-border bg-muted/40 text-left text-xs uppercase tracking-wider text-muted-foreground">
              <th className="px-6 py-3 font-medium">Order</th>
              <th className="px-6 py-3 font-medium">Items</th>
              <th className="px-6 py-3 font-medium">Pickup</th>
              <th className="px-6 py-3 font-medium">Status</th>
              <th className="px-6 py-3 font-medium text-right">Total</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((o) => {
              const items = o.items
                .map((i) => `${i.qty}× ${i.name}`)
                .join(", ");
              return (
                <tr key={o.id} className="border-b border-border last:border-0 hover:bg-muted/30">
                  <td className="px-6 py-4 font-mono text-xs font-semibold">{o.id}</td>
                  <td className="px-6 py-4 max-w-xs truncate text-muted-foreground">{items}</td>
                  <td className="px-6 py-4 text-muted-foreground">
                    {new Date(o.pickupAt).toLocaleString(undefined, {
                      month: "short",
                      day: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium capitalize ${statusStyles[o.status]}`}
                    >
                      {o.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right font-semibold tabular-nums">${o.total}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
