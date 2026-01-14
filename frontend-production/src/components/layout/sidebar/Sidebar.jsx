import { useState, useMemo, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  Settings,
  ChevronDown,
  LogOut,
} from 'lucide-react';
import { useAuth } from '../../../contexts/AuthContext';
import SearchInputField from '../../common/Input/SearchInputField';
import { useGetUserAppModulesQuery } from '../../../services/user';
import SidebarIcons from './SidebarIcons';
import { useSelector } from 'react-redux';
import { selectUser } from '../../../store/slices/authSlice';

const Sidebar = ({ isOpen, onClose }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { logout } = useAuth();
  const loggedin_user = useSelector(selectUser);
  const [expandedItems, setExpandedItems] = useState({});
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(-1);


  // Fetch user app modules from API
  const { data: appModulesData } = useGetUserAppModulesQuery();

  // Transform API response to navigation format
  const navigation = useMemo(() => {
    const staticItems = [
      { name: 'Dashboard', path: '/', icon: LayoutDashboard },
    ];

    const dynamicItems = appModulesData?.UserAssignedApplications?.map(service => {
      const modules = service.modules || [];

      // Single module: direct link (no dropdown)
      if (modules.length === 1) {
        return {
          name: modules[0].module_name,
          path: `/${modules[0].module_slug}`,
          module_slug: modules[0].module_slug,
        };
      }

      // Multiple modules: service as parent with children
      return {
        name: service.service_name,
        module_slug: service.service_slug,
        children: modules.map(mod => ({
          name: mod.module_name,
          path: `/${mod.module_slug}`,
          module_slug: mod.module_slug,
        })),
      };
    }) || [];

    // Filter out development from main nav (it will show at bottom)
    const filteredDynamicItems = dynamicItems.filter(
      item => item.module_slug !== 'development' &&
        !item.children?.some(child => child.module_slug === 'development')
    );

    return [...staticItems, ...filteredDynamicItems];
  }, [appModulesData]);

  // Find development service from API for bottom section
  const developmentService = useMemo(() => {
    return appModulesData?.UserAssignedApplications?.find(
      service => service.service_slug === 'development'
    );
  }, [appModulesData]);

  // Transform development service into nav item format for consistent rendering
  const developmentNavItem = useMemo(() => {
    if (!developmentService) return null;

    const modules = developmentService.modules || [];

    // Single module: direct link
    if (modules.length <= 1) {
      return {
        name: modules[0]?.module_name || developmentService.service_name,
        path: `/${modules[0]?.module_slug || developmentService.service_slug}`,
        module_slug: developmentService.service_slug,
      };
    }

    // Multiple modules: parent with children
    return {
      name: developmentService.service_name,
      module_slug: developmentService.service_slug,
      children: modules.map(mod => ({
        name: mod.module_name,
        path: `/${mod.module_slug}`,
        module_slug: mod.module_slug,
      })),
    };
  }, [developmentService]);

  // Filter navigation based on search query
  const filteredNavigation = useMemo(() => {
    if (!searchQuery.trim()) return navigation;

    const query = searchQuery.toLowerCase().trim();

    return navigation.reduce((acc, item) => {
      // Check if item name matches
      const nameMatches = item.name.toLowerCase().includes(query);

      if (item.children) {
        // Filter children that match
        const matchingChildren = item.children.filter(child =>
          child.name.toLowerCase().includes(query)
        );

        // Include parent if name matches OR has matching children
        if (nameMatches || matchingChildren.length > 0) {
          acc.push({
            ...item,
            children: nameMatches ? item.children : matchingChildren,
          });
        }
      } else {
        // Direct link item - include if name matches
        if (nameMatches) {
          acc.push(item);
        }
      }

      return acc;
    }, []);
  }, [navigation, searchQuery]);

  // Filter development nav item based on search query
  const filteredDevelopmentNavItem = useMemo(() => {
    if (!developmentNavItem || !searchQuery.trim()) return developmentNavItem;

    const query = searchQuery.toLowerCase().trim();
    const nameMatches = developmentNavItem.name.toLowerCase().includes(query);

    if (developmentNavItem.children) {
      const matchingChildren = developmentNavItem.children.filter(child =>
        child.name.toLowerCase().includes(query)
      );

      if (nameMatches || matchingChildren.length > 0) {
        return {
          ...developmentNavItem,
          children: nameMatches ? developmentNavItem.children : matchingChildren,
        };
      }
      return null;
    }

    return nameMatches ? developmentNavItem : null;
  }, [developmentNavItem, searchQuery]);

  // Create flat list of all filtered items for keyboard navigation
  const flatFilteredItems = useMemo(() => {
    const items = [];

    filteredNavigation.forEach(item => {
      if (item.children) {
        item.children.forEach(child => items.push(child));
      } else {
        items.push(item);
      }
    });

    if (filteredDevelopmentNavItem) {
      if (filteredDevelopmentNavItem.children) {
        filteredDevelopmentNavItem.children.forEach(child => items.push(child));
      } else {
        items.push(filteredDevelopmentNavItem);
      }
    }

    return items;
  }, [filteredNavigation, filteredDevelopmentNavItem]);

  // Auto-select first item when search query changes
  useEffect(() => {
    if (searchQuery.trim() && flatFilteredItems.length > 0) {
      setSelectedIndex(0);
    } else {
      setSelectedIndex(-1);
    }
  }, [searchQuery, flatFilteredItems.length]);

  // Keyboard handler for search navigation
  const handleSearchKeyDown = (e) => {
    if (!searchQuery.trim() || flatFilteredItems.length === 0) return;

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setSelectedIndex(prev =>
          prev < flatFilteredItems.length - 1 ? prev + 1 : prev
        );
        break;
      case 'ArrowUp':
        e.preventDefault();
        setSelectedIndex(prev => prev > 0 ? prev - 1 : prev);
        break;
      case 'Enter':
        e.preventDefault();
        if (selectedIndex >= 0 && flatFilteredItems[selectedIndex]?.path) {
          navigate(flatFilteredItems[selectedIndex].path);
          setSearchQuery('');
          if (window.innerWidth < 1024) onClose();
        }
        break;
      case 'Escape':
        setSearchQuery('');
        setSelectedIndex(-1);
        break;
    }
  };

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const toggleExpand = (itemName) => {
    setExpandedItems((prev) => ({
      ...prev,
      [itemName]: !prev[itemName],
    }));
  };

  const isActive = (path) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(path);
  };

  const isParentActive = (children) => {
    return children?.some((child) => isActive(child.path));
  };

  // Check if item is selected via keyboard navigation
  const isItemSelected = (path) => {
    if (selectedIndex < 0 || !searchQuery.trim()) return false;
    return flatFilteredItems[selectedIndex]?.path === path;
  };

  const renderNavItem = (item) => {
    const hasChildren = item.children && item.children.length > 0;
    const isExpanded = expandedItems[item.name];
    const parentActive = hasChildren && isParentActive(item.children);
    const active = item.path && isActive(item.path);
    const selected = item.path && isItemSelected(item.path);

    // Render icon: use SidebarIcons for dynamic items, static icon for others
    const renderIcon = (iconProp, moduleSlug, className = "w-5 h-5 mr-3") => {
      if (iconProp) {
        const StaticIcon = iconProp;
        return <StaticIcon className={className} />;
      }
      return <SidebarIcons module_slug={moduleSlug} className={className} />;
    };

    if (hasChildren) {
      return (
        <div key={item.name}>
          <button
            onClick={() => toggleExpand(item.name)}
            className={`relative flex items-center justify-between w-full px-3 py-2 text-sm font-medium rounded-lg transition-colors cursor-pointer duration-200 ${parentActive
              ? 'bg-(--color-accent-light) text-(--color-accent) dark:bg-(--color-accent)/10 dark:text-(--color-accent)'
              : 'text-gray-600 hover:bg-gray-50 dark:text-gray-300 dark:hover:bg-dark-200'
              }`}
          >
            {parentActive && (
              <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-(--color-accent) rounded-r-full" />
            )}
            <div className="flex items-center "
              style={{ fontSize: "var(--text-size-base)" }}
            >
              {renderIcon(item.icon, item.module_slug)}
              {item.name}
            </div>
            <motion.div
              animate={{ rotate: isExpanded ? 180 : 0 }}
              transition={{ duration: 0.2, ease: "easeInOut" }}
            >
              <ChevronDown className="w-4 h-4" />
            </motion.div>
          </button>
          <AnimatePresence initial={false}>
            {isExpanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.2, ease: "easeInOut" }}
                className="overflow-hidden"
              >
                <div className="mt-2 ml-5 relative">
                  {item.children.map((child, index) => {
                    const childActive = isActive(child.path);
                    const childSelected = isItemSelected(child.path);
                    const isLastChild = index === item.children.length - 1;

                    return (
                      <div key={child.path} className="relative min-h-9 flex items-center">
                        {/* Continuous vertical line */}
                        <div
                          className={`absolute left-0 top-0 w-px bg-(--color-accent) dark:bg-gray-600 ${isLastChild ? 'h-1/2' : 'h-full'
                            }`}
                        />

                        {/* Curved horizontal branch - centered */}
                        <div
                          className="absolute left-0 top-[43.5%] -translate-y-1/2 w-5 h-4 border-b border-(--color-accent) dark:border-gray-600 rounded-bl-lg"
                          style={{ borderLeftWidth: 1 }}
                        />

                        <Link
                          to={child.path}
                          onClick={() => window.innerWidth < 1024 && onClose()}
                          className={`ml-6 flex items-center px-3 py-2 text-xs font-medium rounded-lg transition-colors duration-200 w-full ${childActive || childSelected
                            ? 'bg-(--color-accent-light) text-(--color-accent) dark:bg-(--color-accent)/10 dark:text-(--color-accent)'
                            : 'text-gray-500 hover:bg-gray-50 dark:text-gray-400 dark:hover:bg-dark-200/50'
                            }`}
                          style={{ fontSize: "var(--text-size-base)" }}
                        >
                          {child.name}
                        </Link>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      );
    }

    return (
      <Link
        key={item.path}
        to={item.path}
        onClick={() => window.innerWidth < 1024 && onClose()}
        className={`relative flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-colors duration-200 ${active || selected
          ? 'bg-(--color-accent-light) text-(--color-accent) dark:bg-(--color-accent)/10 dark:text-(--color-accent)'
          : 'text-gray-600 hover:bg-gray-50 dark:text-gray-300 dark:hover:bg-dark-200'
          }`}
        style={{ fontSize: "var(--text-size-base)" }}
      >
        {active && (
          <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-(--color-accent) rounded-r-full" />
        )}
        {renderIcon(item.icon, item.module_slug)}
        {item.name}
      </Link>
    );
  };

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/30 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar - flush left, full height, no card wrapper */}
      <aside
        className={`fixed top-0 left-0 z-50 h-screen w-[200px] bg-sidebar_bg dark:bg-bg_dark_main_2
          border-r border-gray-200 dark:border-dark-200
          transition-transform duration-300 ease-in-out lg:translate-x-0
          ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="h-16 px-4 flex items-center border-b border-gray-200 dark:border-dark-200">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-(--color-accent) rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">H</span>
              </div>
              <span className="text-lg font-bold text-gray-900 dark:text-gray-100">
                HOVM
              </span>
            </Link>
          </div>

          {/* Search Field */}
          <div className="px-3 py-3 border-b border-gray-100 dark:border-dark-200">
            <SearchInputField
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={handleSearchKeyDown}
              placeholder="Search..."
            />
          </div>

          {/* Navigation */}
          <nav className="flex-1 overflow-y-auto custom-scrollbar py-4">
            <div className="px-2 space-y-1">
              {filteredNavigation.map((item) => renderNavItem(item))}
            </div>
          </nav>

          {/* Bottom Section - Development, Settings & Logout */}
          <div className="px-2 py-4 border-t border-gray-100 dark:border-dark-200 space-y-1">
            {/* Development - Dynamic from API */}
            {filteredDevelopmentNavItem && renderNavItem(filteredDevelopmentNavItem)}
            <Link
              to="/settings"
              onClick={() => window.innerWidth < 1024 && onClose()}
              className={`relative flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-colors duration-200 ${isActive('/settings')
                ? 'bg-(--color-accent-light) text-(--color-accent) dark:bg-(--color-accent)/10 dark:text-(--color-accent)'
                : 'text-gray-600 hover:bg-gray-50 dark:text-gray-300 dark:hover:bg-dark-200'
                }`}
              style={{ fontSize: "var(--text-size-base)" }}
            >
              {isActive('/settings') && (
                <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-(--color-accent) rounded-r-full" />
              )}
              <Settings className="w-5 h-5 mr-3" />
              Settings
            </Link>
            <button
              onClick={handleLogout}
              className="flex items-center w-full px-3 py-2 text-sm font-medium rounded-lg text-gray-600 hover:bg-gray-50 dark:text-gray-300 dark:hover:bg-dark-200 transition-colors duration-200"
              style={{ fontSize: "var(--text-size-base)" }}
            >
              <LogOut className="w-5 h-5 mr-3" />
              Log out
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
