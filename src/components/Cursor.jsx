// import { useEffect, useState } from "react";
// import { motion } from "framer-motion";

// export default function Cursor() {
//   const [position, setPosition] = useState({
//     x: 0,
//     y: 0,
//   });

//   const [hidden, setHidden] = useState(true);

//   useEffect(() => {
//     const moveCursor = (e) => {
//       setPosition({
//         x: e.clientX,
//         y: e.clientY,
//       });

//       setHidden(false);
//     };

//     const leave = () => setHidden(true);

//     window.addEventListener("mousemove", moveCursor);
//     window.addEventListener("mouseout", leave);

//     return () => {
//       window.removeEventListener("mousemove", moveCursor);
//       window.removeEventListener("mouseout", leave);
//     };
//   }, []);

//   return (
//     <motion.div
//       animate={{
//         x: position.x - 12,
//         y: position.y - 12,
//         opacity: hidden ? 0 : 1,
//       }}
//       transition={{
//         type: "spring",
//         stiffness: 500,
//         damping: 28,
//       }}
//       className="
//       pointer-events-none
//       fixed
//       left-0
//       top-0
//       z-[9999]
//       hidden
//       h-6
//       w-6
//       rounded-full
//       border
//       border-cyan-400
//       bg-cyan-400/20
//       shadow-[0_0_25px_rgba(6,182,212,0.8)]
//       backdrop-blur-md
//       md:block
//       "
//     />
//   );
// }