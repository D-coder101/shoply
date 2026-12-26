import Button from "../button";

function UpdateQuantityButton() {
  return (
    <div className="flex">
      <Button className="text-2xl" disabled>
        -
      </Button>
      <span className="flex-center text-xl w-12">1</span>
      <Button className="text-2xl">+</Button>
    </div>
  );
}

export default UpdateQuantityButton;
