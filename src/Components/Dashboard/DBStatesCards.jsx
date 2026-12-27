const StatsCards = ({ stats }) => {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
      {stats.map((stat, index) => {
        const Icon = stat.icon;

        return (
          <div
            key={index}
            className="bg-[#17171c] border border-white/5 rounded-xl p-4"
          >
            <div className="flex flex-col gap-2">
              <div className="w-7 h-7 rounded-lg bg-white/5 flex items-center justify-center">
                {Icon && <Icon className="w-4 h-4 text-gray-300" />}
              </div>

              <div>
                <p className="text-xs text-gray-400">{stat.title}</p>

                <h3 className="text-xl font-semibold text-white">
                  {stat.value}
                </h3>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default StatsCards;
