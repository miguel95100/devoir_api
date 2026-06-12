const mongoose = require('mongoose');

/**
 * Schéma Mongoose pour les Catways.
 * Ce modèle contient les propriétés nécessaires à la gestion
 * des catways dans l'application.
 */
const CatwaySchema = new mongoose.Schema(
  {
    // Identifiant numérique unique pour chaque catway
    catwayNumber: {
      type: Number,
      required: [true, 'Le numéro du catway est requis'],
      unique: true,
      validate: {
        validator: Number.isInteger,
        message: 'Le numéro du catway doit être un entier valide'
      }
    },

    // Type de catway : long ou short
    catwayType: {
      type: String,
      required: [true, 'Le type du catway est requis'],
      enum: {
        values: ['long', 'short'],
        message: 'Le type du catway doit être "long" ou "short"'
      }
    },

    // État libre pour le statut métier
    catwayState: {
      type: String,
      required: [true, 'L\'état du catway est requis'],
      trim: true,
      default: 'unknown'
    }
  },
  {
    timestamps: true
  }
);

// Index unique sur catwayNumber pour garantir l'unicité au niveau de la base.
CatwaySchema.index({ catwayNumber: 1 }, { unique: true });

module.exports = mongoose.model('Catway', CatwaySchema);
