# Database Structure (Medixa)

The Medixa application uses a NoSQL database (MongoDB). The schema is defined using Mongoose ORM. Below is the structure of the primary collections used in the database.

## Entity-Relationship Diagram

```mermaid
erDiagram
    USER ||--o{ ORDER : places
    USER {
        ObjectId _id PK
        String name
        String email
        String password "Hashed"
        String role "Enum: ['patient', 'admin']"
        Date createdAt
        Date updatedAt
    }
    ORDER {
        ObjectId _id PK
        ObjectId patient FK "References USER"
        String prescriptionUrl "Cloudinary Image/PDF URL"
        String status "Enum: ['pending', 'approved', 'completed', 'rejected']"
        Number price "Nullable"
        Array tests "List of Strings"
        String adminNotes "Nullable"
        Date createdAt
        Date updatedAt
    }
```

---

## Collections Details

### 1. `users` Collection
Stores both patient and administrator accounts.

| Field | Type | Description | Constraints |
| :--- | :--- | :--- | :--- |
| `_id` | ObjectId | Unique identifier for the user | Primary Key, Auto-generated |
| `name` | String | Full name of the user | Required |
| `email` | String | Email address | Required, Unique |
| `password`| String | Bcrypt hashed password | Required |
| `role` | String | Defines access level | Enum: `['patient', 'admin']`, Default: `'patient'` |
| `timestamps`| Date | `createdAt` and `updatedAt` | Auto-managed by Mongoose |

### 2. `orders` Collection
Stores diagnostic test requests, prescription uploads, and admin reviews.

| Field | Type | Description | Constraints |
| :--- | :--- | :--- | :--- |
| `_id` | ObjectId | Unique identifier for the order | Primary Key, Auto-generated |
| `patient` | ObjectId | Reference to the patient who uploaded it | Required, Ref: `'User'` |
| `prescriptionUrl` | String | Secure URL hosted on Cloudinary | Required |
| `status` | String | Current state of the order | Enum: `['pending', 'approved', 'completed', 'rejected']`, Default: `'pending'` |
| `price` | Number | Total cost assigned by Admin | Optional |
| `tests` | Array[String]| Specific tests required (e.g., Blood Count) | Optional |
| `adminNotes` | String | Feedback/instructions from the Admin | Optional |
| `timestamps`| Date | `createdAt` and `updatedAt` | Auto-managed by Mongoose |
