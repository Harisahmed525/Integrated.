import { InputHTMLAttributes, forwardRef } from "react";
import { twMerge } from "tailwind-merge";

interface InputFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  labelIcon?: React.ReactNode;
  error?: string;
}

const InputField = forwardRef<HTMLInputElement, InputFieldProps>(
  ({ className, label, error, labelIcon, ...props }, ref) => {
    return (
      <div className="space-y-1.5 lg:space-y-[0.6vw] bg-[#671FC726] p-3 lg:p-[1vw] rounded-md lg:rounded-[1vw]">
        {label && (
          <div className="flex items-center gap-1 lg:gap-[0.5vw]">
            {labelIcon && (
              <div className="w-[30px] lg:w-[1.8vw] flex items-center justify-center">{labelIcon}</div>
            )}
            <label
              htmlFor={props.id}
              className="font-size-24px font-poppins-bold leading-none text-gray-300"
            >
              {label}
            </label>
          </div>
        )}
        <input
          className={twMerge(
            "flex h-10 lg:h-[2.5vw] px-3 lg:px-[0.8vw] max-h-[50px] font-size-20px w-full rounded-md bg-[#2F2F2F] text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent transition-colors disabled:cursor-not-allowed disabled:opacity-50",
            error && "border-red-500 focus:ring-red-500",
            className
          )}
          ref={ref}
          {...props}
        />
        {error && <p className="text-sm text-red-500">{error}</p>}
      </div>
    );
  }
);

InputField.displayName = "InputField";

export default InputField;
