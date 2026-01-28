import { useNavigate } from 'react-router-dom';

const LandingPage = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-[#0f0f0f] font-inter text-white">
            {/* Hero Section */}
            <div className="max-w-6xl mx-auto px-6 py-16">
                {/* Header */}
                <div className="flex justify-between items-center mb-20">
                    <h2 className="text-xl font-bold">Ultimate Habit Tracker</h2>
                    <button
                        onClick={() => navigate('/auth')}
                        className="px-6 py-2 bg-[#161616] border border-gray-800 rounded-lg 
                     hover:bg-gray-900 transition-all font-semibold"
                    >
                        Log In
                    </button>
                </div>

                {/* Main Hero */}
                <div className="text-center max-w-4xl mx-auto mb-32">
                    <h1 className="text-7xl font-extrabold mb-6 leading-tight tracking-tight">
                        Build Discipline.
                        <br />
                        Track Habits.
                        <br />
                        <span className="text-gray-400">Become Relentless.</span>
                    </h1>

                    <p className="text-xl text-gray-400 mb-10 leading-relaxed max-w-2xl mx-auto">
                        This isn't a cute habit tracker.
                        <br />
                        It's a daily system for people who take self-control seriously.
                    </p>

                    <button
                        onClick={() => navigate('/auth')}
                        className="px-10 py-4 bg-white text-black font-bold text-lg rounded-lg 
                     hover:bg-gray-200 transition-all"
                    >
                        Start Tracking Today (Free)
                    </button>
                </div>

                {/* Problem Section */}
                <div className="max-w-3xl mx-auto mb-32">
                    <div className="bg-[#161616] rounded-2xl p-12 border border-gray-800">
                        <h2 className="text-3xl font-bold mb-6">The Problem</h2>
                        <p className="text-lg text-gray-400 leading-relaxed mb-4">
                            Most people fail because they rely on motivation.
                        </p>
                        <p className="text-lg text-gray-400 leading-relaxed mb-4">
                            Motivation is unreliable.
                            <br />
                            <span className="text-white font-semibold">Systems are not.</span>
                        </p>
                        <p className="text-lg text-gray-400 leading-relaxed">
                            You don't need more inspiration.
                            <br />
                            You need <span className="text-white font-semibold">structure, visibility, and accountability.</span>
                        </p>
                    </div>
                </div>

                {/* What This Does */}
                <div className="mb-32">
                    <h2 className="text-4xl font-bold text-center mb-12">What This Does</h2>
                    <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
                        <div className="bg-[#161616] rounded-xl p-6 border border-gray-800">
                            <p className="text-lg">✔ Track habits that actually matter</p>
                        </div>
                        <div className="bg-[#161616] rounded-xl p-6 border border-gray-800">
                            <p className="text-lg">✔ Reset daily — no hiding yesterday's failures</p>
                        </div>
                        <div className="bg-[#161616] rounded-xl p-6 border border-gray-800">
                            <p className="text-lg">✔ See progress instantly</p>
                        </div>
                        <div className="bg-[#161616] rounded-xl p-6 border border-gray-800">
                            <p className="text-lg">✔ Build identity through repetition</p>
                        </div>
                    </div>
                    <p className="text-center text-gray-400 mt-8 text-lg">
                        No streak hacks. No fake rewards. Just discipline.
                    </p>
                </div>

                {/* Identity Shift */}
                <div className="max-w-3xl mx-auto mb-32">
                    <div className="bg-[#161616] rounded-2xl p-12 border-2 border-white">
                        <h2 className="text-3xl font-bold mb-6">Identity Shift</h2>
                        <p className="text-xl text-gray-300 leading-relaxed mb-4">
                            You don't <em>try</em> to build habits.
                        </p>
                        <p className="text-xl font-semibold leading-relaxed mb-6">
                            You <span className="text-white">become</span> the person who follows through.
                        </p>
                        <p className="text-lg text-gray-400 leading-relaxed">
                            This tracker forces alignment between:
                        </p>
                        <ul className="mt-4 space-y-2 text-lg text-gray-300">
                            <li>• Who you say you are</li>
                            <li>• What you do every single day</li>
                        </ul>
                    </div>
                </div>

                {/* Final CTA */}
                <div className="text-center bg-[#161616] rounded-2xl p-16 border border-gray-800">
                    <h2 className="text-4xl font-bold mb-6">
                        If you're ready to stop drifting
                        <br />
                        and start executing —
                    </h2>
                    <button
                        onClick={() => navigate('/auth')}
                        className="px-12 py-5 bg-white text-black font-bold text-xl rounded-lg 
                     hover:bg-gray-200 transition-all mt-4"
                    >
                        Start Tracking Today
                    </button>
                </div>
            </div>

            {/* Footer */}
            <footer className="border-t border-gray-800 py-8 mt-20">
                <div className="max-w-6xl mx-auto px-6 text-center text-gray-500">
                    <p>© 2026 Ultimate Habit Tracker. Built for the disciplined.</p>
                </div>
            </footer>
        </div>
    );
};

export default LandingPage;
