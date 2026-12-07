import React, { useState, useEffect, useRef } from 'react';
import Sidebar from '../components/sidebar';
import '../css/webstructure.css';
import { useNavigate } from 'react-router-dom';
import { FaMedal, FaStar, FaGraduationCap, FaTrophy, FaClipboardList } from 'react-icons/fa';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTimes, faExpand, faArrowLeft, faArrowRight } from '@fortawesome/free-solid-svg-icons';

function Awards() {
    const navigate = useNavigate();
    const [selectedImage, setSelectedImage] = useState(null);

    const dialogRef = useRef(null);
    useEffect(() => {
        if (!selectedImage) return;
        const dialog = dialogRef.current;
        const previousOverflow = document.body.style.overflow;
        dialog.showModal();
        document.body.style.overflow = 'hidden';
        return () => {
            dialog.close();
            document.body.style.overflow = previousOverflow;
        };
    }, [selectedImage]);

    const achievements = [
        {
            icon: <FaGraduationCap className="text-emerald-400 text-xl" />,
            title: "Overall Best Student & Dean’s List A252",
            category: "ACADEMIC RECOGNITION",
            date: "2026 · Universiti Utara Malaysia",
            badgeColor: "border-emerald-400/60 bg-emerald-950/60 text-emerald-300",
            description: "Selected as Tokoh Pelajar Terbaik Keseluruhan (Overall Best Student) and received the Dean’s List Award for Semester A252 at UUM. These milestones reflect a journey balancing academics, leadership, projects and student programmes, supported by lecturers, family, friends and teammates.",
            image: "/images/achievements/uum-overall-best-student-2026.png",
        },
        {
            icon: <FaClipboardList className="text-purple-400 text-xl" />,
            title: "Innovation Jury · KILEx 2026",
            category: "INTERNATIONAL JURY",
            date: "27 October 2026 · UiTM Kelantan",
            badgeColor: "border-purple-400/60 bg-purple-950/60 text-purple-300",
            description: "Served as a jury member for the Kelantan International Learning & Exhibition 2026, evaluating participants’ projects. Grateful for the organisers’ trust and the opportunity to contribute while learning from the creativity and dedication of others.",
            image: "/images/achievements/kilex-innovation-jury-2026.png",
            contain: true,
        },
        {
            icon: <FaTrophy className="text-yellow-400 text-xl" />,
            title: "First Place · KL20 Penang Innovation Sprint",
            category: "TEAM FIRST PLACE",
            date: "September 2026 · KL20 Penang",
            badgeColor: "border-yellow-400/60 bg-yellow-950/60 text-yellow-300",
            description: "Our team won first place with PitStop, an F1 pit-crew-inspired concept to reduce semiconductor machine downtime. The proposal combines sensors and AI for early failure detection, spare-parts preparation, technician coordination and searchable repair knowledge. My Coherent internship helped bring a manufacturing perspective to our winning pitch.",
            image: "/images/achievements/kl20-pitstop-first-place-2026.png",
        },
        {
            icon: <FaClipboardList className="text-cyan-400 text-xl" />,
            title: "Innovation Jury · KL3IS-26",
            category: "INTERNATIONAL JURY",
            date: "23 September 2026",
            badgeColor: "border-cyan-400/60 bg-cyan-950/60 text-cyan-300",
            description: "Appointed as an Innovation Jury for the Kuala Lumpur International Invention & Innovation Symposium 2026. Honoured to evaluate innovative projects and ideas, and to contribute to an international competition promoting creativity, technology and impactful solutions.",
            image: "/images/achievements/kl3is-innovation-jury-2026.png",
            contain: true,
        },
        {
            icon: <FaMedal className="text-slate-200 text-xl" />,
            title: "Silver Medal · StudySphere at IIMOS 2026",
            category: "INTERNATIONAL SILVER",
            date: "20 August 2026 · Tertiary category",
            badgeColor: "border-slate-300/60 bg-slate-800/60 text-slate-200",
            description: "StudySphere received the Silver Medal at the International Information Management Online Showcase 2026. The platform is used by a polytechnic lecturer, with a planned UUM rollout to provide additional course resources. Seeing the project support real teaching and learning motivates me to keep building useful educational software.",
            image: "/images/achievements/iimos-silver-studysphere-2026.png",
            contain: true,
        },
        {
            icon: <FaStar className="text-fuchsia-400 text-xl" />,
            title: "Featured in PSP Alumni Success Stories",
            category: "ALUMNI SPOTLIGHT",
            date: "27 July 2026 · Politeknik Seberang Perai",
            badgeColor: "border-fuchsia-400/60 bg-fuchsia-950/60 text-fuchsia-300",
            description: "After receiving the PSP Alumni Success Stories eBook from a lecturer, I was surprised to find my own journey featured. PSP was where I discovered my passion for technology, stepped beyond my comfort zone and learned from inspiring lecturers and friends. I’m grateful to the community that supported me and proud to be part of its alumni story.",
            image: "/images/achievements/psp-alumni-success-2026.png",
            contain: true,
        },
        {
            icon: <FaMedal className="text-yellow-400 text-xl" />,
            title: "Gold Award at iDRIVE Competition",
            category: "INTERNATIONAL GOLD",
            badgeColor: "border-yellow-400/60 bg-yellow-950/60 text-yellow-300",
            description: "Achieved the Gold Award at the International Development, Research & Innovation (iDRIVE) Competition hosted by UTHM, featuring international competitors from Indonesia, Thailand, the Philippines, and India.",
            image: "/images/idrive.jpeg",
        },
        {
            icon: <FaTrophy className="text-cyan-400 text-xl" />,
            title: "Anugerah Projek Terbaik (Penyelidikan & Inovasi)",
            category: "BEST PROJECT HONOR",
            badgeColor: "border-cyan-400/60 bg-cyan-950/60 text-cyan-300",
            description: "Recognized by Politeknik Seberang Perai with the Prestigious Best Research & Innovation Project Award during convocation for the E-Koperasi enterprise system.",
            image: "/images/anugerah.jpeg",
        },
        {
            icon: <FaGraduationCap className="text-emerald-400 text-xl" />,
            title: "Diploma Academic Excellence · CGPA 3.94",
            category: "TOP ACADEMIC",
            badgeColor: "border-emerald-400/60 bg-emerald-950/60 text-emerald-300",
            description: "Graduated from Politeknik Seberang Perai with a diploma CGPA of 3.94/4.00 and multiple Anugerah Ketua Jabatan honors across consecutive semesters.",
            image: "/images/academic.jpeg",
        },
        {
            icon: <FaTrophy className="text-amber-500 text-xl" />,
            title: "Bronze Medal at IRISE 2025",
            category: "INTERNATIONAL EXPO",
            badgeColor: "border-amber-500/60 bg-amber-950/60 text-amber-300",
            description: "POCKET PSPD received the Bronze Medal at the International Research & Information Science Expo (IRISE 2025), hosted by UiTM Kelantan.",
            image: "/images/irise.jpg",
        },
        {
            icon: <FaStar className="text-fuchsia-400 text-xl" />,
            title: "WorldSkills Malaysia Belia",
            category: "NATIONAL COMPETITION",
            badgeColor: "border-fuchsia-400/60 bg-fuchsia-950/60 text-fuchsia-300",
            description: "National Top 10 Finalist in Web Technology at WorldSkills Malaysia Belia 2023, following pre-qualification at UTeM on 9 May and the competition on 18 September 2023.",
            image: "/images/worldskills.jpeg",
        },
        {
            icon: <FaStar className="text-blue-400 text-xl" />,
            title: "Pra-WorldSkills Malaysia",
            category: "QUALIFIER FINALIST",
            badgeColor: "border-blue-400/60 bg-blue-950/60 text-blue-300",
            description: "Qualified for Round 2 of the WorldSkills championship series with advanced JavaScript algorithmic implementations.",
            image: "/images/praworldskills.jpeg",
        },
        {
            icon: <FaStar className="text-cyan-400 text-xl" />,
            title: "Data Analysis Hackathon",
            category: "HACKATHON",
            badgeColor: "border-cyan-400/60 bg-cyan-950/60 text-cyan-300",
            description: "Participated in the Data Hackathon at Seminar Melaka Intelligence Centre on 12 November 2024, organised by Unit Perancang Ekonomi Negeri Melaka and Institut Tun Perak.",
            image: "/images/datahackathon.jpeg",
        },
        {
            icon: <FaClipboardList className="text-purple-400 text-xl" />,
            title: "FIRA Malaysia Cup 2023",
            category: "COMMITTEE & TECH",
            badgeColor: "border-purple-400/60 bg-purple-950/60 text-purple-300",
            description: "Served as an essential organizing committee member (AJK) for the 16th FIRA Robotics Malaysia Cup.",
            image: "/images/fira.jpeg",
        },
        {
            icon: <FaStar className="text-lime-400 text-xl" />,
            title: "Polyskills Competition",
            category: "WEB COMPETITION",
            badgeColor: "border-lime-400/60 bg-lime-950/60 text-lime-300",
            description: "Participated in Web Design and Development at PolySkills 2022, held from 11–15 September in Johor.",
            image: "/images/polyskills.jpeg",
        },
    ];

    return (
        <div className="min-h-screen relative overflow-hidden flex items-center justify-center pt-20 md:pt-8 pb-12">
            <Sidebar />

            <div className="w-full max-w-7xl mx-auto px-6 md:px-12 ml-0 md:ml-20 lg:ml-28 z-10">
                <div className="hud-box p-6 md:p-10 relative">
                    
                    {/* HUD Header */}
                    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-cyan-500/20 pb-4 mb-8">
                        <div className="flex items-center gap-3">
                            <span className="w-2.5 h-2.5 rounded-full bg-yellow-400 animate-ping"></span>
                            <span className="font-mono text-xs md:text-sm text-cyan-300 tracking-wider">
                                HALL_OF_HONOR // AWARDS_AND_RECOGNITION.DAT
                            </span>
                        </div>
                        <div className="font-mono text-xs text-slate-400 bg-slate-900/80 px-3 py-1 rounded border border-cyan-500/20">
                            ACHIEVEMENTS & MILESTONES: {achievements.length}
                        </div>
                    </div>

                    <div className="text-left space-y-6">
                        <div>
                            <h1 className="text-3xl sm:text-5xl font-orbitron font-bold text-white mb-2">
                                AWARDS & <span className="bg-gradient-to-r from-yellow-300 via-amber-400 to-cyan-400 bg-clip-text text-transparent">HONORS</span>
                            </h1>
                            <p className="font-space text-slate-300 text-sm md:text-base max-w-3xl">
                                Awards, academic milestones, alumni recognition and service as an innovation jury — including the latest highlights from 2026.
                            </p>
                        </div>

                        {/* Responsive Cyber Award Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                            {achievements.map((item, index) => (
                                <div
                                    key={index}
                                    className="cyber-glass rounded-xl p-4 border border-cyan-500/20 hover:border-cyan-400/70 transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1 shadow-[0_4px_20px_rgba(0,0,0,0.4)]"
                                >
                                    <div>
                                        {/* Image preview with zoom */}
                                        <button
                                            type="button"
                                            aria-label={`View image: ${item.title}`}
                                            className="relative aspect-video w-full rounded-lg overflow-hidden mb-3 bg-slate-950 cursor-pointer border border-cyan-500/15 group-hover:border-cyan-400/40"
                                            onClick={() => setSelectedImage(item)}
                                        >
                                            <img
                                                src={item.image}
                                                alt={item.title}
                                                loading="lazy"
                                                className={`w-full h-full ${item.contain ? 'object-contain' : 'object-cover'} transition-transform duration-500`}
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-2 justify-between">
                                                <span className="font-mono text-[10px] text-cyan-300">VIEW IMAGE</span>
                                                <FontAwesomeIcon icon={faExpand} className="text-cyan-400 text-xs" />
                                            </div>
                                        </button>

                                        {/* Category Badge */}
                                        <div className="flex items-center justify-between gap-2 mb-2">
                                            <span className={`font-mono text-[10px] font-bold px-2 py-0.5 rounded border ${item.badgeColor}`}>
                                                {item.category}
                                            </span>
                                            {item.icon}
                                        </div>

                                        {/* Title */}
                                        <h3 className="font-orbitron font-bold text-sm sm:text-base text-slate-100 mb-2 group-hover:text-cyan-300 transition-colors">
                                            {item.title}
                                        </h3>

                                        {item.date && <p className="font-mono text-[11px] text-cyan-400 mb-2">{item.date}</p>}
                                        {/* Description */}
                                        <p className="font-space text-xs text-slate-300 leading-relaxed">
                                            {item.description}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Action Navigation */}
                        <div className="flex flex-wrap gap-4 pt-2">
                            <button
                                className="btn-language btn-language-secondary"
                                onClick={() => navigate('/work')}
                            >
                                <span>
                                    <FontAwesomeIcon icon={faArrowLeft} />
                                    WORK MISSIONS
                                </span>
                            </button>

                            <button
                                className="btn-language"
                                onClick={() => navigate('/contact')}
                            >
                                <span>
                                    INITIALIZE CONTACT
                                    <FontAwesomeIcon icon={faArrowRight} />
                                </span>
                            </button>
                        </div>

                    </div>

                </div>
            </div>

            <dialog
                ref={dialogRef}
                aria-labelledby="achievement-image-title"
                onCancel={() => setSelectedImage(null)}
                onClose={() => setSelectedImage(null)}
                onClick={(event) => { if (event.target === event.currentTarget) setSelectedImage(null); }}
                className="achievement-dialog"
            >
                {selectedImage && <div className="p-4">
                    <div className="flex justify-between items-center gap-4 pb-3 mb-3 border-b border-cyan-500/30">
                        <h2 id="achievement-image-title" className="font-space text-sm text-cyan-300">{selectedImage.title}</h2>
                        <button autoFocus aria-label="Close image viewer" className="text-cyan-400 hover:text-white text-xl p-2" onClick={() => setSelectedImage(null)}>
                            <FontAwesomeIcon icon={faTimes} />
                        </button>
                    </div>
                    <img src={selectedImage.image} alt={selectedImage.title} className="mx-auto max-w-full max-h-[75vh] object-contain rounded" />
                </div>}
            </dialog>
        </div>
    );
}

export default Awards;
