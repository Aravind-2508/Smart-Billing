
const mongoose = require('mongoose');

const billSchema = mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            required: true,
            ref: 'User',
        },
        billType: {
            type: String,
            required: [true, 'Please add a bill type'],
            enum: ['Electricity', 'Water', 'Internet', 'Gas', 'Mobile', 'Other'],
        },
        amount: {
            type: Number,
            required: [true, 'Please add an amount'],
        },
        dueDate: {
            type: Date,
            required: [true, 'Please add a due date'],
        },
        status: {
            type: String,
            required: true,
            enum: ['unpaid', 'paid', 'overdue'],
            default: 'unpaid',
        },
    },
    {
        timestamps: true,
    }
);

const Bill = mongoose.model('Bill', billSchema);

module.exports = Bill;
