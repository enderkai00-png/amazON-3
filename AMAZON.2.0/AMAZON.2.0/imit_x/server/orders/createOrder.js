// Crear nueva orden
const createOrder = async (req, res, pool, fs, path) => {
  const { client_id, items, total, shipping_address, payment_method } = req.body;
  if (!client_id || !items || !total) {
    return res.status(400).json({ error: 'Missing required fields' });
  }
  try {
    const [result] = await pool.query(
      'INSERT INTO orders (client_id, total, status, shipping_address, payment_method, created_at) VALUES (?, ?, ?, ?, ?, NOW())',
      [client_id, total, 'pending', shipping_address || '', payment_method || 'card']
    );
    const orderId = result.insertId;
    if (Array.isArray(items) && items.length > 0) {
      const itemsQuery = 'INSERT INTO order_items (order_id, product_id, title, price, quantity, image) VALUES (?, ?, ?, ?, ?, ?)';
      for (const item of items) {
        await pool.query(itemsQuery, [
          orderId,
          item.product_id,
          item.title,
          item.price,
          item.quantity,
          item.image || null
        ]);
      }
    }
    return res.json({ success: true, order_id: orderId, message: 'Orden creada exitosamente' });
  } catch (dbErr) {
    console.warn('DB insert for order failed, using file fallback:', dbErr.message || dbErr);
    try {
      const filePath = path.join(__dirname, '../orders.json');
      let arr = [];
      if (fs.existsSync(filePath)) {
        const raw = fs.readFileSync(filePath, 'utf8') || '[]';
        try { arr = JSON.parse(raw); } catch (e) { arr = []; }
      }
      const orderId = `ORD-${Date.now()}`;
      const record = {
        id: orderId,
        client_id,
        items,
        total,
        status: 'pending',
        shipping_address: shipping_address || '',
        payment_method: payment_method || 'card',
        created_at: new Date().toISOString()
      };
      arr.push(record);
      fs.writeFileSync(filePath, JSON.stringify(arr, null, 2));
      return res.json({ success: true, order_id: orderId, message: 'Orden creada exitosamente', source: 'file' });
    } catch (fileErr) {
      console.error('File fallback for order failed:', fileErr.message || fileErr);
      return res.status(500).json({ error: 'Error al crear la orden' });
    }
  }
};
module.exports = createOrder;
