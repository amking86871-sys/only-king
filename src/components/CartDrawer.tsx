import React, { useState } from 'react';
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useStore, type OrderRecord } from '../context/StoreContext';

const PAKISTAN_CITIES = [
  'Karachi',
  'Lahore',
  'Islamabad',
  'Rawalpindi',
  'Faisalabad',
  'Multan',
  'Peshawar',
  'Quetta',
  'Sialkot',
  'Gujranwala',
  'Hyderabad',
];

export function CartDrawer() {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    cartSubtotal,
    placeOrder,
    navigate,
  } = useStore();

  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('Lahore');
  const [address, setAddress] = useState('');
  const [error, setError] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

  if (!isCartOpen) return null;

  const deliveryFee = cartSubtotal >= 3000 || cartSubtotal === 0 ? 0 : 125;
  const total = cartSubtotal + deliveryFee;

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !phone.trim() || !address.trim()) {
      setError('Please enter recipient name, phone number, and complete delivery address.');
      return;
    }
    setError('');
    const order = placeOrder({ customerName, phone, city, address });
    setConfirmedOrder(order);
  };

  const closeDrawer = () => {
    setIsCartOpen(false);
    setConfirmedOrder(null);
  };

  return (
    <div className="fixed inset-0 z-[1000] flex justify-end">
      <div className="fixed inset-0 bg-black/40 backdrop-blur-[1px]" onClick={closeDrawer} />

      <aside className="relative z-10 flex h-full w-full max-w-[440px] flex-col bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#EAECF0] px-5 py-4">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-[#02704D]" />
            <h2 className="text-[17px] font-extrabold text-[#070A56]">
              {confirmedOrder ? 'Order Confirmed' : 'Your Markaz Cart'}
            </h2>
          </div>
          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Close cart"
            className="rounded-full p-1.5 text-[#667085] hover:bg-[#F3F4F5] hover:text-[#101828]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {confirmedOrder ? (
            <div className="py-4">
              <div className="flex flex-col items-center text-center">
                <CheckCircle2 className="w-12 h-12 text-[#02BC87]" />
                <h3 className="mt-3 text-[20px] font-extrabold text-[#070A56]">
                  Order #{confirmedOrder.id} Confirmed
                </h3>
                <p className="mt-1 text-[13.5px] text-[#475467]">
                  Preparing shipment via Cash on Delivery to <b>{confirmedOrder.city}</b>.
                </p>
              </div>

              <div className="mt-5 rounded-xl border border-[#EAECF0] bg-[#F8FAFB] p-4 text-[13px] text-[#475467] space-y-2 transition-all duration-200 hover:border-[#02BC87] hover:shadow-sm">
                <div className="flex justify-between">
                  <span>Recipient</span>
                  <b className="text-[#070A56]">{confirmedOrder.customerName}</b>
                </div>
                <div className="flex justify-between">
                  <span>Phone</span>
                  <b className="text-[#070A56]">{confirmedOrder.phone}</b>
                </div>
                <div className="flex justify-between">
                  <span>Address</span>
                  <b className="text-[#070A56] text-right max-w-[220px]">{confirmedOrder.address}</b>
                </div>
                <div className="border-t border-[#EAECF0] pt-2 flex justify-between text-[15px]">
                  <span className="font-bold text-[#070A56]">Cash to Pay on Delivery</span>
                  <b className="text-[#02704D] tabular-nums">PKR {confirmedOrder.total.toLocaleString()}</b>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  closeDrawer();
                  navigate('/shop');
                }}
                className="mt-5 w-full rounded-full bg-[#070A56] py-3 text-[14px] font-bold text-white"
              >
                Continue Shopping
              </button>
            </div>
          ) : cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <ShoppingBag className="w-12 h-12 text-[#D0D5DD]" />
              <p className="mt-3 text-[16px] font-bold text-[#070A56]">Your cart is empty</p>
              <p className="mt-1 text-[13px] text-[#667085]">
                Explore millions of products with Cash on Delivery across Pakistan.
              </p>
              <button
                type="button"
                onClick={() => {
                  closeDrawer();
                  navigate('/shop');
                }}
                className="mt-5 rounded-full bg-[#02BC87] px-6 py-2.5 text-[13.5px] font-extrabold text-[#070A56]"
              >
                Browse Products
              </button>
            </div>
          ) : (
            <>
              <div className="space-y-3">
                {cart.map((item) => {
                  const unitPrice = item.product.price + (item.resellerMargin || 0);
                  return (
                    <div
                      key={item.product.id}
                      className="group flex gap-3 rounded-xl border border-[#EAECF0] p-3 transition-all duration-200 hover:border-[#02BC87] hover:shadow-sm"
                    >
                      <div className="h-18 w-18 shrink-0 overflow-hidden rounded-lg bg-[#F5F7FA]">
                        <img
                          src={item.product.img}
                          alt={item.product.title}
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="line-clamp-2 text-[13px] font-semibold text-[#101828]">
                          {item.product.title}
                        </p>
                        <p className="mt-1 text-[14px] font-extrabold text-[#070A56] tabular-nums">
                          PKR {unitPrice.toLocaleString()}
                        </p>
                        <div className="mt-2 flex items-center justify-between">
                          <div className="inline-flex items-center rounded-md border border-[#D0D5DD]">
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                              className="p-1 text-[#475467] hover:text-[#070A56]"
                              aria-label="Decrease quantity"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="px-2.5 text-[12.5px] font-bold tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                              className="p-1 text-[#475467] hover:text-[#070A56]"
                              aria-label="Increase quantity"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeFromCart(item.product.id)}
                            aria-label="Remove item"
                            className="text-[#98A2B3] hover:text-[#BE123C]"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* COD Delivery Form */}
              <form id="cod-checkout-form" onSubmit={handleCheckout} className="mt-6 space-y-3 border-t border-[#EAECF0] pt-5">
                <h3 className="text-[14.5px] font-extrabold text-[#070A56]">
                  Cash on Delivery Details
                </h3>
                {error && (
                  <p className="rounded-lg bg-[#FFF1F2] px-3 py-2 text-[12.5px] font-medium text-[#BE123C]">
                    {error}
                  </p>
                )}
                <input
                  type="text"
                  placeholder="Full Name (e.g. Ayesha Khan)"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full rounded-lg border border-[#D0D5DD] px-3 py-2.5 text-[13.5px] outline-none focus:border-[#02BC87]"
                />
                <div className="grid grid-cols-2 gap-2.5">
                  <input
                    type="tel"
                    placeholder="Phone (03XX-XXXXXXX)"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full rounded-lg border border-[#D0D5DD] px-3 py-2.5 text-[13.5px] outline-none focus:border-[#02BC87]"
                  />
                  <select
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    aria-label="Select city"
                    className="w-full rounded-lg border border-[#D0D5DD] bg-white px-3 py-2.5 text-[13.5px] outline-none focus:border-[#02BC87]"
                  >
                    {PAKISTAN_CITIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <textarea
                  rows={2}
                  placeholder="House / Street / Sector / Area"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full rounded-lg border border-[#D0D5DD] px-3 py-2 text-[13.5px] outline-none focus:border-[#02BC87]"
                />
              </form>
            </>
          )}
        </div>

        {!confirmedOrder && cart.length > 0 && (
          <div className="border-t border-[#EAECF0] bg-[#F8FAFB] px-5 py-4">
            <div className="space-y-1.5 text-[13px]">
              <div className="flex justify-between text-[#475467]">
                <span>Subtotal</span>
                <span className="font-semibold tabular-nums">PKR {cartSubtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-[#475467]">
                <span>Delivery (Free above PKR 3,000)</span>
                <span className="font-semibold tabular-nums">
                  {deliveryFee === 0 ? 'FREE' : `PKR ${deliveryFee}`}
                </span>
              </div>
              <div className="flex justify-between pt-1.5 border-t border-[#EAECF0] text-[15.5px] font-extrabold text-[#070A56]">
                <span>Total (Cash on Delivery)</span>
                <span className="tabular-nums">PKR {total.toLocaleString()}</span>
              </div>
            </div>

            <button
              type="submit"
              form="cod-checkout-form"
              className="mt-3.5 w-full rounded-full bg-[#02BC87] py-3 text-[14.5px] font-extrabold text-[#070A56] hover:bg-[#02a779] transition-colors"
            >
              Place Order — Pay on Delivery
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
