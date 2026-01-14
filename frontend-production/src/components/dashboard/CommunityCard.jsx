import MainCard from '../common/Card';

const CommunityCard = () => {
  return (
    <div className="relative overflow-hidden rounded-lg bg-gradient-to-br from-primary-700 via-primary-600 to-primary-800 p-5">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-primary-500/20 rounded-full -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-24 h-24 bg-primary-400/20 rounded-full translate-y-1/2 -translate-x-1/2" />

      {/* Content */}
      <div className="relative z-10">
        <h3 className="text-lg font-semibold text-white mb-2">
          Join the community and find out more
        </h3>
        <p className="text-sm text-primary-100 mb-4">
          Join different community and keep updated with the live notices and messages.
        </p>
        <button className="px-4 py-2 bg-primary-500 hover:bg-primary-400 text-white text-sm font-medium rounded-lg transition-colors">
          Explore now
        </button>
      </div>

      {/* Decorative avatars */}
      <div className="absolute bottom-3 right-3 flex -space-x-2">
        <div className="w-8 h-8 rounded-full bg-primary-300 border-2 border-primary-600 flex items-center justify-center">
          <span className="text-xs text-primary-800 font-medium">+3</span>
        </div>
      </div>
    </div>
  );
};

export default CommunityCard;
