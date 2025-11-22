// Obtener detalle de una orden específica
const getOrderDetail = async (req, res, pool) => {
  const { orderId } = req.params;
  try {
    const [orders] = await pool.query(
      'SELECT id, client_id, total, status, shipping_address, payment_method, created_at FROM orders WHERE id = ? LIMIT 1',
      [orderId]
    );
    if (orders.length === 0) {
      return res.status(404).json({ error: 'Order not found' });
    }
    const order = orders[0];
    const [items] = await pool.query(
      'SELECT product_id, title, price, quantity, image FROM order_items WHERE order_id = ?',
      [orderId]
    );
    order.items = items;
    return res.json(order);
  } catch (dbErr) {
    console.warn('DB read for order detail failed:', dbErr.message || dbErr);
    return res.status(500).json({ error: 'Error al obtener la orden' });
  }
};
module.exports = getOrderDetail;
