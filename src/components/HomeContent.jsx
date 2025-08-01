import React, { useEffect, useState } from 'react'
import '../styles/homeContent.css';
import { IoAddOutline } from "react-icons/io5";
import { BiDownArrowAlt } from "react-icons/bi";
import { FaSearch } from 'react-icons/fa';
import { CiViewColumn } from "react-icons/ci";
import { CiFilter } from "react-icons/ci";
import { TfiReload } from "react-icons/tfi";
import { MdOutlineAttractions } from "react-icons/md";
import Modal from './Modal';

import leadsJson from '../data/leads.json'; // Assuming leads data is in a JSON file



const HomeContent = () => {

    const [modalOpen, setModalOpen] = useState(false);
    const [leadsData, setLeadsData] = useState(() => {
        // Assign IDs and created dates once on mount
        return leadsJson.map((lead, index) => ({
            ...lead,
            id: index + 1,
            created: new Date().toISOString().slice(0, 10),
        }));
    });
    const [leads, setLeads] = useState(leadsData);

    const [currentPage, setCurrentPage] = useState(1);
    const [leadsPerPage, setPostPerpage] = useState(6); // Number of leads to display per page
    const [searchTerm, setSearchTerm] = useState('');



    // Update leads state when leadsData changes
    useEffect(() => {
        setLeads(leadsData);
    }, [leadsData]);

    const handleAddLead = (newLead) => {
        setLeadsData((prevLeads) => [
            {
                ...newLead,
                id: prevLeads.length + 1,
                created: new Date().toISOString().slice(0, 10),
            },
            ...prevLeads,
        ]);
        toggleModal(); // Close modal after add
    };

    // Filter leads based on search term
    const filteredLeads = leads.filter(lead =>
        Object.values(lead).some(value =>
            String(value).toLowerCase().includes(searchTerm.toLowerCase())
        )
    );

    const indexOfLastLead = currentPage * leadsPerPage;
    const indexOfFirstLead = indexOfLastLead - leadsPerPage;
    // const currentLeads = leads.slice(indexOfFirstLead, indexOfLastLead);
    const currentLeads = filteredLeads.slice(indexOfFirstLead, indexOfLastLead);

    // Total pages should also be based on filteredLeads
    // const totalPages = Math.ceil(leads.length / leadsPerPage);
    const totalPages = Math.ceil(filteredLeads.length / leadsPerPage);

    useEffect(() => {
        setCurrentPage(1);
    }, [searchTerm]);

    const paginate = (pageNumber) => {
        setCurrentPage(pageNumber);
    }


    const toggleModal = () => {
        setModalOpen(!modalOpen);
    }

    console.log(leads); // Array of lead objects


    // create a random id for each lead
    leads.forEach((lead, index) => {
        lead.id = index + 1; // Assigning a simple incremental ID
        lead.created = new Date().toISOString().slice(0, 10); // Current date in YYYY-MM-DD format
    });

    const leadStages = ['New', 'Contacted', 'Qualified', 'Working', 'Proposal Sent', 'Customer', 'Lost Leads'];

    const statusOrder = [
        'new',
        'contacted',
        'qualified',
        'working',
        'proposal_sent',
        'customer',
        'lost_leads'
    ];

    // Count leads by status (total, not paginated)
    const statusCounts = statusOrder.map(status =>
        leads.filter(lead => lead.status === status).length
    );


    return (
        <section className='home-content'>

            <div className="container">
                <section className='content-section1'>
                    <div>
                        <h2>Leads Management</h2>
                        <p>Organize leads and track their progress effectively here</p>
                    </div>
                    <div className='content-section1-buttons'>
                        <button className='add' onClick={toggleModal}><IoAddOutline className='symbol' />New Leads</button>
                        {modalOpen && <Modal toggleModal={toggleModal} modalOpen={modalOpen} onAddLead={handleAddLead} />}
                        <button className='export'><BiDownArrowAlt className='symbol' /> Export Leads</button>

                    </div>
                </section>

                <section className='content-section2'>
                    <table>
                        <thead>
                            {/* <tr>
                                <th>New</th>
                                <th>Contacted</th>
                                <th>Qualified</th>
                                <th>Working</th>
                                <th>Proposal Sent</th>
                                <th>Customer</th>
                                <th>Lost Leads</th>
                            </tr> */}
                            <tr>
                                {leadStages.map((stage, index) => (
                                    <th key={index}>{stage}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {/* <tr>
                                <td>127</td>
                                <td>705</td>
                                <td>249</td>
                                <td>57k</td>
                                <td>1.1k</td>
                                <td>39k</td>
                                <td>50k</td>
                            </tr> */}
                            <tr>
                                {statusCounts.map((count, idx) => (
                                    <td key={idx}>{count}</td>
                                ))}
                            </tr>
                        </tbody>
                    </table>
                </section>

                <section className='content-section3'>
                    <div className='content-section3-buttons'>
                        <button className='filter'><CiFilter className='symbol' />Filter</button>
                        <button className='bulk-actions'><MdOutlineAttractions className='symbol' />Bulk Actions</button>
                        <button className='reload'><TfiReload className='symbol' /></button>

                    </div>
                    <div className='content-section3-right'>
                        <div className="data-search" style={{ padding: '10px' }}>
                            <div
                                style={{
                                    position: 'relative',
                                    width: '100%',
                                    maxWidth: '300px',
                                    margin: '0 auto',
                                }}
                            >
                                <input
                                    type="text"
                                    placeholder="Search"
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    style={{
                                        width: '100%',
                                        minWidth: '200px',
                                        padding: '10px 10px 10px 35px',
                                        borderRadius: '4px',
                                        border: '1px solid #ccc',
                                        fontSize: '14px',
                                        boxSizing: 'border-box',
                                    }}
                                />
                                <FaSearch
                                    style={{
                                        position: 'absolute',
                                        top: '50%',
                                        left: '10px',
                                        transform: 'translateY(-50%)',
                                        color: '#888',
                                        pointerEvents: 'none',
                                    }}
                                />
                            </div>
                        </div>
                        <button className="view"> <CiViewColumn className='symbol' />View</button>
                    </div>
                </section>

                <section className='content-section4'>
                    <div class="table-wrapper">
                        <table>
                            <thead className='table-header'>
                                <tr >
                                    <th>Lead ID</th>
                                    <th>Customer</th>
                                    <th>Company</th>
                                    <th>Email</th>
                                    <th>Phone</th>
                                    <th>Value</th>
                                    <th>Tags</th>
                                    <th>Source</th>
                                    <th>Assigned</th>
                                    <th>Status</th>
                                    <th>Created</th>
                                </tr>
                            </thead>
                            <tbody className='table-body'>
                                {currentLeads.map((lead, index) => {
                                    // Ensure lead.status is defined and formatted correctly
                                    const statusClass = lead.status?.toLowerCase().replace(/\s+/g, '-');
                                    lead.tags = lead.tags || 'default'; // Ensure tags are defined
                                    return (
                                        <tr key={index}>
                                            {/* <td>{`# ${lead.id}`}</td> */}
                                            <td>
                                                <input
                                                    type="checkbox"
                                                    style={{ marginRight: '8px' }}
                                                    value={lead.id}
                                                // Optional: onChange handler if you need selection logic
                                                />
                                                {`# ${lead.id}`}
                                            </td>
                                            <td>{lead.name}</td>
                                            <td>{lead.company}</td>
                                            <td className="email-column">{lead.email}</td>
                                            <td>{lead.phone}</td>
                                            <td>{`$${lead.value}`}</td>
                                            <td >
                                                <span className={`label label-${lead.tags}`}>
                                                    {lead.tags}
                                                </span>
                                            </td>
                                            <td>{lead.source}</td>
                                            <td>{lead.assigned}</td>
                                            <td>
                                                <span className={`status-label status-${statusClass}`}>
                                                    {lead.status}
                                                </span>
                                            </td>
                                            <td>{lead.created}</td>
                                        </tr>
                                    )
                                })}

                                {/* Fill remaining rows to keep table height fixed */}
                                {Array.from({ length: leadsPerPage - currentLeads.length }).map((_, index) => (
                                    <tr key={`empty-${index}`}>
                                        <td colSpan="11" style={{ height: '52px' }}>{/* Empty row */}</td>
                                    </tr>
                                ))}

                            </tbody>

                            <tfoot>
                                <tr>
                                    <td colSpan="11">
                                        <div
                                            className="pagination-container"
                                            style={{
                                                display: 'flex',
                                                justifyContent: 'space-between',
                                                alignItems: 'center',
                                                padding: '0 20px',
                                                flexWrap: 'wrap',
                                                gap: '8px',
                                            }}
                                        >
                                            {/* Previous Button - Left Corner */}
                                            <button
                                                className="previous"
                                                onClick={() => paginate(currentPage - 1)}
                                                disabled={currentPage === 1}
                                            >
                                                &laquo; Previous
                                            </button>

                                            {/* Page Numbers - Center */}
                                            <div
                                                className="pagination"
                                                style={{ display: 'flex', gap: '8px', justifyContent: 'center', flexWrap: 'wrap' }}
                                            >
                                                {(() => {
                                                    const total = totalPages;
                                                    const pages = [];

                                                    // Always show the first page
                                                    pages.push(1);

                                                    // Determine if we need "..." after the first page
                                                    if (currentPage > 4) {
                                                        pages.push('...');
                                                    }

                                                    // Calculate middle pages
                                                    let startPage = Math.max(2, currentPage - 1);
                                                    let endPage = Math.min(total - 1, currentPage + 1);

                                                    // Adjust to avoid overlapping with first or last 3
                                                    if (currentPage <= 4) {
                                                        startPage = 2;
                                                        endPage = 4;
                                                    }

                                                    if (currentPage >= total - 3) {
                                                        startPage = total - 3;
                                                        endPage = total - 1;
                                                    }

                                                    // Push middle pages (avoiding duplicates)
                                                    for (let i = startPage; i <= endPage; i++) {
                                                        if (!pages.includes(i) && i > 1 && i < total) {
                                                            pages.push(i);
                                                        }
                                                    }

                                                    // Determine if we need "..." before the last page
                                                    if (currentPage < total - 3) {
                                                        pages.push('...');
                                                    }

                                                    // Always show last page if more than one page
                                                    if (total > 1) {
                                                        pages.push(total);
                                                    }

                                                    // Render pagination buttons
                                                    return pages.map((page, index) =>
                                                        page === '...' ? (
                                                            <span key={`ellipsis-${index}`} className="ellipsis">...</span>
                                                        ) : (
                                                            <button
                                                                key={page}
                                                                onClick={() => paginate(page)}
                                                                className={currentPage === page ? 'active' : ''}
                                                            >
                                                                {page}
                                                            </button>
                                                        )
                                                    );
                                                })()}

                                            </div>

                                            {/* Next Button - Right Corner */}
                                            <button
                                                className="next"
                                                onClick={() => paginate(currentPage + 1)}
                                                disabled={currentPage === totalPages}
                                            >
                                                Next &raquo;
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            </tfoot>



                        </table>
                    </div>
                </section>
            </div>
        </section>

    )
}

export default HomeContent;
