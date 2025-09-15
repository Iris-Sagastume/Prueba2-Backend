const Poliza = require('../models/Poliza');

// POST: crear
exports.create = async (req, res) => {
  try {
    const poliza = await Poliza.create(req.body);
    res.status(201).json(poliza);
  } catch (err) {
    // mensaje amigable para duplicados de numeroPoliza
    if (err.code === 11000) {
      return res.status(400).json({ error: 'numeroPoliza ya existe' });
    }
    res.status(400).json({ error: err.message });
  }
};

// GET: todas
exports.findAll = async (_req, res) => {
  try {
    const list = await Poliza.find().lean();
    res.json(list);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET: por ID
exports.findOne = async (req, res) => {
  try {
    const item = await Poliza.findById(req.params.id).lean();
    if (!item) return res.status(404).json({ error: 'No encontrada' });
    res.json(item);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// PUT: por ID
exports.updateById = async (req, res) => {
  try {
    const updated = await Poliza.findByIdAndUpdate(
      req.params.id, req.body, { new: true, runValidators: true }
    ).lean();
    if (!updated) return res.status(404).json({ error: 'No encontrada' });
    res.json(updated);
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ error: 'numeroPoliza ya existe' });
    }
    res.status(400).json({ error: err.message });
  }
};

// DELETE: por ID
exports.deleteById = async (req, res) => {
  try {
    const deleted = await Poliza.findByIdAndDelete(req.params.id).lean();
    if (!deleted) return res.status(404).json({ error: 'No encontrada' });
    res.json({ ok: true, id: deleted._id });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// POST masivo (acepta un array o { data: [...] })
exports.createMany = async (req, res) => {
  try {
    const data = Array.isArray(req.body) ? req.body : req.body?.data;
    if (!Array.isArray(data) || data.length === 0) {
      return res.status(400).json({ error: 'Envía un array de pólizas' });
    }
    // insertMany lanza error 11000 si repites numeroPoliza (unique)
    const inserted = await Poliza.insertMany(data, { ordered: false });
    res.status(201).json({ ok: true, insertedCount: inserted.length, inserted });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ error: 'Algún numeroPoliza ya existe (índice único).' });
    }
    res.status(400).json({ error: err.message });
  }
};
// DELETE masivo (?ids=ID1,ID2 o body { ids: [...] })
exports.deleteMany = async (req, res) => {
  try {
    const ids = req.body?.ids || (req.query?.ids ? req.query.ids.split(',') : []);
    if (!ids.length) return res.status(400).json({ error: 'Proporciona ids' });
    const r = await Poliza.deleteMany({ _id: { $in: ids } });
    res.json({ ok: true, deletedCount: r.deletedCount });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

