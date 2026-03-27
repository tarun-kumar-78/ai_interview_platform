import Works from '@/components/ui/home/Works'
import img from '../assets/ai-interview-img.jpg'
import Features from '@/components/ui/home/Features'

const Home = () => {
    return (
        <div className="min-h-screen bg-[#FFF8F0]">
            <main className='py-10'>
                <div className='flex gap-20 p-5 justify-center items-center mb-10'>
                    <div className='w-1/3 p-2'>
                        <h2 className='text-center text-4xl mb-3 text-[#4E8D9C]'>AI Interview</h2>
                        <p className='text-justify text-lg text-gray-700 leading-relaxed'>Master your next interview with our AI-powered simulator.
                            Get real-time feedback, analyze your speech, and improve
                            your confidence with tailored questions based on your resume.</p>
                    </div>
                    <div className='w-1/3'>
                        <img src={img} alt="ai image" className='rounded-3xl shadow-xl' />
                    </div>
                </div>
                <section>
                    <Works />
                </section>
                <section className='flex flex-col items-center'>
                    <h2 className='text-4xl mb-5 text-[#4E8D9C]'>Features</h2>
                    <Features />
                </section>
            </main>
        </div>
    )
}

export default Home