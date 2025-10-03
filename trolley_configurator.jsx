import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function App() {
  const [cart, setCart] = useState({
    body: { name: "Корпус", price: 5000, color: "RAL5005" },
    drawers100: 0,
    drawers200: 0,
    handle: false,
    panel: false,
  });
  const [orders, setOrders] = useState([]);

  const drawer100Price = 800;
  const drawer200Price = 1500;
  const handlePrice = 400;
  const panelPrice = 1000;

  const totalHeight = cart.drawers100 * 100 + cart.drawers200 * 200;
  const validHeight = totalHeight === 800;

  const totalPrice =
    cart.body.price +
    cart.drawers100 * drawer100Price +
    cart.drawers200 * drawer200Price +
    (cart.handle ? handlePrice : 0) +
    (cart.panel ? panelPrice : 0);

  function placeOrder() {
    if (!validHeight) {
      alert("Суммарная высота ящиков должна быть 800!");
      return;
    }
    const orderNum = `${new Date().toISOString().slice(0, 10)}-${
      orders.length + 1
    }`;
    const newOrder = { id: orderNum, config: cart, total: totalPrice, status: "В работе", ready: "Через 7 дней" };
    setOrders([...orders, newOrder]);
    alert(`Заказ ${orderNum} оформлен!`);
  }

  return (
    <div className="p-6 grid gap-6">
      <h1 className="text-2xl font-bold">Конфигуратор тележек</h1>

      <Card>
        <CardContent className="grid gap-2 p-4">
          <h2 className="font-semibold">Выбор компонентов</h2>
          <label>Корпус цвет:
            <select value={cart.body.color} onChange={e => setCart({...cart, body: {...cart.body, color: e.target.value}})}>
              <option>RAL5005</option>
              <option>RAL9004</option>
            </select>
          </label>

          <label>Ящики 100 мм: 
            <input type="number" value={cart.drawers100} min="0" max="8"
              onChange={e => setCart({...cart, drawers100: Number(e.target.value)})} />
          </label>

          <label>Ящики 200 мм: 
            <input type="number" value={cart.drawers200} min="0" max="4"
              onChange={e => setCart({...cart, drawers200: Number(e.target.value)})} />
          </label>

          <label>
            <input type="checkbox" checked={cart.handle} onChange={e => setCart({...cart, handle: e.target.checked})} />
            Ручка (+{handlePrice}₽)
          </label>

          <label>
            <input type="checkbox" checked={cart.panel} onChange={e => setCart({...cart, panel: e.target.checked})} />
            Панель (+{panelPrice}₽)
          </label>

          <div className="text-red-500">{validHeight ? "" : "⚠ Высота ящиков должна быть 800"}</div>

          <h3 className="font-semibold">Итог: {totalPrice} ₽</h3>
          <Button onClick={placeOrder}>Оформить заказ</Button>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-4">
          <h2 className="font-semibold">Заказы</h2>
          {orders.map(o => (
            <div key={o.id} className="border p-2 my-2 rounded">
              <b>Заказ {o.id}</b> – {o.total} ₽ – {o.status} (готовность: {o.ready})
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
