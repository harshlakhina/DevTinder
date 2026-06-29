import { Controller, useFormContext } from "react-hook-form";

function RHFTextArea({ name, placeholder, className, others }) {
  const { control } = useFormContext();
  return (
    <Controller
      control={control}
      name={name}
      render={({ field }) => {
        return (
          <textarea
            maxLength={150}
            placeholder={placeholder}
            className={`textarea textarea-md placeholder:text-[#949caa] text-black ${className}`}
            {...field}
            {...others}
          />
        );
      }}
    />
  );
}

export default RHFTextArea;
