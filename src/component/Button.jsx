function Button({ text, className, icon: Icon, onClick }) {
  return (
    <div className={`${className} flex w-fit flex-row justify-center align-middle items-center gap-2 px-5 py-3 cursor-pointer shadow-xl transion-all duration-300 ease-in-out max-md:text-xs max-md:gap-1 max-md:py-2 `} onClick={onClick || null}>
      <span>{text}</span> 
      {Icon && <Icon className="w-5 h-5 max-md:w-3 max-md:h-3 fill-current" />}
    </div>  
  );
}

export default Button;
