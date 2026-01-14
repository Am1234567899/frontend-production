import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import Card from "../components/common/Card";
import Button from "../components/common/Button";
import {
  setMode,
  setColorScheme,
  setFontFamily,
  setTextSize,
  colorSchemes,
  fontFamilies,
  textSizes,
} from "../features/theme-lib";
import {
  Bell,
  Lock,
  Globe,
  CreditCard,
  Palette,
  Sun,
  Moon,
  Check,
  ChevronDown,
} from "lucide-react";

const Settings = () => {
  const dispatch = useDispatch();
  const { mode, colorScheme, fontFamily, textSize } = useSelector(
    (state) => state.theme
  );
  const isDark = mode === "dark";

  const [notifications, setNotifications] = useState({
    email: true,
    push: false,
    sms: false,
  });

  const handleNotificationChange = (type) => {
    setNotifications({
      ...notifications,
      [type]: !notifications[type],
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
          Settings
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          Manage your account preferences
        </p>
      </div>

      {/* Appearance */}
      <Card>
        <div className="flex items-center mb-6">
          <Palette className="w-5 h-5 text-gray-500 dark:text-gray-400 mr-3" />
          <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
            Appearance
          </h2>
        </div>
        <div className="space-y-6">
          {/* Theme Mode */}
          <div>
            <p className="font-medium text-gray-900 dark:text-gray-100 mb-3">
              Theme Mode
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => dispatch(setMode("light"))}
                className={`flex items-center gap-2 px-4 py-3 rounded-lg border-2 transition-all ${
                  !isDark
                    ? "border-[var(--color-accent)] bg-[var(--color-accent-light)]"
                    : "border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600"
                }`}
              >
                <Sun className="w-5 h-5" />
                <span className="font-medium">Light</span>
                {!isDark && (
                  <Check className="w-4 h-4 text-[var(--color-accent)]" />
                )}
              </button>
              <button
                onClick={() => dispatch(setMode("dark"))}
                className={`flex items-center gap-2 px-4 py-3 rounded-lg border-2 transition-all ${
                  isDark
                    ? "border-[var(--color-accent)] bg-[var(--color-accent-light)]"
                    : "border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600"
                }`}
              >
                <Moon className="w-5 h-5" />
                <span className="font-medium">Dark</span>
                {isDark && (
                  <Check className="w-4 h-4 text-[var(--color-accent)]" />
                )}
              </button>
            </div>
          </div>

          {/* Accent Color */}
          <div>
            <p className="font-medium text-gray-900 dark:text-gray-100 mb-3">
              Accent Color
            </p>
            <div className="flex gap-3">
              {Object.entries(colorSchemes).map(([key, scheme]) => {
                const isSelected = colorScheme === key;
                const previewColor = scheme.light.main_color;
                return (
                  <button
                    key={key}
                    onClick={() => dispatch(setColorScheme(key))}
                    className={`relative flex flex-col items-center gap-2 p-4 rounded-lg border-2 transition-all min-w-[100px] ${
                      isSelected
                        ? "border-[var(--color-accent)] bg-[var(--color-accent-light)]"
                        : "border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600"
                    }`}
                  >
                    <div
                      className="w-10 h-10 rounded-full shadow-md"
                      style={{ backgroundColor: previewColor }}
                    />
                    <span className="font-medium text-sm">{scheme.name}</span>
                    {isSelected && (
                      <div
                        className="absolute top-2 right-2 w-5 h-5 rounded-full flex items-center justify-center"
                        style={{ backgroundColor: previewColor }}
                      >
                        <Check className="w-3 h-3 text-white" />
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Font Family */}
          <div>
            <p className="font-medium text-gray-900 dark:text-gray-100 mb-3">
              Font Family
            </p>
            <div className="relative inline-block">
              <select
                value={fontFamily}
                onChange={(e) => dispatch(setFontFamily(e.target.value))}
                className="appearance-none bg-gray-100 dark:bg-dark-200 border border-gray-200 dark:border-gray-700 rounded-lg pl-4 pr-10 py-2.5 text-sm text-gray-700 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]/30 cursor-pointer min-w-[150px]"
              >
                {Object.entries(fontFamilies).map(([key, font]) => (
                  <option key={key} value={key}>
                    {font.name}
                  </option>
                ))}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
            </div>
          </div>

          {/* Text Size */}
          <div>
            <p className="font-medium text-gray-900 dark:text-gray-100 mb-3">
              Text Size
            </p>
            <div className="relative inline-block">
              <select
                value={textSize}
                onChange={(e) => dispatch(setTextSize(e.target.value))}
                className="appearance-none bg-gray-100 dark:bg-dark-200 border border-gray-200 dark:border-gray-700 rounded-lg pl-4 pr-10 py-2.5 text-sm text-gray-700 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]/30 cursor-pointer min-w-[150px]"
              >
                {Object.entries(textSizes).map(([key, size]) => (
                  <option key={key} value={key}>
                    {size.name}
                  </option>
                ))}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
            </div>
          </div>
        </div>
      </Card>

      {/* Notifications */}
      <Card>
        <div className="flex items-center mb-6">
          <Bell className="w-5 h-5 text-gray-500 dark:text-gray-400 mr-3" />
          <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
            Notifications
          </h2>
        </div>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-gray-900 dark:text-gray-100">
                Email Notifications
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Receive notifications via email
              </p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={notifications.email}
                onChange={() => handleNotificationChange("email")}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 dark:peer-focus:ring-primary-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-primary-600"></div>
            </label>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-gray-900 dark:text-gray-100">
                Push Notifications
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Receive push notifications on your devices
              </p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={notifications.push}
                onChange={() => handleNotificationChange("push")}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 dark:peer-focus:ring-primary-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-primary-600"></div>
            </label>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-gray-900 dark:text-gray-100">
                SMS Notifications
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Receive notifications via SMS
              </p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={notifications.sms}
                onChange={() => handleNotificationChange("sms")}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 dark:peer-focus:ring-primary-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-primary-600"></div>
            </label>
          </div>
        </div>
      </Card>

      {/* Security */}
      <Card>
        <div className="flex items-center mb-6">
          <Lock className="w-5 h-5 text-gray-500 dark:text-gray-400 mr-3" />
          <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
            Security
          </h2>
        </div>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-gray-900 dark:text-gray-100">
                Change Password
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Update your password regularly
              </p>
            </div>
            <Button variant="outline" size="sm">
              Change
            </Button>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-gray-900 dark:text-gray-100">
                Two-Factor Authentication
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Add an extra layer of security
              </p>
            </div>
            <Button variant="outline" size="sm">
              Enable
            </Button>
          </div>
        </div>
      </Card>

      {/* Preferences */}
      <Card>
        <div className="flex items-center mb-6">
          <Globe className="w-5 h-5 text-gray-500 dark:text-gray-400 mr-3" />
          <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
            Preferences
          </h2>
        </div>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-gray-900 dark:text-gray-100">
                Language
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Select your language
              </p>
            </div>
            <select className="px-4 py-2 border border-gray-300 dark:border-dark-200 rounded-lg bg-white dark:bg-dark text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-primary-500">
              <option>English</option>
              <option>Spanish</option>
              <option>French</option>
              <option>German</option>
            </select>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-gray-900 dark:text-gray-100">
                Timezone
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Set your timezone
              </p>
            </div>
            <select className="px-4 py-2 border border-gray-300 dark:border-dark-200 rounded-lg bg-white dark:bg-dark text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-primary-500">
              <option>UTC-5 (EST)</option>
              <option>UTC-8 (PST)</option>
              <option>UTC+0 (GMT)</option>
              <option>UTC+1 (CET)</option>
            </select>
          </div>
        </div>
      </Card>

      {/* Payment Methods */}
      <Card>
        <div className="flex items-center mb-6">
          <CreditCard className="w-5 h-5 text-gray-500 dark:text-gray-400 mr-3" />
          <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
            Payment Methods
          </h2>
        </div>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-dark-200 rounded-lg">
            <div className="flex items-center">
              <div className="w-12 h-8 bg-gradient-to-r from-blue-500 to-blue-700 rounded flex items-center justify-center text-white font-bold text-xs mr-4">
                VISA
              </div>
              <div>
                <p className="font-medium text-gray-900 dark:text-gray-100">
                  **** **** **** 4242
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Expires 12/2025
                </p>
              </div>
            </div>
            <Button variant="outline" size="sm">
              Remove
            </Button>
          </div>
          <Button variant="outline" fullWidth>
            Add Payment Method
          </Button>
        </div>
      </Card>

      <div className="flex justify-end">
        <Button>Save All Changes</Button>
      </div>
    </div>
  );
};

export default Settings;
