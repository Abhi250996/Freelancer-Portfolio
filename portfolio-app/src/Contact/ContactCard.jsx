export default function ContactCard({ item }) {
  return (
    <div
      className="flex items-center gap-4 bg-white p-4 rounded-xl 
                    shadow-md hover:shadow-lg transition"
    >
      <div
        className="w-11 h-11 flex items-center justify-center 
                      rounded-full bg-blue-900 text-white text-lg"
      >
        {item.icon}
      </div>

      <div className="flex flex-col">
        <h3 className="text-sm font-semibold text-gray-800">{item.title}</h3>
        <p className="text-xs text-gray-500">{item.description}</p>
      </div>
    </div>
  );
}
