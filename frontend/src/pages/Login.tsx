import { Input } from '@/components/ui/input'
import img from '../assets/login_img.avif'
import Google from '../assets/google.png'
import Facebook from '../assets/facebook.avif'
import { EyeOff } from 'lucide-react';
import { Eye } from 'lucide-react';
import { useState } from 'react'
import { z } from 'zod'
import { Controller, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Field, FieldError } from '@/components/ui/field'
import { publicApi } from '@/service/axios'
import { toast } from 'sonner'
import { getErrorMessage } from '@/service/getErrorMessage'
import { useNavigate } from 'react-router'
import { useDispatch } from 'react-redux';
import { setLogin } from '@/store/slices/authSlice';
import { addUser } from '@/store/slices/userSlice'
import { setItems } from '@/utils/storage';

const Login = () => {
    const [showPass, setShowPass] = useState(false);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const formSchema = z.object({
        username: z.string().regex(/^[a-zA-Z0-9_]{3,16}$/, "Contains letters,numbers and underscrore characters only"),
        password: z.string().regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/, "Contains alphanumeric and special characters only")
    });

    const loginForm = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        mode: "onChange",
        defaultValues: {
            username: "",
            password: ""
        }
    });

    const onSubmit = async (data: z.infer<typeof formSchema>) => {
        try {
            const response = await publicApi.post("/login", data);
            console.log(response);
            navigate("/");
            setItems("token", response.data.token)
            dispatch(setLogin(true));
            dispatch(addUser(response.data.user))
            toast.success(response.data.message);
            loginForm.reset();
        } catch (err) {
            console.error(err);
            const errMsg = getErrorMessage(err);
            toast.error(errMsg);
        }

    }
    return (
        <div className="flex justify-center items-center h-screen bg-[#F7F6E5] px-4">
            <div className="min-w-4xl h-[70%] p-2 shadow-[-8px_-6px_20px_9px_rgba(0,0,0,0.1)] rounded-lg flex bg-white">
                <div className='w-1/2 h-full'>
                    <img src={img} alt="img" className='h-full w-full rounded-xl' />
                </div>
                <div className='flex items-center w-1/2'>
                    <div className='flex flex-col gap-5 w-full p-5'>
                        <div>
                            <h2 className='text-4xl font-semibold'>Login</h2>
                            <p className='text-xs'>Don't have an account? <a href="#" className='text-blue-400'>Register</a></p>
                        </div>
                        <div>
                            <form className='flex flex-col gap-4' onSubmit={loginForm.handleSubmit(onSubmit)}>
                                <Controller
                                    name="username"
                                    control={loginForm.control}
                                    render={({ field, fieldState }) => (
                                        <Field data-invalid={fieldState.invalid}>
                                            <Input
                                                {...field}
                                                id={field.name}
                                                type="text"
                                                aria-invalid={fieldState.invalid}
                                                placeholder='Username' className='h-10 rounded-md border border-black'
                                            />
                                            {fieldState.invalid && <FieldError className='text-xs' errors={[fieldState.error]} />}
                                        </Field>
                                    )}
                                />
                                <Controller
                                    name="password"
                                    control={loginForm.control}
                                    render={({ field, fieldState }) => (
                                        <Field data-invalid={fieldState.invalid}>
                                            <div className='relative'>
                                                <Input
                                                    {...field}
                                                    id={field.name}
                                                    type={showPass ? "text" : "password"}
                                                    aria-invalid={fieldState.invalid}
                                                    placeholder='Password' className='h-10 rounded-md border border-black'
                                                />
                                                {showPass ? <Eye onClick={() => setShowPass(false)} className='absolute right-2 top-[25%] h-5' /> : <EyeOff onClick={() => setShowPass(true)} className='absolute right-2 top-[25%] h-5' />}
                                            </div>
                                            {fieldState.invalid && <FieldError className='text-xs' errors={[fieldState.error]} />}
                                        </Field>
                                    )}
                                />
                                <button className="w-full bg-[#4E8D9C] hover:bg-[#3d6f7a] text-white font-bold py-2 rounded-lg transition-all shadow-lg hover:shadow-xl">
                                    Login
                                </button>
                            </form>
                        </div>
                        <div className='flex flex-col gap-5'>
                            <div className='flex items-center justify-between'>
                                <div className='w-1/3 border'></div>
                                <span className='text-xs text-gray-400'>Or Register with</span>
                                <div className='w-1/3 border'></div>
                            </div>
                            <div className='flex items-center justify-between'>
                                <div className='border border-black h-10 w-[45%] flex justify-center items-center rounded-sm'>
                                    <img src={Google} alt="google logo" className='w-6' /> <span className='text-sm ml-1'>Google</span>
                                </div>
                                <div className='border border-black h-10 w-[45%] flex justify-center items-center rounded-sm'>
                                    <img src={Facebook} alt="facebook logo" className='h-7' /> <span className='text-sm'>Facebook</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Login