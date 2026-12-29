import Button from "../button-old";

type Size = "md" | "xs" | "sm" | "lg";

function UpdateQuantityButton({
  size = "sm",
  className,
}: {
  size?: Size;
  className?: string;
}) {
  return (
    <div className="flex">
      <Button
        size={size}
        className={`text-2xl ${className ? className : "text-2xl"}`}
        disabled
      >
        -
      </Button>
      <span className="flex-center text-xl w-12">1</span>
      <Button
        size={size}
        className={`text-2xl ${className ? className : "text-2xl"}`}
      >
        +
      </Button>
    </div>
  );
}

export default UpdateQuantityButton;
