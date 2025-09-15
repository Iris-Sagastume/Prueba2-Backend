const { Schema, model } = require('mongoose');

const polizaSchema = new Schema(
  {
    numeroPoliza: { type: String, required: true, trim: true, unique: true },
    tipoSeguro:   { type: String, required: true, enum: ['Auto', 'Vida', 'Hogar', 'Salud'] },
    titular:      { type: String, required: true, trim: true },
    monto:        { type: Number, required: true, min: 0 }
  },
  { timestamps: true }
);

// ⚠️ El índice ya se crea con "unique: true", así que no hace falta duplicarlo
// polizaSchema.index({ numeroPoliza: 1 }, { unique: true });

module.exports = model('Poliza', polizaSchema);
