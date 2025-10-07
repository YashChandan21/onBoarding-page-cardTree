"use client";
import { useForm } from "react-hook-form";
import { useOnboarding } from "../context/onboardingContext";
import Image from "next/image";
import Stepper from "./Stepper";

type FormValues = {
  firstName: string;
  lastName: string;
  location?: string;
  title?: string;
  company?: string;
  email?: string;
  number?: number;
};

export default function StepContact() {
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
                        <h2 className="text-xl font-semibold text-[24px] leading-[36px] text-[#18181B]">How can your audience connect with you?</h2>
            <p className="font-normal text-[14px] leading-[20px] tracking-[1%]">You can customize the details later.</p>

            </div>



            {/* Location */}
            <div>
              <label className="block font-medium text-[14px] leading-[20px] tracking-[1%]">Email ID</label>
              <input
              type="email"
                {...register("email")}
                placeholder="name@domain.com"
                className="border-1 border-[#A1A1AA] bg-[#FAFAFA] rounded-lg p-2 w-[85%] placeholder:text-[#A1A1AA] placeholder:text-[14px]"
              />
            </div>

            {/* Title */}
            <div>
              <label className="block font-medium text-[14px] leading-[20px] tracking-[1%]">Phone number</label>
              <input
              type="number"
                {...register("number")}
                placeholder="(+XX)99999999 "
                className="border-1 border-[#A1A1AA] bg-[#FAFAFA] rounded-lg p-2 w-[85%] placeholder:text-[#A1A1AA] placeholder:text-[14px]"
              />
            </div>



            <button type="submit" className="bg-blue-500 w-[85%] h-12 text-white px-4 py-2 rounded-4xl">
              Continue
            </button>
          </div>

        </section>

      </form>

      {/* right Side */}
      <div className="w-50% m-14 mx-auto">
        <Image src="/Frame.png" alt="Frame" width={500} height={110} />
      </div>
    </div>
  );
}
