import React from 'react';
import Sidebar from '../components/sidebar';
import '../css/webstructure.css';
import { useNavigate } from 'react-router-dom';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faReact, faLaravel, faFlutter, faNodeJs } from "@fortawesome/free-brands-svg-icons";
import { faArrowRight, faArrowLeft, faCubes, faLayerGroup } from "@fortawesome/free-solid-svg-icons";

function Frameworks() {
    const navigate = useNavigate();

    const frameworks = [
        { name: "React · Vite · Tailwind CSS", icon: faReact, desc: "Learning portals, reusable components and responsive interfaces" },
        { name: "Node.js · Express", icon: faNodeJs, desc: "REST APIs, JWT authentication, role-based access and file uploads" },
        { name: "Django · Flask · ASP.NET", icon: faLayerGroup, desc: "Educational platforms, model inference and manufacturing web applications" },
        { name: "TensorFlow · Keras · scikit-learn", icon: faCubes, desc: "CNNs, multilayer perceptrons, Random Forest and model evaluation" },
        { name: "OpenCV · YOLO · EasyOCR", icon: faLayerGroup, desc: "Object detection, licence plate recognition and webcam prototypes" },
        { name: "Flutter", icon: faFlutter, desc: "Mobile interfaces for academic prototypes" },
        { name: "Firebase · MongoDB Atlas · SQL Server", icon: faLayerGroup, desc: "Realtime data, learning resources and manufacturing records" },
        { name: "Git · GitHub · Vercel · Render", icon: faCubes, desc: "Version control and deployment; Bootstrap, jQuery, Axios and Chart.js" },
        ];

    return (
        <div className="min-h-screen relative overflow-hidden flex items-center justify-center pt-20 md:pt-8 pb-12">
            <Sidebar />

            <div className="w-full max-w-7xl mx-auto px-6 md:px-12 ml-0 md:ml-20 lg:ml-28 z-10">
                <div className="hud-box p-6 md:p-10 relative">
                    
                    {/* HUD Header */}
                    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-cyan-500/20 pb-4 mb-8">
                        <div className="flex items-center gap-3">
                            <span className="w-2.5 h-2.5 rounded-full bg-fuchsia-400 animate-ping"></span>
                            <span className="font-mono text-xs md:text-sm text-cyan-300 tracking-wider">
                                FRAMEWORK_SYNTHESIS // TECH_STACK.DAT
                            </span>
                        </div>
                        <div className="font-mono text-xs text-slate-400 bg-slate-900/80 px-3 py-1 rounded border border-cyan-500/20">
                            DEPLOYMENT READINESS: OPTIMAL
                        </div>
                    </div>

                    <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
                        
                        {/* Left Side: Framework Power Gauges */}
                        <div className="w-full lg:w-3/5 text-left space-y-6">
                            <div>
                                <h1 className="text-3xl sm:text-5xl font-orbitron font-bold text-white mb-2">
                                    DEV <span className="bg-gradient-to-r from-cyan-400 via-fuchsia-400 to-yellow-300 bg-clip-text text-transparent">FRAMEWORKS</span>
                                </h1>
                                <p className="font-space text-slate-300 text-sm md:text-base">
                                    Frameworks, AI libraries, databases and tools used in my latest projects and internship.
                                </p>
                            </div>

                            <div className="space-y-3">
                                {frameworks.map(fw => (
                                    <article key={fw.name} className="cyber-glass p-4 rounded-lg border border-cyan-500/20 hover:border-cyan-400/60 transition-colors">
                                        <h2 className="font-space font-semibold text-base text-slate-100 flex items-center gap-2">
                                            <FontAwesomeIcon icon={fw.icon} className="text-cyan-400 text-sm" />
                                            {fw.name}
                                        </h2>
                                        <p className="font-space text-sm text-slate-400 mt-2 leading-relaxed">{fw.desc}</p>
                                    </article>
                                ))}
                            </div>

                            {/* Action Navigation */}
                            <div className="flex flex-wrap gap-4 pt-2">
                                <button
                                    className="btn-language btn-language-secondary"
                                    onClick={() => navigate('/languages')}
                                >
                                    <span>
                                        <FontAwesomeIcon icon={faArrowLeft} />
                                        LANGUAGES
                                    </span>
                                </button>

                                <button
                                    className="btn-language"
                                    onClick={() => navigate('/work')}
                                >
                                    <span>
                                        WORK MISSIONS
                                        <FontAwesomeIcon icon={faArrowRight} />
                                    </span>
                                </button>
                            </div>
                        </div>

                        {/* Right Side: Holographic Quantum Framework Cube */}
                        <div className="w-full lg:w-2/5 flex flex-col items-center justify-center">
                            <div className="mb-4 font-mono text-xs text-fuchsia-400/80 tracking-widest uppercase flex items-center gap-2">
                                <FontAwesomeIcon icon={faCubes} className="text-fuchsia-400 animate-pulse" />
                                3D FRAMEWORK HOLOGRID
                            </div>

                            <div className="stage-cube-cont">
                                <div className="cubespinner">
                                    <div className="face1">
                                        <FontAwesomeIcon icon={faReact} color="#00f0ff" />
                                    </div>
                                    <div className="face2">
                                        <FontAwesomeIcon icon={faLaravel} color="#f43f5e" />
                                    </div>
                                    <div className="face3">
                                        <FontAwesomeIcon icon={faFlutter} color="#38bdf8" />
                                    </div>
                                    <div className="face4">
                                        <FontAwesomeIcon icon={faNodeJs} color="#39ff14" />
                                    </div>
                                    <div className="face5">
                                        <FontAwesomeIcon icon={faCubes} color="#ef4444" />
                                    </div>
                                    <div className="face6">
                                        <FontAwesomeIcon icon={faLayerGroup} color="#10b981" />
                                    </div>
                                </div>
                            </div>

                            <p className="font-mono text-xs text-slate-400 text-center mt-2">
                                [ HOVER CUBE TO ENGAGE QUANTUM LOCK ]
                            </p>
                        </div>

                    </div>

                </div>
            </div>
        </div>
    );
}

export default Frameworks;
