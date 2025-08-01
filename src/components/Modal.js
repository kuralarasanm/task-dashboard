import React, { useContext, useState } from 'react'
import '../styles/modal.css';
import { IoMdClose } from "react-icons/io";

const Modal = ({ toggleModal, modalOpen, onAddLead }) => {

    const handleSubmit = (e) => {
        e.preventDefault();
        const form = e.target;

        const newLead = {
            name: form.name.value,
            company: form.company.value,
            email: form.email.value,
            phone: form.phone.value,
            value: form.value.value,
            tags: form.Tags.value,
            source: form.source.value,
            assigned: form.assigned.value,
            status: form.status.value,
            created: new Date().toISOString().slice(0, 10),
        };

        onAddLead(newLead);
    };

    console.log(onAddLead);
    




    if (modalOpen) {
        document.body.classList.add('active-modal')
    } else {
        document.body.classList.remove('active-modal')
    }

    // current time
    const currentTime = new Date().toISOString().slice(0, 16);


    const MODAL_BUTTON = {
        backgroundColor: '#3d9e1a',
        color: 'white',
        padding: '10px 20px',
        border: 'none',
        borderRadius: '5px',
        cursor: 'pointer',
        marginTop: '20px'
    }
    return (
        <div>
            <div className="modal">
                <div onClick={toggleModal} className="overlay"></div>
                <div className="modal-content">
                    <h2>New Leads</h2>
                    <form onSubmit={handleSubmit}   >
                        <div className="form-group">
                            <label htmlFor="name">Customer</label>
                            <input type="text" id="name" name="name" required />
                        </div>
                        <div className="form-group">
                            <label htmlFor="company">Company</label>
                            <input type="text" id="company" name="company" required />
                        </div>
                        <div className="form-group">
                            <label htmlFor="email">Email</label>
                            <input type="email" id="email" name="email" required />
                        </div>
                        <div className="form-group">
                            <label htmlFor="phone">Phone</label>
                            <input type="tel" id="phone" name="phone" required />
                        </div>
                        <div className="form-group">
                            <label htmlFor="Value">Value</label>
                            <input type="number" id="value" name="value" required />
                        </div>
                        <div className="form-group">
                            <label htmlFor="Tags">Tags</label>
                            <select name="Tags" id="Tags">
                                <option value="important">Important</option>
                                <option value="follow-up">Follow Up</option>
                                <option value="review">Review</option>

                            </select>
                        </div>

                        <div className="form-group">
                            <label htmlFor="source">Source</label>
                            <select id="source" name="source" required>
                                <option value="website">Website</option>
                                <option value="social_media">Social Media</option>
                                <option value="referral">Referral</option>
                                <option value="event">Event</option>
                                <option value="LinkedIn">LinkedIn</option>
                                <option value="other">Other</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label htmlFor="assigned">assigned</label>
                            <select name="assigned" id="assigned">
                                <option value="john">John Smith</option>
                                <option value="jane">Jane Doe</option>
                                <option value="mike">Mike Johnson</option>
                                <option value="sara">Sara Williams</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label htmlFor="status">Status</label>
                            <select id="status" name="status" required>
                                <option value="new">New</option>
                                <option value="contacted">Contacted</option>
                                <option value="qualified">Qualified</option>
                                <option value="working">Working</option>
                                <option value="proposal_sent">Proposal Sent</option>
                                <option value="customer">Customer</option>
                                <option value="lost_leads">Lost Leads</option>
                            </select>
                        </div>
                        <div className="form-group">
                            <label htmlFor="date">Created</label>
                            {/* // current time */}
                            <p>{currentTime}</p>

                        </div>

                        <button type="submit" style={MODAL_BUTTON}>Submit</button>
                    </form>
                    <button className="close-modal" onClick={toggleModal} style={{
                        backgroundColor: "#fc1414ff",
                        color: "white"
                    }}>
                        <IoMdClose />
                    </button>
                </div>
            </div>
        </div >
    )
}

export default Modal
