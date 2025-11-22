// Obtener órdenes de un cliente
const getOrdersByClient = async (req, res, pool, fs, path) => {
  const { clientId } = req.params;
  try {
    const [orders] = await pool.query(
      'SELECT id, client_id, total, status, shipping_address, payment_method, created_at FROM orders WHERE client_id = ? ORDER BY created_at DESC',
      [clientId]
    );
    for (const order of orders) {
      const [items] = await pool.query(
        'SELECT product_id, title, price, quantity, image FROM order_items WHERE order_id = ?',
        [order.id]
      );
      order.items = items;
    }
    return res.json(orders);
  } catch (dbErr) {
    console.warn('DB read for orders failed, using file fallback:', dbErr.message || dbErr);
    try {
      const filePath = path.join(__dirname, '../orders.json');
      if (fs.existsSync(filePath)) {
        const raw = fs.readFileSync(filePath, 'utf8') || '[]';
        const arr = JSON.parse(raw);
        const filtered = arr.filter(o => String(o.client_id) === String(clientId));
        return res.json(filtered);
      }
      return res.json([]);
    } catch (fileErr) {
      console.error('Error reading orders file:', fileErr.message || fileErr);
      return res.json([]);
    }
  }
};
module.exports = getOrdersByClient;
