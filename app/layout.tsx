import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Image from "next/image";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SAGES (Système d'Aide à la Gestion d'Etablissements Scolaires) - Complexe Scolaire Le Savoir",
  description: "Comprehensive management platform for K-12 schools",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full bg-slate-50">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased h-full text-slate-900 font-sans`}>
        <div className="flex h-screen overflow-hidden">
          
          {/* LEFT SIDEBAR */}
          <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col justify-between border-r border-slate-800 shrink-0">
            
            {/* Top: Logo & Branding */}
            <div>
              <div className="h-16 flex items-center gap-3 px-6 border-b border-slate-800">
                <span className="bg-indigo-600 rounded-lg text-white">
                  <Image
                                className="dark:invert"
                                src="/leSavoir-Logo.jpg"
                                alt="Logo Le Savoir"
                                width={50}
                                height={50}
                              />
                </span>
                <span className="font-bold text-lg text-white tracking-wide">LE SAVOIR</span>
              </div>

              {/* Middle: Core Navigation Items */}
              <nav className="p-4 space-y-1">
                <a href="/dashboard" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium hover:bg-slate-800 hover:text-white transition-colors bg-slate-800 text-white">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 opacity-80">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 14.25v2.25m3-4.5v4.5m3-6.75v6.75m3-9v9M6 20.25h12A2.25 2.25 0 0 0 20.25 18V6A2.25 2.25 0 0 0 18 3.75H6A2.25 2.25 0 0 0 3.75 6v12A2.25 2.25 0 0 0 6 20.25Z" />
                  </svg>
                  Tableau de bord
                </a>

                <a href="/students" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium hover:bg-slate-800 hover:text-white transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 opacity-80">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.174c-.493-.286-.76-.786-.76-1.334 0-.548.267-1.048.76-1.334l6.165-3.562a1.5 1.5 0 0 1 1.51 0l6.165 3.562c.493.286.76.786.76 1.334 0 .548-.267 1.048-.76 1.334l-6.165 3.562a1.5 1.5 0 0 1-1.51 0L4.26 10.174Z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 16.5v-5.25L12 15.5l7.5-4.25v5.25a3 3 0 0 1-3 3h-9a3 3 0 0 1-3-3Z" />
                  </svg>
                  Gestion des élèves
                </a>

                <a href="/timetable" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium hover:bg-slate-800 hover:text-white transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 opacity-80">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5" />
                  </svg>
                  Emploi du temps
                </a>

                <a href="/accounting" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium hover:bg-slate-800 hover:text-white transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 opacity-80">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18.75a60.07 60.07 0 0 1 15.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5h16.5M5.25 7.5h13.5m-15 3h16.5M5.25 13.5h13.5m-15 3h16.5" />
                  </svg>
                  Comptabilité
                </a>
              </nav>
            </div>

            {/* Bottom: Settings & Auth Actions */}
            <div className="p-4 border-t border-slate-800 space-y-1">
              <a href="/settings" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium hover:bg-slate-800 hover:text-white transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 opacity-80">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.324.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 0 1 1.37.49l1.296 2.247a1.125 1.125 0 0 1-.26 1.43l-1.003.77a1.119 1.119 0 0 0-.362.634v.092c0 .22.06.435.172.623l1.004.77a1.125 1.125 0 0 1 .26 1.43l-1.297 2.247a1.125 1.125 0 0 1-1.37.49l-1.216-.456a1.125 1.125 0 0 0-1.076.124 5.72 5.72 0 0 1-.22.128c-.331.183-.581.495-.644.869l-.213 1.281c-.09.543-.56.94-1.11.94h-2.594c-.55 0-1.019-.398-1.11-.94l-.213-1.281a1.125 1.125 0 0 0-.646-.87 5.736 5.736 0 0 1-.22-.127 1.125 1.125 0 0 0-1.074-.124l-1.217.456a1.125 1.125 0 0 1-1.369-.49l-1.297-2.247a1.125 1.125 0 0 1 .26-1.43l1.004-.77a1.12 1.12 0 0 0 .172-.623v-.092a1.12 1.12 0 0 0-.172-.623l-1.004-.77a1.125 1.125 0 0 1-.26-1.43l1.297-2.247a1.125 1.125 0 0 1 1.37-.49l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.086.22-.128.332-.183.582-.495.645-.869L9.594 3.94Z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                </svg>
                Pramètres
              </a>

              <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-rose-400 hover:bg-rose-950/30 hover:text-rose-300 transition-colors text-left cursor-pointer">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 opacity-80">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6a2.25 2.25 0 0 0-2.25 2.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15M12 9l-3 3m0 0 3 3m-3-3h12.75" />
                </svg>
                Logout
              </button>
            </div>
          </aside>

          {/* RIGHT VIEWPORT WRAPPER */}
          <div className="flex-1 flex flex-col min-w-0">
            
            {/* Top Header */}
            <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 shrink-0">
              
              {/* Search Bar */}
              <div className="w-96 relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-400">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
                  </svg>
                </span>
                <input
                  type="search"
                  placeholder="Search students, staff, classes..."
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-10 pr-4 py-2 text-sm focus:outline-hidden focus:border-indigo-500 focus:bg-white transition-all"
                />
              </div>

              {/* Action items & Connected User details */}
              <div className="flex items-center gap-4">
                {/* Notification Icon */}
                <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-lg relative transition-colors cursor-pointer">
                  <span className="absolute top-2 right-2 w-2 h-2 bg-indigo-600 rounded-full"></span>
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M14.857 17.082a23.848 23.848 0 0 0 5.454-1.31A8.967 8.967 0 0 1 18 9.75V9A6 6 0 0 0 6 9v.75a8.967 8.967 0 0 1-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 0 1-5.714 0m5.714 0a3 3 0 1 1-5.714 0" />
                  </svg>
                </button>

                <div className="h-8 w-px bg-slate-200"></div>

                {/* User Information */}
                <div className="flex items-center gap-3">
                  <div className="text-right hidden sm:block">
                    <p className="text-sm font-semibold text-slate-700 leading-none">Christine Dame</p>
                    <p className="text-xs text-slate-500 mt-1">Administrateur</p>
                  </div>
                  {/* Fallback avatar using styled div, replace `img` if needed */}
                  <div className="w-9 h-9 bg-indigo-100 text-indigo-700 font-bold flex items-center justify-center rounded-full border border-indigo-200">
                    CD
                  </div>
                </div>
              </div>
            </header>

            {/* Main Application Body Container */}
            <main className="flex-1 overflow-y-auto bg-slate-50 p-6">
              <div className="max-w-7xl mx-auto w-full">
                {children}
              </div>
            </main>

            {/* Legal / Footer Acknowledgment */}
            <footer className="h-12 bg-white border-t border-slate-200 flex items-center justify-between px-6 text-xs text-slate-500 shrink-0">
              <div>
                &copy; {new Date().getFullYear() === 2026 ? '2026' : new Date().getFullYear()} Application SAGES. Tous droits réservés.
              </div>
              <div className="flex gap-4">
                <a href="/privacy" className="hover:underline">Privacy Policy</a>
                <a href="/terms" className="hover:underline">Terms of Service</a>
              </div>
            </footer>

          </div>
        </div>
      </body>
    </html>
  );
}