# Adaptive Learning Management System

An intelligent study companion that personalizes the learning experience for individual students through document processing, automated assessment generation, performance analytics, and personalized study recommendations.

## Features

- **Document Processing**: Upload and process educational content (PDF/text files)
- **Automated Assessments**: Generate multiple-choice, true/false, short answer, and essay questions
- **Performance Analytics**: Track learning progress with detailed analytics and visualizations
- **Personalized Recommendations**: AI-driven study suggestions based on learning patterns
- **Interactive Dashboard**: Real-time insights into learning performance and trends

## Tech Stack

### Backend
- Node.js with Express.js
- File processing with pdf-parse and multer
- RESTful API architecture

### Frontend
- React with Material-UI
- Chart.js for data visualization
- Axios for API communication

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the backend server:
   ```bash
   npm run dev
   ```

   The backend will run on `http://localhost:5000`

### Frontend Setup

1. Open a new terminal and navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the React development server:
   ```bash
   npm start
   ```

   The frontend will run on `http://localhost:3000`

## Usage

1. **Upload Documents**: Go to the Upload page to add educational content (PDF/TXT files)
2. **Take Assessments**: Generate and complete assessments based on uploaded content
3. **View Analytics**: Check your learning progress on the Dashboard
4. **Get Recommendations**: Receive personalized study suggestions

## API Endpoints

### Documents
- `POST /api/documents/upload` - Upload a document
- `GET /api/documents` - Get all documents
- `GET /api/documents/:id` - Get specific document

### Assessments
- `POST /api/assessments/generate/:documentId` - Generate assessment
- `GET /api/assessments` - Get all assessments
- `GET /api/assessments/:id` - Get specific assessment
- `POST /api/assessments/:id/submit` - Submit assessment answers

### Analytics
- `GET /api/analytics/student/:studentId` - Get student analytics
- `GET /api/analytics/system` - Get system-wide analytics
- `GET /api/analytics/assessments/:assessmentId` - Get assessment analytics

### Recommendations
- `GET /api/recommendations/student/:studentId` - Get personalized recommendations

## Project Structure

```
adaptive-learning-system/
├── backend/
│   ├── routes/
│   │   ├── documents.js
│   │   ├── assessments.js
│   │   ├── analytics.js
│   │   └── recommendations.js
│   ├── utils/
│   │   ├── pdfProcessor.js
│   │   ├── assessmentGenerator.js
│   │   ├── analyticsCalculator.js
│   │   └── recommendationEngine.js
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── DocumentUpload.js
│   │   │   ├── Assessment.js
│   │   │   ├── Dashboard.js
│   │   │   └── Recommendations.js
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
└── README.md
```

## Future Enhancements

- User authentication and multi-user support
- Advanced AI-powered question generation
- Machine learning-based recommendation algorithms
- Mobile app development
- Integration with learning management systems (LMS)
- Real-time collaborative learning features

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.
