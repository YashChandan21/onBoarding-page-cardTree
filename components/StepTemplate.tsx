"use client";
import { useForm } from "react-hook-form";
import { useOnboarding } from "../context/onboardingContext";
import Image from "next/image";

type FormValues = {
  template: string;
};


export default function StepTemplate() {
  const { register, setValue, handleSubmit, watch } = useForm<FormValues>();
  const selectedTemplate = watch("template");
  const templates = [
    {
      id: "template1",
      name: "Template 1",
      img: "/", //image 1
      title: "Full Story",
      subtitle: "Template 1 of 5",
    },
    {
      id: "template2",
      name: "Template 2",
      // img: "/", iamge 2
      title: "Quick Intro",
      subtitle: "Template 2 of 5",
    },
  ];

  const { data, setData, prevStep } = useOnboarding();


  const onSubmit = (values: { template: string }) => {
    setData(values);
    alert("🎉 Onboarding Complete!\n" + JSON.stringify({ ...data, ...values }, null, 2));
  };

  return (
    <div className="w-auto h-full bg-[#F4F4F5] flex-row">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 w-50% rounded-tr-[50px] rounded-br-[50px] text-black bg-white border-0 p-10">
        {/* Logo */}
        <Image src="/logo.png" alt="Frame" width={130} height={10} className="mb-10 " />
        <div className="flex flex-col justify-center">
          <label className="block leading-[36px] text-[24px] font-semibold mx-auto">Choose a Template</label>
        </div>

        <div className="flex gap-8 items-center justify-center mt-7">
          {templates.map((temp) => (
            <div key={temp.id} className="flex flex-col items-center gap-2">
              {/* Two lines of text */}
              <div className="text-center">
                <p className="text-[#3F3F46] font-medium text-[14px] leading-[20px] tracking-[1%] ">{temp.title}</p>
                <p className="text-[#A1A1AA] text-[10px] leading-[15px] tracking-[2%]">{temp.subtitle}</p>
              </div>

              {/* Card */}
              <div
                className={`border rounded-lg p-4 w-[164px] h-[204px] flex flex-col items-center ${selectedTemplate === temp.id ? "border-blue-500" : "border-gray-300"
                  }`}
              >
                {/* <Image src={temp.img} alt={temp.name} width={150} height={100} /> */}
                {/* <p className="font-medium mt-2">{temp.name}</p> */}
              </div>

              {/* Buttons outside the card */}
              <div className="flex gap-2 mt-2 ">
                <button
                  type="submit"
                  className="bg-[#19161D] px-3 text-[12px] leading-[20px] tracking-[0.2px] text-white py-2 rounded-[40px] "
                  onClick={() => setValue("template", temp.id)}
                >
                  Use Template
                </button>
                <button
                  type="button"
                  className="bg-white text-gray-700 px-3 flex justify-center items-center gap-2  rounded-[40px] border-1 border-[#3F3F46] hover:bg-gray-300"
                  onClick={() => alert(`Previewing ${temp.name}`)}
                >
                  Preview <Image src="/eye-fill.png" alt="eye" width={20} height={20}  />
                </button>
              </div>
            </div>
          ))}
        </div>


      </form>
    </div>
  );
}
