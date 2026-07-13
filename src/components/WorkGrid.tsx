import { motion } from 'motion/react';
import { PROJECTS } from '../constants';

export default function WorkGrid() {
  return (
    <section id="work" className="py-24 px-6 md:px-12 bg-[#E0E0E0] text-black">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-16">
          <div>
            <span className="text-[10px] uppercase tracking-[0.3em] opacity-40 mb-2 block">
              Selected Work
            </span>
            <h2 className="text-5xl md:text-7xl font-serif">
              Case Studies
            </h2>
          </div>
          <div className="hidden md:block">
            <span className="text-sm opacity-60">
              Archive / 2022—2026
            </span>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-24">
          {PROJECTS.map((project, index) => (
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.2, delay: index * 0.1 }}
              className="group cursor-pointer" >
              <div className="relative aspect-[4/3] overflow-hidden mb-6 bg-neutral-100">
                <a href={project.url} rel="noopener noreferrer">
                  <motion.img src={project.image} alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer" /> </a>
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
                <div className="absolute top-6 left-6 mix-blend-difference text-white">
                  <span className="text-4xl font-serif italic">
                    {project.id}
                  </span>
                </div>
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-2xl font-serif mb-1">
                    {project.title}
                  </h3>
                  <p className="text-[11px] uppercase tracking-widest opacity-50">
                    {project.category}
                  </p>
                </div>
                {/* <div className="text-[10px] uppercase tracking-widest font-bold">
                  View Case
                </div> */}
              </div>
              <div className="mt-4 max-w-sm">
                <p className="text-sm leading-relaxed opacity-60 h-0 overflow-hidden group-hover:h-auto transition-all duration-500">
                  {project.description}
                </p>
              </div>
            </motion.div>
            // </Link>
          ))}
        </div>
      </div>
    </section>
  );
}


// import { PROJECTS } from '../constants';
// export default function WorkGrid() {
//   return (
//     <section id="work" className="py-24 px-6 md:px-12 bg-[#E0E0E0] text-black">
//       <div className="max-w-7xl mx-auto">
//         <div className="flex justify-between items-end mb-16">
//           <div>
//             <span className="text-[10px] uppercase tracking-[0.3em] opacity-40 mb-2 block">
//               Selected Work
//             </span>
//             <h2 className="text-5xl md:text-7xl font-serif">
//               Case Studies
//             </h2>
//           </div>
//           <div className="hidden md:block">
//             <span className="text-sm opacity-60">
//               Archive / 2022—2026
//             </span>
//           </div>
//         </div>
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-24">
//           {PROJECTS.map((project) => (
//             <div
//               key={project.id}
//               className="group cursor-pointer">
//               <div className="relative aspect-[4/3] overflow-hidden mb-6 bg-neutral-100">
//                 <a href={project.url} rel="noopener noreferrer">
//                   <img
//                     src={project.image}
//                     alt={project.title}
//                     className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
//                     referrerPolicy="no-referrer"
//                   /></a>
//                 <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
//                 <div className="absolute top-6 left-6 mix-blend-difference text-white">
//                   <span className="text-4xl font-serif italic">
//                     {project.id}
//                   </span>
//                 </div>
//               </div>
//               <div className="flex justify-between items-start">
//                 <div>
//                   <h3 className="text-2xl font-serif mb-1">
//                     {project.title}
//                   </h3>
//                   <p className="text-[11px] uppercase tracking-widest opacity-50">
//                     {project.category}
//                   </p>
//                 </div>
//               </div>
//               <div className="mt-4 max-w-sm">
//                 <p className="text-sm leading-relaxed opacity-60 h-0 overflow-hidden group-hover:h-auto transition-all duration-500">
//                   {project.description}
//                 </p>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }