# Task Master
**A backend REST API that handles user accounts, project management, and individual tasks.**


## Data models

### User

| Field      | Type   | Rules                                                    |
| :--------- | :----- | :------------------------------------------------------- |
| `username` | String | required, trimmed                                        |
| `email`    | String | required, unique, lowercase, valid format                |
| `password` | String | required, min 8 characters, max 72 characters hashed     |


### Project

| Field         | Type                  | Rules                          |
| :------------ | :-------------------- | :----------------------------- |
| `name`        | String                | required, trimmed              |
| `description` | String                | optional                       |
| `user`        | ObjectId ref `User`   | required, set from `req.user`  |

### Task

| Field         | Type                     | Rules                                                  |
| :------------ | :----------------------- | :----------------------------------------------------- |
| `title`       | String                   | required, trimmed                                      |
| `description` | String                   | optional                                               |
| `status`      | String                   | enum: `To Do`, `In Progress`, `Done`; default `To Do`  |
| `project`     | ObjectId ref `Project`   | required, set from the `:projectId` route parameter    |


## API endpoints

### Users

| Method | Endpoint              | Description                                      | Success |
| :----- | :-------------------- | :----------------------------------------------- | :------ |
| POST   | `/api/users/register` | Create a user                                    | 201     |
| POST   | `/api/users/login`    | Verify email and password                        | 200     |

Register body: `{ "username": "...", "email": "...", "password": "..." }`
Register response: `{ "token": "......", "user": {....} }`
Login body: `{ "email": "...", "password": "..." }`
Login response: `{ "message": "Login successful","token": "......", "user": {....} }`


### Projects (token required on every route)

| Method | Endpoint            | Description                                                  | Success |
| :----- | :------------------ | :----------------------------------------------------------- | :------ |
| POST   | `/api/projects`     | Create a project for the logged in user                      | 201     |
| GET    | `/api/projects`     | List only the projects that belong to the logged in user     | 200     |
| GET    | `/api/projects/:id` | Get one project that belong to the logged in user            | 200     |
| PUT    | `/api/projects/:id` | Update a project that belong to the logged in user           | 200     |
| DELETE | `/api/projects/:id` | Delete a project that belong to the logged in user           | 200     |