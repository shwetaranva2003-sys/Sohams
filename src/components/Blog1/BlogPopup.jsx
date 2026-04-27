import React from "react";
import { X } from "lucide-react";
import { motion } from "framer-motion";

const LayoutFrame = ({ children }) => (
  <div className="bg-white rounded-lg shadow-md p-2 w-full sm:h-[350px] h-[150px] overflow-hidden border hover:border-black transition">
    <div className="sm:scale-[0.6] scale-[0.3] lg:scale-[0.7] origin-top-left w-[350%] lg:w-[140%] sm:w-[160%] h-[200%] sm:h-[140%]">
      {children}
    </div>
  </div>
);

const HeroPreview = () => (
  <div className="border border-dashed rounded-xl h-20 flex items-center justify-center text-[10px] text-gray-400 mb-3">
    Upload image
  </div>
);

const TextBlock = () => (
  <div className="space-y-2 mb-3">
    <div className="h-3 w-24 bg-gray-200 rounded" />
    <div className="h-2 w-full bg-gray-100 rounded" />
    <div className="h-2 w-5/6 bg-gray-100 rounded" />
  </div>
);

const ImageBlock = () => (
  <div className="bg-gray-100 border border-dashed rounded-lg h-24 flex items-center justify-center text-[9px] text-gray-400">
    Image
  </div>
);

const BlogPopup = ({ onClose }) => {
  

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        className="relative bg-white/70 backdrop-blur-md border border-[#877D6F] rounded-xl mx-5 lg:ml-[6%] w-[95vw] lg:w-[80vw] lg:max-w-[1000px] sm:h-[80vh] h-[58vh] p-5 overflow-y-auto"
      >
        <button
          onClick={onClose}
          className="abolute top-4 right-4 bg-white rounded-full shadow-md p-1 hover:bg-gray-100 transition-all active:scale-90 z-20"
        >
          <X size={20} />
        </button>

        <p className="text-xl font-bold mb-10 text-[#877D6F] text-center">
          Select Layout
        </p>

        <div className="grid grid-cols-3 gap-2 sm:gap-4 w-full">
          {[1, 2, 3].map((num) => (
            <a
              key={num}
              href={`/BlogLayout${num}`}
              onClick={onClose}
              className="w-full block"
            >
              <motion.div
                className="cursor-pointer"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
              <LayoutFrame>
                <HeroPreview />
                
                {num === 1 && (
                  <>
                    <TextBlock /> <ImageBlock />
                    <div className="mt-3">
                      <TextBlock /> <ImageBlock />
                    </div>
                  </>
                )}
                {num === 2 && (
                  <>
                    <div className="grid grid-cols-2 gap-2 mb-3">
                      <TextBlock />
                      <ImageBlock />
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <ImageBlock />
                      <TextBlock />
                    </div>
                  </>
                )}
                {num === 3 && (
                  <div className="space-y-3">
                    <div className="grid grid-cols-2 gap-2">
                      <TextBlock />
                      <ImageBlock />
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <TextBlock />
                      <ImageBlock />
                    </div>
                  </div>
                )}
              </LayoutFrame>
            </motion.div>
            </a>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default BlogPopup;


// import React, { useState } from "react";
// import { X } from "lucide-react";
// import BlogLayout1 from "../Blog/blogLayout1";
// import BlogLayout2 from "../Blog/BlogLayout2";
// import BlogLayout3 from "../Blog/BlogLayout3";

// const LayoutFrame = ({ children }) => (
//   <div className="bg-white rounded-xl shadow-lg p-4 w-full sm:w-[260px] md:w-[280px] h-[360px] overflow-hidden border hover:border-black transition">
//     <div className="scale-[0.7] origin-top-left w-[140%] h-[140%]">
//       {children}
//     </div>
//   </div>
// );

// const HeroPreview = () => (
//   <div className="border border-dashed rounded-xl h-20 flex items-center justify-center text-[10px] text-gray-400 mb-3">
//     Upload cover image
//   </div>
// );

// const TextBlock = () => (
//   <div className="space-y-2 mb-3">
//     <div className="h-3 w-24 bg-gray-200 rounded" />
//     <div className="h-2 w-full bg-gray-100 rounded" />
//     <div className="h-2 w-5/6 bg-gray-100 rounded" />
//   </div>
// );

// const ImageBlock = () => (
//   <div className="bg-gray-100 border border-dashed rounded-lg h-24 flex items-center justify-center text-[9px] text-gray-400">
//     Image
//   </div>
// );

// const BlogPopup = ({ onClose }) => {
//   const [selectedLayout, setSelectedLayout] = useState(null);

//   if (selectedLayout === 1) return <BlogLayout1 />;
//   if (selectedLayout === 2) return <BlogLayout2 />;
//   if (selectedLayout === 3) return <BlogLayout3 />;

//   return (
//     <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
//       <div className="relative bg-[#E5E5E5] w-full max-w-6xl max-h-[90vh] rounded-2xl p-4 sm:p-6 md:p-8 overflow-y-auto shadow-2xl">

//         {/* Close */}
//         <button
//           onClick={onClose}
//           className="absolute top-3 right-3 bg-white rounded-full shadow p-1 hover:bg-gray-100 transition"
//         >
//           <X size={18} />
//         </button>

//         {/* Layout previews */}
//         <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 justify-items-center">

//           {/* Layout 1 */}
//           <div onClick={() => setSelectedLayout(1)} className="cursor-pointer w-full flex justify-center">
//             <LayoutFrame>
//               <HeroPreview />
//               <TextBlock />
//               <ImageBlock />
//               <div className="mt-3">
//                 <TextBlock />
//                 <ImageBlock />
//               </div>
//             </LayoutFrame>
//           </div>

//           {/* Layout 2 */}
//           <div onClick={() => setSelectedLayout(2)} className="cursor-pointer w-full flex justify-center">
//             <LayoutFrame>
//               <HeroPreview />
//               <div className="grid grid-cols-2 gap-2 mb-3">
//                 <TextBlock />
//                 <ImageBlock />
//               </div>
//               <div className="grid grid-cols-2 gap-2">
//                 <ImageBlock />
//                 <TextBlock />
//               </div>
//               <div className="grid grid-cols-2 gap-2 mt-3">
//                 <TextBlock />
//                 <ImageBlock />
//               </div>
//             </LayoutFrame>
//           </div>

//           {/* Layout 3 */}
//           <div onClick={() => setSelectedLayout(3)} className="cursor-pointer w-full flex justify-center">
//             <LayoutFrame>
//               <HeroPreview />
//               <div className="grid grid-cols-2 gap-2 mb-3">
//                 <TextBlock />
//                 <ImageBlock />
//               </div>
//               <div className="grid grid-cols-2 gap-2 mb-3">
//                 <TextBlock />
//                 <ImageBlock />
//               </div>
//               <div className="grid grid-cols-2 gap-2 mb-3">
//                 <TextBlock />
//                 <ImageBlock />
//               </div>
//             </LayoutFrame>
//           </div>

//         </div>
//       </div>
//     </div>
//   );
// };

// export default BlogPopup;
