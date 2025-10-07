"use client";
import { useForm } from "react-hook-form";
import { useOnboarding } from "../context/onboardingContext";
import Image from "next/image";
import Stepper from "../components/Stepper";
type FormValues = {
  firstName: string;
  lastName: string;
  location?: string;
  title?: string;
  company?: string;
};

export default function StepAbout() {
  const { data, setData, nextStep } = useOnboarding();
  const { register, handleSubmit, formState: { errors } } = useForm<FormValues>({
    defaultValues: data,
  });

  const onSubmit = (values: FormValues) => {
    setData(values);
    nextStep();
  };

  return (
    <div className="w-auto h-full  grid grid-cols-2 bg-[#F4F4F5] flex-row">




      {/* left side */}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 w-50% rounded-tr-[50px] rounded-br-[50px] text-black bg-white border-0 p-10">
        {/* Logo */}
        <Image src="/logo.png" alt="Frame" width={130} height={10} className="mb-10 " />

        <section className="px-14">
          <Stepper />
          <div className="p-9 flex flex-col gap-4">

            {/* Form Heading */}
            <div>
                        <h2 className="text-xl font-semibold text-[24px] leading-[36px] text-[#18181B]">Tell us a bit about yourself</h2>
            <p className="font-normal text-[14px] leading-[20px] tracking-[1%]">We'll use this info to build your page.</p>

            </div>
  
            <div className="flex gap-5 mt-4">

              <div>
                {/* First Name */}
                <label className="block font-medium text-[14px] leading-[20px] tracking-[1%]">
                  First Name <span className="text-red-500 font-medium text-[14px] leading-[20px] tracking-[1%]">*</span>
                </label>
                <input
                  {...register("firstName", { required: "First Name is required" })}
                  placeholder="First Name"
                  className={`border-1 border-[#A1A1AA] bg-[#FAFAFA] rounded-lg  p-2 w-[89%] placeholder:text-[#A1A1AA] placeholder:text-[14px] ${errors.firstName ? "border-red-500" : "border-[#A1A1AA]"}`}
                />
                {errors.firstName && <p className="text-red-500 text-sm">{errors.firstName.message}</p>}
              </div>


              <div>
                {/* Last Name */}

                <label className="block font-medium text-[14px] leading-[20px] tracking-[1%]">
                  Last Name <span className="text-red-500">*</span>
                </label>
                <input
                  {...register("lastName", { required: "Last Name is required" })}
                  placeholder="Last Name"
                  className={`border-1 border-[#A1A1AA] bg-[#FAFAFA] rounded-lg p-2 w-[89%] placeholder:text-[#A1A1AA] placeholder:text-[14px] ${errors.lastName ? "border-red-500" : "border-[#A1A1AA]"}`}
                />
                {errors.lastName && <p className="text-red-500 text-sm">{errors.lastName.message}</p>}
              </div>


            </div>


            {/* Location */}
            <div>
              <label className="block font-medium text-[14px] leading-[20px] tracking-[1%]">Location</label>
              <input
                {...register("location")}
                placeholder="Location"
                className="border-1 border-[#A1A1AA] bg-[#FAFAFA] rounded-lg p-2 w-[85%] placeholder:text-[#A1A1AA] placeholder:text-[14px]"
              />
            </div>

            {/* Title */}
            <div>
              <label className="block font-medium text-[14px] leading-[20px] tracking-[1%]">Title</label>
              <input
                {...register("title")}
                placeholder="Title"
                className="border-1 border-[#A1A1AA] bg-[#FAFAFA] rounded-lg p-2 w-[85%] placeholder:text-[#A1A1AA] placeholder:text-[14px]"
              />
            </div>

            {/* Company */}
            <div className="relative w-[85%]">
                       <label className="block font-medium text-[14px] leading-[20px] tracking-[1%]">Company</label>
              <input
                {...register("company")}
                placeholder="Company"
                className="border border-[#A1A1AA] bg-[#FAFAFA] rounded-lg p-2  w-full placeholder:text-[#A1A1AA] placeholder:text-[14px]"
              />
              <Image
                src="/account-circle-line.png"
                alt="icon"
                width={20}
                height={20}
                className="absolute right-3 top-1/2 -translate-y-0"
              />
            </div>

            <button type="submit" className="bg-blue-500 w-[85%] h-12 text-white px-4 py-2 rounded-4xl">
              Continue
            </button>
          </div>

        </section>

      </form>

      {/* right Side */}
      <div className="w-50%  m-14 mx-auto">
        <Image src="/Frame.png" alt="Frame" width={490} height={90} />
      </div>
    </div>

  );
}
