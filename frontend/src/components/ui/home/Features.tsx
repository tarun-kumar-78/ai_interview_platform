import { Brain, FileTerminal, Mic, TrendingUp } from 'lucide-react';
const Features = () => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 w-[90%] lg:w-[74%] mx-auto">
            <div className="bg-white shadow-xl hover:shadow-2xl transition-shadow duration-300 border border-gray-100 min-h-64 p-6 rounded-2xl flex flex-col items-center text-center gap-4">
                <div className="bg-[#4E8D9C]/10 p-4 rounded-full">
                    <Brain className="text-[#4E8D9C]" size={40} />
                </div>
                <h2 className="font-bold text-xl text-gray-800">Dynamic AI Questioning</h2>
                <p className="text-sm leading-relaxed text-gray-600">Stop practicing with static PDFs. Our AI analyzes your tech stack and experience level to generate unique, context-aware interview questions in real-time.</p>
            </div>
            <div className="bg-white shadow-xl hover:shadow-2xl transition-shadow duration-300 border border-gray-100 min-h-64 p-6 rounded-2xl flex flex-col items-center text-center gap-4">
                <div className="bg-[#4E8D9C]/10 p-4 rounded-full">
                    <FileTerminal className="text-[#4E8D9C]" size={40} />
                </div>
                <h2 className="font-bold text-xl text-gray-800">Live Coding</h2>
                <p className="text-sm leading-relaxed text-gray-600">Solve data structure and algorithm challenges in an integrated IDE.</p>
            </div>
            <div className="bg-white shadow-xl hover:shadow-2xl transition-shadow duration-300 border border-gray-100 min-h-64 p-6 rounded-2xl flex flex-col items-center text-center gap-4">
                <div className="bg-[#4E8D9C]/10 p-4 rounded-full">
                    <Mic className="text-[#4E8D9C]" size={40} />
                </div>
                <h2 className="font-bold text-xl text-gray-800">Soft Skill & Tone Analysis</h2>
                <p className="text-sm leading-relaxed text-gray-600">It’s not just what you say, but how you say it. We track your speaking pace, detect filler words, and analyze confidence levels using advanced sentiment processing.</p>
            </div>
            <div className="bg-white shadow-xl hover:shadow-2xl transition-shadow duration-300 border border-gray-100 min-h-64 p-6 rounded-2xl flex flex-col items-center text-center gap-4">
                <div className="bg-[#4E8D9C]/10 p-4 rounded-full">
                    <TrendingUp className="text-[#4E8D9C]" size={40} />
                </div>
                <h2 className="font-bold text-xl text-gray-800">Personalized syncPath Reports</h2>
                <p className="text-sm leading-relaxed text-gray-600">Receive a granular breakdown of your performance. We don't just give you a score; we provide a curated roadmap of documentation and topics to master next.</p>
            </div>
        </div>

    )
}

export default Features