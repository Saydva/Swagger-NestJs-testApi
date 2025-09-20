type buttonProps = {
  property: string;
  content?: string;
  action?: () => void;
};

const Button = ({ property, content, action }: buttonProps) => {
  return (
    <button className={`${property}`} {...action}>
      {content}
    </button>
  );
};

export default Button;
