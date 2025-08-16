import type { HTMLAttributes } from "react";

function Button(props: HTMLAttributes<HTMLButtonElement>) {
  const { className, ...rest } = props;

  return (
    <button {...rest} className={className}>
      {props.children}
    </button>
  );
}

export default Button;
