// import React, { useState, useEffect } from 'react';
// import { FaAngleDown } from 'react-icons/fa';
// import { useTheme } from 'next-themes';

// const ToggleSwitch = () => {
//   const { theme, setTheme} = useTheme();
//   const [mounted, setMounted] = useState(false);

//   useEffect(() => {
//     setMounted(true);
//   }, []);

//   if (!mounted) return null;

//   return (
//     <div className="relative">
//       <select
//         id="themeSelect"
//         value={theme}
//         onChange={(e) => setTheme(e.target.value)}
//         className="dark:bg-custom-bg-white hover:dark:bg-[#ECECEC] hover:bg-[#ECECEC] appearance-none block min-w-28 rounded-lg sm:rounded-none md:rounded-none lg:rounded-none py-3 px-5 pr-8 leading-tight focus:outline-none transition duration-300 ease-in-out cursor-pointer"
//       >
//         <option value="light" className="text-md">Light</option>
//         <option value="dark" className="text-md">Dark</option>
//       </select>
//       <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
//         <FaAngleDown className="h-4 w-4" />
//       </div>
//     </div>
//   );
// };

// export default ToggleSwitch;









// import React, { useState, useEffect } from 'react';
// import { useTheme } from 'next-themes';

// const ToggleSwitch = () => {
//   const { theme, setTheme } = useTheme();
//   const [mounted, setMounted] = useState(false);

//   useEffect(() => {
//     setMounted(true);
//   }, []);

//   if (!mounted) return null;

//   const isDarkMode = theme === 'dark';

//   const handleToggle = () => {
//     setTheme(isDarkMode ? 'light' : 'dark');
//   };

//   return (
//     <label className="grid cursor-pointer place-items-center">
//       {/* Toggle checkbox */}
//       <input
//         type="checkbox"
//         checked={isDarkMode}
//         onChange={handleToggle}
//         className="toggle theme-controller bg-base-content col-span-2 col-start-1 row-start-1"
//       />

//       {/* Light mode icon */}
//       <svg
//         className="stroke-base-100 fill-base-100 col-start-1 row-start-1"
//         xmlns="http://www.w3.org/2000/svg"
//         width="14"
//         height="14"
//         viewBox="0 0 24 24"
//         fill="none"
//         stroke="currentColor"
//         strokeWidth="2"
//         strokeLinecap="round"
//         strokeLinejoin="round">
//         <circle cx="12" cy="12" r="5" />
//         <path d="M12 1v2M12 21v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M1 12h2M21 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4" />
//       </svg>

//       {/* Dark mode icon */}
//       <svg
//         className="stroke-base-100 fill-base-100 col-start-2 row-start-1"
//         xmlns="http://www.w3.org/2000/svg"
//         width="14"
//         height="14"
//         viewBox="0 0 24 24"
//         fill="none"
//         stroke="currentColor"
//         strokeWidth="2"
//         strokeLinecap="round"
//         strokeLinejoin="round">
//         <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
//       </svg>
//     </label>
//   );
// };

// export default ToggleSwitch;






















import React, { useState, useEffect } from 'react';
import { useTheme } from 'next-themes';

const ToggleSwitch = () => {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const handleThemeChange = (e) => {
    setTheme(e.target.checked ? 'dark' : 'light');
  };

  return (
    <label className="swap swap-rotate">
      {/* Hidden checkbox to control the state */}
      <input 
        type="checkbox" 
        checked={theme === 'dark'} 
        onChange={handleThemeChange} 
        className="theme-controller" 
      />

      {/* Sun icon for light mode */}
      <svg className="swap-off" xmlns="http://www.w3.org/2000/svg" width="24" height="32" viewBox="0 0 24 32" id="color-mode">
        <path d="M0 4v24h24v-24h-24zM2 26v-20h20l-20 20z" fill="#000000"></path>
      </svg>

      {/* Moon icon for dark mode */}
      <svg className="swap-on fill-current text-[#000000]" xmlns="http://www.w3.org/2000/svg" width="24" height="32" viewBox="0 0 24 32" id="ColorMode">
        <path d="M0 4v24h24v-24h-24z" className="color000000 svgShape"></path>
      </svg>
    </label>
  );
};

export default ToggleSwitch;


