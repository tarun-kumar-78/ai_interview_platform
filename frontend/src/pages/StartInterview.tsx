
import { Input } from "@/components/ui/input"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { privateApi } from "@/service/axios"
import type { RootState } from "@/store/store"
import { Brain } from "lucide-react"
import { useState, type ChangeEvent } from "react"
import { useSelector } from "react-redux"

const StartInterview = () => {
    const [isAnalyzing, setIsAnalzing] = useState(false);
    const { user } = useSelector((state: RootState) => state.user)

    const handleFileUpload = async (e: ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file)
            return;
        const formData = new FormData();
        formData.append("resume", file);
        try {
            // setIsAnalzing(true);
            const response = await privateApi.post("/user/resume", formData);
            // if (response.data.success) {
            //     console.log("Analyses completed");
            // }
        } catch (err) {
            console.log(err);
        }
    }
    return (
        <div className="flex justify-center items-center h-[calc(100vh-64px)] bg-[#FFF8F0] px-4">
            <div className="w-full max-w-4xl min-h-[70vh] flex bg-white rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.1)] overflow-hidden">
                <div className="hidden md:flex w-1/2 bg-[#4E8D9C] flex-col justify-center items-center p-10 text-white text-center">
                    <div className="bg-white/20 p-6 rounded-full mb-6">
                        <Brain size={80} strokeWidth={1.5} />
                    </div>
                    <h1 className="text-3xl font-bold mb-4">Prepare for Success</h1>
                    <p className="text-white/80 text-sm leading-relaxed">
                        Our AI will analyze your resume and selected role to generate a custom interview experience just for you.
                    </p>
                </div>
                <div className="w-full md:w-1/2 p-10 flex flex-col justify-center">
                    <div className="space-y-6">
                        <div className="space-y-2">
                            <h2 className="text-2xl font-bold text-gray-800">Enter Details</h2>
                            <p className="text-gray-500 text-sm">Tell us a bit about yourself to get started.</p>
                        </div>
                        <div className="space-y-4">
                            <div className="space-y-1">
                                <label className="text-xs font-semibold text-gray-600 uppercase">Full Name</label>
                                <Input value={user?.name} className="h-11 rounded-lg border-gray-300 focus:ring-[#4E8D9C]" />
                            </div>
                            <div className="space-y-1">
                                <label className="text-xs font-semibold text-gray-600 uppercase">Target Role</label>
                                <Select>
                                    <SelectTrigger className="w-full h-11 rounded-lg border-gray-300">
                                        <SelectValue placeholder="Select Role" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="backend">Backend Developer</SelectItem>
                                        <SelectItem value="frontend">Frontend Developer</SelectItem>
                                        <SelectItem value="fullstack">Full Stack Developer</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="space-y-1">
                                <label className="text-xs font-semibold text-gray-600 uppercase">Resume (PDF)</label>
                                <div className="relative">
                                    <form action="" encType="multipart/form-data">

                                        <Input
                                            onChange={handleFileUpload}
                                            id="picture"
                                            type="file"
                                            accept=".pdf"
                                            hidden={isAnalyzing}
                                            className="h-11 rounded-lg border-gray-300 file:mr-4 file:py-1 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-[#4E8D9C]/10 file:text-[#4E8D9C] hover:file:bg-[#4E8D9C]/20"
                                        />
                                        {isAnalyzing && "Analzing...."}
                                    </form>
                                </div>
                            </div>
                            <button className="w-full bg-[#4E8D9C] hover:bg-[#3d6f7a] text-white font-bold py-3 rounded-lg transition-all shadow-lg hover:shadow-xl mt-4">
                                Start Interview
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default StartInterview