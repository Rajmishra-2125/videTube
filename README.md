# videTube

A YouTube-inspired backend application that enables users to upload, manage, and interact with video content through secure and scalable APIs.

## Description

videTube is a Node.js-based backend project built with Express.js and MongoDB. It provides a comprehensive set of RESTful APIs for video management, user authentication, and content interaction, inspired by YouTube's core functionality.

## Features

- 🎥 **Video Management** - Upload, delete, and manage video content
- 👤 **User Authentication** - Secure user authentication with JWT tokens
- 🔐 **Password Security** - Bcrypt-based password hashing
- 📁 **Cloud Storage** - Cloudinary integration for video hosting
- 📊 **Video Analytics** - Pagination support for video listings
- 🛡️ **Middleware Security** - CORS and cookie parsing support
- 🗄️ **Database** - MongoDB integration with Mongoose ODM

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js (^5.2.1)
- **Database**: MongoDB with Mongoose (^9.1.2)
- **Authentication**: JWT (jsonwebtoken ^9.0.3)
- **Password Hashing**: Bcrypt (^6.0.0)
- **Cloud Storage**: Cloudinary (^2.8.0)
- **File Upload**: Multer (^2.0.2)
- **Environment**: dotenv (^17.2.3)
- **API Documentation**: cors (^2.8.5)
- **Utilities**: cookie-parser (^1.4.7)

## Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud instance)
- Cloudinary account for media storage

### Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/imrajmishra/videTube.git
   cd videTube
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.sample .env
   ```
   Fill in your environment variables:
   - `MONGODB_URI` - MongoDB connection string
   - `CLOUDINARY_CLOUD_NAME` - Cloudinary cloud name
   - `CLOUDINARY_API_KEY` - Cloudinary API key
   - `CLOUDINARY_API_SECRET` - Cloudinary API secret
   - `JWT_SECRET` - Secret key for JWT tokens
   - `PORT` - Server port (default: 3000)

4. **Start the application**
   ```bash
   npm start
   ```
   For development with auto-reload:
   ```bash
   npm run dev
   ```

## Project Structure

```
src/
├── app.js              # Express app configuration
├── index.js            # Server entry point
├── constants.js        # Application constants
├── controllers/        # Route controllers
├── models/            # MongoDB schemas
├── routes/            # API routes
├── middlewares/       # Custom middlewares
├── utils/             # Utility functions
└── db/                # Database configuration
```

## Available Scripts

- `npm start` - Start the production server
- `npm run dev` - Start development server with nodemon
- `npm test` - Run tests (not configured yet)

## API Endpoints

The API provides endpoints for:
- User authentication and profile management
- Video CRUD operations
- Video interactions (likes, comments, etc.)
- Channel management
- Video streaming and playback

*See API documentation for detailed endpoint specifications.*

## Development

### Code Formatting
The project uses Prettier for code formatting:
- Configuration: `.prettierrc`
- Ignore patterns: `.prettierignore`

### Development Dependencies
- **nodemon** (^3.1.11) - Auto-restart development server
- **prettier** (^3.7.4) - Code formatter

## Database Models

The project uses Mongoose with MongoDB for data persistence. Models include:
- User (authentication and profile)
- Video (video metadata and content)
- Comments and interactions
- Channels and subscriptions

## Security

- **Password Hashing**: Bcrypt for secure password storage
- **JWT Authentication**: Token-based authentication for APIs
- **CORS**: Cross-Origin Resource Sharing configured
- **Cookie Parsing**: Secure cookie handling
- **Environment Variables**: Sensitive data stored in `.env` files

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the ISC License - see the LICENSE file for details.

## Author

**Raj Mishra** - [GitHub Profile](https://github.com/imrajmishra)

## Acknowledgments

- Inspired by YouTube's architecture and functionality
- Built with Express.js community best practices
- MongoDB and Mongoose for robust data management

---

For more information or issues, please visit the [GitHub repository](https://github.com/imrajmishra/videTube).
