const WorkProcessCard = ({ index, title, description }) => {
  return (
    <div className="rounded-xl p-5 bg-white shadow-sm hover:shadow-md transition">
      <div className="flex items-center gap-3 mb-3">
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-900 text-white text-sm font-semibold">
          {index + 1}
        </span>
        <h4 className="text-lg font-semibold">{title}</h4>
      </div>
      <p className="text-sm text-gray-600">{description}</p>
    </div>
  );
};

export default WorkProcessCard;
