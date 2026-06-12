const mongoose = require('mongoose');

const CatwaySchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    description: String,
    location: {
      address: String,
      coords: { type: { type: String, default: 'Point' }, coordinates: [Number] }
    },
    capacity: { type: Number, default: 1 },
    price: { type: Number, default: 0 },
    images: [String],
    owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    status: { type: String, enum: ['active', 'inactive', 'archived'], default: 'active' }
  },
  { timestamps: true }
);

CatwaySchema.index({ 'location.coords': '2dsphere' });

module.exports = mongoose.model('Catway', CatwaySchema);
