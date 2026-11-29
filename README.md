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

