const mongoose = require('mongoose');
const slugify = require('slugify');

const taskSchema = new mongoose.Schema({
  task_name: {
    type: String,
    required: true,
    trim: true,
    minlength: 2
  },
  slug: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  description: {
    type: String,
    trim: true,
    default: ''
  },
  status: {
    type: Number,
    enum: [0, 1, 2],
    default: 1
  },
  assigned_by: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Employee',
    required: true
  },
  created_at: {
    type: Date,
    default: Date.now
  }
});

taskSchema.pre('validate', function () {
  if (this.task_name) {
    this.slug = slugify(this.task_name, { lower: true, strict: true, trim: true });
  }
});

module.exports = mongoose.model('Task', taskSchema);
