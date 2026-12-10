# Library Management System

## Project Overview

The Library Management System is a full-stack application consisting of a REST API backend and a React frontend.

The backend is built with NestJS, Prisma ORM, and PostgreSQL. The frontend is built with React and Vite.

The application manages a library's book catalog, organizes books by genre, provides authentication and role-based access control for patrons and librarians, supports reading list management, and includes a space booking feature.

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
│   │   ├── prisma/
│   │   ├── app.module.ts
│   │   └── main.ts
│   ├── docs/
│   │   └── postman_collection.json
│   ├── .env.example
│   └── package.json
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── BookCard.jsx
│   │   │   ├── BookGrid.jsx
│   │   │   ├── GenreFilter.jsx
│   │   │   ├── SearchBar.jsx
│   │   │   ├── Navbar.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   ├── context/
│   │   │   └── ReadingListContext.jsx
│   │   ├── pages/
│   │   │   ├── HomePage.jsx
│   │   │   ├── BookDetail.jsx
│   │   │   ├── LoginPage.jsx
│   │   │   ├── RegisterPage.jsx
│   │   │   └── SpaceBookingPage.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── .env.example
│   ├── package.json
│   └── index.html
│
└── README.md
```

## Database Models

### 1. User

Stores library user information.

Fields include:
- id
- name
- email
- password
- role
- createdAt
- updatedAt

The Role enum defines two roles:
- `PATRON`: A library member.
- `LIBRARIAN`: A library staff member.

Passwords are hashed using bcrypt before being stored.

### 2. Genre

Stores book categories, such as Fiction, Science, Technology, and History.

Each genre can contain multiple books.

### 3. Book

Stores information about individual books.

Fields include:
- id
- title
- author
- isbn
- totalCopies
- description
- publishedAt
- available
- genreId
- createdAt

Each book belongs to one genre through the `genreId` foreign key.

### 4. SpaceBooking

Stores space booking information for authenticated users.

Fields include:
- id
- space
- date
- startTime
- endTime
- userId
- createdAt

Each booking belongs to a user through the `userId` relationship.

## Schema Decisions

I chose to create a separate Genre model instead of embedding genre information directly inside the Book model.

This follows relational database design principles and avoids unnecessary duplication of genre information.

Instead of storing the genre name repeatedly in every book record, each book stores a `genreId` that references the Genre table.

This approach provides several advantages:

1. **Data consistency:** Genre names are maintained in one place.
2. **Reduced duplication:** Multiple books can reference the same genre.
3. **Referential integrity:** The foreign key ensures that a book references an existing genre.
4. **Easy maintenance:** Updating a genre name does not require updating every associated book.

The relationship is one-to-many: one genre can have many books, while each book belongs to one genre.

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
- Search books by title or author.
- Filter books by genre.
- Paginate book results.

### Authorization

The API uses role-based access control:

| Operation | Patron | Librarian |
|---|---|---|
| View books | Allowed | Allowed |
| Create books | Denied | Allowed |
| Update books | Denied | Allowed |
| Delete books | Denied | Allowed |

Protected book operations require a valid JWT access token and the LIBRARIAN role.

### Space Booking
- Create a space booking.
- Retrieve bookings belonging to the authenticated user.
- Validate booking dates.
- Validate start and end times.
- Protect booking endpoints using JWT authentication.

## Frontend Features

### Book Catalog
- Displays books in reusable book cards.
- Shows book titles, authors, genres, ISBNs, copy counts, and availability.
- Uses a responsive grid layout.

### Search Functionality
- Search books by title or author.
- Implements debounced search to reduce unnecessary API requests.
- Updates the displayed books based on search results.

### Genre Filtering
- Retrieves available genres from the backend.
- Filters books by selected genre.
- Supports combining genre filtering with search.

### Pagination
- Displays books in paginated results.
- Provides Previous and Next navigation.
- Resets pagination when search terms or genre selections change.

### Book Details
- Provides an individual details page for each book.
- Displays full book information, including description and availability.
- Uses React Router to navigate between the catalog and book details.

### Reading List
- Uses React Context API to manage reading list state.
- Uses a reducer to handle adding, removing, and clearing books.
- Persists reading list data in browser localStorage.
- Displays the reading list count in the navigation bar.

### User Authentication
- Provides registration and login forms.
- Connects authentication forms to the backend API.
- Stores the JWT access token in localStorage after successful login.
- Uses protected routes to restrict access to authenticated pages.

### Space Booking Interface
- Provides a form for selecting a space.
- Accepts booking dates, start times, and end times.
- Sends booking requests to the backend with JWT authentication.
- Displays booking success and error messages.

### User Experience
- Loading indicators while fetching data.
- Error messages when requests fail.
- Empty-result messages when no books match the search.
- Responsive layouts for desktop, tablet, and mobile screens.

## Database Setup

### 1. Install dependencies

Navigate to the API directory:

```bash
cd api
npm install
```

### 2. Configure environment variables

Create a `.env` file inside the `api` directory.

Use `.env.example` as a reference and configure:

```env
DATABASE_URL="your_postgresql_connection_string"
JWT_SECRET="your_secure_jwt_secret"
```

Do not commit your real `.env` file or credentials to Git.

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

The seed script populates the database with at least four genres and fifteen books.

### 6. Start the backend application

```bash
npm run start:dev
```

The API runs at:

```text
http://localhost:3000
```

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

### 4. Start the frontend application

```bash
npm run dev
```

The frontend runs at:

```text
http://localhost:5173
```

## Running the Full Application

To run the complete application:

1. Start PostgreSQL.
2. Start the NestJS backend in one terminal.
3. Start the React frontend in another terminal.
4. Open `http://localhost:5173` in your browser.

Backend terminal:

```bash
cd api
npm run start:dev
```

Frontend terminal:

```bash
cd client
npm run dev
```

## Production Build

Build the backend:

```bash
cd api
npm run build
```

Build the frontend:

```bash
cd client
npm run build
```

The frontend production files are generated in the `client/dist` directory.

## Prisma vs Document Databases

One difference between Prisma with PostgreSQL and a document database is how relationships are represented.

In Prisma with PostgreSQL, related information can be stored in separate tables and connected using foreign keys and relations.

In a document database such as MongoDB, related information can instead be embedded inside documents.

For this project, relational models make it easier to maintain consistent genre information and manage relationships between books and genres.

## API Testing

The Postman collection is available at:

```text
api/docs/postman_collection.json
```

It contains requests for authentication, genre management, book management, searching, filtering, and pagination.

Add the booking endpoints to the collection if they are not already included.

## Author

**Tambo Prince**

Junior Software Engineering Student | Frontend Developer
