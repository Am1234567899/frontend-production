import EventCalendar from '../dashboard/EventCalendar';
import CommunityCard from '../dashboard/CommunityCard';

const RightSidebar = () => {
  return (
    <aside className="fixed top-0 right-0 w-[300px] h-screen hidden xl:block pt-20 px-4 pb-4 bg-bg_light_main_1 dark:bg-bg_dark_1 overflow-y-auto custom-scrollbar">
      <div className="flex flex-col space-y-4">
        <EventCalendar />
        <CommunityCard />
      </div>
    </aside>
  );
};

export default RightSidebar;
