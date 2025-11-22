// Actualizar estado de orden
const updateOrderStatus = async (req, res, pool) => {
  const { orderId } = req.params;
  const { status } = req.body;
  if (!status) {
    return res.status(400).json({ error: 'Status is required' });
  }
  const validStatuses = ['pending', 'processing', 'shipped', 'delivered', 'cancelled'];
  if (!validStatuses.includes(status)) {
    return res.status(400).json({ error: 'Invalid status' });
  }
  try {
    await pool.query(
      'UPDATE orders SET status = ? WHERE id = ?',
      [status, orderId]
    );
    return res.json({ success: true, message: 'Estado actualizado' });
  } catch (err) {
    console.error('Error updating order status:', err.message || err);
    return res.status(500).json({ error: 'Error al actualizar el estado' });
  }
};
module.exports = updateOrderStatus;
