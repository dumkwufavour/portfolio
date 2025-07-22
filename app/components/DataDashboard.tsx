'use client';

const dashboards = [
    {
        title: 'Social PUT Tech Journey Report',
        desc: 'Insights from tech surveys visualizing learner demographics and tech journey.',
        url: 'https://lookerstudio.google.com/embed/reporting/b9e28d48-7935-4e38-a7bb-6895a462f812/page/page_12345',
    },
    // Add more dashboards here as needed
];

export default function DataDashboard() {
    return (
        <main className="bg-grid-animate min-h-screen bg-slate-950 text-white px-6 py-20">
            <div className="max-w-5xl mx-auto space-y-10">
                <h1 className="text-4xl md:text-5xl font-bold text-center bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent">
                    Data Dashboards
                </h1>

                <p className="text-center text-cyan-100/80 text-lg max-w-3xl mx-auto">
                    Explore some of the data dashboards I&apos;ve created using Looker Studio. More dashboards will be added soon. Some I&apos;ve already worked on are being prepared for public viewing.
                </p>

                {/* Dashboard List */}
                <div className="grid gap-10">
                    {dashboards.map((dashboard, idx) => (
                        <div key={idx} className="space-y-4">
                            <h2 className="text-xl font-semibold text-cyan-300">{dashboard.title}</h2>
                            <p className="text-cyan-100/70">{dashboard.desc}</p>
                            <div className="aspect-[9/16] md:aspect-[16/9] border border-cyan-700 rounded-lg overflow-hidden shadow-lg">
                                <iframe
                                    src={dashboard.url}
                                    className="w-full h-full"
                                    frameBorder="0"
                                    allowFullScreen
                                    sandbox="allow-storage-access-by-user-activation allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
                                ></iframe>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </main>
    );
}
