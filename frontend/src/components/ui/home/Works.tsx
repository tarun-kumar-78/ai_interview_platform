import login from '@/assets/login.png'
import identity from '@/assets/identity.jpg'
import resume from '@/assets/resume.png'

const Works = () => {
    return (
        <section className='px-5 pb-20'>
            <h2 className='text-center text-4xl text-[#4E8D9C] mb-10'>How AI Interview Works?</h2>
            <div className='flex flex-wrap justify-center gap-8' >
                <div className='w-64 p-6 bg-white rounded-xl  shadow-sm border border-gray-100 flex flex-col items-center'>
                    <div className='h-[80%]  mb-4'>
                        <img src={login} alt="login" />
                    </div>
                    <span className='font-medium text-gray-800'>Login</span>
                </div>
                <div className='w-64 p-6 bg-white rounded-xl shadow-sm border border-gray-100 flex flex-col items-center text-center'>
                    <div className='h-[80%]  mb-4'>

                        <img src={identity} alt="" />
                    </div>
                    <span className='font-medium text-gray-800'>Interview Type</span>
                </div>
                <div className='w-64 p-6 bg-white rounded-xl shadow-sm border border-gray-100 flex flex-col items-center text-center'>
                    <div className='h-[80%]  mb-4'>

                        <img src={resume} alt="" />
                    </div>
                    <span className='font-medium text-gray-800'>Upload Resume</span>
                </div>
                <div className='w-64 p-6 bg-white rounded-xl shadow-sm border border-gray-100 flex flex-col items-center justify-center'>
                    <div className='h-[80%]  mb-4'>

                        <img src="#" alt="img" />
                    </div>
                    <span className='font-medium text-gray-800'>Start Interview</span>
                </div>
            </div>
        </section>
    )
}

export default Works