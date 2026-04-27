function CardItem({
  className,
  index,
  bgColor,
  title,
  description,
  subtitle,
  icon: Icon,
}) {
  return (
    <div
      className={`${className} relative w-auto h-auto  flex flex-col justify-start items-start text-xl p-5 pl-10 pr-10 gap-3 cursor-pointer hover:bg-paper transition-all duration-300 ease-in-out`}
    >
      <div className="flex flex-row items-center justify-between w-full tracking-widest">
        <span className="text-accent">{index}</span>
        {Icon && <Icon className="w-5 h-5 fill-current" />}
      </div>
      {bgColor && (
        <span className={`relative w-full h-64 ${bgColor} text-white shadow max-md:h-50`}>
          <sub className="absolute bottom-5 left-2 bg-[rgba(16,15,15,0.7)] p-3">
            {subtitle}
          </sub>
        </span>
      )}

      <h1 className="text-2xl">{title}</h1>
      <p className="text-xl">{description}</p>
    </div>
  );
}

export default CardItem;
