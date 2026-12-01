
import { useState } from "react";
import {
    CalendarDays,
    Clock,
    Paperclip,
    Send,
    RotateCcw,
    ArrowLeft
} from "lucide-react";

export default function LeaveApplication({ onBack, onSubmit }) {
    const [form, setForm] = useState({
        fromDate: "",
        toDate: "",
        fromTime: "",
        toTime: "",
        leaveType: "",
        remark: "",
        additionalDetails: "",
        appliedBy: "",
        studentId: ""
    });

    const [attachment, setAttachment] = useState(null);
    const [error, setError] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    const updateField = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        if (form.toDate < form.fromDate) {
            setError("To Date cannot be earlier than From Date.");
            return;
        }

        if (
            form.fromDate === form.toDate &&
            form.fromTime &&
            form.toTime &&
            form.toTime <= form.fromTime
        ) {
            setError("To Time must be later than From Time.");
            return;
        }

        try {
            setIsSubmitting(true);
            await onSubmit(form);
        } catch (err) {
            setError(err.message || "Something went wrong.");
        } finally {
            setIsSubmitting(false);
        }
    };

    const resetForm = () => {
        setForm({
            fromDate: "",
            toDate: "",
            fromTime: "",
            toTime: "",
            leaveType: "",
            remark: "",
            additionalDetails: "",
            appliedBy: "",
            studentId: ""
        });
        setAttachment(null);
        setError("");
    };

    return (
        <div className="leave-page">

            <div className="form-page-heading">
                <div>
                    <div className="form-title-icon">
                        <CalendarDays size={22} />
                    </div>
                    <h1>Leave Application</h1>
                    <p>Use this form to create a new Leave Request.</p>
                </div>

                <button className="back-btn" onClick={onBack}>
                    <ArrowLeft size={17} />
                    Back to Dashboard
                </button>
            </div>

            <form className="leave-form" onSubmit={handleSubmit}>

                <div className="form-gradient-header">
                    <CalendarDays size={19} />
                    <span>Leave Request Details</span>
                </div>

                <div className="form-body">

                    {/* Date and Time */}

                    <div className="form-grid four-columns">

                        <div className="form-field">
                            <label>From Date <span>*</span></label>
                            <div className="input-with-icon">
                                <CalendarDays size={18} />
                                <input
                                    type="date"
                                    name="fromDate"
                                    value={form.fromDate}
                                    onChange={updateField}
                                    required
                                />
                            </div>
                        </div>

                        <div className="form-field">
                            <label>To Date <span>*</span></label>
                            <div className="input-with-icon">
                                <CalendarDays size={18} />
                                <input
                                    type="date"
                                    name="toDate"
                                    value={form.toDate}
                                    min={form.fromDate || undefined}
                                    onChange={updateField}
                                    required
                                />
                            </div>
                        </div>

                        <div className="form-field">
                            <label>From Time</label>
                            <div className="input-with-icon">
                                <Clock size={18} />
                                <input
                                    type="time"
                                    name="fromTime"
                                    value={form.fromTime}
                                    onChange={updateField}
                                />
                            </div>
                        </div>

                        <div className="form-field">
                            <label>To Time</label>
                            <div className="input-with-icon">
                                <Clock size={18} />
                                <input
                                    type="time"
                                    name="toTime"
                                    value={form.toTime}
                                    onChange={updateField}
                                />
                            </div>
                        </div>

                    </div>

                    {/* Remarks */}

                    <div className="form-field full-field">
                        <label>Reason for Leave <span>*</span></label>
                        <textarea
                            name="remark"
                            placeholder="Briefly explain why you need leave..."
                            value={form.remark}
                            onChange={updateField}
                            rows="3"
                            required
                        />
                    </div>

                    {/* Attachment */}

                    <div className="form-field full-field">
                        <label>Attachment</label>

                        <label className="file-upload">
                            <div className="file-upload-content">
                                <Paperclip size={18} />
                                <span>
                                    {attachment
                                        ? attachment.name
                                        : "Choose supporting document..."}
                                </span>
                            </div>

                            <span className="browse-btn">Browse</span>

                            <input
                                type="file"
                                accept=".pdf,.jpg,.jpeg,.png"
                                onChange={(e) =>
                                    setAttachment(e.target.files?.[0] || null)
                                }
                            />
                        </label>

                        <small>PDF, JPG or PNG files only.</small>
                    </div>

                    {/* Additional Fields */}

                    <div className="form-grid two-columns">

                        <div className="form-field">
                            <label>Leave Type <span>*</span></label>
                            <select
                                name="leaveType"
                                value={form.leaveType}
                                onChange={updateField}
                                required
                            >
                                <option value="">Select Leave Type</option>
                                <option value="Casual Leave">Casual Leave</option>
                                <option value="Sick Leave">Sick Leave</option>
                                <option value="Earned Leave">Earned Leave</option>
                                <option value="Personal Leave">Personal Leave</option>
                                <option value="Unpaid Leave">Unpaid Leave</option>
                            </select>
                        </div>

                        <div className="form-field">
                            <label>Applied By <span>*</span></label>
                            <select
                                name="appliedBy"
                                value={form.appliedBy}
                                onChange={updateField}
                                required
                            >
                                <option value="">Select</option>
                                <option value="Employee">Employee</option>
                                <option value="Manager">Manager</option>
                                <option value="Admin">Admin</option>
                            </select>
                        </div>

                    </div>

                    <div className="form-field full-field">
                        <label>Additional Details</label>
                        <input
                            type="text"
                            name="additionalDetails"
                            placeholder="Enter additional information (optional)"
                            value={form.additionalDetails}
                            onChange={updateField}
                        />
                    </div>
                    <div className="form-field full-field">
                        <label>Student ID</label>
                        <input
                            type="text"
                            name="studentId"
                            placeholder="Enter student ID"
                            value={form.studentId}
                            onChange={updateField}
                        />
                    </div>

                    {error && (
                        <div className="form-error">{error}</div>
                    )}

                    {/* Buttons */}

                    <div className="form-actions">
                        <button
                            type="button"
                            className="reset-btn"
                            onClick={resetForm}
                        >
                            <RotateCcw size={16} />
                            Reset Form
                        </button>

                        <button
                            type="submit"
                            className="submit-btn"
                            disabled={isSubmitting}
                        >
                            <Send size={17} />
                            {isSubmitting ? "Submitting..." : "Submit Request"}
                        </button>
                    </div>

                    <p className="required-note">
                        <span>*</span> Required fields
                    </p>

                </div>
            </form>
        </div>
    );
}
