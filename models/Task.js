import { Schema, model } from 'mongoose';

const taskSchema = new Schema(
  {
    title: {
      type: String,
      required: [true, 'Task title is required'],
      trim: true,
    },
    description: {
      type: String,
      trim: true,
      required: [true, 'Project description is required'],
    },
    status: {
      type: String,
      enum: {
        values: ['To Do', 'In Progress', 'Done'],//only these three values are accepted
        message: 'Status can only be To Do, In Progress, or Done',
      },
      default: 'To Do',
    },
    project: {
      type: Schema.Types.ObjectId,
      ref: 'Project',//reference to a Project which has the user ref
      required: true,
    },
  }
);

const Task = model('Task', taskSchema);

export default Task;
