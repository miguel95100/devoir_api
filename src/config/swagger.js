const swaggerJSDoc = require('swagger-jsdoc');

const swaggerDefinition = {
  openapi: '3.0.0',
  info: {
    title: 'Devoir API',
    version: '1.0.0',
    description: 'Documentation Swagger/OpenAPI pour l\'application Devoir Express + MongoDB + EJS.',
    contact: {
      name: 'Devoir API Team'
    }
  },
  servers: [
    {
      url: 'http://localhost:3000',
      description: 'Serveur local'
    }
  ],
  components: {
    securitySchemes: {
      cookieAuth: {
        type: 'apiKey',
        in: 'cookie',
        name: 'connect.sid'
      }
    },
    schemas: {
      AuthRegister: {
        type: 'object',
        required: ['email', 'username', 'password'],
        properties: {
          name: {
            type: 'string',
            example: 'Alice Dupont'
          },
          username: {
            type: 'string',
            example: 'alice'
          },
          email: {
            type: 'string',
            format: 'email',
            example: 'alice@example.com'
          },
          password: {
            type: 'string',
            format: 'password',
            example: 'P@ssw0rd!'
          }
        }
      },
      AuthLogin: {
        type: 'object',
        required: ['email', 'password'],
        properties: {
          email: {
            type: 'string',
            format: 'email',
            example: 'alice@example.com'
          },
          password: {
            type: 'string',
            format: 'password',
            example: 'P@ssw0rd!'
          }
        }
      },
      User: {
        type: 'object',
        properties: {
          name: {
            type: 'string',
            example: 'Alice Dupont'
          },
          username: {
            type: 'string',
            example: 'alice'
          },
          email: {
            type: 'string',
            format: 'email',
            example: 'alice@example.com'
          },
          role: {
            type: 'string',
            example: 'user'
          },
          isActive: {
            type: 'boolean',
            example: true
          },
          createdAt: {
            type: 'string',
            format: 'date-time'
          },
          updatedAt: {
            type: 'string',
            format: 'date-time'
          }
        }
      },
      UserCreate: {
        type: 'object',
        required: ['username', 'email', 'password'],
        properties: {
          username: {
            type: 'string',
            example: 'alice'
          },
          email: {
            type: 'string',
            format: 'email',
            example: 'alice@example.com'
          },
          password: {
            type: 'string',
            format: 'password',
            example: 'P@ssw0rd!'
          },
          name: {
            type: 'string',
            example: 'Alice Dupont'
          },
          role: {
            type: 'string',
            example: 'user'
          }
        }
      },
      UserUpdate: {
        type: 'object',
        properties: {
          username: {
            type: 'string',
            example: 'alice'
          },
          name: {
            type: 'string',
            example: 'Alice Dupont'
          },
          password: {
            type: 'string',
            format: 'password',
            example: 'N3wP@ssw0rd!'
          },
          role: {
            type: 'string',
            example: 'admin'
          }
        }
      },
      Catway: {
        type: 'object',
        required: ['catwayNumber', 'catwayType'],
        properties: {
          catwayNumber: {
            type: 'integer',
            example: 101
          },
          catwayType: {
            type: 'string',
            enum: ['long', 'short'],
            example: 'long'
          },
          catwayState: {
            type: 'string',
            example: 'available'
          },
          createdAt: {
            type: 'string',
            format: 'date-time'
          },
          updatedAt: {
            type: 'string',
            format: 'date-time'
          }
        }
      },
      CatwayUpdate: {
        type: 'object',
        properties: {
          catwayState: {
            type: 'string',
            example: 'occupied'
          }
        }
      },
      Reservation: {
        type: 'object',
        properties: {
          _id: {
            type: 'string',
            example: '649193b7f3e0a820f0c05c9a'
          },
          catwayNumber: {
            type: 'integer',
            example: 101
          },
          clientName: {
            type: 'string',
            example: 'Jean Dupont'
          },
          boatName: {
            type: 'string',
            example: 'Le Saigneur'
          },
          startDate: {
            type: 'string',
            format: 'date-time',
            example: '2026-07-01T09:00:00.000Z'
          },
          endDate: {
            type: 'string',
            format: 'date-time',
            example: '2026-07-04T18:00:00.000Z'
          },
          status: {
            type: 'string',
            example: 'pending'
          },
          createdAt: {
            type: 'string',
            format: 'date-time'
          },
          updatedAt: {
            type: 'string',
            format: 'date-time'
          }
        }
      },
      ReservationCreate: {
        type: 'object',
        required: ['clientName', 'boatName', 'startDate', 'endDate'],
        properties: {
          clientName: {
            type: 'string',
            example: 'Jean Dupont'
          },
          boatName: {
            type: 'string',
            example: 'Le Saigneur'
          },
          startDate: {
            type: 'string',
            format: 'date-time',
            example: '2026-07-01T09:00:00.000Z'
          },
          endDate: {
            type: 'string',
            format: 'date-time',
            example: '2026-07-04T18:00:00.000Z'
          }
        }
      }
    }
  }
};

const options = {
  definition: swaggerDefinition,
  apis: ['./src/routes/*.js']
};

const swaggerSpec = swaggerJSDoc(options);

module.exports = swaggerSpec;
