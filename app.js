import React, { useState, useRef, useCallback, useEffect } from 'react';
        import { createRoot } from 'react-dom/client';
        import {
            Sun,
            Moon,
            Sparkles,
            Upload,
            RotateCw,
            ShieldCheck,
            Briefcase,
            FolderKanban,
            Award,
            Trophy,
            Code2,
            ExternalLink,
            Star,
            Mail,
            Phone,
            MapPin,
            Send,
            ArrowUp,
            X,
            Image as ImageIcon
        } from 'lucide-react';

        // =========================================================================
        // PORTFOLIO DATA
        // =========================================================================
        const PROJECTS = [
            {
                id: 'proj-desa-tembalae',
                badge: 'Web Development • Live',
                title: 'Desa Tembalae Official Web Portal',
                description: 'Official village information portal and digital public service platform built for Desa Tembalae, featuring news updates, village profile, and community services.',
                tags: ['Web', 'Portal', 'PublicService'],
                url: 'https://desatembalae.web.id/',
                preview: {
                    id: 'shot-tembalae',
                    caption: 'Desa Tembalae Web Portal Preview',
                    accent: 'from-emerald-900 via-teal-900 to-slate-950',
                    mockupTitle: 'desatembalae.web.id',
                    mockupSub: 'Official Village Portal & Digital Services'
                }
            },
            {
                id: 'proj-cola-new-media',
                badge: 'UI/UX Design • Figma',
                title: 'COLA — New Media Interactive Design',
                description: 'Modern digital product and interactive new media interface prototype designed in Figma with clean visual hierarchy and engaging user flows.',
                tags: ['Figma', 'UIUX', 'Prototype'],
                url: 'https://www.figma.com/design/NaFV5E2no4Xr2MiBN305dH/COLA---NEW-MEDIA--?node-id=0-1&p=f&t=aKTi8L08fv0JjKif-0',
                preview: {
                    id: 'shot-cola',
                    caption: 'COLA — New Media Figma Design',
                    accent: 'from-fuchsia-900 via-violet-900 to-slate-950',
                    mockupTitle: 'COLA — New Media',
                    mockupSub: 'Interactive Figma Design System & Prototype'
                }
            }
        ];

        const CERTIFICATES = [
            {
                id: 'cert-artificial-intelligence',
                title: 'Introduction to Artificial Intelligence',
                issuer: 'Laboratorium Informatika, Universitas Muhammadiyah Makassar',
                image: './images/1796704794130-35f6a49d-d289-4bc6-ba36-e4d0287da38d_1.jpg',
                details: 'Professional certificate covering foundational artificial intelligence topics, problem-solving, reasoning, machine learning basics, and AI model implementation.'
            },
            {
                id: 'cert-database-systems',
                title: 'Database Systems',
                issuer: 'Laboratorium Informatika, Universitas Muhammadiyah Makassar',
                image: './images/1796704794130-35f6a49d-d289-4bc6-ba36-e4d0287da38d_2.jpg',
                details: 'Professional certificate introducing relational database concepts, data modeling, SQL queries, and basic database design and management.'
            },
            {
                id: 'cert-algorithm-strategy',
                title: 'Algorithm Strategy and Analysis',
                issuer: 'Laboratorium Informatika, Universitas Muhammadiyah Makassar',
                image: './images/1796704794130-35f6a49d-d289-4bc6-ba36-e4d0287da38d_3.jpg',
                details: 'Professional certificate in designing, implementing, and analyzing algorithms using strategies to optimize computational problem-solving.'
            },
            {
                id: 'cert-nestjs-docker',
                title: 'Nest.js, Docker, and Advanced API Architectures',
                issuer: 'Laboratorium Informatika, Universitas Muhammadiyah Makassar',
                image: './images/1796704794130-35f6a49d-d289-4bc6-ba36-e4d0287da38d_4.jpg',
                details: 'Professional certificate in building scalable web APIs using Nest.js and Docker, covering CRUD operations and containerized application deployment workflows.'
            },
            {
                id: 'cert-command-line',
                title: 'Basic Command Line',
                issuer: 'Laboratorium Informatika, Universitas Muhammadiyah Makassar',
                image: './images/1796704794130-35f6a49d-d289-4bc6-ba36-e4d0287da38d_5.jpg',
                details: 'Professional certificate in terminal usage, including directory navigation, file management, and basic shell scripting.'
            },
            {
                id: 'cert-data-structures',
                title: 'Data Structures',
                issuer: 'Laboratorium Informatika, Universitas Muhammadiyah Makassar',
                image: './images/1796704794130-35f6a49d-d289-4bc6-ba36-e4d0287da38d_6.jpg',
                details: 'Professional certificate covering implementation and analysis of core data structures for efficient computational problem-solving.'
            },
            {
                id: 'cert-mikrotik-networking',
                title: 'MikroTik Networking and IP Mastery Lab',
                issuer: 'Laboratorium Informatika, Universitas Muhammadiyah Makassar',
                image: './images/1796704794130-35f6a49d-d289-4bc6-ba36-e4d0287da38d_7.jpg',
                details: 'Professional certificate in MikroTik router configuration, networking fundamentals, and IP management through hands-on labs.'
            },
            {
                id: 'cert-nextjs',
                title: 'Next.js Essentials and Advanced Web Development',
                issuer: 'Laboratorium Informatika, Universitas Muhammadiyah Makassar',
                image: './images/1796704794130-35f6a49d-d289-4bc6-ba36-e4d0287da38d_8.jpg',
                details: 'Professional certificate covering foundational and advanced techniques for building high-performance, server-rendered web applications with Next.js.'
            },
            {
                id: 'cert-mobile-computing',
                title: 'Mobile Computing Applications',
                issuer: 'Laboratorium Informatika, Universitas Muhammadiyah Makassar',
                image: './images/1796704794130-35f6a49d-d289-4bc6-ba36-e4d0287da38d_9.jpg',
                details: 'Professional certificate in building real-time mobile applications with React Native and Expo.'
            },
            {
                id: 'cert-cloud-computing',
                title: 'Cloud Computing and Web Server Operations',
                issuer: 'Laboratorium Informatika, Universitas Muhammadiyah Makassar',
                image: './images/1796704794130-35f6a49d-d289-4bc6-ba36-e4d0287da38d_10.jpg',
                details: 'Professional certificate covering virtual server setup, NGINX configuration, and traffic distribution using load balancing techniques.'
            },
            {
                id: 'cert-python-multimedia',
                title: 'Python for Multimedia Programming',
                issuer: 'Laboratorium Informatika, Universitas Muhammadiyah Makassar',
                image: './images/1796704794130-35f6a49d-d289-4bc6-ba36-e4d0287da38d_11.jpg',
                details: 'Professional certificate in developing interactive visual media and image manipulation tools with Python.'
            },
            {
                id: 'cert-mtcna',
                title: 'MikroTik Certified Network Associate (MTCNA)',
                issuer: 'MikroTik',
                file: './images/MTCNA SERTIFIKAT.pdf',
                formatLabel: 'MTCNA PDF CERTIFICATE',
                details: 'MTCNA certificate document.'
            },
            {
                id: 'cert-icic-2026',
                title: 'ICIC 2026 Certificate of Appreciation',
                issuer: 'ICIC-APTIKOM, Universitas Atma Jaya Yogyakarta, and IEEE Indonesia Section',
                image: './images/Sertifikat_ICIC2026-11329144.png',
                details: 'Certificate of appreciation for presenting the paper “A SHAP-Weighted Explainable Machine Learning Framework for Occupational Vulnerability Assessment under AI-Driven Automation” at the Eleventh International Conference on Informatics and Computing (ICIC), 8–9 October 2026.'
            }
        ];

        const ACHIEVEMENTS = [
            {
                id: 'ach-ieee',
                title: 'IEEE Presenter',
                subtitle: 'International Research'
            },
            {
                id: 'ach-sinta',
                title: 'SINTA 2 Journal',
                subtitle: 'Accredited Publication'
            },
            {
                id: 'ach-sandi',
                title: 'Cryptography & InfoSec',
                subtitle: 'Diskominfo-SP Sulsel'
            }
        ];

        const TECH_STACK = [
            { name: 'Python', icon: 'python' },
            { name: 'TensorFlow', icon: 'tensorflow' },
            { name: 'React', icon: 'react' },
            { name: 'JavaScript', icon: 'js' },
            { name: 'Tailwind CSS', icon: 'tailwind' },
            { name: 'HTML5', icon: 'html' },
            { name: 'Cyber Security', icon: 'security' },
            { name: 'Figma UI/UX', icon: 'figma' },
            { name: 'Git & GitHub', icon: 'git' },
            { name: 'SQL Database', icon: 'db' }
        ];

        // =========================================================================
        // KOMPONEN IKON TECH STACK (SVG CLEAN)
        // =========================================================================
        function SkillIcon({ type, size = 'w-10 h-10' }) {
            const baseClass = `${size} rounded-2xl p-2 bg-white/90 dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-700/80 flex items-center justify-center`;
            switch (type) {
                case 'python':
                    return (
                        <div className={baseClass}>
                            <svg viewBox="0 0 24 24" className="w-full h-full">
                                <path fill="#3776AB" d="M12 2c-4.4 0-4.1 1.9-4.1 1.9v2h4.2v.6H6.2S3 6.1 3 10.6s2.8 4.3 2.8 4.3h1.7v-2.1s-.1-2.8 2.7-2.8h4.1s2.5.1 2.5-2.4V4.5S17.2 2 12 2zm-2.2 1.5c.5 0 .9.4.9.9s-.4.9-.9.9-.9-.4-.9-.9.4-.9.9-.9z" />
                                <path fill="#FFD43B" d="M12 22c4.4 0 4.1-1.9 4.1-1.9v-2h-4.2v-.6h5.9s3.2.4 3.2-4.1-2.8-4.3-2.8-4.3h-1.7v2.1s.1 2.8-2.7 2.8H9.7s-2.5-.1-2.5 2.4v3.1S6.8 22 12 22zm2.2-1.5c-.5 0-.9-.4-.9-.9s.4-.9.9-.9.9.4.9.9-.4.9-.9.9z" />
                            </svg>
                        </div>
                    );
                case 'tensorflow':
                    return (
                        <div className={baseClass}>
                            <svg viewBox="0 0 24 24" className="w-full h-full">
                                <path fill="#FF6F00" d="M12 2L3 7v10l3.5 2V9L12 5.8 17.5 9v3.2L14 10.3v3.8l3.5 2V20l3.5-2V7L12 2z" />
                            </svg>
                        </div>
                    );
                case 'react':
                    return (
                        <div className={baseClass}>
                            <svg viewBox="0 0 24 24" className="w-full h-full" fill="none" stroke="#38BDF8" strokeWidth="1.6">
                                <circle cx="12" cy="12" r="2.2" fill="#38BDF8" />
                                <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
                                <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
                                <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
                            </svg>
                        </div>
                    );
                case 'js':
                    return (
                        <div className={baseClass}>
                            <div className="w-full h-full rounded-lg bg-amber-400 text-slate-950 font-display font-extrabold text-xs flex items-end justify-end p-1">
                                JS
                            </div>
                        </div>
                    );
                case 'tailwind':
                    return (
                        <div className={baseClass}>
                            <svg viewBox="0 0 24 24" className="w-full h-full" fill="#06B6D4">
                                <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.09 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.61 7.15 14.5 6 12 6zM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.09 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.61 13.15 9.5 12 7 12z" />
                            </svg>
                        </div>
                    );
                case 'html':
                    return (
                        <div className={baseClass}>
                            <div className="w-full h-full rounded-lg bg-orange-500 text-white font-display font-extrabold text-[10px] flex items-center justify-center">
                                &lt;/&gt;
                            </div>
                        </div>
                    );
                case 'security':
                    return (
                        <div className={baseClass}>
                            <ShieldCheck className="w-full h-full text-emerald-400" />
                        </div>
                    );
                case 'figma':
                    return (
                        <div className={baseClass}>
                            <svg viewBox="0 0 24 24" className="w-full h-full">
                                <circle cx="15" cy="12" r="3" fill="#1ABCFE" />
                                <path fill="#0ACF83" d="M9 18a3 3 0 0 1 3-3v3a3 3 0 0 1-3 0z" />
                                <path fill="#FF7262" d="M12 3h3a3 3 0 0 1 0 6h-3V3z" />
                                <path fill="#F24E1E" d="M6 6a3 3 0 0 1 3-3h3v6H9a3 3 0 0 1-3-3z" />
                                <path fill="#A259FF" d="M6 12a3 3 0 0 1 3-3h3v6H9a3 3 0 0 1-3-3z" />
                            </svg>
                        </div>
                    );
                case 'git':
                    return (
                        <div className={baseClass}>
                            <Code2 className="w-full h-full text-rose-400" />
                        </div>
                    );
                default:
                    return (
                        <div className={baseClass}>
                            <Sparkles className="w-full h-full text-fuchsia-400" />
                        </div>
                    );
            }
        }

        // =========================================================================
        // UTILITAS AUTO-HAPUS LATAR BELAKANG FOTO (CLIENT-SIDE CANVAS CUTOUT)
        // =========================================================================
        function removeImageBackground(dataUrl) {
            return new Promise((resolve) => {
                const img = new Image();
                img.onload = () => {
                    try {
                        const maxDim = 900;
                        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
                        const w = Math.max(1, Math.round(img.width * scale));
                        const h = Math.max(1, Math.round(img.height * scale));

                        const canvas = document.createElement('canvas');
                        canvas.width = w;
                        canvas.height = h;
                        const ctx = canvas.getContext('2d', { willReadFrequently: true });
                        ctx.drawImage(img, 0, 0, w, h);

                        const imageData = ctx.getImageData(0, 0, w, h);
                        const data = imageData.data;

                        // Ambil sampel warna latar dari sudut & tepi atas/kiri/kanan foto
                        const sampleCoords = [
                            [2, 2],
                            [w - 3, 2],
                            [Math.floor(w * 0.25), 2],
                            [Math.floor(w * 0.75), 2],
                            [2, Math.floor(h * 0.25)],
                            [w - 3, Math.floor(h * 0.25)],
                            [2, Math.floor(h * 0.5)],
                            [w - 3, Math.floor(h * 0.5)]
                        ];

                        const samples = sampleCoords.map(([sx, sy]) => {
                            const idx = (Math.max(0, sy) * w + Math.max(0, sx)) * 4;
                            return [data[idx], data[idx + 1], data[idx + 2]];
                        });

                        const colorDistToSamples = (r, g, b) => {
                            let minD = Infinity;
                            for (let i = 0; i < samples.length; i++) {
                                const dr = r - samples[i][0];
                                const dg = g - samples[i][1];
                                const db = b - samples[i][2];
                                const d = Math.sqrt(dr * dr + dg * dg + db * db);
                                if (d < minD) minD = d;
                            }
                            return minD;
                        };

                        // Flood-fill dari seluruh piksel pinggir gambar agar objek utama di tengah tetap aman
                        const visited = new Uint8Array(w * h);
                        const bgMask = new Uint8Array(w * h);
                        const queue = new Int32Array(w * h);
                        let head = 0;
                        let tail = 0;
                        const threshold = 58;

                        const pushIfBg = (x, y) => {
                            if (x < 0 || x >= w || y < 0 || y >= h) return;
                            const pos = y * w + x;
                            if (visited[pos]) return;
                            visited[pos] = 1;
                            const idx = pos * 4;
                            // Jika sudah transparan (PNG asli), langsung anggap background
                            if (data[idx + 3] < 30) {
                                bgMask[pos] = 1;
                                queue[tail++] = pos;
                                return;
                            }
                            const dist = colorDistToSamples(data[idx], data[idx + 1], data[idx + 2]);
                            if (dist <= threshold) {
                                bgMask[pos] = 1;
                                queue[tail++] = pos;
                            }
                        };

                        for (let x = 0; x < w; x++) {
                            pushIfBg(x, 0);
                            pushIfBg(x, h - 1);
                        }
                        for (let y = 0; y < h; y++) {
                            pushIfBg(0, y);
                            pushIfBg(w - 1, y);
                        }

                        while (head < tail) {
                            const pos = queue[head++];
                            const x = pos % w;
                            const y = (pos - x) / w;
                            pushIfBg(x + 1, y);
                            pushIfBg(x - 1, y);
                            pushIfBg(x, y + 1);
                            pushIfBg(x, y - 1);
                        }

                        // Terapkan transparansi dengan tepi halus (anti-aliasing feathering)
                        for (let y = 0; y < h; y++) {
                            for (let x = 0; x < w; x++) {
                                const pos = y * w + x;
                                const idx = pos * 4;
                                if (bgMask[pos] === 1) {
                                    data[idx + 3] = 0;
                                } else {
                                    // Cek tetangga sekitar untuk memperhalus pinggiran cutout
                                    let bgNeighbors = 0;
                                    for (let dy = -1; dy <= 1; dy++) {
                                        for (let dx = -1; dx <= 1; dx++) {
                                            const nx = x + dx;
                                            const ny = y + dy;
                                            if (nx >= 0 && nx < w && ny >= 0 && ny < h) {
                                                if (bgMask[ny * w + nx] === 1) bgNeighbors++;
                                            }
                                        }
                                    }
                                    if (bgNeighbors > 0) {
                                        const factor = Math.max(0.25, 1 - bgNeighbors * 0.12);
                                        data[idx + 3] = Math.round(data[idx + 3] * factor);
                                    }
                                }
                            }
                        }

                        ctx.putImageData(imageData, 0, 0);
                        resolve(canvas.toDataURL('image/png'));
                    } catch (err) {
                        resolve(dataUrl);
                    }
                };
                img.onerror = () => resolve(dataUrl);
                img.src = dataUrl;
            });
        }

        // =========================================================================
        // KOMPONEN 3D STANDING PHOTO TANPA KOTAK KOLOM TAMBAHAN (ABOUT ME)
        // =========================================================================
        function StandingPhoto3D({ aboutPhoto, rawAboutPhoto, isBgRemoved, onToggleBg, onUploadClick }) {
            const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, shiftX: 0, shiftY: 0 });
            const figureRef = useRef(null);

            const handleMouseMove = (e) => {
                if (!figureRef.current) return;
                const rect = figureRef.current.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                setTilt({
                    rotateX: ((y - centerY) / centerY) * -12,
                    rotateY: ((x - centerX) / centerX) * 14,
                    shiftX: ((x - centerX) / centerX) * 8,
                    shiftY: ((y - centerY) / centerY) * -6
                });
            };

            const handleMouseLeave = () => {
                setTilt({ rotateX: 0, rotateY: 0, shiftX: 0, shiftY: 0 });
            };

            return (
                <div className="relative flex flex-col items-center justify-center perspective-1000 py-2">
                    {/* Cahaya 3D & Bayangan Lantai di Bawah Figur Berdiri */}
                    <div
                        style={{
                            transform: `translateX(${tilt.shiftX * 0.6}px) scale(${1 + Math.abs(tilt.rotateY) * 0.008})`
                        }}
                        className="pointer-events-none absolute -bottom-2 w-44 h-7 rounded-full bg-violet-500/35 dark:bg-violet-400/30 blur-xl transition-transform duration-300"
                    />
                    <div className="pointer-events-none absolute top-1/2 -translate-y-1/2 w-56 h-72 rounded-full bg-gradient-to-tr from-violet-600/20 via-fuchsia-500/15 to-indigo-500/20 blur-3xl" />

                    {/* Figur Foto Berdiri 3D Langsung Tanpa Kotak/Bingkai */}
                    <div
                        ref={figureRef}
                        onMouseMove={handleMouseMove}
                        onMouseLeave={handleMouseLeave}
                        onClick={onUploadClick}
                        title="Click to upload your standing photo (background removed automatically)"
                        style={{
                            transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg) translate3d(${tilt.shiftX}px, ${tilt.shiftY}px, 36px)`
                        }}
                        className="group relative z-20 w-64 sm:w-80 lg:w-[23rem] h-[25rem] sm:h-[30rem] lg:h-[33rem] lg:-mx-12 lg:-my-8 flex items-end justify-center cursor-pointer transition-transform duration-200 ease-out preserve-3d select-none"
                    >
                        {aboutPhoto ? (
                            <img
                                src={isBgRemoved ? aboutPhoto : rawAboutPhoto}
                                alt="Dayang Aisyah Standing"
                                className="w-full h-full object-contain object-bottom drop-shadow-[0_26px_34px_rgba(109,40,217,0.55)] transition-transform duration-500 group-hover:scale-105"
                            />
                        ) : (
                            /* Ilustrasi Figur Berdiri 3D Full-Body Tanpa Kotak Bingkai */
                            <svg
                                viewBox="0 0 220 380"
                                className="w-full h-full overflow-visible drop-shadow-[0_24px_26px_rgba(88,28,135,0.45)] transition-transform duration-500 group-hover:scale-105"
                            >
                                <defs>
                                    <linearGradient id="blazer3d" x1="0%" y1="0%" x2="100%" y2="100%">
                                        <stop offset="0%" stopColor="#312E81" />
                                        <stop offset="55%" stopColor="#1E1B4B" />
                                        <stop offset="100%" stopColor="#0F172A" />
                                    </linearGradient>
                                    <linearGradient id="trousers3d" x1="0%" y1="0%" x2="100%" y2="0%">
                                        <stop offset="0%" stopColor="#1E293B" />
                                        <stop offset="50%" stopColor="#0F172A" />
                                        <stop offset="100%" stopColor="#020617" />
                                    </linearGradient>
                                    <linearGradient id="hijab3d" x1="0%" y1="0%" x2="100%" y2="100%">
                                        <stop offset="0%" stopColor="#4C1D95" />
                                        <stop offset="100%" stopColor="#1E1B4B" />
                                    </linearGradient>
                                </defs>

                                {/* Kaki & Sepatu */}
                                <path d="M84 235 L78 352 L96 352 L105 245 Z" fill="url(#trousers3d)" />
                                <path d="M115 245 L124 352 L142 352 L136 235 Z" fill="url(#trousers3d)" />
                                <ellipse cx="86" cy="356" rx="14" ry="6" fill="#7C3AED" />
                                <ellipse cx="134" cy="356" rx="14" ry="6" fill="#7C3AED" />

                                {/* Lengan Kiri & Kanan */}
                                <path d="M68 122 C52 154, 52 192, 64 222 L77 218 C69 190, 70 158, 82 132 Z" fill="url(#blazer3d)" />
                                <path d="M152 122 C168 154, 168 192, 156 222 L143 218 C151 190, 150 158, 138 132 Z" fill="url(#blazer3d)" />
                                <circle cx="70" cy="224" r="6.5" fill="#F6C8B1" />
                                <circle cx="150" cy="224" r="6.5" fill="#F6C8B1" />

                                {/* Badan / Blazer Berdiri */}
                                <path d="M74 114 L146 114 L154 238 L66 238 Z" fill="url(#blazer3d)" />
                                {/* Inner Putih */}
                                <path d="M96 114 L110 182 L124 114 Z" fill="#F8FAFC" />
                                {/* Aksen Pin Ungu */}
                                <circle cx="131" cy="144" r="3.5" fill="#A78BFA" />

                                {/* Hijab & Kepala */}
                                <path d="M74 68 C74 34, 90 20, 110 20 C130 20, 146 34, 146 68 C146 96, 138 118, 126 124 L94 124 C82 118, 74 96, 74 68 Z" fill="url(#hijab3d)" />
                                <ellipse cx="110" cy="70" rx="22" ry="27" fill="#F6C8B1" />

                                {/* Wajah */}
                                <path d="M95 60 Q100 57 105 59" stroke="#1E293B" strokeWidth="2" fill="none" strokeLinecap="round" />
                                <path d="M115 59 Q120 57 125 60" stroke="#1E293B" strokeWidth="2" fill="none" strokeLinecap="round" />
                                <circle cx="100" cy="66" r="2.7" fill="#1E293B" />
                                <circle cx="120" cy="66" r="2.7" fill="#1E293B" />
                                <circle cx="101" cy="65" r="0.9" fill="#FFFFFF" />
                                <circle cx="121" cy="65" r="0.9" fill="#FFFFFF" />
                                <path d="M110 68 L108 76 L112 77" stroke="#D99B82" strokeWidth="1.5" fill="none" strokeLinecap="round" />
                                <path d="M102 84 Q110 90 118 84" stroke="#BE185D" strokeWidth="2.1" fill="none" strokeLinecap="round" />
                            </svg>
                        )}

                        {/* Tombol Kontrol Melayang Saat Hover (Ganti Foto & Toggle Hapus Latar) */}
                        <div className="absolute bottom-3 flex flex-wrap items-center justify-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button
                                type="button"
                                onClick={onUploadClick}
                                className="px-3 py-1.5 rounded-full bg-slate-950/80 hover:bg-violet-600 border border-violet-400/40 backdrop-blur-md text-[11px] font-semibold text-white flex items-center gap-1.5 shadow-lg transition-colors"
                            >
                                <Upload className="w-3.5 h-3.5 text-violet-300" />
                                <span>{aboutPhoto ? 'Change Photo' : 'Upload Standing Photo'}</span>
                            </button>

                            {aboutPhoto && (
                                <button
                                    type="button"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        onToggleBg();
                                    }}
                                    className="px-3 py-1.5 rounded-full bg-slate-950/80 hover:bg-fuchsia-600 border border-fuchsia-400/40 backdrop-blur-md text-[11px] font-semibold text-white flex items-center gap-1 shadow-lg transition-colors"
                                >
                                    <Sparkles className="w-3 h-3 text-fuchsia-300" />
                                    <span>{isBgRemoved ? 'BG: Removed' : 'BG: Original'}</span>
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            );
        }

        // =========================================================================
        // KOMPONEN 3D LANYARD ID CARD INTERAKTIF (HERO)
        // =========================================================================
        function LanyardIdCard3D({ idPhoto, onUploadClick }) {
            const [flipped, setFlipped] = useState(false);
            const [tilt, setTilt] = useState({ x: 0, y: 0 });
            const cardRef = useRef(null);

            const handleMouseMove = (e) => {
                if (!cardRef.current) return;
                const rect = cardRef.current.getBoundingClientRect();
                const x = (e.clientX - rect.left) / rect.width - 0.5;
                const y = (e.clientY - rect.top) / rect.height - 0.5;
                setTilt({ x: -y * 16, y: x * 20 });
            };

            const handleMouseLeave = () => {
                setTilt({ x: 0, y: 0 });
            };

            return (
                <div className="flex flex-col items-center select-none animate-lanyard-swing">
                    {/* Tali Lanyard & Klip */}
                    <div className="w-10 h-14 bg-gradient-to-b from-violet-700 via-violet-600 to-indigo-700 rounded-b-lg shadow-md flex flex-col items-center justify-end pb-1.5 border-x border-violet-400/30">
                        <span className="text-[7px] font-mono tracking-widest text-violet-100/80 uppercase">ID PASS</span>
                    </div>
                    <div className="w-4 h-3 bg-slate-400 dark:bg-slate-600 rounded-xs -mt-0.5 shadow" />

                    {/* Kartu ID 3D */}
                    <div
                        ref={cardRef}
                        onMouseMove={handleMouseMove}
                        onMouseLeave={handleMouseLeave}
                        onClick={() => setFlipped((prev) => !prev)}
                        className="perspective-1000 w-64 sm:w-72 h-96 cursor-pointer mt-0.5"
                    >
                        <div
                            style={{
                                transform: `rotateX(${tilt.x}deg) rotateY(${flipped ? 180 + tilt.y : tilt.y}deg)`
                            }}
                            className="relative w-full h-full transition-transform duration-500 ease-out preserve-3d"
                        >
                            {/* SISI DEPAN KARTU */}
                            <div className="backface-hidden absolute inset-0 rounded-3xl border border-slate-200/80 dark:border-violet-500/30 bg-white/85 dark:bg-slate-900/85 backdrop-blur-xl shadow-2xl shadow-violet-950/30 p-5 flex flex-col justify-between overflow-hidden">
                                <div className="flex items-center justify-between">
                                    <span className="px-2.5 py-1 rounded-full bg-violet-500/15 text-violet-500 text-[10px] font-bold tracking-wider uppercase">
                                        AI &amp; InfoSec
                                    </span>
                                    <button
                                        type="button"
                                        title="Flip Card"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            setFlipped((prev) => !prev);
                                        }}
                                        className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-violet-500 transition-colors"
                                    >
                                        <RotateCw className="w-3.5 h-3.5" />
                                    </button>
                                </div>

                                {/* Foto ID Card */}
                                <div className="relative mx-auto w-32 h-32 rounded-2xl overflow-hidden border-2 border-violet-500/40 bg-gradient-to-br from-violet-600/20 to-indigo-600/20 flex items-center justify-center group">
                                    {idPhoto ? (
                                        <img src={idPhoto} alt="Dayang Aisyah" className="w-full h-full object-cover" />
                                    ) : (
                                        <div className="text-center p-2">
                                            <div className="w-12 h-12 mx-auto rounded-full bg-violet-600 text-white font-display font-extrabold text-lg flex items-center justify-center shadow">
                                                DA
                                            </div>
                                            <span className="block text-[10px] text-slate-400 mt-1.5">Tap to upload</span>
                                        </div>
                                    )}
                                    <button
                                        type="button"
                                        onClick={onUploadClick}
                                        className="absolute inset-0 bg-slate-950/70 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-white text-[11px] font-semibold gap-1"
                                    >
                                        <Upload className="w-4 h-4 text-violet-400" />
                                        <span>Change Photo</span>
                                    </button>
                                </div>

                                <div className="text-center">
                                    <h3 className="font-display font-extrabold text-lg tracking-tight">
                                        DAYANG AISYAH
                                    </h3>
                                    <p className="text-xs text-violet-500 font-semibold mt-0.5">
                                        Informatics • AI Researcher
                                    </p>
                                    <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                                        IEEE &amp; SINTA 2 Author • UI/UX
                                    </p>
                                </div>

                                <div className="pt-2.5 border-t border-slate-200/70 dark:border-slate-800/70 flex items-center justify-between text-[10px] font-mono text-slate-400">
                                    <span>ID: DA-2026-IF</span>
                                    <span className="text-emerald-400 font-semibold">● ACTIVE</span>
                                </div>
                            </div>

                            {/* SISI BELAKANG KARTU */}
                            <div className="backface-hidden rotate-y-180 absolute inset-0 rounded-3xl border border-violet-500/30 bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-950 text-slate-100 shadow-2xl p-6 flex flex-col justify-between">
                                <div className="flex items-center justify-between">
                                    <span className="text-[10px] font-mono uppercase tracking-widest text-violet-300">
                                        PROFILE HIGHLIGHTS
                                    </span>
                                    <RotateCw className="w-3.5 h-3.5 text-violet-400" />
                                </div>

                                <div className="space-y-3 text-xs">
                                    <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                                        <div className="text-[10px] text-violet-300 uppercase font-bold">Research Focus</div>
                                        <div className="font-semibold mt-0.5">Deep Learning &amp; Computer Vision</div>
                                    </div>
                                    <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                                        <div className="text-[10px] text-violet-300 uppercase font-bold">Experience</div>
                                        <div className="font-semibold mt-0.5">Persandian Diskominfo-SP &amp; Lab AI</div>
                                    </div>
                                    <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                                        <div className="text-[10px] text-violet-300 uppercase font-bold">Location</div>
                                        <div className="font-semibold mt-0.5">Dompu, NTB &amp; Makassar</div>
                                    </div>
                                </div>

                                <div className="text-center text-[10px] text-slate-400">
                                    Click card to flip back
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            );
        }

        // =========================================================================
        // KOMPONEN UTAMA APLIKASI (APP)
        // =========================================================================
        function App() {
            const [darkMode, setDarkMode] = useState(true);
            const [activeTab, setActiveTab] = useState('projects');
            const [idPhoto, setIdPhoto] = useState(null);
            const [aboutPhoto, setAboutPhoto] = useState(null);
            const [rawAboutPhoto, setRawAboutPhoto] = useState(null);
            const [isAboutBgRemoved, setIsAboutBgRemoved] = useState(true);
            const [projectPhotos, setProjectPhotos] = useState({});
            const [certPhotos, setCertPhotos] = useState({});
            const [selectedCert, setSelectedCert] = useState(null);
            const [achScattered, setAchScattered] = useState(false);
            const [techScattered, setTechScattered] = useState(false);
            const [burstingAchievement, setBurstingAchievement] = useState(null);
            const [toastMessage, setToastMessage] = useState('');

            const canvasRef = useRef(null);
            const fileInputRef = useRef(null);
            const uploadTargetRef = useRef({ id: null, category: null });
            const toastTimeoutRef = useRef(null);

            const showToast = useCallback((msg) => {
                setToastMessage(msg);
                if (toastTimeoutRef.current) clearTimeout(toastTimeoutRef.current);
                toastTimeoutRef.current = setTimeout(() => setToastMessage(''), 3000);
            }, []);

            // Sinkronisasi kelas dark mode pada <html>
            useEffect(() => {
                const html = document.documentElement;
                if (darkMode) {
                    html.classList.add('dark');
                } else {
                    html.classList.remove('dark');
                }
            }, [darkMode]);

            useEffect(() => {
                const revealElements = document.querySelectorAll('[data-scroll-reveal]');
                const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

                if (prefersReducedMotion || !('IntersectionObserver' in window)) {
                    revealElements.forEach((element) => element.classList.add('is-visible'));
                    return;
                }

                const observer = new IntersectionObserver((entries, currentObserver) => {
                    entries.forEach((entry) => {
                        if (entry.isIntersecting) {
                            entry.target.classList.add('is-visible');
                            currentObserver.unobserve(entry.target);
                        }
                    });
                }, {
                    threshold: 0.12,
                    rootMargin: '0px 0px -32px 0px'
                });

                revealElements.forEach((element, index) => {
                    element.style.setProperty('--scroll-reveal-delay', `${(index % 5) * 55}ms`);
                    observer.observe(element);
                });

                return () => observer.disconnect();
            }, [activeTab]);

            // Latar Belakang Langit Bintang & Bintang Jatuh (Canvas)
            useEffect(() => {
                const canvas = canvasRef.current;
                if (!canvas) return;
                const ctx = canvas.getContext('2d');
                let animationFrameId;
                let width = (canvas.width = window.innerWidth);
                let height = (canvas.height = window.innerHeight);

                const stars = Array.from({ length: 85 }, () => ({
                    x: Math.random() * width,
                    y: Math.random() * height,
                    r: Math.random() * 1.4 + 0.3,
                    alpha: Math.random() * 0.7 + 0.2,
                    twinkle: Math.random() * 0.02 + 0.005
                }));

                const bubbles = Array.from({ length: 18 }, () => ({
                    x: Math.random() * width,
                    y: Math.random() * height,
                    r: Math.random() * 8 + 4,
                    rise: Math.random() * 0.22 + 0.08,
                    drift: (Math.random() - 0.5) * 0.12,
                    phase: Math.random() * Math.PI * 2,
                    alpha: Math.random() * 0.22 + 0.14
                }));
                const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

                const shootingStars = [];
                const spawnShootingStar = () => {
                    shootingStars.push({
                        x: Math.random() * width * 0.85,
                        y: Math.random() * height * 0.35,
                        len: Math.random() * 90 + 60,
                        speed: Math.random() * 7 + 6,
                        alpha: 1
                    });
                };

                const handleResize = () => {
                    width = canvas.width = window.innerWidth;
                    height = canvas.height = window.innerHeight;
                };
                window.addEventListener('resize', handleResize);

                let frameCount = 0;
                const render = () => {
                    ctx.clearRect(0, 0, width, height);
                    frameCount++;

                    if (frameCount % 170 === 0 && shootingStars.length < 2) {
                        spawnShootingStar();
                    }

                    // Gambar bintang berkelip
                    for (const s of stars) {
                        s.alpha += s.twinkle;
                        if (s.alpha > 0.95 || s.alpha < 0.2) s.twinkle *= -1;
                        ctx.beginPath();
                        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
                        ctx.fillStyle = darkMode
                            ? `rgba(216, 180, 254, ${s.alpha})`
                            : `rgba(124, 58, 237, ${s.alpha * 0.35})`;
                        ctx.fill();
                    }

                    // Gelembung ungu transparan yang bergerak perlahan di seluruh halaman
                    for (const bubble of bubbles) {
                        if (!prefersReducedMotion) {
                            bubble.y -= bubble.rise;
                            bubble.phase += 0.012;
                            bubble.x += bubble.drift + Math.sin(bubble.phase) * 0.08;

                            if (bubble.y < -bubble.r) {
                                bubble.y = height + bubble.r;
                                bubble.x = Math.random() * width;
                            }
                            if (bubble.x < -bubble.r) bubble.x = width + bubble.r;
                            if (bubble.x > width + bubble.r) bubble.x = -bubble.r;
                        }

                        const opacity = darkMode ? bubble.alpha : bubble.alpha * 0.65;
                        ctx.beginPath();
                        ctx.arc(bubble.x, bubble.y, bubble.r, 0, Math.PI * 2);
                        ctx.fillStyle = darkMode
                            ? `rgba(139, 92, 246, ${opacity * 0.12})`
                            : `rgba(124, 58, 237, ${opacity * 0.08})`;
                        ctx.fill();
                        ctx.strokeStyle = darkMode
                            ? `rgba(196, 181, 253, ${opacity * 0.7})`
                            : `rgba(124, 58, 237, ${opacity * 0.55})`;
                        ctx.lineWidth = 0.8;
                        ctx.stroke();

                        ctx.beginPath();
                        ctx.arc(
                            bubble.x - bubble.r * 0.3,
                            bubble.y - bubble.r * 0.32,
                            bubble.r * 0.16,
                            0,
                            Math.PI * 2
                        );
                        ctx.fillStyle = `rgba(255, 255, 255, ${opacity * 0.7})`;
                        ctx.fill();
                    }

                    // Gambar bintang jatuh
                    for (let i = shootingStars.length - 1; i >= 0; i--) {
                        const ss = shootingStars[i];
                        ss.x += ss.speed;
                        ss.y += ss.speed * 0.55;
                        ss.alpha -= 0.015;

                        const grad = ctx.createLinearGradient(
                            ss.x,
                            ss.y,
                            ss.x - ss.len,
                            ss.y - ss.len * 0.55
                        );
                        grad.addColorStop(
                            0,
                            darkMode
                                ? `rgba(245, 208, 254, ${Math.max(0, ss.alpha)})`
                                : `rgba(109, 40, 217, ${Math.max(0, ss.alpha * 0.5)})`
                        );
                        grad.addColorStop(1, 'rgba(139, 92, 246, 0)');

                        ctx.strokeStyle = grad;
                        ctx.lineWidth = 1.6;
                        ctx.beginPath();
                        ctx.moveTo(ss.x, ss.y);
                        ctx.lineTo(ss.x - ss.len, ss.y - ss.len * 0.55);
                        ctx.stroke();

                        if (ss.alpha <= 0 || ss.x > width + 120 || ss.y > height + 120) {
                            shootingStars.splice(i, 1);
                        }
                    }

                    animationFrameId = requestAnimationFrame(render);
                };

                render();
                return () => {
                    cancelAnimationFrame(animationFrameId);
                    window.removeEventListener('resize', handleResize);
                };
            }, [darkMode]);

            const triggerUpload = (id, category, e) => {
                if (e) e.stopPropagation();
                uploadTargetRef.current = { id, category };
                if (fileInputRef.current) {
                    fileInputRef.current.value = '';
                    fileInputRef.current.click();
                }
            };

            const handleFileChange = (e) => {
                const file = e.target.files?.[0];
                if (!file) return;
                const reader = new FileReader();
                reader.onload = async () => {
                    const dataUrl = reader.result;
                    const { id, category } = uploadTargetRef.current;
                    if (category === 'idcard') {
                        setIdPhoto(dataUrl);
                        showToast('ID Card photo updated!');
                    } else if (category === 'about') {
                        setRawAboutPhoto(dataUrl);
                        const cutoutUrl = await removeImageBackground(dataUrl);
                        setAboutPhoto(cutoutUrl);
                        setIsAboutBgRemoved(true);
                        showToast('Standing photo uploaded & background removed ✨');
                    } else if (category === 'project' && id) {
                        setProjectPhotos((prev) => ({ ...prev, [id]: dataUrl }));
                        showToast('Project preview image uploaded!');
                    } else if (category === 'cert' && id) {
                        setCertPhotos((prev) => ({ ...prev, [id]: dataUrl }));
                        showToast('Certificate image uploaded!');
                    }
                };
                reader.readAsDataURL(file);
            };

            const triggerAchievementBurst = (id) => {
                setBurstingAchievement({ id, key: Date.now() });
            };

            const handleContactSubmit = (e) => {
                e.preventDefault();
                e.target.reset();
                showToast('Message sent! Thanks for reaching out ✨');
            };

            return (
                <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 relative overflow-x-hidden">
                    {/* Input File Tersembunyi untuk Upload Foto */}
                    <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        onChange={handleFileChange}
                        className="hidden"
                    />

                    {/* Canvas Bintang Jatuh */}
                    <canvas
                        ref={canvasRef}
                        className="pointer-events-none fixed inset-0 z-0"
                    />

                    {/* ============================================================= */}
                    {/* HEADER / NAVBAR CENTERED CLEAN & BLUR                         */}
                    {/* ============================================================= */}
                    <header className="sticky top-0 z-40 w-full backdrop-blur-xl bg-white/65 dark:bg-slate-950/60 border-b border-slate-200/50 dark:border-slate-800/50">
                        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-center relative">
                            <nav className="flex items-center justify-center gap-5 sm:gap-8 text-xs sm:text-sm font-semibold tracking-wide">
                                <a
                                    href="#home"
                                    className="text-slate-700 dark:text-slate-200 hover:text-violet-500 dark:hover:text-violet-400 transition-colors"
                                >
                                    Home
                                </a>
                                <a
                                    href="#about"
                                    className="text-slate-700 dark:text-slate-200 hover:text-violet-500 dark:hover:text-violet-400 transition-colors"
                                >
                                    About
                                </a>
                                <a
                                    href="#portfolio"
                                    className="text-slate-700 dark:text-slate-200 hover:text-violet-500 dark:hover:text-violet-400 transition-colors"
                                >
                                    Portfolio
                                </a>
                                <a
                                    href="#contact"
                                    className="text-slate-700 dark:text-slate-200 hover:text-violet-500 dark:hover:text-violet-400 transition-colors"
                                >
                                    Contact
                                </a>
                            </nav>

                            {/* Tombol Toggle Tema */}
                            <button
                                type="button"
                                onClick={() => setDarkMode((prev) => !prev)}
                                aria-label="Toggle theme"
                                className="absolute right-4 sm:right-6 p-2 rounded-xl border border-slate-200/70 dark:border-slate-800/70 bg-white/70 dark:bg-slate-900/70 backdrop-blur-md text-slate-600 dark:text-slate-300 hover:border-violet-500/50 transition-colors"
                            >
                                {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-violet-600" />}
                            </button>
                        </div>
                    </header>

                    {/* ============================================================= */}
                    {/* 1. HERO SECTION                                               */}
                    {/* ============================================================= */}
                    <section id="home" className="relative z-10 py-14 sm:py-20">
                        <div data-scroll-reveal className="max-w-5xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                            <div className="lg:col-span-7 text-center lg:text-left space-y-5">
                                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-violet-500/30 bg-violet-500/10 text-violet-500 dark:text-violet-300 text-xs font-semibold">
                                    <Sparkles className="w-3.5 h-3.5" />
                                    <span>Hey there! Welcome to my space ✨</span>
                                </div>

                                <h1 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight leading-[1.15]">
                                    Hi, I&apos;m{' '}
                                    <span className="bg-gradient-to-r from-violet-500 via-fuchsia-500 to-indigo-500 bg-clip-text text-transparent">
                                        Dayang Aisyah
                                    </span>
                                </h1>

                                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl mx-auto lg:mx-0">
                                    An Informatics enthusiast passionate about <span className="font-semibold text-slate-900 dark:text-white">Artificial Intelligence</span>, <span className="font-semibold text-slate-900 dark:text-white">IEEE &amp; SINTA 2</span> research publications, and crafting clean, interactive digital experiences.
                                </p>
                            </div>

                            <div className="lg:col-span-5 flex justify-center">
                                <LanyardIdCard3D
                                    idPhoto={idPhoto}
                                    onUploadClick={(e) => triggerUpload('id-card', 'idcard', e)}
                                />
                            </div>
                        </div>
                    </section>

                    {/* ============================================================= */}
                    {/* 2. ABOUT ME (FOTO BERDIRI 3D TANPA KOLOM KOTAK + KIRI & KANAN) */}
                    {/* ============================================================= */}
                    <section id="about" className="relative z-10 py-16 border-t border-slate-200/70 dark:border-slate-800/70">
                        <div data-scroll-reveal className="max-w-5xl mx-auto px-4 sm:px-6 space-y-10">
                            <div className="text-center max-w-xl mx-auto">
                                <span className="text-xs font-bold uppercase tracking-wider text-violet-500">
                                    About Me
                                </span>
                                <h2 className="font-display font-extrabold text-2xl sm:text-3xl mt-1">
                                    Learn, Explore &amp; Build Something Cool
                                </h2>
                            </div>

                            {/* Left (Bio) — Center (3D Standing Photo without Box) — Right (Experience) */}
                            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                                {/* LEFT SIDE */}
                                <div className="lg:col-span-4 relative z-10 space-y-4">
                                    <div className="p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800/80 bg-white/70 dark:bg-slate-900/55 backdrop-blur-lg">
                                        <span className="text-[11px] font-bold uppercase tracking-wider text-violet-500">
                                            Who Am I?
                                        </span>
                                        <p className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                                            Hi! I&apos;m <span className="font-semibold text-slate-900 dark:text-white">Dayang Aisyah</span>, an Informatics enthusiast focused on <span className="font-semibold text-slate-900 dark:text-white">AI &amp; Computer Vision</span> research with publications in IEEE proceedings and SINTA 2 accredited journals.
                                        </p>
                                    </div>

                                    <div className="p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800/80 bg-white/70 dark:bg-slate-900/55 backdrop-blur-lg">
                                        <span className="text-[11px] font-bold uppercase tracking-wider text-violet-500">
                                            What I Love Doing
                                        </span>
                                        <p className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                                            I love exploring Information Security (InfoSec), designing clean UI/UX, and building modern web applications that feel effortless to use.
                                        </p>
                                    </div>
                                </div>

                                {/* CENTER: 3D STANDING PHOTO */}
                                <div className="lg:col-span-4 relative z-20 flex items-center justify-center order-first lg:order-none overflow-visible">
                                    <StandingPhoto3D
                                        aboutPhoto={aboutPhoto}
                                        rawAboutPhoto={rawAboutPhoto}
                                        isBgRemoved={isAboutBgRemoved}
                                        onToggleBg={() => setIsAboutBgRemoved((prev) => !prev)}
                                        onUploadClick={(e) => triggerUpload('about-profile', 'about', e)}
                                    />
                                </div>

                                {/* RIGHT SIDE */}
                                <div className="lg:col-span-4 relative z-10 space-y-4">
                                    <div className="p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800/80 bg-white/70 dark:bg-slate-900/55 backdrop-blur-lg">
                                        <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-violet-500 mb-1.5">
                                            <ShieldCheck className="w-4 h-4" />
                                            <span>Internship</span>
                                        </div>
                                        <h3 className="font-display font-bold text-sm sm:text-base">
                                            Cryptography &amp; InfoSec Division
                                        </h3>
                                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                                            Diskominfo-SP South Sulawesi Province
                                        </p>
                                    </div>

                                    <div className="p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800/80 bg-white/70 dark:bg-slate-900/55 backdrop-blur-lg">
                                        <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-violet-500 mb-1.5">
                                            <Briefcase className="w-4 h-4" />
                                            <span>Lab Assistant</span>
                                        </div>
                                        <h3 className="font-display font-bold text-sm sm:text-base">
                                            AI &amp; Algorithms Lab Assistant
                                        </h3>
                                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                                            Informatics Department — Unismuh Makassar
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* 3 Stat Cards */}
                            <div className="grid grid-cols-3 gap-4">
                                <div className="p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800/80 bg-white/70 dark:bg-slate-900/55 backdrop-blur-lg text-center">
                                    <div className="font-display font-extrabold text-2xl sm:text-3xl text-violet-500">2</div>
                                    <div className="text-xs font-semibold mt-1">Projects</div>
                                </div>
                                <div className="p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800/80 bg-white/70 dark:bg-slate-900/55 backdrop-blur-lg text-center">
                                    <div className="font-display font-extrabold text-2xl sm:text-3xl text-violet-500">{CERTIFICATES.length}</div>
                                    <div className="text-xs font-semibold mt-1">Certificates</div>
                                </div>
                                <div className="p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800/80 bg-white/70 dark:bg-slate-900/55 backdrop-blur-lg text-center">
                                    <div className="font-display font-extrabold text-2xl sm:text-3xl text-violet-500">3</div>
                                    <div className="text-xs font-semibold mt-1">Achievements</div>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* ============================================================= */}
                    {/* 3. PORTFOLIO SECTION (4 TABS: PROJECTS, CERTIFICATES, ACHIEVEMENTS, TECH STACK) */}
                    {/* ============================================================= */}
                    <section id="portfolio" className="relative z-10 py-16 border-t border-slate-200/70 dark:border-slate-800/70">
                        <div data-scroll-reveal className="max-w-5xl mx-auto px-4 sm:px-6">
                            <div className="text-center max-w-xl mx-auto mb-8">
                                <span className="text-xs font-bold uppercase tracking-wider text-violet-500">
                                    Portfolio Showcase
                                </span>
                                <h2 className="font-display font-extrabold text-2xl sm:text-3xl mt-1">
                                    Projects, Certificates &amp; Skills
                                </h2>
                            </div>

                            {/* Tab Bar Simple */}
                            <div className="flex flex-wrap justify-center gap-2 mb-8">
                                {[
                                    { id: 'projects', label: 'Projects', icon: FolderKanban },
                                    { id: 'certificates', label: 'Certificates', icon: Award },
                                    { id: 'achievements', label: 'Achievements', icon: Trophy },
                                    { id: 'techstack', label: 'Tech Stack', icon: Code2 }
                                ].map((tab) => {
                                    const IconComp = tab.icon;
                                    const active = activeTab === tab.id;
                                    return (
                                        <button
                                            key={tab.id}
                                            type="button"
                                            onClick={() => setActiveTab(tab.id)}
                                            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold border backdrop-blur-md transition-all ${
                                                active
                                                    ? 'bg-violet-600/90 border-violet-500 text-white shadow-md shadow-violet-600/20'
                                                    : 'border-slate-200/80 dark:border-slate-800/80 bg-white/70 dark:bg-slate-900/55 text-slate-600 dark:text-slate-300 hover:border-violet-500/40'
                                            }`}
                                        >
                                            <IconComp className="w-3.5 h-3.5" />
                                            <span>{tab.label}</span>
                                        </button>
                                    );
                                })}
                            </div>

                            {/* TAB 1: PROJECTS (1 GAMBAR UTAMA TIAP PROJECT + HOVER ZOOM LANGSUNG TANPA KLIK) */}
                            {activeTab === 'projects' && (
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
                                    {PROJECTS.map((project) => {
                                        const shot = project.preview;
                                        const uploadedImg = projectPhotos[shot.id];
                                        return (
                                            <div
                                                key={project.id}
                                                data-scroll-reveal
                                                className="group/card p-4 rounded-2xl border border-slate-200/80 dark:border-slate-800/80 bg-white/70 dark:bg-slate-900/55 backdrop-blur-lg flex flex-col justify-between transition-all duration-500 hover:border-violet-500/60 hover:shadow-xl hover:shadow-violet-500/10"
                                            >
                                                <div>
                                                    {/* 1 Gambar Utama Proyek (Langsung Zoom saat kursor diarahkan) */}
                                                    <div
                                                        className="group relative h-44 sm:h-48 w-full mb-3.5 rounded-xl overflow-hidden border border-slate-200/70 dark:border-slate-700/70 transition-all duration-500 group-hover/card:scale-[1.06] group-hover/card:z-20 group-hover/card:shadow-2xl group-hover/card:shadow-violet-950/50"
                                                    >
                                                        {uploadedImg ? (
                                                            <img
                                                                src={uploadedImg}
                                                                alt={shot.caption}
                                                                className="w-full h-full object-cover scale-100 group-hover:scale-125 transition-transform duration-700 ease-out"
                                                            />
                                                        ) : (
                                                            <div
                                                                className={`w-full h-full bg-gradient-to-br ${shot.accent} p-4 flex flex-col justify-between scale-100 group-hover:scale-115 transition-transform duration-700 ease-out`}
                                                            >
                                                                <div className="flex items-center gap-1.5">
                                                                    <span className="w-2 h-2 rounded-full bg-rose-400" />
                                                                    <span className="w-2 h-2 rounded-full bg-amber-400" />
                                                                    <span className="w-2 h-2 rounded-full bg-emerald-400" />
                                                                </div>
                                                                <div>
                                                                    <div className="font-display font-bold text-sm text-white leading-tight line-clamp-1">
                                                                        {shot.mockupTitle}
                                                                    </div>
                                                                    <div className="text-[11px] text-slate-300/90 mt-0.5 line-clamp-1">
                                                                        {shot.mockupSub}
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        )}

                                                        <button
                                                            type="button"
                                                            title="Upload Project Image"
                                                            onClick={(e) => triggerUpload(shot.id, 'project', e)}
                                                            className="absolute top-2 right-2 p-1.5 rounded-lg bg-slate-950/75 hover:bg-violet-600 text-white opacity-0 group-hover:opacity-100 transition-opacity"
                                                        >
                                                            <Upload className="w-3.5 h-3.5" />
                                                        </button>
                                                    </div>

                                                    <div className="flex items-center justify-between gap-2 mb-1.5">
                                                        <span className="px-2 py-0.5 rounded-md bg-violet-500/15 text-violet-500 text-[10px] font-semibold">
                                                            {project.badge}
                                                        </span>
                                                        <div className="flex items-center gap-1">
                                                            {project.tags.map((t) => (
                                                                <span
                                                                    key={t}
                                                                    className="text-[10px] text-slate-400 font-mono"
                                                                >
                                                                    #{t}
                                                                </span>
                                                            ))}
                                                        </div>
                                                    </div>

                                                    <h3 className="font-display font-bold text-sm sm:text-base">
                                                        {project.title}
                                                    </h3>
                                                    <p className="mt-1 text-xs text-slate-600 dark:text-slate-400 line-clamp-2">
                                                        {project.description}
                                                    </p>
                                                </div>

                                                <div className="mt-3 pt-2.5 border-t border-slate-200/70 dark:border-slate-800/70 flex items-center justify-end">
                                                    <a
                                                        href={project.url}
                                                        target={project.url.startsWith('http') ? '_blank' : undefined}
                                                        rel={project.url.startsWith('http') ? 'noopener noreferrer' : undefined}
                                                        className="inline-flex items-center gap-1 text-xs font-semibold text-violet-500 hover:underline"
                                                    >
                                                        <span>Detail</span>
                                                        <ExternalLink className="w-3.5 h-3.5" />
                                                    </a>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            )}

                            {/* TAB 2: CERTIFICATES (GAMBAR BERSIH + JUDUL SINGKAT, BERGULIR KE KIRI & KE KANAN) */}
                            {activeTab === 'certificates' && (() => {
                                const mtcnaCertificate = CERTIFICATES.find((cert) => cert.id === 'cert-mtcna');
                                const otherCertificates = CERTIFICATES.filter((cert) => cert.id !== 'cert-mtcna');
                                const row1 = [...otherCertificates, ...otherCertificates];
                                const reversedCertificates = otherCertificates.slice().reverse();
                                const row2 = [...reversedCertificates, ...reversedCertificates];

                                return (
                                    <div className="space-y-6">
                                        {mtcnaCertificate && (
                                            <article data-scroll-reveal className="group grid gap-5 lg:grid-cols-2 p-5 sm:p-6 rounded-2xl border border-violet-300/70 dark:border-violet-700/50 bg-white/80 dark:bg-slate-900/70 shadow-lg shadow-violet-950/10 transition-all duration-500 hover:-translate-y-1 hover:border-violet-500/70 hover:shadow-xl hover:shadow-violet-500/10">
                                                <div className="flex flex-col justify-center">
                                                    <span className="text-xs font-bold uppercase tracking-wider text-violet-500">
                                                        Featured Certificate
                                                    </span>
                                                    <h3 className="font-display font-extrabold text-xl sm:text-2xl mt-2">
                                                        {mtcnaCertificate.title}
                                                    </h3>
                                                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                                                        {mtcnaCertificate.issuer}
                                                    </p>
                                                    <p className="text-sm text-slate-600 dark:text-slate-300 mt-4 leading-relaxed">
                                                        {mtcnaCertificate.details}
                                                    </p>
                                                    <a
                                                        href={mtcnaCertificate.file}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="mt-5 inline-flex w-fit items-center gap-2 px-4 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-sm font-semibold transition-colors"
                                                    >
                                                        <ExternalLink className="w-4 h-4" />
                                                        Open MTCNA Certificate PDF
                                                    </a>
                                                </div>
                                                <div className="animate-lanyard-swing overflow-hidden rounded-xl border border-slate-200 dark:border-slate-700 bg-white">
                                                    <iframe
                                                        src={`${mtcnaCertificate.file}#view=FitH`}
                                                        title="MTCNA certificate PDF preview"
                                                        className="w-full h-72 sm:h-96 transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                                                    />
                                                </div>
                                            </article>
                                        )}

                                        <div data-scroll-reveal className="cert-marquee-wrapper relative overflow-hidden py-2 space-y-5 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
                                        {/* Baris 1: Bergulir ke Kiri */}
                                        <div className="animate-cert-left gap-4">
                                            {row1.map((cert, index) => {
                                                const uploaded = certPhotos[cert.id];
                                                const certImage = uploaded || cert.image;
                                                return (
                                                    <div
                                                        key={`r1-${cert.id}-${index}`}
                                                        onClick={() => setSelectedCert(cert)}
                                                        className="group relative w-64 sm:w-72 shrink-0 rounded-2xl border border-slate-200/80 dark:border-slate-800/80 bg-white/70 dark:bg-slate-900/55 backdrop-blur-lg overflow-hidden cursor-pointer hover:border-violet-500/60 transition-all"
                                                    >
                                                        <div className="relative h-36 sm:h-40 w-full overflow-hidden bg-slate-900/60 flex items-center justify-center">
                                                            {certImage ? (
                                                                <img
                                                                    src={certImage}
                                                                    alt={cert.title}
                                                                    className="w-full h-full object-contain bg-white group-hover:scale-105 transition-transform duration-500"
                                                                />
                                                            ) : (
                                                                <div className="w-full h-full bg-gradient-to-br from-violet-600/20 via-slate-900/80 to-indigo-600/20 flex flex-col items-center justify-center p-4 text-center">
                                                                    <Award className="w-8 h-8 text-violet-400/80 mb-1.5" />
                                                                    <span className="text-[10px] font-mono tracking-wider text-slate-400">
                                                                        {cert.formatLabel || cert.issuer}
                                                                    </span>
                                                                </div>
                                                            )}

                                                            <button
                                                                type="button"
                                                                title="Upload Certificate Image"
                                                                onClick={(e) => triggerUpload(cert.id, 'cert', e)}
                                                                className="absolute top-2.5 right-2.5 p-1.5 rounded-lg bg-slate-950/75 hover:bg-violet-600 text-white opacity-0 group-hover:opacity-100 transition-opacity"
                                                            >
                                                                <Upload className="w-3.5 h-3.5" />
                                                            </button>
                                                        </div>

                                                        <div className="px-4 py-3 text-center">
                                                            <h3 className="font-display font-bold text-xs sm:text-sm truncate">
                                                                {cert.title}
                                                            </h3>
                                                        </div>
                                                    </div>
                                                );
                                            })}
                                        </div>

                                        {/* Baris 2: Bergulir ke Kanan */}
                                        <div className="animate-cert-right gap-4">
                                            {row2.map((cert, index) => {
                                                const uploaded = certPhotos[cert.id];
                                                const certImage = uploaded || cert.image;
                                                return (
                                                    <div
                                                        key={`r2-${cert.id}-${index}`}
                                                        onClick={() => setSelectedCert(cert)}
                                                        className="group relative w-64 sm:w-72 shrink-0 rounded-2xl border border-slate-200/80 dark:border-slate-800/80 bg-white/70 dark:bg-slate-900/55 backdrop-blur-lg overflow-hidden cursor-pointer hover:border-violet-500/60 transition-all"
                                                    >
                                                        <div className="relative h-36 sm:h-40 w-full overflow-hidden bg-slate-900/60 flex items-center justify-center">
                                                            {certImage ? (
                                                                <img
                                                                    src={certImage}
                                                                    alt={cert.title}
                                                                    className="w-full h-full object-contain bg-white group-hover:scale-105 transition-transform duration-500"
                                                                />
                                                            ) : (
                                                                <div className="w-full h-full bg-gradient-to-br from-fuchsia-600/20 via-slate-900/80 to-violet-600/20 flex flex-col items-center justify-center p-4 text-center">
                                                                    <Award className="w-8 h-8 text-purple-400/80 mb-1.5" />
                                                                    <span className="text-[10px] font-mono tracking-wider text-slate-400">
                                                                        {cert.formatLabel || cert.issuer}
                                                                    </span>
                                                                </div>
                                                            )}

                                                            <button
                                                                type="button"
                                                                title="Upload Certificate Image"
                                                                onClick={(e) => triggerUpload(cert.id, 'cert', e)}
                                                                className="absolute top-2.5 right-2.5 p-1.5 rounded-lg bg-slate-950/75 hover:bg-violet-600 text-white opacity-0 group-hover:opacity-100 transition-opacity"
                                                            >
                                                                <Upload className="w-3.5 h-3.5" />
                                                            </button>
                                                        </div>

                                                        <div className="px-4 py-3 text-center">
                                                            <h3 className="font-display font-bold text-xs sm:text-sm truncate">
                                                                {cert.title}
                                                            </h3>
                                                        </div>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </div>
                                    </div>
                                );
                            })()}

                            {/* TAB 3: ACHIEVEMENTS (BENTUK PIALA SVG DENGAN TULISAN DI DALAMNYA, TERHAMBUR SAAT DISENTUH/KLIK & MENYATU SAAT MENJAUH) */}
                            {activeTab === 'achievements' && (
                                <div data-scroll-reveal className="flex flex-col items-center justify-center py-4">
                                    <div
                                        onMouseEnter={() => setAchScattered(true)}
                                        onMouseLeave={() => setAchScattered(false)}
                                        onClick={() => setAchScattered((prev) => !prev)}
                                        role="button"
                                        tabIndex={0}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === ' ') {
                                                e.preventDefault();
                                                setAchScattered((prev) => !prev);
                                            }
                                        }}
                                        aria-label="Hover or click to scatter Achievement Trophies"
                                        className="relative w-full max-w-4xl h-80 sm:h-80 flex items-center justify-center cursor-pointer select-none"
                                    >
                                        {/* Cahaya lembut di tengah saat berkumpul */}
                                        <div
                                            className={`absolute w-40 h-40 rounded-full bg-amber-400/20 blur-2xl transition-all duration-700 ${
                                                achScattered ? 'scale-150 opacity-30' : 'scale-100 opacity-90'
                                            }`}
                                        />

                                        {ACHIEVEMENTS.map((ach, idx) => {
                                            const isBursting = burstingAchievement?.id === ach.id;
                                            const total = ACHIEVEMENTS.length;

                                            // Posisi tersebar saat kursor menyentuh / diklik
                                            const scatterPositions = [
                                                { x: -218, y: -28, rot: -9 },
                                                { x: 18, y: 76, rot: 5 },
                                                { x: 224, y: -38, rot: 8 }
                                            ];
                                            const sp = scatterPositions[idx] || { x: 0, y: 0, rot: 0 };

                                            // Posisi berkumpul bertumpuk di tengah saat kursor menjauh
                                            const clusterX = (idx - 1) * 10;
                                            const clusterY = (idx - 1) * 8;
                                            const clusterRotate = (idx - 1) * 7;

                                            const theme = {
                                                gradId: `trophy-gold-${idx}`,
                                                stop1: '#FDE68A',
                                                stop2: '#F59E0B',
                                                stop3: '#B45309',
                                                stroke: '#FCD34D',
                                                baseFill: '#451A03'
                                            };

                                            return (
                                                <div
                                                    key={ach.id}
                                                    onClick={(e) => {
                                                        if (achScattered) {
                                                            e.stopPropagation();
                                                            triggerAchievementBurst(ach.id);
                                                        }
                                                    }}
                                                    style={{
                                                        transform: achScattered
                                                            ? `translate(${sp.x}px, ${sp.y}px) rotate(${sp.rot}deg) scale(1)`
                                                            : `translate(${clusterX}px, ${clusterY}px) rotate(${clusterRotate}deg) scale(0.94)`,
                                                        zIndex: achScattered ? 20 : total - idx,
                                                        transitionDelay: `${achScattered ? idx * 85 : (total - idx - 1) * 45}ms`
                                                    }}
                                                    className="absolute w-64 sm:w-72 h-72 flex items-center justify-center transition-all duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:scale-105 drop-shadow-[0_14px_28px_rgba(0,0,0,0.45)]"
                                                >
                                                    {/* Percikan Piala & Bintang saat Diklik */}
                                                    {isBursting && (
                                                        <div key={burstingAchievement.key} className="pointer-events-none absolute inset-0 flex items-center justify-center z-30">
                                                            {[
                                                                { tx: '-64px', ty: '-48px', rot: '-20deg', type: 'trophy' },
                                                                { tx: '64px', ty: '-48px', rot: '20deg', type: 'trophy' },
                                                                { tx: '0px', ty: '-68px', rot: '0deg', type: 'star' },
                                                                { tx: '-48px', ty: '40px', rot: '-15deg', type: 'star' },
                                                                { tx: '48px', ty: '40px', rot: '15deg', type: 'star' }
                                                            ].map((p, i) => (
                                                                <div key={i} style={{ '--tx': p.tx, '--ty': p.ty, '--rot': p.rot }} className="animate-trophy-burst absolute">
                                                                    {p.type === 'trophy' ? (
                                                                        <Trophy className="w-4 h-4 text-amber-400" />
                                                                    ) : (
                                                                        <Star className="w-3.5 h-3.5 text-yellow-300 fill-yellow-300" />
                                                                    )}
                                                                </div>
                                                            ))}
                                                        </div>
                                                    )}

                                                    {/* Bentuk Piala SVG */}
                                                    <svg
                                                        viewBox="0 0 260 270"
                                                        className="w-full h-full overflow-visible"
                                                        aria-hidden="true"
                                                    >
                                                        <defs>
                                                            <linearGradient id={theme.gradId} x1="0%" y1="0%" x2="100%" y2="100%">
                                                                <stop offset="0%" stopColor={theme.stop1} stopOpacity="0.95" />
                                                                <stop offset="50%" stopColor={theme.stop2} stopOpacity="0.88" />
                                                                <stop offset="100%" stopColor={theme.stop3} stopOpacity="0.95" />
                                                            </linearGradient>
                                                        </defs>

                                                        {/* Gagang Kiri & Kanan Piala */}
                                                        <path
                                                            d="M 52 52 C 14 52, 14 128, 64 134"
                                                            fill="none"
                                                            stroke={theme.stroke}
                                                            strokeWidth="9"
                                                            strokeLinecap="round"
                                                        />
                                                        <path
                                                            d="M 208 52 C 246 52, 246 128, 196 134"
                                                            fill="none"
                                                            stroke={theme.stroke}
                                                            strokeWidth="9"
                                                            strokeLinecap="round"
                                                        />

                                                        {/* Badan Mangkuk Utama Piala */}
                                                        <path
                                                            d="M 48 26 L 212 26 L 200 112 C 194 156, 166 178, 130 182 C 94 178, 66 156, 60 112 Z"
                                                            fill={`url(#${theme.gradId})`}
                                                            stroke={theme.stroke}
                                                            strokeWidth="2.5"
                                                        />

                                                        {/* Kilau Kaca Lembut di Dalam Piala */}
                                                        <path
                                                            d="M 60 36 L 200 36 L 190 108 C 185 144, 161 164, 130 168 C 99 164, 75 144, 70 108 Z"
                                                            fill="rgba(15, 23, 42, 0.58)"
                                                        />

                                                        {/* Leher & Tangkai Piala */}
                                                        <path
                                                            d="M 116 180 L 144 180 L 152 216 L 108 216 Z"
                                                            fill={`url(#${theme.gradId})`}
                                                            stroke={theme.stroke}
                                                            strokeWidth="2"
                                                        />

                                                        {/* Alas / Pedestal Piala */}
                                                        <rect
                                                            x="82"
                                                            y="216"
                                                            width="96"
                                                            height="14"
                                                            rx="5"
                                                            fill={`url(#${theme.gradId})`}
                                                            stroke={theme.stroke}
                                                            strokeWidth="1.5"
                                                        />
                                                        <rect
                                                            x="68"
                                                            y="230"
                                                            width="124"
                                                            height="24"
                                                            rx="7"
                                                            fill={theme.baseFill}
                                                            stroke={theme.stroke}
                                                            strokeWidth="2"
                                                        />
                                                    </svg>

                                                    {/* Tulisan di Dalam Badan Piala & Alasnya */}
                                                    <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-between pt-11 pb-6 px-12 text-center">
                                                        <div className="flex-1 flex flex-col items-center justify-center max-w-[130px] -mt-4">
                                                            <h3 className="font-display font-extrabold text-sm sm:text-base text-white leading-snug drop-shadow">
                                                                {ach.title}
                                                            </h3>
                                                        </div>
                                                        <div className="mb-0.5 max-w-[115px]">
                                                            <p className="text-[10px] font-semibold tracking-wide text-amber-100/95 truncate">
                                                                {ach.subtitle}
                                                            </p>
                                                        </div>
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>

                                    <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                                        {achScattered
                                            ? 'Click a trophy for star burst • Move cursor away to stack back'
                                            : 'Hover or click the trophies to scatter achievements ✨'}
                                    </p>
                                </div>
                            )}

                            {/* TAB 4: TECH STACK (LOGO SAJA, TERHAMBUR SAAT KURSOR MENYENTUH / KLIK & BERKUMPUL SAAT KURSOR MENJAUH) */}
                            {activeTab === 'techstack' && (
                                <div data-scroll-reveal className="flex flex-col items-center justify-center py-4">
                                    <div
                                        onMouseEnter={() => setTechScattered(true)}
                                        onMouseLeave={() => setTechScattered(false)}
                                        onClick={() => setTechScattered((prev) => !prev)}
                                        role="button"
                                        tabIndex={0}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === ' ') {
                                                e.preventDefault();
                                                setTechScattered((prev) => !prev);
                                            }
                                        }}
                                        aria-label="Hover or click to scatter Tech Stack logos"
                                        className="relative w-full max-w-2xl h-72 sm:h-80 flex items-center justify-center cursor-pointer select-none"
                                    >
                                        {/* Cahaya lembut di tengah saat berkumpul */}
                                        <div
                                            className={`absolute w-32 h-32 rounded-full bg-violet-500/20 blur-2xl transition-all duration-700 ${
                                                techScattered ? 'scale-150 opacity-30' : 'scale-100 opacity-90'
                                            }`}
                                        />

                                        {TECH_STACK.map((skill, idx) => {
                                            // Posisi tersebar membentuk elips / orbit bebas saat disentuh / diklik
                                            const total = TECH_STACK.length;
                                            const angle = idx * 2.399963229728653 - Math.PI / 2;
                                            const scatterRadius = 0.58 + ((idx * 7) % 9) * 0.045;
                                            const scatterX = Math.cos(angle) * 220 * scatterRadius;
                                            const scatterY = Math.sin(angle) * 122 * scatterRadius;
                                            const scatterRotate = ((idx * 13) % 25) - 12;

                                            // Posisi berkumpul bertumpuk di tengah saat kursor menjauh
                                            const clusterX = ((idx % 3) - 1) * 7;
                                            const clusterY = (Math.floor(idx / 3) - 1.5) * 6;
                                            const clusterRotate = (idx - total / 2) * 5;

                                            return (
                                                <div
                                                    key={skill.name}
                                                    style={{
                                                        transform: techScattered
                                                            ? `translate(${scatterX}px, ${scatterY}px) rotate(${scatterRotate}deg) scale(1)`
                                                            : `translate(${clusterX}px, ${clusterY}px) rotate(${clusterRotate}deg) scale(0.92)`,
                                                        zIndex: techScattered ? 20 : total - idx,
                                                        transitionDelay: `${techScattered ? idx * 45 : (total - idx - 1) * 30}ms`
                                                    }}
                                                    className="absolute flex flex-col items-center gap-1.5 transition-all duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:scale-125"
                                                >
                                                    <div className="drop-shadow-[0_6px_16px_rgba(139,92,246,0.35)]">
                                                        <SkillIcon type={skill.icon} size="w-10 h-10 sm:w-12 sm:h-12" />
                                                    </div>
                                                    <span
                                                        className={`text-[11px] font-semibold tracking-tight transition-opacity duration-500 ${
                                                            techScattered
                                                                ? 'opacity-100 text-slate-700 dark:text-slate-200'
                                                                : 'opacity-0 pointer-events-none'
                                                        }`}
                                                    >
                                                        {skill.name}
                                                    </span>
                                                </div>
                                            );
                                        })}
                                    </div>

                                    <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                                        {techScattered
                                            ? 'Move cursor away to gather logos back'
                                            : 'Hover or click to scatter the tech stack 🚀'}
                                    </p>
                                </div>
                            )}
                        </div>
                    </section>

                    {/* ============================================================= */}
                    {/* 4. CONTACT & FOOTER                                           */}
                    {/* ============================================================= */}
                    <section id="contact" className="relative z-10 py-16 border-t border-slate-200/70 dark:border-slate-800/70">
                        <div data-scroll-reveal className="max-w-5xl mx-auto px-4 sm:px-6">
                            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
                                <div className="md:col-span-5 space-y-4">
                                    <span className="text-xs font-bold uppercase tracking-wider text-violet-500">
                                        Get In Touch
                                    </span>
                                    <h2 className="font-display font-extrabold text-2xl sm:text-3xl">
                                        Let&apos;s Connect &amp; Chat!
                                    </h2>
                                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                                        Have an exciting project idea, want to discuss AI &amp; UI/UX, or just want to say hi? Feel free to drop a message here.
                                    </p>

                                    <div className="space-y-3 pt-2 text-xs">
                                        <div className="flex items-center gap-3">
                                            <div className="w-9 h-9 rounded-xl bg-violet-500/10 text-violet-500 flex items-center justify-center shrink-0">
                                                <Mail className="w-4 h-4" />
                                            </div>
                                            <span className="font-medium break-all">dayangaisyahssty@gmail.com</span>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <div className="w-9 h-9 rounded-xl bg-violet-500/10 text-violet-500 flex items-center justify-center shrink-0">
                                                <Phone className="w-4 h-4" />
                                            </div>
                                            <span className="font-medium">+62 853-3756-5193</span>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <div className="w-9 h-9 rounded-xl bg-violet-500/10 text-violet-500 flex items-center justify-center shrink-0">
                                                <MapPin className="w-4 h-4" />
                                            </div>
                                            <span className="font-medium">Dompu, NTB &amp; Makassar</span>
                                        </div>
                                    </div>
                                </div>

                                <form
                                    onSubmit={handleContactSubmit}
                                    className="md:col-span-7 p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800/80 bg-white/70 dark:bg-slate-900/55 backdrop-blur-lg space-y-4"
                                >
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-xs font-semibold mb-1.5">Name</label>
                                            <input
                                                type="text"
                                                name="name"
                                                required
                                                placeholder="Your name..."
                                                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-950/80 text-xs focus:outline-none focus:border-violet-500"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-xs font-semibold mb-1.5">Email</label>
                                            <input
                                                type="email"
                                                name="email"
                                                required
                                                placeholder="you@example.com"
                                                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-950/80 text-xs focus:outline-none focus:border-violet-500"
                                            />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-xs font-semibold mb-1.5">Message</label>
                                        <textarea
                                            name="message"
                                            rows="3"
                                            required
                                            placeholder="Write something cool here..."
                                            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-950/80 text-xs focus:outline-none focus:border-violet-500"
                                        />
                                    </div>
                                    <button
                                        type="submit"
                                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-semibold text-xs transition-colors"
                                    >
                                        <Send className="w-3.5 h-3.5" />
                                        <span>Send Message</span>
                                    </button>
                                </form>
                            </div>

                            <footer className="mt-14 pt-6 border-t border-slate-200/70 dark:border-slate-800/70 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
                                <span>© 2026 DAYANG AISYAH. Crafted with ✨</span>
                                <a
                                    href="#home"
                                    className="inline-flex items-center gap-1.5 font-semibold text-violet-500 hover:underline"
                                >
                                    <span>Back to Top</span>
                                    <ArrowUp className="w-3.5 h-3.5" />
                                </a>
                            </footer>
                        </div>
                    </section>

                    {/* ============================================================= */}
                    {/* MODAL DETAIL SERTIFIKAT                                       */}
                    {/* ============================================================= */}
                    {selectedCert && (
                        <div
                            onClick={() => setSelectedCert(null)}
                            className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-4"
                        >
                            <div
                                onClick={(e) => e.stopPropagation()}
                                className="max-w-lg w-full p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl"
                            >
                                <div className="flex items-start justify-between gap-4">
                                    <div>
                                        <span className="text-xs font-mono text-violet-500">
                                            ID: {selectedCert.credentialId}
                                        </span>
                                        <h3 className="font-display font-bold text-lg mt-1">
                                            {selectedCert.title}
                                        </h3>
                                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                                            {selectedCert.issuer}
                                        </p>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={() => setSelectedCert(null)}
                                        className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800"
                                    >
                                        <X className="w-4 h-4" />
                                    </button>
                                </div>

                                <p className="mt-4 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                                    {selectedCert.details}
                                </p>

                                {certPhotos[selectedCert.id] || selectedCert.image ? (
                                    <div className="mt-4 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 max-h-56">
                                        <img
                                            src={certPhotos[selectedCert.id] || selectedCert.image}
                                            alt={selectedCert.title}
                                            className="w-full h-full object-contain bg-slate-950"
                                        />
                                    </div>
                                ) : selectedCert.file ? (
                                    <a
                                        href={selectedCert.file}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="mt-4 flex items-center justify-center gap-2 p-6 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-900 text-sm font-semibold text-violet-700 dark:text-violet-300 hover:bg-violet-50 dark:hover:bg-slate-800"
                                    >
                                        <ExternalLink className="w-4 h-4" />
                                        Open MTCNA Certificate PDF
                                    </a>
                                ) : (
                                    <div className="mt-4 p-6 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 text-center">
                                        <ImageIcon className="w-6 h-6 mx-auto text-slate-400 mb-1" />
                                        <p className="text-xs text-slate-500 dark:text-slate-400">
                                            Certificate image upload slot.
                                        </p>
                                    </div>
                                )}

                                <div className="mt-5 flex justify-end">
                                    <button
                                        type="button"
                                        onClick={(e) => triggerUpload(selectedCert.id, 'cert', e)}
                                        className="px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-semibold text-xs inline-flex items-center gap-1.5"
                                    >
                                        <Upload className="w-3.5 h-3.5" />
                                        <span>{certPhotos[selectedCert.id] ? 'Change Certificate Image' : 'Upload Certificate Image'}</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* ============================================================= */}
                    {/* TOAST NOTIFIKASI                                              */}
                    {/* ============================================================= */}
                    {toastMessage && (
                        <div className="fixed bottom-5 right-5 z-50 px-4 py-3 rounded-xl bg-violet-600 text-white text-xs font-semibold shadow-lg">
                            {toastMessage}
                        </div>
                    )}
                </div>
            );
        }

        const root = createRoot(document.getElementById('root'));
        root.render(<App />);
