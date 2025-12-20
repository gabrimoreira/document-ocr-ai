import { ComponentProps } from "react"

export function Button({ className, ...props }: ComponentProps<"button">) {
  return (
    <button
      className={`
        bg-primary text-primary-foreground font-medium px-6 py-2.5 rounded-lg
        hover:opacity-90 transition-opacity disabled:opacity-50
        cursor-pointer flex items-center justify-center
        ${className ?? ""}
      `}
      {...props}
    />
  )
}