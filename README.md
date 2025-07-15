# telemedicine
# Telemedicine Platform with AI Diagnosis

This is a Telemedicine Platform designed to facilitate remote healthcare services with AI-driven preliminary diagnosis, doctor-patient video consultations, and electronic medical record (EMR) management.

---

## Getting Started

### Prerequisites

Before you begin, ensure you have the following installed:

[Node.js](https://nodejs.org/)  
Node.js includes npm (Node Package Manager), so you can verify npm installation by running the following command in your terminal:



## 📡 API Reference
#### Register User
```http
POST /api/register
```
| Parameter  | Type     | Description                        |
| :--------- | :------- | :--------------------------------- |
| `name`     | `string` | **Required**. Full name of user    |
| `email`    | `string` | **Required**. User email address   |
| `password` | `string` | **Required**. User password        |
| `role`     | `string` | **Required**. Role: patient/doctor |


#### Login User
```http
POST /api/login
```
| Parameter  | Type     | Description                      |
| :--------- | :------- | :------------------------------- |
| `email`    | `string` | **Required**. User email address |
| `password` | `string` | **Required**. User password      |

#### Get All Doctors
```http
GET /api/doctors
```
| Parameter | Type | Description            |
| :-------- | :--- | :--------------------- |
| `none`    | -    | No parameters required |


#### Get Doctor by ID
```http
GET /api/doctors/${id}
```
| Parameter | Type     | Description             |
| :-------- | :------- | :---------------------- |
| `id`      | `string` | **Required**. Doctor ID |


#### Schedule Appointment
```http
POST /api/appointments
```
| Parameter   | Type     | Description                         |
| :---------- | :------- | :---------------------------------- |
| `patientId` | `string` | **Required**. Patient ID            |
| `doctorId`  | `string` | **Required**. Doctor ID             |
| `timeSlot`  | `string` | **Required**. Appointment time slot |


#### Get All Appointments
```http
GET /api/appointments
```
| Parameter | Type | Description            |
| :-------- | :--- | :--------------------- |
| `none`    | -    | No parameters required |


#### Analyze Symptoms
```http
POST /api/symptoms/analyze
```
| Parameter   | Type     | Description                    |
| :---------- | :------- | :----------------------------- |
| `patientId` | `string` | **Required**. Patient ID       |
| `symptoms`  | `array`  | **Required**. List of symptoms |


#### Get EMR by Patient ID
```http
GET /api/emr/${patientId}
```
| Parameter   | Type     | Description              |
| :---------- | :------- | :----------------------- |
| `patientId` | `string` | **Required**. Patient ID |





## 🚢 Deployment

To deploy this project run

### Navigate to the Project Directory
```bash
cd telemedicine-platform
```
### Install Server Dependencies
Navigate to the server folder:

```bash
cd server
```
Install dependencies:

```bash
npm install
```
### Create Environment Variables for Server
Create a .env file in the server directory and add:

```bash
PORT=5000
MONGO_URI=mongodb+srv://<USERNAME>:<PASSWORD>@cluster.mongodb.net/telemedicine
JWT_SECRET=your_jwt_secret
```
Replace <USERNAME> and <PASSWORD> with your MongoDB credentials.

### Run Server in Development
```bash
npm run dev
```
This will start your server with nodemon for auto-reloading.

### Install Frontend Dependencies
Open a new terminal, navigate to the client folder:

```bash
cd ../client
```
Install dependencies:

```bash
npm install
```
### Run Frontend in Development
```bash
npm start
```
This will start the React app on http://localhost:3000.

### Build Frontend for Production
To create a production build:

```bash
npm run build
```
This will generate optimized static files in the client/build directory.

### Deploy Backend and Frontend
You can deploy your backend (Node.js server) and frontend (React build) on platforms like:

Render

Heroku

Vercel (frontend only)

Example Deployment on Render
a. Push your code to GitHub
Ensure your code is committed and pushed.

b. Go to [render](https://render.com/) and create a new Web Service
Connect your GitHub repository

Select server folder as root for backend deployment

Set build command:

```bash
npm install
```
Set start command:

```bash
npm start
```
Add environment variables (same as your .env file)

c. Deploy Frontend on Vercel
Go to Vercel

Import your GitHub repository

Set root directory to client

Set build command:

```bash
npm run build
```
Set output directory:

```nginx
build
```
Click Deploy to publish your frontend.

### Verify Deployment
Check your Render backend API endpoints.

Check your Vercel frontend URL.

Ensure CORS settings allow frontend-backend communication.

### Optional: Deploy Fullstack on Render (Single Service)
Alternatively, you can serve your React build from Node.js Express:

After building React:

```bash
cd client
npm run build
cd ..
```
In your server's index.js:
```
js
const path = require('path');

// Serve static files from the React app
app.use(express.static(path.join(__dirname, 'client/build')));

app.get('*', (req, res) => {
   res.sendFile(path.join(__dirname, 'client/build', 'index.html'));
});
```
Deploy only the server folder on Render for a single fullstack deployment.

### Deployment Script
If you have setup scripts, you can deploy with:

```bash
npm run deploy
```
(Ensure your deploy script is configured in package.json.)




## I💻 Installation
Clone the repository:

```bash
git clone https://github.com/your-username/telemedicine-ai-platform.git
cd telemedicine-ai-platform
```
### Install backend dependencies:

```bash
cd backend
npm install
```
### Install frontend dependencies:

```bash
cd ../frontend
npm install
```

    
## 🔧 Environment Variables
In your backend/.env file:

```ini
PORT=5000
MONGO_URI=mongodb+srv://<USERNAME>:<PASSWORD>@cluster0.mongodb.net/
JWT_SECRET=your_jwt_secret
```

`API_KEY`
```
API_KEY=your_ai_or_email_service_api_key
```
`ANOTHER_API_KEY`
```
ANOTHER_API_KEY=your_payment_or_cloud_storage_api_key

```


## 🚀 Features
- Patient and Doctor registration with secure authentication

- Doctor profile management with specialization and availability

- AI-driven preliminary symptom analysis

- Appointment scheduling with availability checks

- Real-time video consultation module (WebRTC)

- Secure Electronic Medical Record (EMR) management

- Notifications for appointments and diagnosis

- Responsive and user-friendly UI




## 🎓 Lessons
- Integration of AI modules with React.js frontend

- Secure video call implementation with WebRTC

- Managing authentication and role-based routing efficiently



## Roadmap
🛣️ Roadmap
 - User authentication module

 - Doctor profile creation

 - Appointment scheduling

 - AI symptom analysis (basic)

 - Video consultation module

 - EMR management

 - Payment integration




## 🏃‍♂️ Run Locally

#### Clone the project

```bash
  git clone https://link-to-project
```

#### Go to the project directory

```bash
  cd my-project
```

#### Install dependencies

```bash
  npm install
```

#### Start the server

```bash
  npm run start
```
#### Start the backend server:

```nginx
nodemon server.js
```


