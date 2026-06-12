const mongoose = require('mongoose');

/**
 * Schéma Mongoose pour les réservations de catways.
 * Il contient les informations nécessaires pour réserver un catway,
 * ainsi que les règles de validation métier sur les dates.
 */
const ReservationSchema = new mongoose.Schema(
  {
    // Identifiant du catway réservé
    catwayNumber: {
      type: Number,
      required: [true, 'Le numéro du catway est requis'],
      validate: {
        validator: Number.isInteger,
        message: 'Le numéro du catway doit être un entier'
      }
    },

    // Nom du client réalisant la réservation
    clientName: {
      type: String,
      required: [true, 'Le nom du client est requis'],
      trim: true,
      minlength: [2, 'Le nom du client doit contenir au moins 2 caractères']
    },

    // Nom du bateau utilisé pour la réservation
    boatName: {
      type: String,
      required: [true, 'Le nom du bateau est requis'],
      trim: true,
      minlength: [2, 'Le nom du bateau doit contenir au moins 2 caractères']
    },

    // Date de début de la réservation
    startDate: {
      type: Date,
      required: [true, 'La date de début est requise']
    },

    // Date de fin de la réservation
    endDate: {
      type: Date,
      required: [true, 'La date de fin est requise']
    }
  },
  {
    timestamps: true
  }
);

/**
 * Validation métier : endDate doit être strictement après startDate.
 * Ce hook tourne avant la validation Mongoose finale.
 */
ReservationSchema.pre('validate', function (next) {
  if (this.startDate && this.endDate) {
    if (!(this.startDate instanceof Date) || isNaN(this.startDate.valueOf())) {
      this.invalidate('startDate', 'Date de début invalide');
    }
    if (!(this.endDate instanceof Date) || isNaN(this.endDate.valueOf())) {
      this.invalidate('endDate', 'Date de fin invalide');
    }

    if (this.startDate && this.endDate && this.endDate <= this.startDate) {
      this.invalidate('endDate', 'La date de fin doit être après la date de début');
    }
  }
  next();
});

module.exports = mongoose.model('Reservation', ReservationSchema);
