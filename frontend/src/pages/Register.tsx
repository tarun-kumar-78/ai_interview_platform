import { Input } from '@/components/ui/input'
import img from '../assets/login_img.avif'
import { Button } from '@/components/ui/button'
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
import { setItems } from '@/utils/storage'

const Register = () => {
    const [showPass, setShowPass] = useState(false);
    const formSchema = z.object({
        name: z.string().min(5, "Name must be filled").max(20, "Not more than 20 characters").trim(),
        email: z.email(),
        username: z.string().regex(/^[a-zA-Z0-9_]{3,16}$/, "Contains letters,numbers and underscrore characters only"),
        password: z.string().regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/, "Contains alphanumeric and special characters only")
    })

    const registerForm = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        mode: "onChange",
        defaultValues: {
            name: "",
            username: "",
            email: "",
            password: ""
        }
    })

    const onSubmit = async (data: z.infer<typeof formSchema>) => {
        try {
            const response = await publicApi.post("/register", data);
            if (response.data.success) {
                toast.success(response.data.message);
                setItems("token", response.data.token)
            }
        } catch (err) {
            const errMsg = getErrorMessage(err);
            toast.error(errMsg);
        }
        registerForm.reset();
    }

    return (
        <div className="flex justify-center items-center h-screen bg-[#F3F4F4]">
            <div className="min-w-1/2 h-[70%] p-2 shadow-[-8px_-6px_20px_9px_rgba(0,0,0,0.1)] rounded-lg flex bg-white">
                <div className='w-1/2 h-full'>
                    <img src={img} alt="img" className='h-full w-full rounded-xl' />
                </div>
                <div className='flex items-center w-1/2 p-5'>
                    <div className='flex flex-col gap-3 w-full'>
                        <div>
                            <h2 className='text-4xl font-semibold'>Create an account</h2>
                            <p className='text-xs'>Already have an account? <a href="#" className='text-blue-400'>Login</a></p>
                        </div>
                        <div>
                            <form className='flex flex-col gap-2' onSubmit={registerForm.handleSubmit(onSubmit)}>
                                <Controller
                                    name="name"
                                    control={registerForm.control}
                                    render={({ field, fieldState }) => (
                                        <Field data-invalid={fieldState.invalid}>
                                            <Input
                                                {...field}
                                                id={field.name}
                                                type="text"
                                                aria-invalid={fieldState.invalid}
                                                placeholder='Name' className='h-10 rounded-md border border-black'
                                            />
                                            {fieldState.invalid && <FieldError className='text-xs' errors={[fieldState.error]} />}
                                        </Field>
                                    )}
                                />
                                <Controller
                                    name="email"
                                    control={registerForm.control}
                                    render={({ field, fieldState }) => (
                                        <Field data-invalid={fieldState.invalid}>
                                            <Input
                                                {...field}
                                                id={field.name}
                                                type="email"
                                                aria-invalid={fieldState.invalid}
                                                placeholder='Email' className='h-10 rounded-md border border-black'
                                            />
                                            {fieldState.invalid && <FieldError className='text-xs' errors={[fieldState.error]} />}
                                        </Field>
                                    )}
                                />
                                <Controller
                                    name="username"
                                    control={registerForm.control}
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
                                    control={registerForm.control}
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
                                <Button type='submit' className='h-10 bg-[#FF4400] cursor-pointer'>Register</Button>
                            </form>
                        </div>
                        <div className='flex flex-col gap-2'>
                            <div className='flex items-center justify-between'>
                                <div className='w-1/3 border'></div>
                                <span className='text-xs text-gray-400'>Or Register with</span>
                                <div className='w-1/3 border'></div>
                            </div>
                            <div className='flex items-center justify-between'>
                                <div className='border cursor-pointer border-black h-10 w-[45%] flex justify-center items-center rounded-sm'>
                                    <img src={Google} alt="google logo" className='w-6' /> <span className='text-sm ml-1'>Google</span>
                                </div>
                                <div className='border border-black cursor-pointer h-10 w-[45%] flex justify-center items-center rounded-sm'>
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


export default Register