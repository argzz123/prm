import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const pyramidLevels = [
  {
    id: 12,
    title: "ИНОСТРАННЫЕ КУКЛОВОДЫ",
    description: "Невидимые хозяева. Те, кто реально дёргает за ниточки. Путин для них — просто удобная марионетка. Они решают, когда начинать «СВО», когда останавливать, кому давать миллиарды, а кого сливать. Самый высокий уровень. Их даже Путин не видит.",
    color: "#fbbf24" // amber-400
  },
  {
    id: 11,
    title: "ЦАРЬ",
    description: "Вершина видимой пирамиды. Может всё. Война, мир, конституция, деньги — его воля. Но даже он иногда смотрит в потолок и думает: «А вдруг там, наверху, не одобрят?»",
    color: "#f43f5e" // rose-500
  },
  {
    id: 10,
    title: "ЧЕКИСТЫ",
    description: "Реальная власть. Могут прослушивать, сажать, отнимать бизнес, убивать (ну почти). Закон для них — просто бумажка. Даже Кадыров иногда осторожничает. Единственные, кто может реально напрячь Путина… но не напрягают.",
    color: "#ec4899" // pink-500
  },
  {
    id: 9,
    title: "КАДЫРОВ",
    description: "Личный друг и «отец народов». Может публично угрожать целым регионам и странам, держать свою армию, тратить бюджет как хочет. Даже чекисты с ним на цыпочках. Официально «герой России», неофициально — выше многих генералов ФСБ.",
    color: "#d946ef" // fuchsia-500
  },
  {
    id: 8,
    title: "ЧЕЧЕНЦЫ",
    description: "Фактически отдельная каста. Могут ездить без номеров, забирать бизнес, избивать кого угодно — дело закроют «за примирением». В Москве и Питере их боятся даже менты. Русский против чеченца — всегда виноват русский.",
    color: "#a855f7" // purple-500
  },
  {
    id: 7,
    title: "АЗЕРЫ, ДАГИ, ТАДЖИКИ И ТД",
    description: "даги, таджики, узбеки, азеры, ингуши, казахи, киргизы, туркмены. Рабочая сила и «элита» рынков/строек. Могут не платить налоги, резать баранов во дворе, устраивать драки — полиция «боится эскалации». Русский, который попробует возмутиться — сразу «нацист». Их трогают только если совсем переборщат.",
    color: "#8b5cf6" // violet-500
  },
  {
    id: 6,
    title: "ГРУЗИНЫ, НЕГРЫ, ЛАТИНОСЫ, ХОХЛЫ",
    description: "Латиносы, армяне, грузины, негры, украинцы. «Братские» и «экзотические» народы. Могут торговать, драться, снимать квартиры по 10 человек — менты проходят мимо. Если русский пожалуется — его же и обвинят в «ксенофобии». Выше обычного русского, но ниже «настоящих» кавказцев.",
    color: "#6366f1" // indigo-500
  },
  {
    id: 5,
    title: "МЕНТЫ, НАТАШКИ, МАЖОРЫ",
    description: "Привилегированная прослойка внутри системы. Мент может избить русского — «при исполнении». Наташка может устроить скандал в бизнес-классе — ей всё простят. Мажор на Gelandewagenе сбил пешехода — папа решит. Русский им слово поперёк — сразу «экстремизм» или «оскорбление представителя власти».",
    color: "#4f46e5" // indigo-600
  },
  {
    id: 4,
    title: "ЖУКИ",
    description: "Абсолютно неприкасаемые. Русский случайно раздавил жука-оленя — уголовка, штраф 100к+. Жук укусил русского — «ну это природа, потерпите». Бобр затопил дачу — плати за его охрану. Русский ниже любого насекомого из Красной книги.",
    color: "#4338ca" // indigo-700
  },
  {
    id: 3,
    title: "СОБАКИ",
    description: "Священные животные. Если собака укусит русского — «ну она же испугалась, бедная». Если русский укусит собаку — сразу «жестокое обращение», дело, тюрьма, компенсация хозяину. Даже менты боятся тронуть породистого пса.",
    color: "#312e81" // indigo-900
  },
  {
    id: 2,
    title: "ОБРУСЕВШИЕ НАРОДЫ",
    description: "Татары, башкиры, буряты, якуты и прочие «наши». Чуть выше чистых русских, потому что иногда их трогать опасно — «национальный вопрос». Могут иногда огрызнуться, но всё равно ниже собаки. Если обрусевший ударит русского — максимум штраф, если наоборот — статья.",
    color: "#1e1b4b" // indigo-950
  },
  {
    id: 1,
    title: "РУССКИЕ МУЖСКОГО ПОЛА",
    description: "Рабочий скот, налогоплательщики и пушечное мясо. Если русский мужик ударит собаку — посадят. Если русский ударит таджика — посадят. Если русский просто скажет «хватит» — тоже посадят. Главное правило: молчи, плати, служи.",
    color: "#0f172a" // slate-900
  },
  {
    id: 0,
    title: "НЕ ВПИСАВШИЕСЯ",
    description: "Отвергнутые системой маргиналы, изгои и те, кто оказался за бортом не вписавшись в пирамиду. Пенсионеры, бомжи, алкоголики и тд. Их можно бить, обманывать, выселять — никто не заметит",
    color: "#000000" // black
  }
];

export default function App() {
  const [hoveredLevel, setHoveredLevel] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-[#030305] text-white flex flex-col lg:flex-row items-center justify-center overflow-x-hidden font-sans relative p-6 pb-24 lg:p-16 gap-12 lg:gap-32">
      
      {/* Title */}
      <div className="absolute top-6 left-6 lg:top-12 lg:left-12 z-30 pointer-events-none">
        <h1 className="font-serif text-xl lg:text-3xl text-white/80 tracking-[0.2em] uppercase leading-tight">
          Пирамида<br/>
          <span className="text-white/40 text-xs lg:text-sm tracking-[0.3em]">Русского мира</span>
        </h1>
      </div>

      {/* Ambient Glow */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] max-w-[800px] max-h-[800px] rounded-full blur-[100px] transition-all duration-1000 pointer-events-none"
        style={{
          backgroundColor: hoveredLevel !== null ? pyramidLevels[hoveredLevel].color : '#ffffff',
          opacity: hoveredLevel !== null ? 0.15 : 0.02,
          transform: `translate(-50%, -50%) scale(${hoveredLevel !== null ? 1.1 : 1})`
        }}
      />

      {/* Pyramid Container */}
      <div 
        className="relative w-full max-w-xl flex flex-col z-10 mt-16 lg:mt-0"
        onMouseLeave={() => {
          // Only clear hover state on desktop when mouse leaves
          if (window.matchMedia('(hover: hover)').matches) {
            setHoveredLevel(null);
          }
        }}
      >
        <div className="w-full aspect-[1.1] flex flex-col relative">
          {pyramidLevels.slice(0, 12).map((level, i) => {
            const topW = i / 12;
            const botW = (i + 1) / 12;
            
            const topLeft = 50 - (topW * 50);
            const topRight = 50 + (topW * 50);
            const botLeft = 50 - (botW * 50);
            const botRight = 50 + (botW * 50);
            
            const clipPath = `polygon(${topLeft}% 0%, ${topRight}% 0%, ${botRight}% 100%, ${botLeft}% 100%)`;
            
            const isHovered = hoveredLevel === i;

            return (
              <div 
                key={level.id}
                className="w-full flex-1 relative"
                style={{
                  zIndex: isHovered ? 50 : 12 - i,
                  filter: isHovered ? `drop-shadow(0 0 30px ${level.color}80)` : 'none',
                }}
                onMouseEnter={() => setHoveredLevel(i)}
              >
                <motion.div
                  className="w-full h-full cursor-pointer flex items-center justify-center origin-center"
                  style={{ 
                    clipPath,
                    backgroundColor: level.color,
                  }}
                  initial={{ scale: 1 }}
                  animate={{ 
                    scale: isHovered ? 1.15 : 1,
                    filter: isHovered ? 'brightness(1.2)' : 'brightness(0.9)'
                  }}
                  transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                  onClick={() => setHoveredLevel(i)}
                >
                  {/* Inner Texture */}
                  <div className="absolute inset-0 bg-gradient-to-b from-white/20 to-transparent pointer-events-none mix-blend-overlay" />
                  
                  {/* Dark separator line at the bottom of each level */}
                  {i < 11 && (
                    <div className="absolute inset-x-0 bottom-0 h-[2px] bg-[#030305] pointer-events-none" />
                  )}
                  
                  {/* Level Content */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none z-10">
                    {level.id === 12 ? (
                      <motion.div 
                        className="relative w-5 h-2.5 sm:w-6 sm:h-3 bg-white overflow-hidden flex items-center justify-center shadow-[0_0_10px_rgba(255,255,255,0.5)]"
                        style={{ borderRadius: "50%" }}
                        animate={{ scaleY: [1, 1, 1, 0.1, 1, 1] }}
                        transition={{ duration: 4, repeat: Infinity, times: [0, 0.5, 0.9, 0.93, 0.96, 1] }}
                      >
                        <motion.div 
                          className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-slate-900 rounded-full"
                          animate={{ x: [0, -2, 2, -1, 1, 0], y: [0, 1, -1, 0, 0, 0] }}
                          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                        />
                      </motion.div>
                    ) : (
                      <span className="text-white/90 font-mono text-[5px] sm:text-[7px] md:text-[9px] font-bold tracking-widest text-center px-1 leading-none drop-shadow-md uppercase">
                        {level.title}
                      </span>
                    )}
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>

        {/* Level 0 */}
        {pyramidLevels.slice(12).map((level) => {
          const actualIndex = 12; // Since it's the 13th element in the array (index 12)
          const isHovered = hoveredLevel === actualIndex;
          return (
            <div 
              key={level.id}
              className="w-full h-10 sm:h-12 mt-4 relative"
              style={{
                zIndex: isHovered ? 50 : 0,
                filter: isHovered ? `drop-shadow(0 0 30px ${level.color}80)` : 'none',
              }}
              onMouseEnter={() => setHoveredLevel(actualIndex)}
            >
              <motion.div
                className="w-full h-full cursor-pointer flex items-center justify-center origin-center rounded-md border border-white/5"
                style={{ backgroundColor: level.color }}
                initial={{ scale: 1 }}
                animate={{ 
                  scale: isHovered ? 1.05 : 1,
                  filter: isHovered ? 'brightness(1.5)' : 'brightness(1)'
                }}
                transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                onClick={() => setHoveredLevel(actualIndex)}
              >
                <div className="absolute inset-0 bg-gradient-to-b from-white/10 to-transparent pointer-events-none mix-blend-overlay rounded-md" />
                <span className="text-white/60 font-mono text-[8px] sm:text-[10px] md:text-xs font-bold tracking-widest pointer-events-none uppercase">
                  {level.title}
                </span>
              </motion.div>
            </div>
          );
        })}
      </div>

      {/* Info Panel */}
      <div className="w-full lg:w-[400px] min-h-[350px] lg:min-h-0 lg:h-auto z-20 flex-shrink-0">
        <AnimatePresence mode="wait">
          {hoveredLevel !== null ? (
            <motion.div
              key={hoveredLevel}
              initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -20, filter: 'blur(10px)' }}
              transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
              className="bg-white/5 backdrop-blur-2xl border border-white/10 p-8 sm:p-10 rounded-3xl shadow-2xl relative overflow-hidden flex flex-col"
            >
              {/* Subtle top border glow */}
              <div 
                className="absolute top-0 left-0 right-0 h-1 opacity-60"
                style={{ backgroundColor: pyramidLevels[hoveredLevel].color }}
              />
              
              <img 
                key={`img-${pyramidLevels[hoveredLevel].id}`}
                src={`/lvl${pyramidLevels[hoveredLevel].id}.png`} 
                alt={pyramidLevels[hoveredLevel].title}
                className="w-full h-32 sm:h-48 object-cover rounded-xl mb-6 bg-white/5 border border-white/10"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
                onLoad={(e) => {
                  e.currentTarget.style.display = 'block';
                }}
              />

              <div 
                className="text-xs sm:text-sm font-mono mb-4 tracking-[0.2em] uppercase font-semibold"
                style={{ color: pyramidLevels[hoveredLevel].color }}
              >
                Уровень {pyramidLevels[hoveredLevel].id}
              </div>
              <h3 className="text-3xl sm:text-4xl font-serif font-medium mb-4 text-white leading-tight">
                {pyramidLevels[hoveredLevel].title}
              </h3>
              <p className="text-sm sm:text-base text-gray-400 leading-relaxed font-sans font-light">
                {pyramidLevels[hoveredLevel].description}
              </p>
            </motion.div>
          ) : (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="h-full flex flex-col items-center lg:items-start justify-center text-gray-500"
            >
              <div className="w-12 h-[1px] bg-gray-700 mb-6 hidden lg:block" />
              <p className="font-serif text-xl sm:text-2xl italic font-light text-center lg:text-left">
                <span className="hidden lg:inline">Наведите курсор на уровень,</span>
                <span className="lg:hidden">Нажмите на уровень,</span>
                <br/>чтобы познать свою суть.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
