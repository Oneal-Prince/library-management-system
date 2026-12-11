# Library Management System

## Project Overview

The Library Management System is a full-stack application consisting of a REST API backend and a React frontend.

The backend is built with NestJS, Prisma ORM, and PostgreSQL. The frontend is built with React and Vite.

The application manages a library's book catalog, organizes books by genre, provides authentication and role-based access control for patrons and librarians, supports reading lists and borrowing requests, calculates late-return fines, and provides library space booking with conflict prevention.

## Technologies Used

### Backend
- **NestJS** – Backend application framework.
- **Prisma ORM** – Database modeling and database access.
- **PostgreSQL** – Relational database.
- **TypeScript** – Programming language.
- **Node.js** – JavaScript runtime.
- **JWT** – Authentication.
- **bcrypt** – Password hashing.
- **class-validator** – Request validation.

### Frontend
- **React** – Frontend user interface library.
- **Vite** – Frontend development and build tool.
- **React Router DOM** – Client-side navigation and routing.
- **JavaScript** – Frontend programming language.
- **CSS** – Styling and responsive design.
- **Fetch API** – Communication between the frontend and backend.

## Project Structure

```text
library/
├── api/
│   ├── prisma/
│   │   ├── migrations/
│   │   ├── schema.prisma
│   │   └── seed.ts
│   ├── src/
│   │   ├── auth/
│   │   ├── books/
│   │   ├── genres/
│   │   ├── bookings/
│   │   ├── borrow-requests/
│   │   │   ├── dto/
│   │   │   ├── borrow-requests.controller.ts
│   │   │   ├── borrow-requests.service.ts
│   │   │   ├── borrow-requests.module.ts
│   │   │   └── fine-calculator.ts
│   │   ├── prisma/
│   │   ├── app.module.ts
│   │   └── main.ts
│   ├── docs/
│   │   └── postman_collection.json
│   ├── .env.example
│   └── package.json
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   │   └── ReadingListContext.jsx
│   │   ├── pages/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── .env.example
│   ├── package.json
│   └── index.html
└── README.md
```

## Database Models

### 1. User
Stores library user information, including name, email, password, and role.

The Role enum defines:
- `PATRON`: A library member.
- `LIBRARIAN`: A library staff member.

Passwords are hashed using bcrypt before storage.

### 2. Genre
Stores book categories such as Fiction, Science, Technology, and History.

One genre can contain multiple books.

### 3. Book
Stores book information, including title, author, ISBN, total copies, description, availability, and genre relationship.

Each book belongs to one genre through a foreign key.

### 4. BorrowRequest
Stores borrowing requests submitted by authenticated users.

A borrowing request can contain multiple books and has a status managed through the BorrowStatus enum:
- `PENDING`
- `APPROVED`
- `REJECTED`
- `BORROWED`
- `RETURNED`

The model also stores the due date, actual return date, and fine amount.

### 5. Space
Stores available library spaces, including:
- Study Room 1
- Study Room 2
- Meeting Room

### 6. Booking
Stores reservations made by authenticated users.

Booking information includes the selected space, date, start time, end time, user, and booking status.

The BookingStatus enum defines:
- `PENDING`
- `CONFIRMED`
- `CANCELLED`

## Schema Decisions

A separate Genre model is used instead of embedding genre information directly inside the Book model.

Each book stores a `genreId` referencing the Genre table. This creates a one-to-many relationship between genres and books.

This design provides:
1. Data consistency.
2. Reduced duplication.
3. Referential integrity.
4. Easier maintenance.

Borrow requests and bookings are also modeled separately to maintain clear relationships between users, books, and library spaces.

## API Features

### Authentication
- User registration.
- User login.
- Password hashing with bcrypt.
- JWT-based authentication.

### Genre Management
- Create a genre.
- Retrieve all genres.
- Retrieve a genre by ID.
- Update a genre.
- Delete a genre.

### Book Management
- Create a book.
- Retrieve all books.
- Retrieve a book by ID.
- Update a book.
- Delete a book.
- Search by title or author.
- Filter by genre.
- Paginate book results.

### Borrow Request Management
- Authenticated patrons can submit borrowing requests containing book IDs.
- Librarians can retrieve borrowing requests.
- Librarians can update borrowing request statuses.
- Due dates and return dates are recorded.
- Late-return fines are calculated automatically using a reusable fine calculator.

### Space Booking
- Authenticated users can create space bookings.
- Users can retrieve their own bookings.
- Librarians can view all bookings.
- Booking dates and times are validated.
- The backend checks for overlapping bookings before creating a reservation.
- Conflicting reservations are rejected with a conflict response.

### Authorization

The API uses JWT authentication and role-based access control.

| Operation | Patron | Librarian |
|---|---|---|
| View books | Allowed | Allowed |
| Create books | Denied | Allowed |
| Update books | Denied | Allowed |
| Delete books | Denied | Allowed |
| Create borrowing requests | Allowed | Allowed |
| View all borrowing requests | Denied | Allowed |
| Update borrowing requests | Denied | Allowed |
| Create bookings | Allowed | Allowed |
| View all bookings | Denied | Allowed |

## Frontend Features

### Book Catalog
- Displays books in reusable book cards.
- Shows book information and availability.
- Uses a responsive grid layout.

### Search and Filtering
- Searches books by title or author.
- Uses debounced search.
- Filters books by genre.

### Pagination
- Displays paginated results.
- Provides Previous and Next navigation.

### Book Details
- Displays individual book information.
- Uses React Router for navigation.

### Reading List
- Uses React Context API and a reducer.
- Supports adding and removing books.
- Supports clearing the reading list.
- Persists reading list data using localStorage.
- Displays the reading list count in the navigation bar.

### User Authentication
- Provides registration and login forms.
- Connects authentication forms to the backend API.
- Stores the JWT access token in localStorage after successful login.
- Uses protected routes for authenticated pages.

### Space Booking Interface
- Allows users to select a library space.
- Accepts booking dates and times.
- Submits booking requests with JWT authentication.
- Displays success and error messages.

## Database Setup

### 1. Install dependencies

```bash
cd api
npm install
```

### 2. Configure environment variables

Create an `.env` file inside the `api` directory using `.env.example` as a reference.

Configure:

```env
DATABASE_URL="your_postgresql_connection_string"
JWT_SECRET="your_secure_jwt_secret"
```

Do not commit real credentials or `.env` files to Git.

### 3. Run database migrations

```bash
npx prisma migrate dev
```

### 4. Generate Prisma Client

```bash
npx prisma generate
```

### 5. Seed the database

```bash
npx prisma db seed
```

The seed script creates four genres, sixteen books, and three library booking spaces.

### 6. Start the backend

```bash
npm run start:dev
```

The API runs at:

`http://localhost:3000`

## Frontend Setup

### 1. Navigate to the client directory

```bash
cd client
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file inside the `client` directory:

```env
VITE_API_URL=http://localhost:3000
```

### 4. Start the frontend

```bash
npm run dev
```

The frontend runs at:

`http://localhost:5173`

## Running the Full Application

1. Start PostgreSQL.
2. Start the NestJS backend.
3. Start the React frontend.
4. Open `http://localhost:5173` in your browser.

## Testing and Production Build

Run backend tests:

```bash
cd api
npm test
```

Build the backend:

```bash
npm run build
```

Build the frontend:

```bash
cd ../client
npm run build
```

## API Testing

The Postman collection is available at:

`api/docs/postman_collection.json`

It can be used to test authentication, genre management, book management, borrowing requests, and space bookings. Ensure the collection includes the latest borrowing and booking endpoints.

## Prisma and Relational Databases

Prisma with PostgreSQL uses relational tables, foreign keys, and defined relationships to maintain data consistency.

Unlike document databases such as MongoDB, which can embed related information inside documents, relational databases organize related information into separate tables.

For this project, relational modeling supports consistent genre information and relationships between users, books, borrowing requests, and bookings.

## Author

**Tambo Prince**

Junior Software Engineering Student | Frontend Developer
