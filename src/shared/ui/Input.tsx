
const Input = ({ className, ...props }: React.ComponentProps<"input">) => {
  return (
    <input
      className={`px-4 py-2 border rounded-sm border-amber-50 bg-[#333] text-base w-full ${className || ''}`}
      {...props}
    />
  )
}

export default Input